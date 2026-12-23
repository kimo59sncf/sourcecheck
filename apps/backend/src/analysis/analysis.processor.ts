import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Logger } from '@nestjs/common';
import { AnalysisJob } from './entities/analysis-job.entity';
import { AnalysisEngine } from './entities/analysis-engine.entity';
import { AnalysisResult } from './entities/analysis-result.entity';
import { Report } from './entities/report.entity';

export interface AnalysisJobData {
  jobId: string;
  videoId: string;
  url: string;
  platform: string | null;
  engines: string[] | null;
}

interface EngineResultPayload {
  engine: string;
  status: string;
  confidence: number | null;
  findings: Record<string, unknown>;
  method: string;
  limitations: string;
  sources: unknown[];
  model_version: string;
  error_message: string | null;
  duration_ms: number | null;
  analyzed_at: string;
}

interface AnalyzeResponse {
  job_id: string;
  video_id: string;
  results: EngineResultPayload[];
}

/**
 * Processeur d'analyses : consomme la file BullMQ 'analysis',
 * appelle l'API des workers Python, persiste les résultats
 * et génère le rapport.
 */
@Processor('analysis')
export class AnalysisProcessor extends WorkerHost {
  private readonly logger = new Logger(AnalysisProcessor.name);

  constructor(
    @InjectRepository(AnalysisJob)
    private readonly jobRepository: Repository<AnalysisJob>,
    @InjectRepository(AnalysisEngine)
    private readonly engineRepository: Repository<AnalysisEngine>,
    @InjectRepository(AnalysisResult)
    private readonly resultRepository: Repository<AnalysisResult>,
    @InjectRepository(Report)
    private readonly reportRepository: Repository<Report>,
  ) {
    super();
  }

  async process(job: Job<AnalysisJobData>): Promise<void> {
    const { jobId, videoId, url, platform, engines } = job.data;
    const startedAt = new Date();

    this.logger.log(`Traitement de l'analyse ${jobId} (${url})`);

    // 1. Marquer le job comme en cours
    await this.jobRepository.update(jobId, {
      status: 'running',
      startedAt,
    });

    try {
      // 2. Appeler l'API des workers Python
      const workersUrl = process.env.WORKERS_URL ?? 'http://workers:8000';
      const response = await fetch(`${workersUrl}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: jobId,
          video_id: videoId,
          url,
          platform,
          engines,
        }),
        signal: AbortSignal.timeout(120_000),
      });

      if (!response.ok) {
        throw new Error(
          `Workers API a répondu ${response.status}: ${await response.text()}`,
        );
      }

      const data = (await response.json()) as AnalyzeResponse;

      // 3. Persister chaque résultat de moteur
      for (const result of data.results) {
        let engine = await this.engineRepository.findOne({
          where: { name: result.engine },
        });

        if (!engine) {
          engine = await this.engineRepository.save(
            this.engineRepository.create({
              name: result.engine,
              description: `Moteur ${result.engine}`,
              isActive: true,
            }),
          );
        }

        await this.resultRepository.save(
          this.resultRepository.create({
            jobId,
            engineId: engine.id,
            status: result.status,
            confidence: result.confidence,
            findings: result.findings,
            method: result.method,
            limitations: result.limitations,
            sources: result.sources,
            errorMessage: result.error_message,
            durationMs: result.duration_ms,
          }),
        );
      }

      // 4. Statut global
      const statuses = data.results.map((r) => r.status);
      const overallStatus = this.computeOverallStatus(statuses);

      // 5. Créer le rapport
      const summary = this.buildSummary(data.results, overallStatus);
      await this.reportRepository.save(
        this.reportRepository.create({
          jobId,
          videoId,
          summary,
          overallStatus,
          reportJson: {
            engines: data.results,
            analyzedAt: new Date().toISOString(),
            url,
            platform,
          },
        }),
      );

      // 6. Marquer le job comme terminé
      const jobStatus =
        overallStatus === 'access_limited' ? 'access_limited' : 'completed';
      await this.jobRepository.update(jobId, {
        status: jobStatus,
        completedAt: new Date(),
      });

      this.logger.log(
        `Analyse ${jobId} terminée : ${overallStatus} (${data.results.length} moteurs)`,
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Erreur inconnue';
      this.logger.error(`Analyse ${jobId} échouée : ${message}`);
      await this.jobRepository.update(jobId, {
        status: 'failed',
        errorMessage: message,
        completedAt: new Date(),
      });
      throw error;
    }
  }

  private computeOverallStatus(statuses: string[]): string {
    if (statuses.length === 0) {
      return 'failed';
    }
    if (statuses.every((s) => s === 'completed')) {
      return 'completed';
    }
    if (statuses.every((s) => s === 'not_accessible' || s === 'skipped')) {
      return 'access_limited';
    }
    if (statuses.some((s) => s === 'completed')) {
      return 'partial';
    }
    return 'failed';
  }

  private buildSummary(
    results: EngineResultPayload[],
    overall: string,
  ): string {
    const parts = results.map(
      (r) =>
        `${r.engine}: ${r.status}${r.confidence !== null ? ` (confiance ${Math.round(r.confidence * 100)}%)` : ''}`,
    );
    return `Statut global : ${overall}. Moteurs — ${parts.join(' ; ')}.`;
  }
}
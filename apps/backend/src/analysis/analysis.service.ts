import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { Video } from './entities/video.entity';
import { AnalysisJob } from './entities/analysis-job.entity';
import { UrlValidationService } from '../url-validation/url-validation.service';

export interface CreateAnalysisInput {
  url: string;
  userId?: string | null;
  engines?: string[];
}

@Injectable()
export class AnalysisService {
  constructor(
    @InjectRepository(Video)
    private readonly videoRepository: Repository<Video>,
    @InjectRepository(AnalysisJob)
    private readonly jobRepository: Repository<AnalysisJob>,
    @InjectQueue('analysis')
    private readonly analysisQueue: Queue,
    private readonly urlValidationService: UrlValidationService,
  ) {}

  /**
   * Crée une analyse à partir d'une URL.
   * Valide l'URL, vérifie la sécurité SSRF, crée la vidéo et le job.
   */
  async createAnalysis(input: CreateAnalysisInput) {
    const normalized = this.urlValidationService.normalize(input.url);
    if (!normalized) {
      throw new NotFoundException('URL invalide ou non supportée');
    }

    const isSafe = await this.urlValidationService.isSafeUrl(input.url);
    if (!isSafe) {
      throw new NotFoundException('URL non autorisée');
    }

    // Réutiliser une vidéo existante si l'URL canonique est identique
    let video = await this.videoRepository.findOne({
      where: { canonicalUrl: normalized.normalized },
    });

    if (!video) {
      video = this.videoRepository.create({
        canonicalUrl: normalized.normalized,
        platform: normalized.platform ?? 'unknown',
        externalId: null,
        title: null,
        description: null,
        authorName: null,
        authorUrl: null,
        publishedAt: null,
        durationSeconds: null,
        thumbnailUrl: null,
        metadataJson: null,
      });
      video = await this.videoRepository.save(video);
    }

    const job = this.jobRepository.create({
      userId: input.userId ?? null,
      videoId: video.id,
      status: 'queued',
      priority: 0,
      requestedEngines: input.engines ?? null,
    });
    const savedJob = await this.jobRepository.save(job);

    // Pousser le job dans la file BullMQ
    await this.analysisQueue.add(
      'analyze',
      {
        jobId: savedJob.id,
        videoId: video.id,
        url: normalized.normalized,
        platform: normalized.platform,
        engines: input.engines ?? null,
      },
      { jobId: savedJob.id },
    );

    return {
      jobId: savedJob.id,
      videoId: video.id,
      status: savedJob.status,
      platform: normalized.platform,
      supported: normalized.platform !== null,
    };
  }

  async getJob(jobId: string) {
    const job = await this.jobRepository.findOne({ where: { id: jobId } });
    if (!job) {
      throw new NotFoundException('Analyse introuvable');
    }
    return job;
  }

  async listJobs(userId?: string) {
    const where = userId ? { userId } : {};
    return this.jobRepository.find({
      where,
      order: { createdAt: 'DESC' },
      take: 50,
    });
  }
}
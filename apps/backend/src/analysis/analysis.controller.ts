import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createHash } from 'node:crypto';
import { AnalysisService } from './analysis.service';
import { AnalysisJob } from './entities/analysis-job.entity';
import { AnalysisResult } from './entities/analysis-result.entity';
import { Report } from './entities/report.entity';
import { Certificate } from './entities/certificate.entity';
import { Dispute } from './entities/dispute.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AuthenticatedRequest } from '../auth/jwt-auth.guard';

class CreateAnalysisDto {
  @IsString()
  @IsUrl({ require_protocol: true })
  url!: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  engines?: string[];
}

class CreateDisputeDto {
  @IsString()
  @MaxLength(5000)
  reason!: string;
}

@ApiTags('analysis')
@Controller('analysis')
export class AnalysisController {
  constructor(
    private readonly analysisService: AnalysisService,
    @InjectRepository(AnalysisJob)
    private readonly jobRepository: Repository<AnalysisJob>,
    @InjectRepository(AnalysisResult)
    private readonly resultRepository: Repository<AnalysisResult>,
    @InjectRepository(Report)
    private readonly reportRepository: Repository<Report>,
    @InjectRepository(Certificate)
    private readonly certificateRepository: Repository<Certificate>,
    @InjectRepository(Dispute)
    private readonly disputeRepository: Repository<Dispute>,
  ) {}

  @Post()
  @ApiOperation({ summary: "Créer une analyse à partir d'une URL" })
  create(@Body() dto: CreateAnalysisDto) {
    return this.analysisService.createAnalysis({
      url: dto.url,
      engines: dto.engines,
    });
  }

  @Get()
  @ApiOperation({ summary: 'Lister les analyses (historique)' })
  list(@Query('userId') userId?: string) {
    return this.analysisService.listJobs(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une analyse par ID' })
  get(@Param('id') id: string) {
    return this.analysisService.getJob(id);
  }

  @Get(':id/results')
  @ApiOperation({ summary: 'Résultats détaillés des moteurs pour une analyse' })
  async results(@Param('id') id: string) {
    await this.analysisService.getJob(id); // 404 si introuvable
    return this.resultRepository.find({
      where: { jobId: id },
      relations: { engine: true },
    });
  }

  @Get(':id/report')
  @ApiOperation({ summary: 'Rapport détaillé d’une analyse' })
  async report(@Param('id') id: string) {
    await this.analysisService.getJob(id);
    const report = await this.reportRepository.findOne({
      where: { jobId: id },
      relations: { video: true },
    });
    if (!report) {
      throw new NotFoundException(
        "Le rapport n'est pas encore disponible (analyse en cours)",
      );
    }
    return report;
  }

  @Post(':id/certificate')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Générer un certificat technique pour une analyse terminée' })
  async generateCertificate(
    @Param('id') id: string,
    @Request() req: AuthenticatedRequest,
  ) {
    // Vérifier que le job existe et est terminé
    const job = await this.analysisService.getJob(id);
    if (job.status !== 'completed' && job.status !== 'access_limited') {
      throw new NotFoundException(
        "Le certificat ne peut être généré que pour une analyse terminée",
      );
    }

    // Vérifier qu'un rapport existe
    const report = await this.reportRepository.findOne({
      where: { jobId: id },
    });
    if (!report) {
      throw new NotFoundException('Rapport introuvable pour cette analyse');
    }

    // Certificat déjà émis ?
    const existing = await this.certificateRepository.findOne({
      where: { reportId: report.id },
    });
    if (existing) {
      return existing;
    }

    // Empreinte SHA-256 du rapport (traçabilité et intégrité)
    const certificateHash = createHash('sha256')
      .update(
        JSON.stringify({
          reportId: report.id,
          videoId: report.videoId,
          overallStatus: report.overallStatus,
          issuedAt: new Date().toISOString(),
        }),
      )
      .digest('hex');

    const certificate = this.certificateRepository.create({
      reportId: report.id,
      videoId: report.videoId,
      certificateHash,
      status: 'valid',
      issuedAt: new Date(),
      certificateJson: {
        reportId: report.id,
        jobId: id,
        overallStatus: report.overallStatus,
        summary: report.summary,
        generatedBy: req.user.id,
        note: "Certificat technique portant sur une vidéo précise. Il ne constitue ni une garantie de vérité, ni une certification d'identité.",
      },
    });
    return this.certificateRepository.save(certificate);
  }

  @Get('certificates/:hash')
  @ApiOperation({ summary: 'Vérifier un certificat par son empreinte SHA-256' })
  async verifyCertificate(@Param('hash') hash: string) {
    const certificate = await this.certificateRepository.findOne({
      where: { certificateHash: hash },
      relations: { video: true, report: true },
    });
    if (!certificate) {
      throw new NotFoundException('Certificat introuvable ou invalide');
    }
    return {
      valid: certificate.status === 'valid',
      certificate,
    };
  }

  @Post(':id/dispute')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Contester le résultat d’une analyse' })
  async createDispute(
    @Param('id') id: string,
    @Body() dto: CreateDisputeDto,
    @Request() req: AuthenticatedRequest,
  ) {
    await this.analysisService.getJob(id);
    const report = await this.reportRepository.findOne({
      where: { jobId: id },
    });
    if (!report) {
      throw new NotFoundException(
        "Impossible de contester : le rapport n'existe pas encore",
      );
    }

    const dispute = this.disputeRepository.create({
      reportId: report.id,
      userId: req.user.id,
      reason: dto.reason,
      status: 'open',
    });
    return this.disputeRepository.save(dispute);
  }

  @Get(':id/disputes')
  @ApiOperation({ summary: 'Lister les contestations d’une analyse' })
  async listDisputes(@Param('id') id: string) {
    await this.analysisService.getJob(id);
    const report = await this.reportRepository.findOne({
      where: { jobId: id },
    });
    if (!report) {
      return [];
    }
    return this.disputeRepository.find({
      where: { reportId: report.id },
      order: { createdAt: 'DESC' },
    });
  }
}
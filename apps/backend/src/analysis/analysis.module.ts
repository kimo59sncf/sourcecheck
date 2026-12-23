import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { AnalysisService } from './analysis.service';
import { AnalysisController } from './analysis.controller';
import { AnalysisProcessor } from './analysis.processor';
import { Video } from './entities/video.entity';
import { AnalysisJob } from './entities/analysis-job.entity';
import { AnalysisEngine } from './entities/analysis-engine.entity';
import { AnalysisResult } from './entities/analysis-result.entity';
import { Report } from './entities/report.entity';
import { Certificate } from './entities/certificate.entity';
import { Dispute } from './entities/dispute.entity';
import { UrlValidationModule } from '../url-validation/url-validation.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Video,
      AnalysisJob,
      AnalysisEngine,
      AnalysisResult,
      Report,
      Certificate,
      Dispute,
    ]),
    BullModule.registerQueue({ name: 'analysis' }),
    UrlValidationModule,
    AuthModule,
  ],
  controllers: [AnalysisController],
  providers: [AnalysisService, AnalysisProcessor],
  exports: [AnalysisService],
})
export class AnalysisModule {}
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BullModule } from '@nestjs/bullmq';
import { AnalysisService } from './analysis.service';
import { AnalysisController } from './analysis.controller';
import { Video } from './entities/video.entity';
import { AnalysisJob } from './entities/analysis-job.entity';
import { UrlValidationModule } from '../url-validation/url-validation.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Video, AnalysisJob]),
    BullModule.registerQueue({ name: 'analysis' }),
    UrlValidationModule,
  ],
  controllers: [AnalysisController],
  providers: [AnalysisService],
  exports: [AnalysisService],
})
export class AnalysisModule {}
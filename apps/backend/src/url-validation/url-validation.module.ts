import { Module } from '@nestjs/common';
import { UrlValidationService } from './url-validation.service';
import { UrlValidationController } from './url-validation.controller';

@Module({
  controllers: [UrlValidationController],
  providers: [UrlValidationService],
  exports: [UrlValidationService],
})
export class UrlValidationModule {}
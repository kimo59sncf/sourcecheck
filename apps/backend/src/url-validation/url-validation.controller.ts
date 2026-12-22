import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { IsString, IsUrl } from 'class-validator';
import { UrlValidationService } from './url-validation.service';

class ValidateUrlDto {
  @IsString()
  @IsUrl({ require_protocol: true })
  url!: string;
}

@ApiTags('url-validation')
@Controller('url-validation')
export class UrlValidationController {
  constructor(private readonly urlValidationService: UrlValidationService) {}

  @Post('validate')
  @ApiOperation({ summary: 'Valider et normaliser une URL de vidéo' })
  async validate(@Body() dto: ValidateUrlDto) {
    const normalized = this.urlValidationService.normalize(dto.url);
    if (!normalized) {
      return {
        valid: false,
        reason: 'invalid_url',
      };
    }

    const isSafe = await this.urlValidationService.isSafeUrl(dto.url);

    return {
      valid: true,
      safe: isSafe,
      platform: normalized.platform,
      supported: normalized.platform !== null,
      normalized: normalized.normalized,
      hostname: normalized.hostname,
    };
  }
}
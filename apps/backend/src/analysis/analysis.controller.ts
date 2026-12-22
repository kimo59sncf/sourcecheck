import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString, IsUrl } from 'class-validator';
import { AnalysisService } from './analysis.service';

class CreateAnalysisDto {
  @IsString()
  @IsUrl({ require_protocol: true })
  url!: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  engines?: string[];
}

@ApiTags('analysis')
@Controller('analysis')
export class AnalysisController {
  constructor(private readonly analysisService: AnalysisService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une analyse à partir d\'une URL' })
  create(@Body() dto: CreateAnalysisDto) {
    return this.analysisService.createAnalysis({
      url: dto.url,
      engines: dto.engines,
    });
  }

  @Get()
  @ApiOperation({ summary: 'Lister les analyses' })
  list(@Query('userId') userId?: string) {
    return this.analysisService.listJobs(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une analyse par ID' })
  get(@Param('id') id: string) {
    return this.analysisService.getJob(id);
  }
}
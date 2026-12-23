import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AnalysisJob } from './analysis-job.entity';
import { AnalysisEngine } from './analysis-engine.entity';

@Entity('analysis_results')
@Index('idx_analysis_results_job', ['jobId'])
@Index('idx_analysis_results_engine', ['engineId'])
export class AnalysisResult {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'job_id', type: 'uuid' })
  jobId!: string;

  @ManyToOne(() => AnalysisJob, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'job_id' })
  job!: AnalysisJob;

  @Column({ name: 'engine_id', type: 'uuid' })
  engineId!: string;

  @ManyToOne(() => AnalysisEngine, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'engine_id' })
  engine!: AnalysisEngine;

  @Column({ name: 'model_version_id', type: 'uuid', nullable: true })
  modelVersionId!: string | null;

  @Column({ type: 'varchar', length: 30, default: 'completed' })
  status!: string;

  @Column({ type: 'numeric', precision: 5, scale: 4, nullable: true })
  confidence!: number | null;

  @Column({ type: 'jsonb', nullable: true })
  findings!: Record<string, unknown> | null;

  @Column({ type: 'text', nullable: true })
  method!: string | null;

  @Column({ type: 'text', nullable: true })
  limitations!: string | null;

  @Column({ type: 'jsonb', nullable: true })
  sources!: unknown[] | null;

  @Column({ name: 'error_message', type: 'text', nullable: true })
  errorMessage!: string | null;

  @Column({ name: 'duration_ms', type: 'integer', nullable: true })
  durationMs!: number | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
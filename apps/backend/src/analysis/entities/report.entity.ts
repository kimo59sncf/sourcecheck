import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AnalysisJob } from './analysis-job.entity';
import { Video } from './video.entity';

@Entity('reports')
@Index('idx_reports_video', ['videoId'])
export class Report {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'job_id', type: 'uuid', unique: true })
  jobId!: string;

  @ManyToOne(() => AnalysisJob, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'job_id' })
  job!: AnalysisJob;

  @Column({ name: 'video_id', type: 'uuid' })
  videoId!: string;

  @ManyToOne(() => Video, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'video_id' })
  video!: Video;

  @Column({ type: 'text', nullable: true })
  summary!: string | null;

  @Column({ name: 'overall_status', type: 'varchar', length: 30 })
  overallStatus!: string;

  @Column({ name: 'report_json', type: 'jsonb', nullable: true })
  reportJson!: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
import { Column, CreateDateColumn, DeleteDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'tasks' })
@Index(['title'], { unique: false })
export class TaskEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 160 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ type: 'varchar', length: 20, default: 'Medium' })
  priority!: string;

  @Column({ type: 'varchar', length: 20, default: 'Pending' })
  status!: string;

  @Column({ type: 'int', nullable: true })
  estimatedHours!: number | null;

  @Column({ type: 'int', nullable: true })
  actualHours!: number | null;

  @Column({ type: 'timestamptz', nullable: true })
  dueDate!: Date | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  assignedTo!: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  assignedBy!: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  projectName!: string | null;

  @Column({ type: 'simple-array', nullable: true })
  labels!: string[] | null;

  @Column({ type: 'simple-array', nullable: true })
  attachments!: string[] | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deletedAt!: Date | null;
}

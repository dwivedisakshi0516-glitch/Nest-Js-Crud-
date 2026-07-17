import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'projects' })
@Index(['name'], { unique: true })
export class ProjectEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  deadline!: Date | null;

  @Column({ type: 'varchar', length: 20, default: 'Medium' })
  priority!: string;

  @Column({ type: 'varchar', length: 20, default: 'Planning' })
  status!: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  createdBy!: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true })
  teamName!: string | null;

  @Column({ type: 'int', default: 0 })
  progress!: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}

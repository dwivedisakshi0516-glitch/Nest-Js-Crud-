import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class TaskResponseDto {
  @ApiProperty()
  @Expose()
  id!: string;

  @ApiProperty()
  @Expose()
  title!: string;

  @ApiProperty({ nullable: true })
  @Expose()
  description!: string | null;

  @ApiProperty()
  @Expose()
  priority!: string;

  @ApiProperty()
  @Expose()
  status!: string;

  @ApiProperty({ nullable: true })
  @Expose()
  estimatedHours!: number | null;

  @ApiProperty({ nullable: true })
  @Expose()
  actualHours!: number | null;

  @ApiProperty({ nullable: true })
  @Expose()
  @Type(() => Date)
  dueDate!: Date | null;

  @ApiProperty({ nullable: true })
  @Expose()
  assignedTo!: string | null;

  @ApiProperty({ nullable: true })
  @Expose()
  assignedBy!: string | null;

  @ApiProperty({ nullable: true })
  @Expose()
  projectName!: string | null;

  @ApiProperty({ isArray: true })
  @Expose()
  labels!: string[];

  @ApiProperty({ isArray: true })
  @Expose()
  attachments!: string[];

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  createdAt!: Date;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  updatedAt!: Date;
}

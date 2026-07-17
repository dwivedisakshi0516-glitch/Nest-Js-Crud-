import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Length, MaxLength, Min } from 'class-validator';

export const TASK_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'] as const;
export const TASK_STATUSES = ['Pending', 'In Progress', 'Review', 'Blocked', 'Completed', 'Cancelled'] as const;

export class CreateTaskDto {
  @ApiProperty({ example: 'Review onboarding flow', minLength: 2, maxLength: 160 })
  @IsString()
  @Length(2, 160)
  title!: string;

  @ApiPropertyOptional({ example: 'Check the latest UI and validation flow.' })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  description?: string;

  @ApiPropertyOptional({ enum: TASK_PRIORITIES, example: 'High' })
  @IsOptional()
  @IsIn(TASK_PRIORITIES)
  priority?: (typeof TASK_PRIORITIES)[number];

  @ApiPropertyOptional({ enum: TASK_STATUSES, example: 'Pending' })
  @IsOptional()
  @IsIn(TASK_STATUSES)
  status?: (typeof TASK_STATUSES)[number];

  @ApiPropertyOptional({ example: 4 })
  @IsOptional()
  @IsInt()
  @Min(0)
  estimatedHours?: number;

  @ApiPropertyOptional({ example: 2 })
  @IsOptional()
  @IsInt()
  @Min(0)
  actualHours?: number;

  @ApiPropertyOptional({ example: '2026-08-10' })
  @IsOptional()
  @Transform(({ value }) => (value ? new Date(value) : undefined))
  dueDate?: Date;

  @ApiPropertyOptional({ example: 'Ava Patel' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  assignedTo?: string;

  @ApiPropertyOptional({ example: 'Sarah Lee' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  assignedBy?: string;

  @ApiPropertyOptional({ example: 'TaskNest Core' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  projectName?: string;

  @ApiPropertyOptional({ example: 'ui,auth,urgent' })
  @IsOptional()
  @IsString()
  labels?: string;

  @ApiPropertyOptional({ example: 'spec.pdf,screenshot.png' })
  @IsOptional()
  @IsString()
  attachments?: string;
}

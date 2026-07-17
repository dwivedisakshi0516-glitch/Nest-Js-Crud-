import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export const PROJECT_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'] as const;
export const PROJECT_STATUSES = ['Planning', 'Active', 'On Hold', 'Completed', 'Archived'] as const;

export class CreateProjectDto {
  @ApiProperty({ example: 'TaskNest Core', minLength: 2, maxLength: 120 })
  @IsString()
  @Length(2, 120)
  name!: string;

  @ApiPropertyOptional({ example: 'Core TaskNest operations and dashboard flows.' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional({ example: '2026-08-10' })
  @IsOptional()
  @Transform(({ value }) => (value ? new Date(value) : undefined))
  deadline?: Date;

  @ApiPropertyOptional({ enum: PROJECT_PRIORITIES, example: 'Medium' })
  @IsOptional()
  @IsIn(PROJECT_PRIORITIES)
  priority?: (typeof PROJECT_PRIORITIES)[number];

  @ApiPropertyOptional({ enum: PROJECT_STATUSES, example: 'Planning' })
  @IsOptional()
  @IsIn(PROJECT_STATUSES)
  status?: (typeof PROJECT_STATUSES)[number];

  @ApiPropertyOptional({ example: 'Sarah Lee' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  createdBy?: string;

  @ApiPropertyOptional({ example: 'Platform Team' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  teamName?: string;
}

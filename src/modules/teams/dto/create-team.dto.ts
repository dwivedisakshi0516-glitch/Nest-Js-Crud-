import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Length, MaxLength, Min } from 'class-validator';

export const TEAM_STATUSES = ['Healthy', 'Busy', 'Stable', 'Archived'] as const;

export class CreateTeamDto {
  @ApiProperty({ example: 'Platform Team', minLength: 2, maxLength: 120 })
  @IsString()
  @Length(2, 120)
  teamName!: string;

  @ApiPropertyOptional({ example: 'Maintains core backend infrastructure.' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional({ example: 'Sarah Lee' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  managerName?: string;

  @ApiPropertyOptional({ example: 8 })
  @IsOptional()
  @IsInt()
  @Min(0)
  memberCount?: number;

  @ApiPropertyOptional({ enum: TEAM_STATUSES, example: 'Healthy' })
  @IsOptional()
  @IsString()
  status?: (typeof TEAM_STATUSES)[number];
}

import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString } from 'class-validator';

import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import { normalizeSearchInput } from '../../../common/constants/validation.constants';
import { PROJECT_PRIORITIES, PROJECT_STATUSES } from './create-project.dto';

export class ProjectQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: 'tasknest' })
  @Transform(({ value }) => normalizeSearchInput(value))
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ enum: PROJECT_PRIORITIES })
  @IsOptional()
  @IsIn(PROJECT_PRIORITIES)
  priority?: (typeof PROJECT_PRIORITIES)[number];

  @ApiPropertyOptional({ enum: PROJECT_STATUSES })
  @IsOptional()
  @IsIn(PROJECT_STATUSES)
  status?: (typeof PROJECT_STATUSES)[number];

  @ApiPropertyOptional({ example: 'createdAt' })
  @IsOptional()
  @IsString()
  sort?: string;

  @ApiPropertyOptional({ example: 'DESC', enum: ['ASC', 'DESC'] })
  @IsOptional()
  @Transform(({ value }) => (value ? String(value).toUpperCase() : 'DESC'))
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'DESC';
}

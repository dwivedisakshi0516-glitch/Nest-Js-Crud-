import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional, IsString } from 'class-validator';

import { PaginationQueryDto } from '../../../common/dto/pagination-query.dto';
import {
  normalizeSearchInput,
  USER_SORT_FIELDS,
} from '../../../common/constants/validation.constants';

export class UserQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({
    description: 'Search term applied to first name, last name, email, and phone.',
    example: 'john',
  })
  @Transform(({ value }) => normalizeSearchInput(value))
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Field used for sorting.',
    example: 'createdAt',
    enum: USER_SORT_FIELDS,
  })
  @IsOptional()
  @IsString()
  @IsIn(USER_SORT_FIELDS)
  sort?: string;

  @ApiPropertyOptional({
    description: 'Sort direction.',
    example: 'DESC',
    enum: ['ASC', 'DESC'],
  })
  @IsOptional()
  @Transform(({ value }) => (value ? String(value).toUpperCase() : 'DESC'))
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'DESC';

  @ApiPropertyOptional({
    description: 'Filter by active status.',
    example: true,
  })
  @IsOptional()
  @Transform(({ value }) =>
    value === undefined ? undefined : value === 'true' || value === true || value === '1' || value === 1,
  )
  @IsBoolean()
  isActive?: boolean;
}

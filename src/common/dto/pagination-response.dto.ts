import { ApiProperty } from '@nestjs/swagger';

export class PaginationMetaDto {
  @ApiProperty({ example: 1 })
  page!: number;

  @ApiProperty({ example: 10 })
  limit!: number;

  @ApiProperty({ example: 100 })
  total!: number;

  @ApiProperty({ example: 10 })
  totalPages!: number;
}

export class PaginatedResponseDto<T> {
  @ApiProperty({
    description: 'List of paginated items.',
    isArray: true,
  })
  items!: T[];

  @ApiProperty({
    description: 'Pagination metadata.',
    type: PaginationMetaDto,
  })
  meta!: PaginationMetaDto;
}

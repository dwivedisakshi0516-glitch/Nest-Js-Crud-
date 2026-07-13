import { PaginationMetaDto } from '../dto/pagination-response.dto';

export function buildPaginationMeta(page: number, limit: number, total: number): PaginationMetaDto {
  return {
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

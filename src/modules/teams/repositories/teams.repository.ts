import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { buildPaginationMeta } from '../../../common/utils/pagination.util';
import { TeamQueryDto } from '../dto/team-query.dto';
import { TeamEntity } from '../entities/team.entity';

const TEAM_SORT_FIELDS = new Set(['id', 'teamName', 'managerName', 'memberCount', 'status', 'createdAt', 'updatedAt']);

@Injectable()
export class TeamsRepository {
  private readonly repository: Repository<TeamEntity>;

  constructor(@InjectDataSource() dataSource: DataSource) {
    this.repository = dataSource.getRepository(TeamEntity);
  }

  findByName(teamName: string): Promise<TeamEntity | null> {
    return this.repository.createQueryBuilder('team').where('LOWER(team.teamName) = LOWER(:teamName)', { teamName }).getOne();
  }

  findById(id: string): Promise<TeamEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  save(entity: Partial<TeamEntity>): Promise<TeamEntity> {
    return this.repository.save(this.repository.create(entity));
  }

  async update(id: string, entity: Partial<TeamEntity>): Promise<TeamEntity> {
    await this.repository.update(id, entity);
    const updated = await this.findById(id);
    if (!updated) throw new Error(`Team ${id} not found after update`);
    return updated;
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id).then(() => undefined);
  }

  async findPaginated(query: TeamQueryDto): Promise<{ items: TeamEntity[]; meta: ReturnType<typeof buildPaginationMeta> }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const offset = (page - 1) * limit;
    const sortField = TEAM_SORT_FIELDS.has(query.sort ?? '') ? (query.sort as keyof TeamEntity) : 'createdAt';
    const order = query.order ?? 'DESC';

    const qb = this.repository.createQueryBuilder('team');
    if (query.search) {
      qb.andWhere('(team.teamName ILIKE :search OR team.description ILIKE :search OR team.managerName ILIKE :search)', {
        search: `%${query.search}%`,
      });
    }
    if (query.status) qb.andWhere('team.status = :status', { status: query.status });

    const [items, total] = await qb.orderBy(`team.${String(sortField)}`, order).skip(offset).take(limit).getManyAndCount();
    return { items, meta: buildPaginationMeta(page, limit, total) };
  }
}

import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { buildPaginationMeta } from '../../../common/utils/pagination.util';
import { ProjectQueryDto } from '../dto/project-query.dto';
import { ProjectEntity } from '../entities/project.entity';

const PROJECT_SORT_FIELDS = new Set(['id', 'name', 'priority', 'status', 'deadline', 'createdAt', 'updatedAt']);

@Injectable()
export class ProjectsRepository {
  private readonly repository: Repository<ProjectEntity>;

  constructor(@InjectDataSource() dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProjectEntity);
  }

  findByName(name: string): Promise<ProjectEntity | null> {
    return this.repository.createQueryBuilder('project').where('LOWER(project.name) = LOWER(:name)', { name }).getOne();
  }

  findById(id: string): Promise<ProjectEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  save(entity: Partial<ProjectEntity>): Promise<ProjectEntity> {
    return this.repository.save(this.repository.create(entity));
  }

  async update(id: string, entity: Partial<ProjectEntity>): Promise<ProjectEntity> {
    await this.repository.update(id, entity);
    const updated = await this.findById(id);
    if (!updated) throw new Error(`Project ${id} not found after update`);
    return updated;
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id).then(() => undefined);
  }

  async findPaginated(query: ProjectQueryDto): Promise<{ items: ProjectEntity[]; meta: ReturnType<typeof buildPaginationMeta> }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const offset = (page - 1) * limit;
    const sortField = PROJECT_SORT_FIELDS.has(query.sort ?? '') ? (query.sort as keyof ProjectEntity) : 'createdAt';
    const order = query.order ?? 'DESC';

    const qb = this.repository.createQueryBuilder('project');
    if (query.search) {
      qb.andWhere('(project.name ILIKE :search OR project.description ILIKE :search OR project.teamName ILIKE :search)', {
        search: `%${query.search}%`,
      });
    }
    if (query.priority) qb.andWhere('project.priority = :priority', { priority: query.priority });
    if (query.status) qb.andWhere('project.status = :status', { status: query.status });

    const [items, total] = await qb.orderBy(`project.${String(sortField)}`, order).skip(offset).take(limit).getManyAndCount();
    return { items, meta: buildPaginationMeta(page, limit, total) };
  }
}

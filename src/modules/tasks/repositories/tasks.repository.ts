import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { buildPaginationMeta } from '../../../common/utils/pagination.util';
import { TaskQueryDto } from '../dto/task-query.dto';
import { TaskEntity } from '../entities/task.entity';

const TASK_SORT_FIELDS = new Set(['id', 'title', 'priority', 'status', 'dueDate', 'createdAt', 'updatedAt']);

@Injectable()
export class TasksRepository {
  private readonly repository: Repository<TaskEntity>;

  constructor(@InjectDataSource() dataSource: DataSource) {
    this.repository = dataSource.getRepository(TaskEntity);
  }

  findById(id: string): Promise<TaskEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  save(entity: Partial<TaskEntity>): Promise<TaskEntity> {
    return this.repository.save(this.repository.create(entity));
  }

  async update(id: string, entity: Partial<TaskEntity>): Promise<TaskEntity> {
    await this.repository.update(id, entity);
    const updated = await this.findById(id);
    if (!updated) throw new Error(`Task ${id} not found after update`);
    return updated;
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id).then(() => undefined);
  }

  async findPaginated(query: TaskQueryDto): Promise<{ items: TaskEntity[]; meta: ReturnType<typeof buildPaginationMeta> }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const offset = (page - 1) * limit;
    const sortField = TASK_SORT_FIELDS.has(query.sort ?? '') ? (query.sort as keyof TaskEntity) : 'createdAt';
    const order = query.order ?? 'DESC';

    const qb = this.repository.createQueryBuilder('task').withDeleted();
    if (query.search) {
      qb.andWhere('(task.title ILIKE :search OR task.description ILIKE :search OR task.projectName ILIKE :search OR task.assignedTo ILIKE :search)', {
        search: `%${query.search}%`,
      });
    }
    if (query.priority) qb.andWhere('task.priority = :priority', { priority: query.priority });
    if (query.status) qb.andWhere('task.status = :status', { status: query.status });
    if (query.projectName) qb.andWhere('task.projectName ILIKE :projectName', { projectName: `%${query.projectName}%` });
    if (query.assignedTo) qb.andWhere('task.assignedTo ILIKE :assignedTo', { assignedTo: `%${query.assignedTo}%` });

    const [items, total] = await qb.orderBy(`task.${String(sortField)}`, order).skip(offset).take(limit).getManyAndCount();
    return { items, meta: buildPaginationMeta(page, limit, total) };
  }
}

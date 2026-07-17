import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { USER_SORT_FIELDS } from '../../../common/constants/validation.constants';
import { buildPaginationMeta } from '../../../common/utils/pagination.util';
import { UserEntity } from '../entities/user.entity';
import { UserQueryDto } from '../dto/user-query.dto';
import { UsersRepositoryInterface } from '../interfaces/users-repository.interface';

const ALLOWED_SORT_FIELDS = new Set<string>(USER_SORT_FIELDS);

@Injectable()
export class UsersRepository implements UsersRepositoryInterface {
  private readonly repository: Repository<UserEntity>;

  constructor(@InjectDataSource() dataSource: DataSource) {
    this.repository = dataSource.getRepository(UserEntity);
  }

  findByEmail(email: string): Promise<UserEntity | null> {
    return this.repository
      .createQueryBuilder('user')
      .where('LOWER(user.email) = LOWER(:email)', { email })
      .getOne();
  }

  findById(id: string): Promise<UserEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  save(entity: Partial<UserEntity>): Promise<UserEntity> {
    return this.repository.save(this.repository.create(entity));
  }

  async update(id: string, entity: Partial<UserEntity>): Promise<UserEntity> {
    await this.repository.update(id, entity);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`User ${id} not found after update`);
    }

    return updated;
  }

  delete(id: string): Promise<void> {
    return this.repository.delete(id).then(() => undefined);
  }

  async findPaginated(query: UserQueryDto): Promise<{
    items: UserEntity[];
    meta: ReturnType<typeof buildPaginationMeta>;
  }> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const offset = (page - 1) * limit;
    const sortField = ALLOWED_SORT_FIELDS.has(query.sort ?? '')
      ? (query.sort as keyof UserEntity)
      : 'createdAt';
    const order = query.order ?? 'DESC';

    const qb = this.repository.createQueryBuilder('user');

    if (query.search) {
      qb.andWhere(
        `(
          user.firstName ILIKE :search
          OR user.lastName ILIKE :search
          OR user.email ILIKE :search
          OR user.phone ILIKE :search
          OR user.alternatePhone ILIKE :search
          OR user.addressCity ILIKE :search
          OR user.addressState ILIKE :search
          OR user.addressCountry ILIKE :search
        )`,
        { search: `%${query.search}%` },
      );
    }

    if (typeof query.isActive === 'boolean') {
      qb.andWhere('user.isActive = :isActive', { isActive: query.isActive });
    }

    const [items, total] = await qb
      .orderBy(`user.${String(sortField)}`, order)
      .skip(offset)
      .take(limit)
      .getManyAndCount();

    return {
      items,
      meta: buildPaginationMeta(page, limit, total),
    };
  }

  async existsByEmail(email: string): Promise<boolean> {
    const count = await this.repository
      .createQueryBuilder('user')
      .where('LOWER(user.email) = LOWER(:email)', { email })
      .getCount();

    return count > 0;
  }
}

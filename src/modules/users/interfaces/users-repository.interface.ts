import { UserEntity } from '../entities/user.entity';
import { UserQueryDto } from '../dto/user-query.dto';

export interface UsersRepositoryInterface {
  findByEmail(email: string): Promise<UserEntity | null>;
  findById(id: string): Promise<UserEntity | null>;
  save(entity: Partial<UserEntity>): Promise<UserEntity>;
  update(id: string, entity: Partial<UserEntity>): Promise<UserEntity>;
  delete(id: string): Promise<void>;
  findPaginated(query: UserQueryDto): Promise<{
    items: UserEntity[];
    meta: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }>;
  existsByEmail(email: string): Promise<boolean>;
}

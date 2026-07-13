import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { PaginatedResponseDto } from '../../../common/dto/pagination-response.dto';
import { CacheService } from '../../../shared/cache/cache.service';
import { UserEntity } from '../entities/user.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserQueryDto } from '../dto/user-query.dto';
import { UserResponseDto } from '../dto/user-response.dto';
import { UsersRepository } from '../repositories/users.repository';

@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly cacheService: CacheService,
  ) {}

  async create(dto: CreateUserDto): Promise<ApiResponseDto<UserResponseDto>> {
    await this.assertEmailIsUnique(dto.email);

    const user = await this.usersRepository.save({
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      phone: dto.phone ?? null,
      isActive: dto.isActive ?? true,
    });

    await this.invalidateCaches();

    return ApiResponseDto.success('User created successfully', this.toResponseDto(user));
  }

  async findAll(query: UserQueryDto): Promise<ApiResponseDto<PaginatedResponseDto<UserResponseDto>>> {
    const cacheKey = this.buildListCacheKey(query);
    const cached = await this.cacheService.get<PaginatedResponseDto<UserResponseDto>>(cacheKey);
    if (cached) {
      return ApiResponseDto.success('Users fetched successfully', cached);
    }

    const result = await this.usersRepository.findPaginated(query);
    const response: PaginatedResponseDto<UserResponseDto> = {
      items: result.items.map((item) => this.toResponseDto(item)),
      meta: result.meta,
    };

    await this.cacheService.set(cacheKey, response);

    return ApiResponseDto.success('Users fetched successfully', response);
  }

  async findOne(id: string): Promise<ApiResponseDto<UserResponseDto>> {
    const cacheKey = this.buildItemCacheKey(id);
    const cached = await this.cacheService.get<UserResponseDto>(cacheKey);
    if (cached) {
      return ApiResponseDto.success('User fetched successfully', cached);
    }

    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    const response = this.toResponseDto(user);
    await this.cacheService.set(cacheKey, response);

    return ApiResponseDto.success('User fetched successfully', response);
  }

  async update(id: string, dto: UpdateUserDto): Promise<ApiResponseDto<UserResponseDto>> {
    const existingUser = await this.usersRepository.findById(id);
    if (!existingUser) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    if (dto.email && dto.email !== existingUser.email) {
      await this.assertEmailIsUnique(dto.email);
    }

    const updatedUser = await this.usersRepository.update(id, {
      firstName: dto.firstName ?? existingUser.firstName,
      lastName: dto.lastName ?? existingUser.lastName,
      email: dto.email ?? existingUser.email,
      phone: dto.phone ?? existingUser.phone,
      isActive: dto.isActive ?? existingUser.isActive,
    });

    await this.invalidateCaches(id);

    return ApiResponseDto.success('User updated successfully', this.toResponseDto(updatedUser));
  }

  async remove(id: string): Promise<ApiResponseDto<null>> {
    const existingUser = await this.usersRepository.findById(id);
    if (!existingUser) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    await this.usersRepository.delete(id);
    await this.invalidateCaches(id);

    return ApiResponseDto.success('User deleted successfully', null);
  }

  private async assertEmailIsUnique(email: string): Promise<void> {
    const existing = await this.usersRepository.findByEmail(email);
    if (existing) {
      throw new ConflictException('Email already exists');
    }
  }

  private async invalidateCaches(id?: string): Promise<void> {
    await Promise.all([
      this.cacheService.clearByPattern('users:list:*'),
      id ? this.cacheService.del(this.buildItemCacheKey(id)) : Promise.resolve(0),
    ]);
  }

  private buildListCacheKey(query: UserQueryDto): string {
    return `users:list:${JSON.stringify(query)}`;
  }

  private buildItemCacheKey(id: string): string {
    return `users:id:${id}`;
  }

  private toResponseDto(user: UserEntity): UserResponseDto {
    return plainToInstance(UserResponseDto, user, {
      excludeExtraneousValues: true,
    });
  }
}

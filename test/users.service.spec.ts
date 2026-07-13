import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';

import { CacheService } from '../src/shared/cache/cache.service';
import { UsersRepository } from '../src/modules/users/repositories/users.repository';
import { UsersService } from '../src/modules/users/services/users.service';

describe('UsersService', () => {
  let service: UsersService;
  const usersRepository = {
    findByEmail: jest.fn(),
    save: jest.fn(),
    findPaginated: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const cacheService = {
    get: jest.fn(),
    set: jest.fn(),
    del: jest.fn(),
    clearByPattern: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: UsersRepository, useValue: usersRepository },
        { provide: CacheService, useValue: cacheService },
      ],
    }).compile();

    service = moduleRef.get(UsersService);
    jest.clearAllMocks();
  });

  it('creates a user', async () => {
    usersRepository.findByEmail.mockResolvedValue(null);
    usersRepository.save.mockResolvedValue({
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      phone: null,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const result = await service.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    });

    expect(result.success).toBe(true);
    expect(usersRepository.save).toHaveBeenCalledTimes(1);
  });

  it('throws on duplicate email', async () => {
    usersRepository.findByEmail.mockResolvedValue({ id: '1' });

    await expect(
      service.create({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('throws on missing user', async () => {
    usersRepository.findById.mockResolvedValue(null);

    await expect(service.findOne('missing')).rejects.toBeInstanceOf(NotFoundException);
  });
});

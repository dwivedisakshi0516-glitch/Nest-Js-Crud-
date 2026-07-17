import { Test } from '@nestjs/testing';
import { getDataSourceToken } from '@nestjs/typeorm';

import { UsersRepository } from '../src/modules/users/repositories/users.repository';

describe('UsersRepository', () => {
  let repository: UsersRepository;

  const repoMock = {
    save: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    exist: jest.fn(),
    create: jest.fn((value) => value),
    createQueryBuilder: jest.fn(),
  };
  const queryBuilderMock = {
    where: jest.fn().mockReturnThis(),
    andWhere: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    skip: jest.fn().mockReturnThis(),
    take: jest.fn().mockReturnThis(),
    getManyAndCount: jest.fn(),
    getOne: jest.fn(),
    getCount: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        UsersRepository,
        {
          provide: getDataSourceToken(),
          useValue: {
            getRepository: jest.fn(() => repoMock),
          },
        },
      ],
    }).compile();

    repository = moduleRef.get(UsersRepository);
    jest.clearAllMocks();
  });

  it('finds a user by email', async () => {
    repoMock.createQueryBuilder.mockReturnValue(queryBuilderMock);
    queryBuilderMock.getOne.mockResolvedValue({ id: '1', email: 'john@example.com' });

    const result = await repository.findByEmail('john@example.com');

    expect(repoMock.createQueryBuilder).toHaveBeenCalledWith('user');
    expect(queryBuilderMock.where).toHaveBeenCalledWith('LOWER(user.email) = LOWER(:email)', {
      email: 'john@example.com',
    });
    expect(result).toMatchObject({ email: 'john@example.com' });
  });

  it('saves a user', async () => {
    repoMock.save.mockResolvedValue({ id: '1', email: 'john@example.com' });

    const result = await repository.save({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    });

    expect(result).toMatchObject({ email: 'john@example.com' });
  });

  it('builds a paginated filtered query', async () => {
    repoMock.createQueryBuilder.mockReturnValue(queryBuilderMock);
    queryBuilderMock.getManyAndCount.mockResolvedValue([
      [{ id: '1', email: 'john@example.com' }],
      1,
    ]);

    const result = await repository.findPaginated({
      page: 2,
      limit: 5,
      search: 'john',
      sort: 'email',
      order: 'ASC',
      isActive: true,
    } as never);

    expect(queryBuilderMock.andWhere).toHaveBeenCalled();
    expect(queryBuilderMock.orderBy).toHaveBeenCalledWith('user.email', 'ASC');
    expect(result.meta).toMatchObject({ page: 2, limit: 5, total: 1, totalPages: 1 });
  });
});

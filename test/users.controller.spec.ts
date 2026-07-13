import { Test } from '@nestjs/testing';

import { JwtAuthGuard } from '../src/modules/auth/jwt-auth.guard';
import { UsersController } from '../src/modules/users/controllers/users.controller';
import { UsersService } from '../src/modules/users/services/users.service';

describe('UsersController', () => {
  let controller: UsersController;
  const usersService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: usersService }],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = moduleRef.get(UsersController);
    jest.clearAllMocks();
  });

  it('delegates create to the service', async () => {
    usersService.create.mockResolvedValue({ success: true });

    await controller.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    });

    expect(usersService.create).toHaveBeenCalledTimes(1);
  });
});

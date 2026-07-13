import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { ApiResponseDto } from '../../../common/dto/api-response.dto';
import { PaginatedResponseDto, PaginationMetaDto } from '../../../common/dto/pagination-response.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserQueryDto } from '../dto/user-query.dto';
import { UserResponseDto } from '../dto/user-response.dto';
import { UsersService } from '../services/users.service';

@ApiTags('Users')
@ApiExtraModels(ApiResponseDto, PaginatedResponseDto, PaginationMetaDto, UserResponseDto)
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a user' })
  @ApiOkResponse({ type: ApiResponseDto })
  create(@Body() dto: CreateUserDto): Promise<ApiResponseDto<UserResponseDto>> {
    return this.usersService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Fetch paginated users' })
  @ApiOkResponse({ type: ApiResponseDto })
  findAll(
    @Query() query: UserQueryDto,
  ): Promise<ApiResponseDto<PaginatedResponseDto<UserResponseDto>>> {
    return this.usersService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Fetch a user by id' })
  @ApiOkResponse({ type: ApiResponseDto })
  findOne(@Param('id') id: string): Promise<ApiResponseDto<UserResponseDto>> {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiOkResponse({ type: ApiResponseDto })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
  ): Promise<ApiResponseDto<UserResponseDto>> {
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a user' })
  @ApiOkResponse({ type: ApiResponseDto })
  remove(@Param('id') id: string): Promise<ApiResponseDto<null>> {
    return this.usersService.remove(id);
  }
}

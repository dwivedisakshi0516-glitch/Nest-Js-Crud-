import { Body, Controller, Post } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { ApiResponseDto } from '../../common/dto/api-response.dto';
import { AuthService } from './auth.service';
import { AuthResponseDto } from './dto/auth-response.dto';
import { LoginDto } from './dto/login.dto';
import { SignupDto } from './dto/signup.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  @ApiOperation({ summary: 'Create an account and return an access token' })
  @ApiOkResponse({ type: ApiResponseDto })
  signup(@Body() dto: SignupDto): Promise<ApiResponseDto<AuthResponseDto>> {
    return this.authService.signup(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login and return an access token' })
  @ApiOkResponse({ type: ApiResponseDto })
  login(@Body() dto: LoginDto): Promise<ApiResponseDto<AuthResponseDto>> {
    return this.authService.login(dto);
  }
}

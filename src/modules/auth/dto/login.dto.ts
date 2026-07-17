import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsString, Length, MaxLength } from 'class-validator';

import { normalizeEmail } from '../../../common/constants/validation.constants';

export class LoginDto {
  @ApiProperty({ example: 'john.doe@example.com' })
  @Transform(({ value }) => normalizeEmail(value))
  @IsEmail()
  @MaxLength(255)
  email!: string;

  @ApiProperty({ example: 'StrongPass123' })
  @IsString()
  @Length(8, 72)
  password!: string;
}

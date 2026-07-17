import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  Length,
  Matches,
} from 'class-validator';

import {
  normalizeEmail,
  normalizePhoneInput,
  PHONE_E164_REGEX,
  STRONG_PASSWORD_REGEX,
} from '../../../common/constants/validation.constants';

export class SignupDto {
  @ApiProperty({ example: 'John', minLength: 2, maxLength: 50 })
  @IsString()
  @Length(2, 50)
  firstName!: string;

  @ApiProperty({ example: 'Doe', minLength: 2, maxLength: 50 })
  @IsString()
  @Length(2, 50)
  lastName!: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  @Transform(({ value }) => normalizeEmail(value))
  @IsEmail()
  @MaxLength(255)
  email!: string;

  @ApiProperty({
    example: 'Str0ng!Pass',
    minLength: 8,
    maxLength: 72,
    description: 'Must include uppercase, lowercase, number, and special character.',
  })
  @IsString()
  @Length(8, 72)
  @Matches(STRONG_PASSWORD_REGEX, {
    message:
      'password must include uppercase and lowercase letters, a number, and a special character',
  })
  password!: string;

  @ApiPropertyOptional({ example: '+1-202-555-0143' })
  @Transform(({ value }) => normalizePhoneInput(value))
  @IsOptional()
  @IsString()
  @Matches(PHONE_E164_REGEX, {
    message: 'phone must include a country code and contain 8 to 15 digits',
  })
  phone?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @Transform(({ value }) =>
    value === undefined ? undefined : value === 'true' || value === true || value === '1' || value === 1,
  )
  @IsBoolean()
  isActive?: boolean;
}

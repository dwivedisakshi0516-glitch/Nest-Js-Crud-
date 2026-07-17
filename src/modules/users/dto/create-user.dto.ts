import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

import {
  normalizeEmail,
  normalizePhoneInput,
  PHONE_E164_REGEX,
} from '../../../common/constants/validation.constants';

export class CreateUserDto {
  @ApiProperty({
    description: 'User first name.',
    example: 'John',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @Length(2, 50)
  firstName!: string;

  @ApiProperty({
    description: 'User last name.',
    example: 'Doe',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @Length(2, 50)
  lastName!: string;

  @ApiProperty({
    description: 'Unique user email address.',
    example: 'john.doe@example.com',
  })
  @Transform(({ value }) => normalizeEmail(value))
  @IsEmail()
  @MaxLength(255)
  email!: string;

  @ApiPropertyOptional({
    description: 'Optional phone number.',
    example: '+1-202-555-0143',
  })
  @Transform(({ value }) => normalizePhoneInput(value))
  @IsOptional()
  @IsString()
  @Length(9, 16)
  @Matches(PHONE_E164_REGEX, {
    message: 'phone must include a country code and contain 8 to 15 digits',
  })
  phone?: string;

  @ApiPropertyOptional({
    description: 'Optional alternate phone number.',
    example: '+1-202-555-0198',
  })
  @Transform(({ value }) => normalizePhoneInput(value))
  @IsOptional()
  @IsString()
  @Length(9, 16)
  @Matches(PHONE_E164_REGEX, {
    message: 'alternatePhone must include a country code and contain 8 to 15 digits',
  })
  alternatePhone?: string;

  @ApiPropertyOptional({
    description: 'Profile picture stored as a data URL.',
    example: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...',
  })
  @IsOptional()
  @IsString()
  profilePicture?: string;

  @ApiPropertyOptional({
    description: 'User city.',
    example: 'New Delhi',
  })
  @IsOptional()
  @IsString()
  @Length(2, 100)
  addressCity?: string;

  @ApiPropertyOptional({
    description: 'User state.',
    example: 'Delhi',
  })
  @IsOptional()
  @IsString()
  @Length(2, 100)
  addressState?: string;

  @ApiPropertyOptional({
    description: 'User country.',
    example: 'India',
  })
  @IsOptional()
  @IsString()
  @Length(2, 100)
  addressCountry?: string;

  @ApiPropertyOptional({
    description: 'Whether the user is active.',
    example: true,
  })
  @IsOptional()
  @Transform(({ value }) =>
    value === undefined ? undefined : value === 'true' || value === true || value === '1' || value === 1,
  )
  @IsBoolean()
  isActive?: boolean;
}

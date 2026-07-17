import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class UserResponseDto {
  @ApiProperty({ example: '9d9aa0f6-4df7-4d8c-8f8b-4e52ca8a3f90' })
  @Expose()
  id!: string;

  @ApiProperty({ example: 'John' })
  @Expose()
  firstName!: string;

  @ApiProperty({ example: 'Doe' })
  @Expose()
  lastName!: string;

  @ApiProperty({ example: 'john.doe@example.com' })
  @Expose()
  email!: string;

  @ApiProperty({ example: '+1-202-555-0143', nullable: true })
  @Expose()
  phone!: string | null;

  @ApiProperty({ example: '+1-202-555-0198', nullable: true })
  @Expose()
  alternatePhone!: string | null;

  @ApiProperty({ example: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...', nullable: true })
  @Expose()
  profilePicture!: string | null;

  @ApiProperty({ example: 'New Delhi', nullable: true })
  @Expose()
  addressCity!: string | null;

  @ApiProperty({ example: 'Delhi', nullable: true })
  @Expose()
  addressState!: string | null;

  @ApiProperty({ example: 'India', nullable: true })
  @Expose()
  addressCountry!: string | null;

  @ApiProperty({ example: true })
  @Expose()
  isActive!: boolean;

  @ApiProperty({ example: '2026-07-13T10:00:00.000Z' })
  @Expose()
  @Type(() => Date)
  createdAt!: Date;

  @ApiProperty({ example: '2026-07-13T10:00:00.000Z' })
  @Expose()
  @Type(() => Date)
  updatedAt!: Date;
}

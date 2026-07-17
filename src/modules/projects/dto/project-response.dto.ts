import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class ProjectResponseDto {
  @ApiProperty()
  @Expose()
  id!: string;

  @ApiProperty()
  @Expose()
  name!: string;

  @ApiProperty({ nullable: true })
  @Expose()
  description!: string | null;

  @ApiProperty({ nullable: true })
  @Expose()
  @Type(() => Date)
  deadline!: Date | null;

  @ApiProperty()
  @Expose()
  priority!: string;

  @ApiProperty()
  @Expose()
  status!: string;

  @ApiProperty({ nullable: true })
  @Expose()
  createdBy!: string | null;

  @ApiProperty({ nullable: true })
  @Expose()
  teamName!: string | null;

  @ApiProperty()
  @Expose()
  progress!: number;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  createdAt!: Date;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  updatedAt!: Date;
}

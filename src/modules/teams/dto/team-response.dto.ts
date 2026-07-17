import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class TeamResponseDto {
  @ApiProperty()
  @Expose()
  id!: string;

  @ApiProperty()
  @Expose()
  teamName!: string;

  @ApiProperty({ nullable: true })
  @Expose()
  description!: string | null;

  @ApiProperty({ nullable: true })
  @Expose()
  managerName!: string | null;

  @ApiProperty()
  @Expose()
  memberCount!: number;

  @ApiProperty()
  @Expose()
  status!: string;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  createdAt!: Date;

  @ApiProperty()
  @Expose()
  @Type(() => Date)
  updatedAt!: Date;
}

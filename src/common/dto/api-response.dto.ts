import { ApiProperty } from '@nestjs/swagger';

export class ApiResponseDto<T> {
  @ApiProperty({
    description: 'Indicates whether the request completed successfully.',
    example: true,
  })
  success!: boolean;

  @ApiProperty({
    description: 'Human readable response message.',
    example: 'Users fetched successfully',
  })
  message!: string;

  @ApiProperty({
    description: 'Response payload.',
    nullable: true,
  })
  data!: T;

  @ApiProperty({
    description: 'ISO timestamp for the response.',
    example: '2026-07-13T10:00:00.000Z',
  })
  timestamp!: string;

  static success<T>(message: string, data: T): ApiResponseDto<T> {
    const response = new ApiResponseDto<T>();
    response.success = true;
    response.message = message;
    response.data = data;
    response.timestamp = new Date().toISOString();
    return response;
  }
}

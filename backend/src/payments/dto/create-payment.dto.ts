import { IsNumber, IsString, IsIn, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePaymentDto {
  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber({}, { message: 'Amount must be a number' })
  amount: number;

  @IsNotEmpty()
  @IsString({ message: 'Receiver must be a string' })
  receiver: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(['success', 'failed', 'pending'], {
    message: 'Status must be one of: success, failed, pending',
  })
  status: string;

  @IsNotEmpty()
  @IsString({ message: 'Method must be a string' })
  method: string;
}

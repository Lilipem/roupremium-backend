import { IsString, IsNumber, IsOptional } from 'class-validator';

export class ProcessPaymentDto {
  @IsString()
  method: 'card' | 'pix';

  @IsNumber()
  amount: number;

  @IsOptional()
  @IsString()
  cardNumber?: string;

  @IsOptional()
  @IsString()
  cardHolder?: string;

  @IsOptional()
  @IsString()
  expiryDate?: string;

  @IsOptional()
  @IsString()
  cvv?: string;

  @IsOptional()
  @IsString()
  cpf?: string;
}
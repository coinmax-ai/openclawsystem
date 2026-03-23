import { IsString, IsNotEmpty, IsOptional, IsDecimal, IsEnum } from 'class-validator';
import { MarketCaseStatus } from '@prisma/client';

export class CreateMarketCaseDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  countryCode: string;

  @IsOptional()
  @IsEnum(MarketCaseStatus)
  status?: MarketCaseStatus;

  @IsOptional()
  policy?: any;

  @IsOptional()
  budgetLimit?: number;

  @IsOptional()
  @IsString()
  zeroLeaderId?: string;

  @IsOptional()
  @IsString()
  marketHeadId?: string;

  @IsOptional()
  @IsString()
  logisticsHeadId?: string;

  @IsOptional()
  @IsString()
  csHeadId?: string;

  @IsString()
  @IsNotEmpty()
  createdBy: string;
}

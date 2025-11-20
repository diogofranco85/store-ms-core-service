import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsNotEmpty, IsNumber, IsObject, IsString } from "class-validator";

export class CreatePlansDto {

  @ApiProperty({ description: 'The name of the plan' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'The description of the plan' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'The price of the plan' })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ description: 'The currency of the plan' })
  @IsString()
  @IsNotEmpty()
  currency: string;

  @ApiProperty({ description: 'The metadata of the plan', type: Object, example: { key: 'value' } })
  @Expose({ name: 'meta_data' })
  @IsObject()
  @IsNotEmpty()
  metaData: Record<string, unknown>;
}
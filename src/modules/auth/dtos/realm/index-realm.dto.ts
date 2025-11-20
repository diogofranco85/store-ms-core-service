import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsInt, IsOptional, IsPositive, Min } from "class-validator";

export class IndexRealmDto {

  @ApiProperty({ description: 'The name of the realm' })
  @IsPositive()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  @IsOptional()
  page: number = 1;

  @ApiProperty({ description: 'The size of the page' })
  @IsPositive()
  @Transform(({ value }) => Number(value))
  @IsInt()
  @Min(1)
  @IsOptional()
  size: number = 10;

}
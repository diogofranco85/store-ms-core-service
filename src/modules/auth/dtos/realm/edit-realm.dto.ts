import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";
import { IsNotEmpty, IsObject, IsOptional, IsString } from "class-validator";

export class EditRealmDto {

  @ApiProperty({ description: 'The name of the realm' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'The slug name of the realm' })
  @Expose({ name: 'slug_name' })
  @IsString()
  @IsNotEmpty()
  slugName: string;

  @ApiProperty({ description: 'The metadata of the realm' })
  @Expose({ name: 'meta_data' })
  @IsObject()
  @IsOptional()
  metaData: Record<string, unknown>;
}
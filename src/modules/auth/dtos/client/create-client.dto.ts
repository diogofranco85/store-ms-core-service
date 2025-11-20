import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, IsEnum } from "class-validator";
import { ScopesEnum } from "../../enums/scopes.enum";

export class CreateClientDto {

  @ApiProperty({ description: 'The description of the client' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'The secret of the client' })
  @IsString()
  @IsNotEmpty()
  secret: string;

  @ApiProperty({ description: 'The redirect URIs of the client' })
  @IsString()
  @IsNotEmpty()
  redirectUris: string[];

  @ApiProperty({ description: 'The post logout redirect URIs of the client' })
  @IsString()
  @IsNotEmpty()
  postLogoutRedirectUris: string[];

  @ApiProperty({ description: 'The scopes of the client' })
  @IsEnum(ScopesEnum, { each: true })
  @IsNotEmpty()
  scopes: ScopesEnum[];
}
import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsEnum, IsNotEmpty } from "class-validator";
import { RealmStatusEnum } from "../../enums/realm-status.enum";

export class EditRealmStatusDto {

  @ApiProperty({ description: 'The status of the realm' })
  @IsBoolean()
  @IsNotEmpty()
  @IsEnum(RealmStatusEnum)
  status: RealmStatusEnum;

}
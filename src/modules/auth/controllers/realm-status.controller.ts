import { Body, Controller, Param, ParseEnumPipe, ParseUUIDPipe, Patch } from "@nestjs/common";
import { RealmStatusService } from "../services/realm-status.service";
import { EditRealmStatusDto } from "../dtos/realm/edit-realm-status.dto";
import { RealmStatusEnum } from "../enums/realm-status.enum";
import { ApiTags } from "@nestjs/swagger";

@ApiTags('Realm')
@Controller('realm/:id/status')
export class RealmStatusController {

  constructor(private readonly realmStatusService: RealmStatusService) {}

  @Patch(":status")
  async edit(
    @Param('id', new ParseUUIDPipe({ version: "4", errorHttpStatusCode: 422 })) id: string,
    @Param("status", new ParseEnumPipe(RealmStatusEnum, { errorHttpStatusCode: 422 })) status: RealmStatusEnum
  ) {
    return this.realmStatusService.edit(id, status);
  }
}
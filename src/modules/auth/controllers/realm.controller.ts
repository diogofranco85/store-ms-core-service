import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query } from "@nestjs/common";
import { RealmService } from "../services/realm.service";
import { IndexRealmDto } from "../dtos/realm/index-realm.dto";
import { EditRealmDto } from "../dtos/realm/edit-realm.dto";
import { CreateRealmDto } from "../dtos/realm/create-realm.dto";

@Controller('realm')
export class RealmController {

  constructor(private readonly realmService: RealmService) {}

  @Get()
  async index(@Query() indexRealmDto: IndexRealmDto) {
    return this.realmService.index(indexRealmDto);
  }

  @Get(":id")
  async find(@Param('id', new ParseUUIDPipe({ version: "4", errorHttpStatusCode: 422 })) id: string) {
    return this.realmService.find(id);
  }

  @Post()
  async create(@Body() createRealmDto: CreateRealmDto) {
    return this.realmService.create(createRealmDto);
  }

  @Patch(":id")
  async edit(@Param('id', new ParseUUIDPipe({ version: "4", errorHttpStatusCode: 422 })) id: string, @Body() editRealmDto: EditRealmDto) {
    return this.realmService.edit(id, editRealmDto);
  }

  @Delete(":id")
  async destroy(@Param('id', new ParseUUIDPipe({ version: "4", errorHttpStatusCode: 422 })) id: string) {
    return this.realmService.delete(id);
  }
}
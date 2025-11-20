import { Body, Controller, Param, Post } from "@nestjs/common";
import { ClientService } from "../services/client.service";
import { CreateClientDto } from "../dtos/client/create-client.dto";

@Controller(':realm/clients')
export class ClientController {

  constructor(private readonly clientService: ClientService) {}

  @Post()
  async create(
    @Param('realm') realm: string,
    @Body() createClientDto: CreateClientDto
  ) {
    return this.clientService.create(realm, createClientDto);
  }
}
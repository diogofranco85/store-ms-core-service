import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { ClientRepository } from "../repositories/client.repository";
import { CreateClientDto } from "../dtos/client/create-client.dto";
import { RealmRepository } from "../repositories/realm.repository";

@Injectable()
export class ClientService {

  constructor(
    private readonly clientRepository: ClientRepository,
    private readonly realmRepository: RealmRepository
  ) {}

  async create(realm: string, createClientDto: CreateClientDto) {
    const realmEntity = await this.realmRepository.findOne({ where: { slugName: realm, active: true }, select: { id: true } });
    if (!realmEntity) {
      throw new NotFoundException('Realm not found');
    }
    const clientEntity = this.clientRepository.create({ ...createClientDto, realm: realmEntity });
    return this.clientRepository.save(clientEntity);
  }
}
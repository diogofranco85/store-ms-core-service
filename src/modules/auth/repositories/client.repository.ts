import { Injectable } from "@nestjs/common";
import { InjectDataSource } from "@nestjs/typeorm";
import { Repository, DataSource, FindOptionsWhere } from "typeorm";
import { ClientEntity } from "../entities/client.entity";

@Injectable()
export class ClientRepository extends Repository<ClientEntity> {

  constructor(@InjectDataSource() dataSource: DataSource) {
    super(ClientEntity, dataSource.createEntityManager());
  }

  async ValidateClient(where: FindOptionsWhere<ClientEntity>): Promise<boolean> {
    const client = await this.findOne({
      where,
      select: {
        id: true,
      }
    });

    return client ? true : false;
  }
}
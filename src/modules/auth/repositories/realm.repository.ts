import { Injectable } from "@nestjs/common";
import { InjectDataSource, InjectRepository } from "@nestjs/typeorm";
import { DataSource, FindOptionsWhere, Repository } from "typeorm";
import { RealmEntity } from "../entities/realm.entity";

@Injectable()
export class RealmRepository extends Repository<RealmEntity> {

  constructor(@InjectDataSource() dataSource: DataSource) {
    super(RealmEntity, dataSource.createEntityManager());
  }

  async ValidateRealm(where: FindOptionsWhere<RealmEntity>): Promise<boolean> {
    const realm = await this.findOne({
      where,
      select: {
        id: true,
      }
    });

    return realm ? true : false;
  }
}
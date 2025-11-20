import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { RealmRepository } from "../repositories/realm.repository";
import { IndexRealmDto } from "../dtos/realm/index-realm.dto";
import { EditRealmDto } from "../dtos/realm/edit-realm.dto";
import { CreateRealmDto } from "../dtos/realm/create-realm.dto";

@Injectable()
export class RealmService {

  constructor(private readonly realmRepository: RealmRepository) {}

  async index(indexRealmDto: IndexRealmDto) {
    const { page, size } = indexRealmDto;
    const [realms, total] = await this.realmRepository.findAndCount({
      skip: (page - 1) * size,
      take: size
    });
    const totalPages = Math.ceil(total / size);
    return {
      rows: realms,
      pagination: {
        total,
        page,
        size,
        totalPages
      }
    };
  }

  async find(id: string) {
    const realm = await this.realmRepository.findOne({ where: { id, active: true } });
    if (!realm) {
      throw new NotFoundException('Realm not found');
    }
    return realm;
  }

  async edit(id: string, editRealmDto: EditRealmDto) {
    const realm = await this.realmRepository.findOne({
      where: { id },
      select: {
        id: true,
      }
    });
    if (!realm) {
      throw new NotFoundException('Realm not found');
    }
    return this.realmRepository.save(editRealmDto);
  }

  async delete(id: string) {
    const realm = await this.realmRepository.ValidateRealm({ id });
    if (!realm) {
      throw new NotFoundException('Realm not found');
    }
    return this.realmRepository.delete(id);
  }

  async create(createRealmDto: CreateRealmDto) {
    const { slugName } = createRealmDto;
    const realm = await this.realmRepository.ValidateRealm({ slugName });
    if (realm) {
      throw new BadRequestException('Realm already exists');
    }
    return this.realmRepository.save(createRealmDto);
  }
}
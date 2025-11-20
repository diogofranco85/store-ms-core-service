import { Injectable, NotFoundException } from "@nestjs/common";
import { RealmRepository } from "../repositories/realm.repository";
import { RealmStatusEnum } from "../enums/realm-status.enum";

@Injectable()
export class RealmStatusService {

  constructor(private readonly realmRepository: RealmRepository) {}

  async edit(id: string, status: RealmStatusEnum) {
    const realm = await this.realmRepository.ValidateRealm({ id });
    if (!realm) {
      throw new NotFoundException('Realm not found');
    }

    await this.realmRepository.update({ id }, { active: status === RealmStatusEnum.ACTIVE ? true : false });

    return {
      message: 'Realm status updated successfully',
      data: {
        id,
        status
      }
    };
  }
}
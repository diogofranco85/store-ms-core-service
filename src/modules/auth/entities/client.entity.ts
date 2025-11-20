import { AbstractBaseEntity } from "src/shared/entities/base-entity";
import { Column, Entity, ManyToOne } from "typeorm";
import { ScopesEnum } from "../enums/scopes.enum";
import { RealmEntity } from "./realm.entity";

@Entity('clients')
export class ClientEntity extends AbstractBaseEntity {

  @Column({ type: 'varchar', length: 100 })
  description: string;

  @Column({ type: 'varchar', length: 100 })
  secret: string;

  @Column({ type: 'varchar', length: 100 })
  redirectUris: string[];

  @Column({ type: 'varchar', length: 100 })
  postLogoutRedirectUris: string[];

  @Column({ type: 'enum', enum: ScopesEnum, array: true })
  scopes: ScopesEnum[];

  @ManyToOne(() => RealmEntity, (realm) => realm.clients)
  realm: RealmEntity;
}
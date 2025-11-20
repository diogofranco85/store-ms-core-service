import { AbstractBaseEntity } from "src/shared/entities/base-entity";
import { Entity, Column, OneToMany } from "typeorm";
import { ClientEntity } from "./client.entity";

@Entity('realms')
export class RealmEntity extends AbstractBaseEntity {

  @Column({ type: 'varchar', length: 100 })
  name: string;

  @Column({ type: 'varchar', length: 30, unique: true })
  slugName: string;

  @Column({ type: 'boolean', default: true })
  active: boolean;

  @Column({ type: 'jsonb', nullable: true })
  metaData: Record<string, unknown>;

  @OneToMany(() => ClientEntity, (client) => client.realm)
  clients: ClientEntity[];

}
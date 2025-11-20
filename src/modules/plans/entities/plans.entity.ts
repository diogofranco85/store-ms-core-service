import { AbstractBaseEntity } from "src/shared/entities/base-entity";
import { Column, Entity } from "typeorm";

@Entity("plans")
export class PlansEntity extends AbstractBaseEntity {

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @Column({ type: 'varchar', length: 255 })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'char', length: 3 })
  currency: string;

  @Column({ type: 'jsonb' })
  metaData: Record<string, unknown>;
}
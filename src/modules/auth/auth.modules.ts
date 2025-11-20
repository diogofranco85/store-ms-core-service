import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthController } from "./controllers/auth.controller";
import { RealmStatusController } from "./controllers/realm-status.controller";
import { RealmController } from "./controllers/realm.controller";
import { RealmEntity } from "./entities/realm.entity";
import { RealmRepository } from "./repositories/realm.repository";
import { RealmStatusService } from "./services/realm-status.service";
import { RealmService } from "./services/realm.service";
import { ClientService } from "./services/client.service";
import { ClientController } from "./controllers/client.controller";
import { ClientEntity } from "./entities/client.entity";
import { ClientRepository } from "./repositories/client.repository";

@Module({
  imports: [
    TypeOrmModule.forFeature([RealmEntity, ClientEntity]),
  ],
  controllers: [
    RealmController,
    RealmStatusController,
    ClientController,
    AuthController,
  ],
  providers: [
    RealmService,
    RealmStatusService,
    ClientService,
    RealmRepository,
    ClientRepository,
  ],
  exports: [RealmRepository],
})
export class AuthModule {}
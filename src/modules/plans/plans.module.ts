import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { PlansController } from "./controllers/plans.controller";
import { PlansEntity } from "./entities/plans.entity";
import { PlansRepository } from "./repositories/plans.repository";
import { PlansService } from "./services/plans.service";

@Module({
  imports: [TypeOrmModule.forFeature([PlansEntity])],
  controllers: [PlansController],
  providers: [PlansService, PlansRepository],
  exports: [PlansRepository],
})
export class PlansModule {}
import { Injectable } from "@nestjs/common";
import { Repository, DataSource } from "typeorm";
import { PlansEntity } from "../entities/plans.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CreatePlansDto } from "../dtos/create-plans.dto";

@Injectable()
export class PlansRepository {

  constructor(@InjectRepository(PlansEntity) private readonly plansRepository: Repository<PlansEntity>) {}

  findByName(name: string) {
    return this.plansRepository.findOne({
      where: { name },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        currency: true,
        metaData: true
      }
    });
  }

  findById(id: string) {
    return this.plansRepository.findOne({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        currency: true,
        metaData: true
      }
    });
  }

  save(createPlansDto: CreatePlansDto) {
    const plan = this.plansRepository.create(createPlansDto);
    return this.plansRepository.save(plan);
  }
}
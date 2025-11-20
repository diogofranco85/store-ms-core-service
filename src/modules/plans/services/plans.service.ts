import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CreatePlansDto } from "../dtos/create-plans.dto";
import { PlansRepository } from "../repositories/plans.repository";
import { PlansMapper } from "../mappers/plans.mapper";

@Injectable()
export class PlansService {

  constructor(private readonly plansRepository: PlansRepository) {}

  async create(createPlansDto: CreatePlansDto) {
    const { name } = createPlansDto;
    const plan = await this.plansRepository.findByName(name);

    if (plan) {
      throw new BadRequestException('Plan already exists');
    }

    const newPlan = await this.plansRepository.save(createPlansDto);
    return PlansMapper.toResponse(newPlan);
  }

  async findOne(id: string) {
    const plan = await this.plansRepository.findById(id);
    if (!plan) {
      throw new NotFoundException('Plan not found');
    }
    return PlansMapper.toResponse(plan);
  }
}
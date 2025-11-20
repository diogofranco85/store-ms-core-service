import { Injectable } from "@nestjs/common";
import { PlansEntity } from "../entities/plans.entity";

@Injectable()
export class PlansMapper {

  static toResponse(plan: PlansEntity): Omit<PlansEntity, 'createdAt' | 'updatedAt' | 'deletedAt' | 'version'> & { formatedPrice: string } {
    return {
      id: plan.id,
      name: plan.name,
      description: plan.description,
      price: plan.price,
      currency: plan.currency,
      metaData: plan.metaData,
      formatedPrice: PlansMapper.formatPrice(plan.price, plan.currency),
    };
  }

  private static formatPrice(price: number, currency: string): string {
    return `${currency}${Number(price).toFixed(2).replace('.', ',')}`;
  }
}
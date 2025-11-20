import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from "@nestjs/common";
import { CreatePlansDto } from "../dtos/create-plans.dto";
import { PlansService } from "../services/plans.service";
import { ApiOperation, ApiResponse } from "@nestjs/swagger";

@Controller('plans')
export class PlansController {

  constructor(private readonly plansService: PlansService) {}

  @ApiOperation({ summary: 'Create a new plan' })
  @ApiResponse({ status: 201, description: 'Plan created successfully' })
  @ApiResponse({ status: 400, description: 'Plan already exists' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  @Post()
  async create(@Body() createPlansDto: CreatePlansDto) {
    return this.plansService.create(createPlansDto);
  }

  @Get(':id')
  async findOne(@Param('id', new ParseUUIDPipe({ version: "4", errorHttpStatusCode: 422 })) id: string) {
    return this.plansService.findOne(id);
  }
}
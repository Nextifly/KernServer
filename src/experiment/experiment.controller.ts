import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { ExperimentService } from './experiment.service';
import { ApiBody } from '@nestjs/swagger'
import { DigitalCoreDto } from 'src/kern/kern.dto'
import { CreateExperimentDto } from './experiment.dto'

@Controller('experiment')
export class ExperimentController {
  constructor(private readonly experimentService: ExperimentService) {}

  @Get('/get-experiment/:id')
    @HttpCode(200)
    @ApiBody({ type: String })
    getUser(@Param("id") id: string) {
      return this.experimentService.getExperiment(id)
    }
  
    @Get('/get-experiment-all')
    @HttpCode(200)
    getKernAll() {
      return this.experimentService.getExperimentAll()
    }
  
    @Post('/create-experiment')
    @HttpCode(201)
    @ApiBody({ type: DigitalCoreDto })
    async createUser(@Body() dto: CreateExperimentDto) {
      return await this.experimentService.createExperiment(dto)
    }
}

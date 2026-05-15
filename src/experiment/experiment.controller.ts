import { Body, Controller, Get, HttpCode, Param, Post } from '@nestjs/common'
import { ExperimentService } from './experiment.service'
import { ApiBody } from '@nestjs/swagger'
import { DigitalCoreDto } from 'src/kern/kern.dto'
import { CreateExperimentDto } from './experiment.dto'

@Controller('experiment')
export class ExperimentController {
	constructor(private readonly experimentService: ExperimentService) {}

	@Get('/get-experiment/:id')
	@HttpCode(200)
	@ApiBody({ type: String })
	getExperiment(@Param('id') id: string) {
		return this.experimentService.getExperiment(id)
	}

	@Get('/get-experiment-all')
	@HttpCode(200)
	getExperimentAll() {
		return this.experimentService.getExperimentAll()
	}

	@Get('/delete-experiment/:id')
	@HttpCode(200)
	deleteExperiment(@Param('id') id: string) {
		return this.experimentService.deleteExperiment(id)
	}

	@Post('/create-experiment')
	@HttpCode(201)
	@ApiBody({ type: CreateExperimentDto })
	async createExperiment(@Body() dto: CreateExperimentDto) {
		return await this.experimentService.createExperiment(dto)
	}

	@Post('/update-experiment/:id')
	@HttpCode(200)
	@ApiBody({ type: CreateExperimentDto })
	async updateExperiment(@Param("id") id: string, @Body() dto: CreateExperimentDto) {
		return await this.experimentService.updateExperiment(dto, id)
	}
}

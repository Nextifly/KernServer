import { Controller, Param, Post, Get, Body, HttpCode } from '@nestjs/common'
import { KernService } from './kern.service'
import { DigitalCoreDto } from './kern.dto'
import { ApiBody } from '@nestjs/swagger'

@Controller('kern')
export class KernController {
	constructor(private readonly kernService: KernService) {}

	@Get('/get-kern/:id')
	@HttpCode(200)
	@ApiBody({ type: String })
	getUser(@Param("id") id: string) {
		return this.kernService.getKern(id)
	}

	@Get('/get-kern-all')
	@HttpCode(200)
	getKernAll() {
		return this.kernService.getKernAll()
	}

	@Get('/delete-kern/:id')
	@HttpCode(200)
	deleteKern(@Param('id') id: string) {
		return this.kernService.deleteKern(id)
	}

	@Post('/create-kern')
	@HttpCode(201)
	@ApiBody({ type: DigitalCoreDto })
	async createUser(@Body() dto: DigitalCoreDto) {
		return await this.kernService.createKern(dto)
	}

		@Post('/update-kern/:id')
		@HttpCode(200)
		@ApiBody({ type: DigitalCoreDto })
		async updateExperiment(@Param("id") id: string, @Body() dto: DigitalCoreDto) {
			return await this.kernService.updateKern(dto, id)
		}
}

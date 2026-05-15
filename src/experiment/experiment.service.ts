import {
	ConflictException,
	Injectable,
	InternalServerErrorException,
	NotFoundException,
} from '@nestjs/common'
import { PrismaService } from 'prisma/prisma.service'
import { CreateExperimentDto } from 'src/experiment/experiment.dto'

@Injectable()
export class ExperimentService {
	constructor(private readonly prismaService: PrismaService) {}

	async getExperiment(id: string) {
		const kore = await this.prismaService.experiment.findUnique({
			where: { experimentId: id },
		})

		if (!kore) {
			// Используем throw, чтобы NestJS корректно обработал ошибку
			throw new NotFoundException('Experiment is not found')
		}

		return kore
	}

	async getExperimentAll() {
		return this.prismaService.experiment.findMany()
	}

	async deleteExperiment(id: string) {
		return this.prismaService.experiment.delete({ where: { experimentId: id } })
	}

	async createExperiment(dto: CreateExperimentDto) {
		try {
			// 3. Сохранение в БД
			return await this.prismaService.experiment.create({
				data: {
					...dto,
				},
			})
		} catch (error: any) {
			// Обработка ошибки уникальности coreId (P2002 в Prisma)
			if (error.code === 'P2002') {
				throw new ConflictException(
					`Эксперимент с ID ${dto.experimentId} уже существует в базе`,
				)
			}

			throw new InternalServerErrorException(
				'Ошибка при создании записи в базе данных',
			)
		}
	}

	async updateExperiment(dto: CreateExperimentDto, id: string) {
		try {
			// 3. Сохранение в БД
			return await this.prismaService.experiment.update({
				where: {
					experimentId: id
				},
				data: {
					...dto,
				},
			})
		} catch (error: any) {
			throw new InternalServerErrorException(
				'Ошибка при обновлении записи в базе данных',
			)
		}
	}
}

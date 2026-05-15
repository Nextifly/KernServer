import {
	ConflictException,
	Injectable,
	InternalServerErrorException,
	NotFoundException,
} from '@nestjs/common'
import { PrismaService } from 'prisma/prisma.service'
import { DigitalCoreDto } from './kern.dto'

@Injectable()
export class KernService {
	constructor(private readonly prismaService: PrismaService) {}

	async getKern(id: string) {
		const kore = await this.prismaService.digitalCore.findUnique({
			where: { coreId: id },
		})

		if (!kore) {
			// Используем throw, чтобы NestJS корректно обработал ошибку
			throw new NotFoundException('Kore is not found')
		}

		return kore
	}

	async getKernAll() {
		return this.prismaService.digitalCore.findMany()
	}

	async deleteKern(id: string) {
		return this.prismaService.digitalCore.delete({where: {coreId: id}})
	}

	async createKern(dto: DigitalCoreDto) {
		try {
			// 3. Сохранение в БД
			return await this.prismaService.digitalCore.create({
				data: {
					...dto,
					samplingDate: new Date(dto.samplingDate),
					porosityCalc: 0,
					permeabilityCalc: 0,
				},
			})
		} catch (error: any) {
			// Обработка ошибки уникальности coreId (P2002 в Prisma)
			if (error.code === 'P2002') {
				throw new ConflictException(
					`Керн с ID ${dto.coreId} уже существует в базе`,
				)
			}

			throw new InternalServerErrorException(
				'Ошибка при создании записи в базе данных',
			)
		}
	}

	async updateKern(dto: DigitalCoreDto, id: string) {
			try {
				// 3. Сохранение в БД
				return await this.prismaService.digitalCore.update({
					where: {
						coreId: id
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

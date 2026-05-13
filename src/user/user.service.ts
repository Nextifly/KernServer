import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from '@nestjs/common'
import { PrismaService } from 'prisma/prisma.service'
import { UserDTO } from './user.dto'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class UserService {
	constructor(
		private readonly prisma: PrismaService,
		private jwtService: JwtService,
	) {}

	async getUser(dto: UserDTO) {
		const user = await this.prisma.user.findUnique({
			where: { login: dto.login },
		})

		if (!user) {
			// Используем throw, чтобы NestJS корректно обработал ошибку
			throw new NotFoundException('User is not found')
		}

		if (user.password !== dto.password) {
			throw new BadRequestException('Auth is denied')
		}

		// Формируем полезную нагрузку (payload) для токена
		const payload = {
			sub: user.id,
			login: user.login,
		}

		return {
			access_token: await this.jwtService.signAsync(payload),
		}
	}

	async createUser(dto: UserDTO) {
		try {
			return await this.prisma.user.create({
				data: dto,
			})
		} catch {
			return new BadRequestException('user already created')
		}
	}
}

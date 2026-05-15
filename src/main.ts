import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)
	app.enableCors({
		origin: ['http://72.56.240.136:3000', 'http://localhost:3000'], // URL вашего фронтенда на Next.js
		methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
		credentials: true,
	})
	await app.listen(process.env.PORT ?? 4200)
}
bootstrap()

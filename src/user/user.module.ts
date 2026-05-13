import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaService } from 'prisma/prisma.service'
import { JwtModule, JwtService } from '@nestjs/jwt'

@Module({
  imports: [
    JwtModule.registerAsync({
      useFactory: () => ({
        secret: "SECRET_KEY", // Consider using process.env.JWT_SECRET here later!
        signOptions: { expiresIn: '6000s' },
      }),
    }),
  ],
  controllers: [UserController],
  providers: [UserService, PrismaService], // Removed JwtService from here
})
export class UserModule {}
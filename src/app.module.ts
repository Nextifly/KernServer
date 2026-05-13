import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { KernModule } from './kern/kern.module';
import { PrismaService } from 'prisma/prisma.service'

@Module({
  imports: [UserModule, KernModule],
  controllers: [AppController],
  providers: [AppService,PrismaService],
})
export class AppModule {}

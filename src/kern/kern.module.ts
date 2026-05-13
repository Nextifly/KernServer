import { Module } from '@nestjs/common';
import { KernService } from './kern.service';
import { KernController } from './kern.controller';
import { PrismaService } from 'prisma/prisma.service'

@Module({
  imports: [],
  controllers: [KernController],
  providers: [KernService,PrismaService],
})
export class KernModule {}

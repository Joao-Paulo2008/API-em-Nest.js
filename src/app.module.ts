import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FuncionariosModule } from './funcionarios/funcionarios.module';
import { PrismaModule } from './prisma/prisma.module';


@Module({
  imports: [FuncionariosModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

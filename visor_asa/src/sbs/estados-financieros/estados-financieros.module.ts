import { Module } from '@nestjs/common';
import { EstadosFinancierosService } from './estados-financieros.service';
import { EstadosFinancierosController } from './estados-financieros.controller';

@Module({
  controllers: [EstadosFinancierosController],
  providers: [EstadosFinancierosService],
})
export class EstadosFinancierosModule {}

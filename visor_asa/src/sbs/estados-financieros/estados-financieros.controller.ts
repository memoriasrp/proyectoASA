import { Controller, Get, Query } from '@nestjs/common';
import { EstadosFinancierosService } from './estados-financieros.service';

@Controller('estados-financieros')
export class EstadosFinancierosController {
  constructor(private readonly estadosFinancierosService: EstadosFinancierosService) { }
  @Get('comparativo')
  async getComparativo(
    @Query('tipo') tipo: 'SITUACION_FINANCIERA' | 'ESTADO_RESULTADOS' = 'SITUACION_FINANCIERA',
  ) {
    return this.estadosFinancierosService.obtenerComparativo(tipo);
  }
}

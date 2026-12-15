import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EstadosFinancierosService {
    constructor(private readonly prisma: PrismaService) { }
    async findAll() {
        return this.prisma.estado_situacion_financiera.findMany({
            orderBy: { periodo: 'desc' },
        });
    }
    async obtenerComparativo(tipoEstado: 'SITUACION_FINANCIERA' | 'ESTADO_RESULTADOS') {
        const filas = await this.prisma.$queryRaw<any[]>`
      SELECT
        orden,
        grupo,
        rubro,
        es_total,
        nota,
        detalle_nota,
        MAX(CASE WHEN periodo = '202308' THEN saldo END)::float AS saldo_202308,
        MAX(CASE WHEN periodo = '202412' THEN saldo END)::float AS saldo_202412,
        MAX(CASE WHEN periodo = '202512' THEN saldo END)::float AS saldo_202512
      FROM consolidado.estado_situacion_financiera
      WHERE tipo_estado = ${tipoEstado}
      GROUP BY orden, grupo, rubro, es_total, nota, detalle_nota
      ORDER BY orden ASC
    `;

        return filas;
    }
}

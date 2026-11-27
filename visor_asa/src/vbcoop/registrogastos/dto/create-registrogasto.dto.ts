import { IsNotEmpty, IsNumber, IsString, IsOptional, IsIn } from 'class-validator';
import { Type, Transform } from 'class-transformer';

export class CreateRegistrogastoDto {
    @IsNotEmpty({ message: 'El socio es obligatorio' })
    @IsString()
    idsocio: string;

    @IsNotEmpty({ message: 'El tipo de gasto es obligatorio' })
    @Type(() => Number)
    @IsNumber()
    idtipogasto: number;

    @IsNotEmpty({ message: 'El monto pactado es obligatorio' })
    @Type(() => Number)
    @IsNumber()
    montopactado: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    montopagado?: number;

    // ✅ 1. Quita @IsNotEmpty y permite que viaje vacío o null
    @IsOptional()
    @Transform(({ value }) => (value === null ? '' : value))
    @IsString()
    detalle?: string;

    @IsOptional()
    @Type(() => Number)
    @IsIn([1, 2])
    moneda?: number;

    @IsOptional()
    fecha?: any;

    // ✅ 2. Hazlo opcional y convierte null/vacío en undefined para que @IsNumber() no falle
    @IsOptional()
    @Transform(({ value }) => (value === null || value === '' ? undefined : Number(value)))
    @IsNumber()
    idusuariocreacion?: number;

    @IsOptional()
    @Transform(({ value }) => (value === null || value === '' ? undefined : Number(value)))
    @IsNumber()
    idusuariopago?: number;
}
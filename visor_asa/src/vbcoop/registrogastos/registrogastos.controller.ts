import {
  Controller, Post, Body, Query, Delete, Put,
  UseInterceptors, UploadedFiles, Param,
  Get, UploadedFile, ParseFilePipe, UseGuards,
  BadRequestException, NotFoundException, Res, Req, Patch
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RegistrogastosService } from './registrogastos.service';
import { CreateRegistrogastoDto } from './dto/create-registrogasto.dto';
import { UpdateRegistrogastoDto } from './dto/update-registrogasto.dto';
import { GetRegistroGastosFilterDto } from './dto/get-registrogastos-filter.dto';
import { filter } from 'rxjs';
import { Request } from 'express';

@Controller('registrogastos')
export class RegistrogastosController {
  constructor(private readonly registrogastosService: RegistrogastosService) { }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() createRegistrogastoDto: CreateRegistrogastoDto, @Req() req: Request) {
    const usuario = req.user as any;
    console.log('Usuario autenticado:');
    const idUsuarioReal = usuario?.id || 1;
    const createRegistrogasto: CreateRegistrogastoDto = {
      idsocio: createRegistrogastoDto.idsocio,
      idtipogasto: Number(createRegistrogastoDto.idtipogasto),
      montopactado: Number(createRegistrogastoDto.montopactado || 0),
      montopagado: Number(createRegistrogastoDto.montopagado || 0),
      detalle: createRegistrogastoDto.detalle || '',
      idusuariocreacion: idUsuarioReal,
      idusuariopago: undefined,
      fecha: createRegistrogastoDto.fecha ? new Date(createRegistrogastoDto.fecha) : new Date(),
      moneda: Number(createRegistrogastoDto.moneda || 1),
    };
    return this.registrogastosService.create({
      ...createRegistrogasto,
      idusuariocreacion: idUsuarioReal,
      idusuariopago: undefined,
    }, idUsuarioReal);
  }
  @Get()
  findAll(@Query() filters: GetRegistroGastosFilterDto) {
    return this.registrogastosService.findAll(filters);
  }

  @Get('socios')
  findSocios() {
    return this.registrogastosService.obtenerListaSociosSelect();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.registrogastosService.findOne(+id);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() updateRegistrogastoDto: UpdateRegistrogastoDto) {
    return this.registrogastosService.update(id, updateRegistrogastoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.registrogastosService.remove(id);
  }
}

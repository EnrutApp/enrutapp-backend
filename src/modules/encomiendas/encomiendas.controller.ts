import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes } from '@nestjs/swagger';
import { EncomiendasService } from './encomiendas.service';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';

@ApiTags('Encomiendas')
@Controller('encomiendas')
export class EncomiendasController {
  constructor(private readonly encomiendasService: EncomiendasService) {}

  @Post()
  @UseInterceptors(FileInterceptor('foto'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Registrar una encomienda' })
  async create(
    @Body() dto: CreateEncomiendaDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const fotoUrl = file ? `/uploads/encomiendas/${file.filename}` : undefined;
    return this.encomiendasService.create(dto, fotoUrl);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las encomiendas' })
  async findAll() {
    return this.encomiendasService.findAll();
  }

  @Get('turno/:id')
  @ApiOperation({ summary: 'Listar encomiendas de un turno' })
  async findByTurno(@Param('id') id: string) {
    return this.encomiendasService.findAllByTurno(id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener encomienda por ID' })
  async findOne(@Param('id') id: string) {
    return this.encomiendasService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('foto'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Actualizar encomienda' })
  async update(
    @Param('id') id: string,
    @Body() dto: Partial<CreateEncomiendaDto>,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const fotoUrl = file ? `/uploads/encomiendas/${file.filename}` : undefined;
    return this.encomiendasService.update(id, { ...dto, ...(fotoUrl ? { fotoUrl } : {}) });
  }

  @Patch(':id/estado')
  @ApiOperation({ summary: 'Actualizar estado' })
  async updateEstado(
    @Param('id') id: string,
    @Body('estado') estado: string,
  ) {
    return this.encomiendasService.updateEstado(id, estado);
  }

  @Patch(':id/verificado')
  @ApiOperation({ summary: 'Verificar/desverificar foto de encomienda' })
  async updateVerificado(
    @Param('id') id: string,
    @Body('verificado') verificado: boolean,
  ) {
    return this.encomiendasService.updateVerificado(id, verificado);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar encomienda' })
  async remove(@Param('id') id: string) {
    return this.encomiendasService.remove(id);
  }
}

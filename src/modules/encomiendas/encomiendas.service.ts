import {
  Injectable,
  HttpException,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';

const turnoInclude = {
  conductor: {
    include: { usuario: { select: { nombre: true, correo: true } } },
  },
  vehiculo: { select: { placa: true, linea: true, tipoPlaca: true } },
  ruta: {
    include: {
      origen: { include: { ubicacion: true } },
      destino: { include: { ubicacion: true } },
    },
  },
};

@Injectable()
export class EncomiendasService {
  constructor(private readonly prisma: PrismaService) {}

  private genGuia() {
    const suffix = Date.now().toString().slice(-6);
    const rand = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `ENC-${suffix}${rand}`;
  }

  async create(dto: CreateEncomiendaDto, fotoUrl?: string) {
    if (dto.idTurno) {
      const turno = await this.prisma.turnos.findUnique({
        where: { idTurno: dto.idTurno },
      });
      if (!turno)
        throw new HttpException('Turno no encontrado', HttpStatus.NOT_FOUND);
    }

    const { idTurno, fecha, ...rest } = dto;

    return this.prisma.encomiendas.create({
      data: {
        ...rest,
        ...(idTurno ? { idTurno } : {}),
        ...(fecha ? { fecha: new Date(fecha) } : {}),
        guia: this.genGuia(),
        fotoUrl: fotoUrl || null,
        estado: dto.estado || 'Pendiente',
        remitenteTel: dto.remitenteTel || '',
        destinatarioTel: dto.destinatarioTel || '',
      },
      include: { turno: { include: turnoInclude } },
    });
  }

  async findAll() {
    return this.prisma.encomiendas.findMany({
      include: { turno: { include: turnoInclude } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const enc = await this.prisma.encomiendas.findUnique({
      where: { idEncomienda: id },
      include: { turno: { include: turnoInclude } },
    });
    if (!enc) throw new NotFoundException('Encomienda no encontrada');
    return enc;
  }

  async findAllByTurno(idTurno: string) {
    return this.prisma.encomiendas.findMany({
      where: { idTurno },
      include: { turno: { include: turnoInclude } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateEstado(id: string, estado: string) {
    return this.prisma.encomiendas.update({
      where: { idEncomienda: id },
      data: { estado },
      include: { turno: { include: turnoInclude } },
    });
  }

  async updateVerificado(id: string, verificado: boolean) {
    return this.prisma.encomiendas.update({
      where: { idEncomienda: id },
      data: { verificado },
      include: { turno: { include: turnoInclude } },
    });
  }

  async update(
    id: string,
    data: Partial<CreateEncomiendaDto> & { fotoUrl?: string },
  ) {
    const enc = await this.prisma.encomiendas.findUnique({
      where: { idEncomienda: id },
    });
    if (!enc) throw new NotFoundException('Encomienda no encontrada');
    const { fecha, ...rest } = data;
    return this.prisma.encomiendas.update({
      where: { idEncomienda: id },
      data: { ...rest, ...(fecha ? { fecha: new Date(fecha) } : {}) },
      include: { turno: { include: turnoInclude } },
    });
  }

  async remove(id: string) {
    const enc = await this.prisma.encomiendas.findUnique({
      where: { idEncomienda: id },
    });
    if (!enc) throw new NotFoundException('Encomienda no encontrada');
    return this.prisma.encomiendas.delete({ where: { idEncomienda: id } });
  }
}

import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsUUID,
  IsBoolean,
  IsDateString,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEncomiendaDto {
  @ApiProperty({ description: 'ID del Turno', required: false })
  @IsOptional()
  @IsUUID()
  idTurno?: string;

  @ApiProperty({ description: 'Fecha del envío (YYYY-MM-DD)', required: false })
  @IsOptional()
  @IsDateString()
  fecha?: string;

  @ApiProperty({ description: 'Hora del envío (HH:MM)', required: false })
  @IsOptional()
  @IsString()
  hora?: string;

  @ApiProperty({ description: 'Nombre del Remitente' })
  @IsString()
  @IsNotEmpty()
  remitenteNombre!: string;

  @ApiProperty({ description: 'Teléfono del Remitente', required: false })
  @IsOptional()
  @IsString()
  remitenteTel?: string;

  @ApiProperty({ description: 'Nombre del Destinatario' })
  @IsString()
  @IsNotEmpty()
  destinatarioNombre!: string;

  @ApiProperty({ description: 'Teléfono del Destinatario', required: false })
  @IsOptional()
  @IsString()
  destinatarioTel?: string;

  @ApiProperty({ description: 'Descripción de la encomienda' })
  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  @ApiProperty({ description: 'Observaciones', required: false })
  @IsOptional()
  @IsString()
  observaciones?: string;

  @ApiProperty({ description: 'Nombre origen (ciudad/oficina)', required: false })
  @IsOptional()
  @IsString()
  origenNombre?: string;

  @ApiProperty({ description: 'Nombre destino (ciudad/dirección)', required: false })
  @IsOptional()
  @IsString()
  destinoNombre?: string;

  @ApiProperty({ description: 'Peso en Kg', required: false })
  @IsOptional()
  @Transform(({ value }) => (value !== undefined && value !== '' ? parseFloat(value) : undefined))
  @IsNumber()
  peso?: number;

  @ApiProperty({ description: 'Precio del envío' })
  @Transform(({ value }) => parseFloat(value))
  @IsNumber()
  @IsNotEmpty()
  precio!: number;

  @ApiProperty({ description: 'Estado', default: 'Pendiente' })
  @IsOptional()
  @IsString()
  estado?: string;

  @ApiProperty({ description: 'Verificado', default: false })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  verificado?: boolean;
}

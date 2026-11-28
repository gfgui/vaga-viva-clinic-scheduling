import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import type { Patient, PatientData } from './patient.js';
import { PatientsService } from './patients.service.js';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patients: PatientsService) {}

  @Post()
  create(@Body() data: PatientData, @Res({ passthrough: true }) response: Response): Patient {
    const patient = this.patients.create(data);
    response.location(`/patients/${patient.id}`);
    return patient;
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Patient {
    return this.patients.findOne(id);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() data: PatientData): Patient {
    return this.patients.update(id, data);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.patients.remove(id);
  }
}

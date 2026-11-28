import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Patient, PatientData } from './patient.js';

@Injectable()
export class PatientsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: PatientData): Promise<Patient> {
    const patient = await this.prisma.patient.create({ data: this.toPrismaData(data) });
    return this.toPatient(patient);
  }

  async findOne(id: number): Promise<Patient> {
    const patient = await this.prisma.patient.findUnique({ where: { id } });
    if (patient === null) {
      throw new NotFoundException();
    }
    return this.toPatient(patient);
  }

  async update(id: number, data: PatientData): Promise<Patient> {
    const result = await this.prisma.patient.updateMany({ where: { id }, data: this.toPrismaData(data) });
    if (result.count === 0) {
      throw new NotFoundException();
    }
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.prisma.patient.deleteMany({ where: { id } });
    if (result.count === 0) {
      throw new NotFoundException();
    }
  }

  private toPrismaData(data: PatientData) {
    return {
      ...data,
      birthDate: new Date(`${data.birthDate}T00:00:00.000Z`),
    };
  }

  private toPatient(patient: { id: number; name: string; email: string; phone: string; birthDate: Date }): Patient {
    return {
      id: patient.id,
      name: patient.name,
      email: patient.email,
      phone: patient.phone,
      birthDate: patient.birthDate.toISOString().slice(0, 10),
    };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import type { Patient, PatientData } from './patient.js';

@Injectable()
export class PatientsService {
  private readonly patients = new Map<number, Patient>();
  private nextId = 1;

  create(data: PatientData): Patient {
    const patient = { id: this.nextId, ...data };
    this.nextId += 1;
    this.patients.set(patient.id, patient);
    return patient;
  }

  findOne(id: number): Patient {
    const patient = this.patients.get(id);
    if (patient === undefined) {
      throw new NotFoundException();
    }
    return patient;
  }

  update(id: number, data: PatientData): Patient {
    this.findOne(id);
    const patient = { id, ...data };
    this.patients.set(id, patient);
    return patient;
  }

  remove(id: number): void {
    this.findOne(id);
    this.patients.delete(id);
  }
}

export interface PatientData {
  name: string;
  email: string;
  phone: string;
  birthDate: string;
}

export interface Patient extends PatientData {
  id: number;
}

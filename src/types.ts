export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'bird' | 'other' | string;
  breed: string;
  color?: string;
  gender: 'Macho' | 'Hembra' | string;
  birthDate: string;
  weight: number; // in kg
  microchipId: string;
  photoUrl: string;
  status: 'Activo' | 'Inactivo' | string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  notes?: string;
}

export interface MedicalRecord {
  id: string;
  petId: string;
  date: string;
  type: 'Vacuna' | 'Desparasitación' | 'Cirugía' | 'Consulta' | 'Tratamiento' | string;
  title: string;
  notes: string;
  vetName: string;
  weight?: number;
}

export interface VaccinationRecord {
  id: string;
  petId: string;
  applicationDate: string; // Fecha de Aplicación
  vaccineLot: string;      // Vacuna/Lote
  nextDueDate: string;     // Próxima fecha de Vacuna
  doctor: string;          // Doctor
  notes: string;           // Observación
  labelPhotoUrl?: string;  // Fotografía de la etiqueta de la vacuna
}

export interface Appointment {
  id: string;
  petId: string;
  date: string;
  time: string;
  reason: string;
  status: 'Programada' | 'Completada' | 'Cancelada' | string;
  vetName: string;
}

export interface Clinic {
  id: string;
  name: string;
  phone: string;
  email: string;
  ciudad?: string;
  dirección?: string;
  barrios?: string;
}

export interface Veterinarian {
  id: string;
  name: string; // Combina nombre completo y apellido
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  specialty?: string;
  licenseNumber?: string;
  status?: string;
  clinicId?: string; // ID de la clínica asociada
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  domain: string;
  role: string;
  organization: string;
  loginTime: string;
}

export type TabType = 'dashboard' | 'vets' | 'pets' | 'register-pet';

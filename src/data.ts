import { Pet, MedicalRecord, Veterinarian, Clinic, VaccinationRecord } from './types';

export const INITIAL_PETS: Pet[] = [
  {
    id: 'luna-123',
    name: 'Luna',
    species: 'dog',
    breed: 'Golden Retriever',
    gender: 'Hembra',
    birthDate: '2020-05-14',
    weight: 28.5,
    microchipId: '981020000123',
    photoUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBq1p33XbA9wfAY28Z4slGLsaqKeA1F4wHsnuCH5OaRPwVqfCfGLBFQXY1WjTo-4ILAVEr3z1dNWn9oO3XhOVrREK99dnH49tqgU17CaZSiEhBIM8cdPeTdL3lnLXW_BpSNGTVvhnABdMJQX5i3dWlkvsipJJcsTG7TNaiBVOmX5hEhvLLwMuq-dEgo4Hd0AQEdci6cr8IcBTzCNvwPtmu--95ZMRSiG-fOMRzJsBZEnTRUZRCJQYvTpQWFxcpHeAVze4Enrj6LsHmX',
    status: 'Activo',
    ownerName: 'Carlos Mendoza',
    ownerPhone: '+34 600 123 456',
    ownerEmail: 'carlos.mendoza@email.com'
  },
  {
    id: 'thor-456',
    name: 'Thor',
    species: 'dog',
    breed: 'Pastor Alemán',
    gender: 'Macho',
    birthDate: '2021-09-10',
    weight: 34.2,
    microchipId: '981020000456',
    photoUrl: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=400',
    status: 'Activo',
    ownerName: 'Carlos Mendoza',
    ownerPhone: '+34 600 123 456',
    ownerEmail: 'carlos.mendoza@email.com'
  },
  {
    id: 'mimi-789',
    name: 'Mimi',
    species: 'cat',
    breed: 'Siamés',
    gender: 'Hembra',
    birthDate: '2022-02-18',
    weight: 4.1,
    microchipId: '981020000789',
    photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
    status: 'Activo',
    ownerName: 'Carlos Mendoza',
    ownerPhone: '+34 600 123 456',
    ownerEmail: 'carlos.mendoza@email.com'
  }
];

export const INITIAL_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 'med-1',
    petId: 'luna-123',
    date: '2026-03-15',
    type: 'Consulta',
    title: 'Consulta Anual de Control',
    notes: 'Examen físico completo. Corazón y pulmones auscultados normales.',
    vetName: 'Dra. Sofía Martínez',
    weight: 28.5
  },
  {
    id: 'med-2',
    petId: 'luna-123',
    date: '2026-04-10',
    type: 'Tratamiento',
    title: 'Control de parásitos internos y externos',
    notes: 'Administración de tableta masticable Simparica Trio. Próxima dosis recomendada en 3 meses.',
    vetName: 'Dr. Javier Gómez',
    weight: 28.5
  },
  {
    id: 'med-3',
    petId: 'luna-123',
    date: '2025-11-20',
    type: 'Consulta',
    title: 'Evaluación de irritación cutánea en orejas',
    notes: 'Leve otitis externa detectada en oído izquierdo. Se realiza limpieza profunda en consulta y se receta tratamiento ótico (easotic) 5 gotas al día durante 7 días.',
    vetName: 'Dra. Sofía Martínez',
    weight: 28.0
  },
  {
    id: 'med-4',
    petId: 'thor-456',
    date: '2026-01-05',
    type: 'Consulta',
    title: 'Evaluación física general',
    notes: 'Peso estable en 34kg. Buen tono muscular abdominal.',
    vetName: 'Dr. Javier Gómez',
    weight: 34.2
  },
  {
    id: 'med-5',
    petId: 'mimi-789',
    date: '2026-02-14',
    type: 'Cirugía',
    title: 'Esterilización y Limpieza Dental',
    notes: 'Procedimiento quirúrgico sin complicaciones. Periodo de recuperación excelente. Puntos retirados con éxito 10 días tras cirugía.',
    vetName: 'Dra. Sofía Martínez',
    weight: 4.1
  }
];

export const INITIAL_VACCINATION_RECORDS: VaccinationRecord[] = [
  {
    id: 'vac-1',
    petId: 'luna-123',
    applicationDate: '2026-03-15',
    vaccineLot: 'Rabia - Lote #RB-2026-90',
    nextDueDate: '2027-03-15',
    doctor: 'Dra. Sofía Martínez',
    notes: 'Aplicada en miembro posterior derecho. Sin reacciones adversas.',
    labelPhotoUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'vac-2',
    petId: 'luna-123',
    applicationDate: '2025-03-10',
    vaccineLot: 'Séxtuple Canina - Lote #SX-8812',
    nextDueDate: '2026-03-10',
    doctor: 'Dr. Javier Gómez',
    notes: 'Refuerzo anual completo.',
    labelPhotoUrl: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1cdb?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'vac-3',
    petId: 'thor-456',
    applicationDate: '2026-01-05',
    vaccineLot: 'Polivalente Canina - Lote #PV-4410',
    nextDueDate: '2027-01-05',
    doctor: 'Dr. Javier Gómez',
    notes: 'Dosis anual recibida con éxito.',
    labelPhotoUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'vac-4',
    petId: 'mimi-789',
    applicationDate: '2026-02-14',
    vaccineLot: 'Triple Felina - Lote #TF-3301',
    nextDueDate: '2027-02-14',
    doctor: 'Dra. Sofía Martínez',
    notes: 'Refuerzo en felinos adultos.',
    labelPhotoUrl: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1cdb?w=600&auto=format&fit=crop&q=80'
  }
];


export const ALL_VETS = [
  'Dra. Sofía Martínez',
  'Dr. Javier Gómez',
  'Dr. Alejandro Ruíz'
];

export const INITIAL_CLINICS: Clinic[] = [
  {
    id: 'clinic-1',
    name: 'Clínica San Francisco',
    phone: '+34 911 222 333',
    email: 'contacto@clinicasanfrancisco.com',
    ciudad: 'Bogotá',
    dirección: 'Calle 100 #15-30',
    barrios: 'Chicó'
  },
  {
    id: 'clinic-2',
    name: 'Clínica Conexión Mascota',
    phone: '+34 911 444 555',
    email: 'info@conexionmascota.com',
    ciudad: 'Medellín',
    dirección: 'Carrera 43A #5A-100',
    barrios: 'El Poblado'
  }
];

export const INITIAL_VETS: Veterinarian[] = [
  {
    id: 'vet-1',
    name: 'Sofía Martínez',
    firstName: 'Sofía',
    lastName: 'Martínez',
    specialty: 'Medicina General y Vacunación',
    licenseNumber: 'VET-2015-492',
    phone: '+34 600 777 111',
    email: 'sofia.martinez@vetconnect.com',
    status: 'Activo',
    clinicId: 'clinic-2'
  },
  {
    id: 'vet-2',
    name: 'Javier Gómez',
    firstName: 'Javier',
    lastName: 'Gómez',
    specialty: 'Traumatología y Ortopedia',
    licenseNumber: 'VET-2018-883',
    phone: '+34 600 777 222',
    email: 'javier.gomez@vetconnect.com',
    status: 'Activo',
    clinicId: 'clinic-2'
  },
  {
    id: 'vet-3',
    name: 'Alejandro Ruíz',
    firstName: 'Alejandro',
    lastName: 'Ruíz',
    specialty: 'Cirugía y Odontología Felina/Canina',
    licenseNumber: 'VET-2012-105',
    phone: '+34 600 777 333',
    email: 'alejandro.ruiz@vetconnect.com',
    status: 'Activo',
    clinicId: 'clinic-1'
  }
];

export const AVAILABLE_PERSONALITY_TRAITS = [
  { id: 'Amigable', icon: 'mood', label: 'Amigable' },
  { id: 'Enérgico', icon: 'bolt', label: 'Enérgico' },
  { id: 'Vocal', icon: 'volume_up', label: 'Vocal' },
  { id: 'Tranquilo', icon: 'bedtime', label: 'Tranquilo' }
];

export const AVAILABLE_SPECIES = [
  { id: 'dog', label: 'Perro' },
  { id: 'cat', label: 'Gato' }
];

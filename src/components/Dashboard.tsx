import React, { useState } from 'react';
import { Pet, MedicalRecord, VaccinationRecord, Veterinarian } from '../types';
import { 
  Calendar as CalendarIcon, 
  ChevronRight, 
  Activity, 
  Clock, 
  Plus, 
  Syringe,
  Scale
} from 'lucide-react';
import VaccinationCardModal from './VaccinationCardModal';

interface DashboardProps {
  pets: Pet[];
  activePet: Pet;
  onSelectPet: (pet: Pet) => void;
  medicalRecords: MedicalRecord[];
  vaccinationRecords?: VaccinationRecord[];
  vets?: Veterinarian[];
  onAddVaccinationRecord?: (record: VaccinationRecord) => void;
  onUpdateVaccinationRecord?: (record: VaccinationRecord) => void;
  onDeleteVaccinationRecord?: (id: string) => void;
  onNavigateToTab: (tab: 'pets' | 'vets') => void;
  onAddNewPet: () => void;
}

export default function Dashboard({
  pets,
  activePet,
  onSelectPet,
  medicalRecords,
  vaccinationRecords = [],
  vets = [],
  onAddVaccinationRecord = () => {},
  onUpdateVaccinationRecord = () => {},
  onDeleteVaccinationRecord = () => {},
  onNavigateToTab,
  onAddNewPet
}: DashboardProps) {
  const [showVaccinationModal, setShowVaccinationModal] = useState(false);

  // Calculate age helper
  const getAgeString = (birthDateStr: string) => {
    const birth = new Date(birthDateStr);
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    if (years === 0) {
      return `${months} ${months === 1 ? 'mes' : 'meses'}`;
    }
    return `${years} ${years === 1 ? 'año' : 'años'} ${months > 0 ? `y ${months} ${months === 1 ? 'mes' : 'meses'}` : ''}`;
  };

  // Filter clinical data for selected pet
  const petRecords = medicalRecords.filter(r => r.petId === activePet.id);
  const petVaccinations = vaccinationRecords.filter(v => v.petId === activePet.id);
  const latestVaccine = petVaccinations.length > 0
    ? [...petVaccinations].sort((a, b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime())[0]
    : null;

  // Format date helper
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      // Split YYYY-MM-DD to avoid UTC offset issues
      const parts = dateStr.split('-');
      if (parts.length === 3) {
        const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return d.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
      }
      return new Date(dateStr).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-sky-800 to-[#006492] text-white p-6 md:p-8 rounded-2xl shadow-md">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-sky-300/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <span className="bg-sky-400/20 text-sky-200 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Portal del Propietario
            </span>
            <h1 className="font-headline font-bold text-3xl text-white mt-2">
              ¡Hola, {activePet.ownerName}!
            </h1>
            <p className="text-sky-100 text-sm mt-1.5 opacity-90 max-w-lg">
              Bienvenido al portal de salud de tus mejores amigos. Tienes {pets.length} {pets.length === 1 ? 'mascota registrada' : 'mascotas registradas'}.
            </p>
          </div>
          
          <button
            onClick={onAddNewPet}
            className="flex items-center gap-2 bg-white text-[#006492] px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider hover:bg-sky-50 active:scale-95 transition-all shadow-sm shrink-0 self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            Nueva Mascota
          </button>
        </div>
      </div>

      {/* Pet Switcher Bar */}
      <div className="space-y-3">
        <h3 className="font-headline font-semibold text-sm text-slate-500 uppercase tracking-wider">Tus Mascotas</h3>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {pets.map(pet => {
            const isActive = pet.id === activePet.id;
            return (
              <button
                key={pet.id}
                onClick={() => onSelectPet(pet)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl border transition-all text-left shrink-0 active:scale-98 ${
                  isActive 
                    ? 'bg-white border-[#006492] text-[#006492] ring-2 ring-[#006492]/10 shadow-sm' 
                    : 'bg-white/60 border-slate-100 text-slate-600 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shrink-0">
                  <img src={pet.photoUrl} alt={pet.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">{pet.name}</h4>
                  <p className="text-[10px] text-slate-500 font-medium capitalize">{pet.species === 'dog' ? 'Perro' : pet.species === 'cat' ? 'Gato' : pet.species}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left main block (12 cols) */}
        <div className="lg:col-span-12 space-y-6">
          
          {/* Active Pet Card Overview */}
          <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-2 h-full ${activePet.status === 'Activo' ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-4">
                <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img src={activePet.photoUrl} alt={activePet.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-headline font-bold text-2xl text-slate-800">{activePet.name}</h2>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      activePet.status === 'Activo' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {activePet.status}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-500 mt-0.5">
                    {activePet.breed} • {activePet.gender}
                  </p>
                  <p className="text-xs text-slate-400 font-semibold mt-1">
                    Edad: {getAgeString(activePet.birthDate)}
                  </p>
                </div>
              </div>

              <div className="flex items-center sm:self-center ml-auto sm:ml-0">
                <button
                  type="button"
                  onClick={() => setShowVaccinationModal(true)}
                  className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#006492] hover:bg-[#004b6f] rounded-xl transition-all shadow-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
                  title="Ver Carnet de vacunas"
                >
                  <Syringe className="w-4 h-4 shrink-0" />
                  <span>Carnet de vacunas</span>
                </button>
              </div>
            </div>

            {/* General Info & Metrics Section including Peso Actual */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className="bg-slate-50/70 rounded-xl p-3 flex items-center gap-3 border border-slate-100 shadow-2xs">
                <div className="p-2.5 rounded-full bg-emerald-100/80 text-emerald-700 shrink-0">
                  <Scale className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Peso Actual</p>
                  <p className="text-xs font-bold text-slate-800 truncate">
                    {activePet.weight ? `${activePet.weight} kg` : 'Sin registrar'}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50/70 rounded-xl p-3 flex items-center gap-3 border border-slate-100 shadow-2xs">
                <div className="p-2.5 rounded-full bg-sky-100/80 text-sky-700 shrink-0">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Microchip N°</p>
                  <p className="font-mono text-xs font-bold text-slate-800 truncate">
                    {activePet.microchipId || 'Sin registrar'}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50/70 rounded-xl p-3 flex items-center gap-3 border border-slate-100 shadow-2xs">
                <div className="p-2.5 rounded-full bg-purple-100/80 text-purple-700 shrink-0">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Color</p>
                  <p className="text-xs font-bold text-slate-800 truncate">
                    {activePet.color || 'Sin registrar'}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50/70 rounded-xl p-3 flex items-center gap-3 border border-slate-100 shadow-2xs">
                <div className="p-2.5 rounded-full bg-amber-100/80 text-amber-800 shrink-0">
                  <Activity className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Observaciones</p>
                  <p className="text-xs text-slate-700 truncate" title={activePet.notes || 'Sin observaciones'}>
                    {activePet.notes || 'Sin observaciones'}
                  </p>
                </div>
              </div>
            </div>

            {/* Individual Vaccine Records Section */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-700">
                    <Syringe className="w-4 h-4" />
                  </div>
                  <h3 className="font-headline font-bold text-sm text-slate-800">
                    Registros Individuales de Vacunas
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowVaccinationModal(true)}
                  className="text-xs font-semibold text-[#006492] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Carnet completo</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {petVaccinations.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {petVaccinations.map((vac) => (
                    <div 
                      key={vac.id} 
                      className="bg-slate-50/70 hover:bg-slate-50 rounded-2xl p-4 border border-slate-200/80 transition-all space-y-3 shadow-2xs"
                    >
                      {/* Header row for individual vaccine */}
                      <div className="flex items-start justify-between gap-2 border-b border-slate-200/60 pb-2.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl shrink-0">
                            <Syringe className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Vacuna / Lote</p>
                            <h4 className="font-bold text-xs text-slate-800 truncate" title={vac.vaccineLot}>
                              {vac.vaccineLot || 'Sin especificar'}
                            </h4>
                          </div>
                        </div>
                      </div>

                      {/* Dates and Refuerzo */}
                      <div className="flex flex-col gap-2.5 text-xs">
                        <div className="space-y-0.5">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Fecha Aplicada</p>
                          <p className="font-semibold text-slate-700">{formatDate(vac.applicationDate)}</p>
                        </div>

                        <div className="space-y-0.5 pt-1 border-t border-slate-100">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Próximo Refuerzo</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <p className="font-bold text-amber-700 truncate">
                              {vac.nextDueDate ? formatDate(vac.nextDueDate) : 'No programado'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-slate-50 rounded-xl p-6 text-center border border-dashed border-slate-200 space-y-2">
                  <Syringe className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500 font-medium">No hay vacunas registradas para {activePet.name}.</p>
                  <button
                    onClick={() => setShowVaccinationModal(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006492] hover:underline pt-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Registrar primera vacuna</span>
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      <VaccinationCardModal
        isOpen={showVaccinationModal}
        onClose={() => setShowVaccinationModal(false)}
        pet={activePet}
        vaccinationRecords={vaccinationRecords}
        vets={vets}
        onAddVaccinationRecord={onAddVaccinationRecord}
        onUpdateVaccinationRecord={onUpdateVaccinationRecord}
        onDeleteVaccinationRecord={onDeleteVaccinationRecord}
      />

    </div>
  );
}

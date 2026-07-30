import React, { useState, useEffect } from 'react';
import { Pet, MedicalRecord, Veterinarian, VaccinationRecord } from '../types';
import ConfirmDialog from './ConfirmDialog';
import VaccinationCardModal from './VaccinationCardModal';
import PhotoUpload from './PhotoUpload';
import { getBirthDateLimits, validateBirthDate } from '../utils/dateUtils';
import { 
  Plus, 
  Trash2, 
  PawPrint, 
  ShieldAlert, 
  User, 
  Smartphone, 
  Mail, 
  Calendar, 
  Heart, 
  ClipboardList,
  ChevronRight,
  Info,
  Pencil,
  Syringe,
  X
} from 'lucide-react';

interface PetsProps {
  pets: Pet[];
  medicalRecords: MedicalRecord[];
  vaccinationRecords: VaccinationRecord[];
  vets: Veterinarian[];
  onAddPet: (newPet: Pet) => void;
  onDeletePet: (id: string) => void;
  onAddMedicalRecord: (record: MedicalRecord) => void;
  onAddVaccinationRecord: (record: VaccinationRecord) => void;
  onUpdateVaccinationRecord: (record: VaccinationRecord) => void;
  onDeleteVaccinationRecord: (id: string) => void;
  onUpdatePet: (updatedPet: Pet) => void;
  onSelectPet?: (pet: Pet) => void;
  onNavigateToTab?: (tab: 'dashboard' | 'pets' | 'vets' | 'register-pet') => void;
}

export default function Pets({ 
  pets, 
  medicalRecords, 
  vaccinationRecords,
  vets, 
  onAddPet, 
  onDeletePet, 
  onAddMedicalRecord,
  onAddVaccinationRecord,
  onUpdateVaccinationRecord,
  onDeleteVaccinationRecord,
  onUpdatePet,
  onSelectPet,
  onNavigateToTab
}: PetsProps) {
  const [selectedPet, setSelectedPet] = useState<Pet | null>(pets[0] || null);
  const [speciesFilter, setSpeciesFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [showVaccinationModal, setShowVaccinationModal] = useState(false);

  // Editing state
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<any>(null);

  const handleStartEdit = () => {
    if (!selectedPet) return;
    setEditForm({
      name: selectedPet.name,
      species: selectedPet.species,
      breed: selectedPet.breed,
      color: selectedPet.color || '',
      gender: selectedPet.gender,
      birthDate: selectedPet.birthDate,
      weight: selectedPet.weight.toString(),
      microchipId: selectedPet.microchipId,
      photoUrl: selectedPet.photoUrl,
      ownerName: selectedPet.ownerName,
      ownerPhone: selectedPet.ownerPhone,
      ownerEmail: selectedPet.ownerEmail,
      status: selectedPet.status,
      notes: selectedPet.notes || ''
    });
    setIsEditing(true);
  };

  const handleEditFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'name' || name === 'breed') {
      const lettersAndSpacesOnly = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 20);
      setEditForm((prev: any) => ({ ...prev, [name]: lettersAndSpacesOnly }));
      return;
    }

    if (name === 'color') {
      const colorLetters = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 40);
      setEditForm((prev: any) => ({ ...prev, [name]: colorLetters }));
      return;
    }

    if (name === 'notes') {
      const notesLetters = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 100);
      setEditForm((prev: any) => ({ ...prev, [name]: notesLetters }));
      return;
    }

    if (name === 'ownerName') {
      const ownerLetters = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 50);
      setEditForm((prev: any) => ({ ...prev, [name]: ownerLetters }));
      return;
    }

    if (name === 'microchipId') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 15);
      setEditForm((prev: any) => ({ ...prev, [name]: digitsOnly }));
      return;
    }

    if (name === 'weight') {
      if (value.includes('-') || (value !== '' && Number(value) < 0)) {
        return;
      }
      setEditForm((prev: any) => ({ ...prev, [name]: value }));
      return;
    }
    setEditForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const { min: minBirthDate, max: maxBirthDate } = getBirthDateLimits();

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPet || !editForm) return;

    // Validate Name
    const nameTrimmed = editForm.name.trim();
    if (!nameTrimmed) {
      alert('El nombre de la mascota es obligatorio.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(nameTrimmed)) {
      alert('El nombre de la mascota solo debe contener letras.');
      return;
    }
    if (nameTrimmed.length < 4 || nameTrimmed.length > 20) {
      alert('El nombre de la mascota debe tener entre 4 y 20 caracteres.');
      return;
    }

    // Validate Breed
    const breedTrimmed = editForm.breed.trim();
    if (!breedTrimmed) {
      alert('La raza es obligatoria.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(breedTrimmed)) {
      alert('La raza solo debe contener letras.');
      return;
    }
    if (breedTrimmed.length < 4 || breedTrimmed.length > 20) {
      alert('La raza debe tener entre 4 y 20 caracteres.');
      return;
    }

    // Validate Color
    const colorTrimmed = editForm.color ? editForm.color.trim() : '';
    if (!colorTrimmed) {
      alert('El color es obligatorio.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(colorTrimmed)) {
      alert('El color solo debe contener letras.');
      return;
    }
    if (colorTrimmed.length < 4 || colorTrimmed.length > 40) {
      alert('El color debe tener entre 4 y 40 caracteres.');
      return;
    }

    // Validate Owner Name
    const ownerNameTrimmed = editForm.ownerName ? editForm.ownerName.trim() : '';
    if (!ownerNameTrimmed) {
      alert('El nombre del propietario es obligatorio.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(ownerNameTrimmed)) {
      alert('El nombre del propietario solo debe contener letras.');
      return;
    }
    if (ownerNameTrimmed.length > 50) {
      alert('El nombre del propietario no puede superar los 50 caracteres.');
      return;
    }

    // Validate Notes
    const notesTrimmed = editForm.notes ? editForm.notes.trim() : '';
    if (notesTrimmed) {
      if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(notesTrimmed)) {
        alert('Las observaciones solo deben contener letras.');
        return;
      }
      if (notesTrimmed.length > 100) {
        alert('Las observaciones no pueden superar los 100 caracteres.');
        return;
      }
    }

    if (editForm.weight !== '' && editForm.weight !== undefined && Number(editForm.weight) < 0) {
      alert('El peso (kg) no puede ser un valor negativo.');
      return;
    }

    if (editForm.birthDate) {
      const birthValidation = validateBirthDate(editForm.birthDate);
      if (!birthValidation.isValid) {
        alert(birthValidation.error || 'La fecha de nacimiento no es válida.');
        return;
      }
    }

    if (editForm.microchipId && editForm.microchipId.trim()) {
      const cleanMicrochip = editForm.microchipId.trim();
      if (!/^\d{15}$/.test(cleanMicrochip)) {
        alert('El número de microchip debe constar de exactamente 15 dígitos numéricos (estándar ISO 11784/11785).');
        return;
      }
    }

    const updatedPet: Pet = {
      ...selectedPet,
      name: editForm.name.trim(),
      species: editForm.species,
      breed: editForm.breed.trim(),
      color: editForm.color ? editForm.color.trim() : '',
      gender: editForm.gender,
      birthDate: editForm.birthDate,
      weight: Number(editForm.weight) || selectedPet.weight,
      microchipId: editForm.microchipId.trim(),
      photoUrl: editForm.photoUrl.trim() || selectedPet.photoUrl,
      ownerName: editForm.ownerName.trim(),
      ownerPhone: editForm.ownerPhone.trim(),
      ownerEmail: editForm.ownerEmail.trim(),
      status: editForm.status,
      notes: editForm.notes ? editForm.notes.trim() : ''
    };

    onUpdatePet(updatedPet);
    setSelectedPet(updatedPet);
    setIsEditing(false);
    setEditForm(null);
  };

  // New Medical Record Form State
  const [showRecordForm, setShowRecordForm] = useState(false);
  const [recordData, setRecordData] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: '',
    type: 'Consulta',
    title: '',
    notes: '',
    vetName: ''
  });

  const handleAddRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPet) return;
    if (!recordData.title.trim() || !recordData.notes.trim() || !recordData.weight) {
      alert('Por favor, completa el título, las observaciones, la fecha y el peso.');
      return;
    }

    const weightValue = Number(recordData.weight);

    const newRecord: MedicalRecord = {
      id: `med-${Date.now()}`,
      petId: selectedPet.id,
      date: recordData.date || new Date().toISOString().split('T')[0],
      type: recordData.type,
      title: recordData.title,
      notes: recordData.notes,
      vetName: recordData.vetName || 'Clínica Conexión Mascota',
      weight: weightValue
    };

    onAddMedicalRecord(newRecord);

    if (weightValue && weightValue > 0) {
      const updatedPet: Pet = {
        ...selectedPet,
        weight: weightValue
      };
      onUpdatePet(updatedPet);
      setSelectedPet(updatedPet);
    }

    setRecordData({
      date: new Date().toISOString().split('T')[0],
      weight: '',
      type: 'Consulta',
      title: '',
      notes: '',
      vetName: ''
    });
    setShowRecordForm(false);
  };

  const filteredPets = pets.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecies = speciesFilter === 'all' || p.species === speciesFilter;
    return matchesSearch && matchesSpecies;
  });

  const selectedPetRecords = selectedPet 
    ? medicalRecords.filter(r => r.petId === selectedPet.id)
    : [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-enter">
      {/* Left Sidebar: Pets Directory (5 cols) */}
      <div className="lg:col-span-5 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-headline font-bold text-2xl text-slate-800 tracking-tight">Directorio de Mascotas</h1>
          </div>
        </div>

        {/* Species Filter */}
        <div className="glass-panel p-2.5 rounded-2xl">
          <div className="flex gap-1.5 overflow-x-auto">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'dog', label: 'Perros' },
              { id: 'cat', label: 'Gatos' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSpeciesFilter(tab.id)}
                className={`px-3 py-1 text-[11px] font-bold rounded-lg uppercase tracking-wider shrink-0 transition-all ${
                  speciesFilter === tab.id 
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-500'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Directory Listing Grid ("cuadros compactos") */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 max-h-[520px] overflow-y-auto pr-0.5 pb-1">
          {filteredPets.length === 0 ? (
            <div className="col-span-3 sm:col-span-4 glass-panel p-6 text-center text-slate-400 rounded-2xl">
              <ShieldAlert className="w-6 h-6 text-slate-300 mx-auto mb-1.5" />
              <p className="text-xs">No se encontraron mascotas.</p>
            </div>
          ) : (
            filteredPets.map(pet => {
              const isSelected = selectedPet?.id === pet.id;
              return (
                <div
                  key={pet.id}
                  onClick={() => {
                    setSelectedPet(pet);
                    setIsEditing(false);
                    setEditForm(null);
                    if (onSelectPet) onSelectPet(pet);
                  }}
                  className={`p-2 rounded-xl cursor-pointer border transition-all text-center flex flex-col items-center justify-center relative overflow-hidden group min-h-[96px] ${
                    isSelected 
                      ? 'bg-sky-50/80 border-[#006492] shadow-xs ring-2 ring-[#006492]/20' 
                      : 'bg-white border-slate-100 hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#006492]" />
                  )}

                  <div className="relative shrink-0 mb-1">
                    <img 
                      src={pet.photoUrl} 
                      alt={pet.name} 
                      className="w-12 h-12 rounded-xl object-cover border border-white shadow-xs group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <span className={`absolute -bottom-0.5 -right-0.5 p-0.5 rounded-full text-white shadow-xs ${
                      isSelected ? 'bg-[#006492]' : 'bg-slate-400 group-hover:bg-[#006492]'
                    } transition-colors`}>
                      <PawPrint className="w-1.5 h-1.5" />
                    </span>
                  </div>

                  <div className="w-full px-0.5">
                    <h3 className="font-headline font-bold text-slate-800 text-[12px] sm:text-[13px] leading-tight truncate">{pet.name}</h3>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right Content View: Selected Pet Details & Records (7 cols) */}
      <div className="lg:col-span-7">
        {selectedPet ? (
          isEditing && editForm ? (
            <div className="glass-panel rounded-2xl p-6 md:p-8 border border-[#006492]/20 bg-white shadow-xl relative overflow-hidden animate-enter text-left">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                <h2 className="font-headline font-bold text-xl text-slate-800 tracking-tight flex items-center gap-2">
                  <Pencil className="w-5 h-5 text-[#006492]" /> Modificar información
                </h2>
                <button
                  onClick={() => {
                    setIsEditing(false);
                    setEditForm(null);
                  }}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleEditSubmit} className="space-y-6">
                {/* Section: Pet Details */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold text-[#006492] uppercase tracking-wider">Datos de la Mascota</h4>
                  
                  <PhotoUpload
                    value={editForm.photoUrl}
                    onChange={(url) => setEditForm((prev: any) => ({ ...prev, photoUrl: url }))}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Nombre de Mascota *</label>
                        <span className={`text-[9px] font-mono font-semibold ${editForm.name.trim().length >= 4 && editForm.name.trim().length <= 20 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {editForm.name.length}/20 (mín. 4)
                        </span>
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={editForm.name}
                        onChange={handleEditFormChange}
                        placeholder="Ej. Tobías"
                        maxLength={20}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras (entre 4 y 20 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Especie</label>
                      <select
                        name="species"
                        value={editForm.species}
                        onChange={handleEditFormChange}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                      >
                        <option value="dog">Perro</option>
                        <option value="cat">Gato</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Raza / Variedad *</label>
                        <span className={`text-[9px] font-mono font-semibold ${editForm.breed.trim().length >= 4 && editForm.breed.trim().length <= 20 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {editForm.breed.length}/20 (mín. 4)
                        </span>
                      </div>
                      <input
                        type="text"
                        name="breed"
                        value={editForm.breed}
                        onChange={handleEditFormChange}
                        placeholder="Ej. Cocker Spaniel"
                        maxLength={20}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras (entre 4 y 20 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Color *</label>
                        <span className={`text-[9px] font-mono font-semibold ${editForm.color?.trim().length >= 4 && editForm.color?.trim().length <= 40 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {editForm.color?.length || 0}/40 (mín. 4)
                        </span>
                      </div>
                      <input
                        type="text"
                        name="color"
                        value={editForm.color}
                        onChange={handleEditFormChange}
                        placeholder="Ej. Blanco canela"
                        maxLength={40}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras (entre 4 y 40 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Género</label>
                      <select
                        name="gender"
                        value={editForm.gender}
                        onChange={handleEditFormChange}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                      >
                        <option value="Macho">Macho</option>
                        <option value="Hembra">Hembra</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Peso (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        name="weight"
                        value={editForm.weight}
                        onChange={handleEditFormChange}
                        placeholder="12.5"
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                      />
                      <p className="text-[9px] text-slate-400">No puede ser un valor negativo</p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Fecha de Nacimiento</label>
                      <input
                        type="date"
                        name="birthDate"
                        value={editForm.birthDate}
                        min={minBirthDate}
                        max={maxBirthDate}
                        onChange={handleEditFormChange}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                      />
                      <p className="text-[9px] text-slate-400">No puede ser mayor a 15 años atrás</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">N° de Microchip</label>
                        {editForm?.microchipId && (
                          <span className={`text-[9px] font-mono font-semibold ${editForm.microchipId.length === 15 ? 'text-emerald-600' : 'text-amber-600'}`}>
                            {editForm.microchipId.length}/15 dígitos
                          </span>
                        )}
                      </div>
                      <input
                        type="text"
                        name="microchipId"
                        value={editForm.microchipId}
                        onChange={handleEditFormChange}
                        placeholder="Ej. 981020000123456"
                        maxLength={15}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all font-mono"
                      />
                      <p className="text-[9px] text-slate-400">Estándar ISO 11784/11785 (15 dígitos numéricos)</p>
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <div className="flex justify-between items-center">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Observaciones</label>
                        <span className={`text-[9px] font-mono font-semibold ${editForm.notes?.length > 0 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {editForm.notes?.length || 0}/100
                        </span>
                      </div>
                      <textarea
                        name="notes"
                        value={editForm.notes}
                        onChange={handleEditFormChange}
                        maxLength={100}
                        rows={2}
                        placeholder="Observaciones particulares, alergias o notas adicionales (solo letras)"
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all resize-none"
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 100 caracteres)</p>
                    </div>
                  </div>
                </div>

                {/* Section: Owner Details */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h4 className="text-[10px] font-bold text-[#006492] uppercase tracking-wider">Datos del Propietario</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1 md:col-span-2">
                      <div className="flex justify-between items-center">
                        <label className="text-[8px] font-bold text-slate-400 uppercase">Nombre Completo *</label>
                        <span className={`text-[9px] font-mono font-semibold ${editForm.ownerName?.trim().length > 0 && editForm.ownerName?.trim().length <= 50 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {editForm.ownerName?.length || 0}/50
                        </span>
                      </div>
                      <input
                        type="text"
                        name="ownerName"
                        value={editForm.ownerName}
                        onChange={handleEditFormChange}
                        placeholder="Ej. Roberto Sánchez"
                        maxLength={50}
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 50 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[8px] font-bold text-slate-400 uppercase">Teléfono de Contacto</label>
                      <input
                        type="text"
                        name="ownerPhone"
                        value={editForm.ownerPhone}
                        onChange={handleEditFormChange}
                        placeholder="+34 600 112 233"
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[8px] font-bold text-slate-400 uppercase">Email</label>
                      <input
                        type="email"
                        name="ownerEmail"
                        value={editForm.ownerEmail}
                        onChange={handleEditFormChange}
                        placeholder="roberto@email.com"
                        className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setEditForm(null);
                    }}
                    className="px-4 py-2 text-slate-400 text-xs font-bold hover:bg-slate-100 rounded-xl transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#006492] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#004b6f] active:scale-95 transition-all shadow-md"
                  >
                    Guardar Cambios
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
            
            {/* Patient Header Card */}
            <div className="glass-panel rounded-2xl p-6 bg-white border border-slate-100 shadow-xs relative overflow-hidden">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <img 
                    src={selectedPet.photoUrl} 
                    alt={selectedPet.name} 
                    className="w-24 h-24 rounded-2xl object-cover border-2 border-slate-50 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-2 w-full">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="font-headline font-bold text-2xl text-slate-800">{selectedPet.name}</h2>
                      <p className="text-xs text-slate-500 font-medium">{selectedPet.breed} • {selectedPet.gender}</p>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        onClick={() => setShowVaccinationModal(true)}
                        className="px-3.5 py-1.5 text-xs font-bold text-white bg-[#006492] hover:bg-[#004b6f] rounded-xl transition-all shadow-xs flex items-center gap-1.5"
                        title="Carnet Vacunas"
                      >
                        <Syringe className="w-3.5 h-3.5" /> Carnet Vacunas
                      </button>

                      <button
                        onClick={handleStartEdit}
                        className="px-3 py-1.5 text-xs font-bold text-[#006492] hover:bg-[#006492]/5 border border-[#006492]/20 hover:border-[#006492] rounded-xl transition-all flex items-center gap-1.5"
                        title="Modificar información"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Modificar información
                      </button>

                      <button 
                        onClick={() => setIsDeleteDialogOpen(true)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Eliminar Mascota"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Quick stats row */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-100 text-left">
                    <div className="text-xs">
                      <p className="text-slate-400 font-medium text-[9px] uppercase tracking-wider">Peso registrado</p>
                      <p className="font-mono text-slate-700 font-bold mt-0.5">{selectedPet.weight} kg</p>
                    </div>
                    <div className="text-xs">
                      <p className="text-slate-400 font-medium text-[9px] uppercase tracking-wider">Color</p>
                      <p className="text-slate-700 font-semibold mt-0.5 truncate">{selectedPet.color || 'No especificado'}</p>
                    </div>
                    <div className="text-xs">
                      <p className="text-slate-400 font-medium text-[9px] uppercase tracking-wider">Microchip N°</p>
                      <p className="font-mono text-slate-700 font-semibold mt-0.5">{selectedPet.microchipId}</p>
                    </div>
                    <div className="text-xs">
                      <p className="text-slate-400 font-medium text-[9px] uppercase tracking-wider">Fecha Nacimiento</p>
                      <p className="text-slate-700 font-semibold mt-0.5">{selectedPet.birthDate}</p>
                    </div>
                  </div>

                  {selectedPet.notes && (
                    <div className="pt-3 border-t border-slate-100 text-xs text-left">
                      <p className="text-slate-400 font-medium text-[9px] uppercase tracking-wider">Observaciones</p>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">{selectedPet.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Owner contact details card */}
            <div className="glass-panel rounded-2xl p-4 bg-slate-50 border border-slate-100">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#006492]" /> Propietario de la Mascota
              </h4>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-700 font-medium">
                <span className="flex items-center gap-1"><span className="text-slate-400">Nombre:</span> {selectedPet.ownerName}</span>
                <span className="flex items-center gap-1"><Smartphone className="w-3.5 h-3.5 text-slate-400" /> {selectedPet.ownerPhone}</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-400" /> {selectedPet.ownerEmail}</span>
              </div>
            </div>

            {/* Medical Log / Records section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline font-bold text-base text-slate-800 flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-[#006492]" />
                  Historial Clínico
                </h3>

                <button
                  onClick={() => setShowRecordForm(!showRecordForm)}
                  className="px-3 py-1.5 bg-emerald-550 border border-emerald-100 hover:bg-slate-100 text-emerald-800 text-xs font-bold uppercase tracking-wide rounded-xl transition-all"
                >
                  {showRecordForm ? 'Cerrar Registro' : '+ Agregar Observación'}
                </button>
              </div>

              {/* Add Clinical record form */}
              {showRecordForm && (
                <div className="glass-panel rounded-2xl p-5 border border-emerald-100 bg-emerald-50/10 space-y-3">
                  <h4 className="text-xs font-bold text-emerald-800">Añadir nueva entrada al Historial Clínico</h4>
                  
                  <form onSubmit={handleAddRecordSubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-0.5">
                        <label className="text-[8px] font-bold text-slate-400 uppercase">Tipo de Entrada</label>
                        <select
                          value={recordData.type}
                          onChange={(e) => setRecordData(prev => ({ ...prev, type: e.target.value }))}
                          className="w-full px-2.5 py-1.5 bg-white text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492]"
                        >
                          <option value="Consulta">Consulta General</option>
                          <option value="Cirugía">Intervención Quirúrgica</option>
                          <option value="Tratamiento">Seguimiento / Tratamiento</option>
                        </select>
                      </div>

                      <div className="space-y-0.5">
                        <label className="text-[8px] font-bold text-slate-400 uppercase">Nombre del Veterinario *</label>
                        <select
                          value={recordData.vetName}
                          onChange={(e) => setRecordData(prev => ({ ...prev, vetName: e.target.value }))}
                          className="w-full px-2.5 py-1.5 bg-white text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492]"
                          required
                        >
                          <option value="">Seleccionar Veterinario...</option>
                          {vets.map(v => (
                            <option key={v.id} value={v.name}>
                              {v.name} ({v.specialty})
                            </option>
                          ))}
                          <option value="Clínica Conexión Mascota">Clínica Conexión Mascota (General)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <label className="text-[8px] font-bold text-slate-400 uppercase">Título de Diagnóstico / Motivo *</label>
                      <input
                        type="text"
                        value={recordData.title}
                        onChange={(e) => setRecordData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Ej. Otitis externa leve / Chequeo anual"
                        className="w-full px-2.5 py-1.5 bg-white text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492]"
                        required
                      />
                    </div>

                    <div className="space-y-0.5">
                      <label className="text-[8px] font-bold text-slate-400 uppercase">Observaciones y Recetas Médicas *</label>
                      <textarea
                        value={recordData.notes}
                        onChange={(e) => setRecordData(prev => ({ ...prev, notes: e.target.value }))}
                        placeholder="Escribe aquí las observaciones clínicas detalladas..."
                        rows={3}
                        className="w-full px-2.5 py-1.5 bg-white text-xs rounded-lg border border-slate-200 outline-none resize-none focus:border-[#006492]"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-0.5">
                        <label className="text-[8px] font-bold text-slate-400 uppercase">Fecha *</label>
                        <input
                          type="date"
                          value={recordData.date}
                          onChange={(e) => setRecordData(prev => ({ ...prev, date: e.target.value }))}
                          className="w-full px-2.5 py-1.5 bg-white text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492]"
                          required
                        />
                      </div>

                      <div className="space-y-0.5">
                        <label className="text-[8px] font-bold text-slate-400 uppercase">Peso (kg) *</label>
                        <input
                          type="number"
                          step="0.1"
                          min="0.1"
                          value={recordData.weight}
                          onChange={(e) => setRecordData(prev => ({ ...prev, weight: e.target.value }))}
                          placeholder="Ej. 12.5"
                          className="w-full px-2.5 py-1.5 bg-white text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492]"
                          required
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowRecordForm(false)}
                        className="px-3 py-1 hover:bg-slate-50 text-slate-500 rounded-lg text-xs font-bold uppercase"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold uppercase hover:bg-emerald-700"
                      >
                        Registrar Entrada
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Record Timeline items */}
              <div className="space-y-4">
                {selectedPetRecords.length === 0 ? (
                  <div className="text-center py-8 bg-slate-50 rounded-2xl text-slate-400 text-xs">
                    No hay antecedentes clínicos registrados para esta mascota.
                  </div>
                ) : (
                  [...selectedPetRecords].reverse().map(record => (
                    <div key={record.id} className="p-5 bg-white border border-slate-100 rounded-2xl relative overflow-hidden flex items-start gap-4 shadow-2xs hover:shadow-xs transition-all text-left">
                      <div className="shrink-0 p-2.5 bg-sky-50 text-[#006492] rounded-xl font-bold text-xs uppercase text-center w-14">
                        <Calendar className="w-4 h-4 mx-auto mb-1 text-[#006492]" />
                        <span className="text-[9px] text-slate-500 font-semibold">{record.date ? record.date.split('-')[2] : 'D'}</span>
                      </div>

                      <div className="space-y-1 w-full">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <h4 className="font-bold text-slate-800 text-sm leading-snug">{record.title}</h4>
                          <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider ${
                            record.type === 'Vacuna' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                            record.type === 'Desparasitación' ? 'bg-amber-50 text-amber-700' :
                            record.type === 'Cirugía' ? 'bg-red-50 text-red-700' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {record.type}
                          </span>
                        </div>

                        <p className="text-slate-600 text-xs leading-relaxed font-sans">{record.notes}</p>
                        
                        <div className="pt-2 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-semibold flex-wrap gap-2">
                          <span>Médico: {record.vetName}</span>
                          {record.weight !== undefined && record.weight > 0 && (
                            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono text-[9px]">
                              Peso: {record.weight} kg
                            </span>
                          )}
                          <span>{record.date}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            </div>
          )
        ) : (
          <div className="glass-panel p-12 text-center text-slate-400 rounded-2xl h-full flex flex-col items-center justify-center">
            <Info className="w-12 h-12 text-slate-200 mb-3" />
            <h3 className="font-headline font-bold text-slate-700 text-base">Ninguna mascota seleccionada</h3>
            <p className="text-xs text-slate-400 mt-1">Registra o selecciona un paciente del directorio para ver su historial clínico completo.</p>
          </div>
        )}
      </div>
      {selectedPet && (
        <>
          <ConfirmDialog
            isOpen={isDeleteDialogOpen}
            title="¿Eliminar Mascota?"
            message={`¿Estás seguro de que deseas eliminar la ficha médica de ${selectedPet.name}? Esta acción no se puede deshacer y borrará permanentemente todo su historial.`}
            onConfirm={() => {
              onDeletePet(selectedPet.id);
              setSelectedPet(pets[0] || null);
              setIsDeleteDialogOpen(false);
            }}
            onCancel={() => setIsDeleteDialogOpen(false)}
          />

          <VaccinationCardModal
            isOpen={showVaccinationModal}
            onClose={() => setShowVaccinationModal(false)}
            pet={selectedPet}
            vaccinationRecords={vaccinationRecords}
            vets={vets}
            onAddVaccinationRecord={onAddVaccinationRecord}
            onUpdateVaccinationRecord={onUpdateVaccinationRecord}
            onDeleteVaccinationRecord={onDeleteVaccinationRecord}
          />
        </>
      )}
    </div>
  );
}

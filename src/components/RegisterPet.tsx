import React, { useState } from 'react';
import { Pet } from '../types';
import { PawPrint, Sparkle, ArrowLeft } from 'lucide-react';
import { getBirthDateLimits, validateBirthDate } from '../utils/dateUtils';
import PhotoUpload from './PhotoUpload';

interface RegisterPetProps {
  onAddPet: (newPet: Pet) => void;
  onNavigateToTab: (tab: 'dashboard' | 'vets' | 'pets' | 'register-pet') => void;
}

export default function RegisterPet({ onAddPet, onNavigateToTab }: RegisterPetProps) {
  const [formData, setFormData] = useState({
    name: '',
    species: 'dog',
    breed: '',
    color: '',
    gender: 'Macho',
    birthDate: '',
    weight: '',
    microchipId: '',
    photoUrl: '',
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    notes: ''
  });

  const [formError, setFormError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { min: minBirthDate, max: maxBirthDate } = getBirthDateLimits();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'name' || name === 'breed') {
      // Allow only letters (including Spanish accents) and spaces, max 20 characters
      const lettersAndSpacesOnly = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 20);
      setFormData(prev => ({ ...prev, [name]: lettersAndSpacesOnly }));
      return;
    }

    if (name === 'color') {
      // Allow only letters and spaces, max 40 characters
      const colorLetters = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 40);
      setFormData(prev => ({ ...prev, [name]: colorLetters }));
      return;
    }

    if (name === 'notes') {
      // Allow only letters and spaces, max 100 characters
      const notesLetters = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 100);
      setFormData(prev => ({ ...prev, [name]: notesLetters }));
      return;
    }

    if (name === 'ownerName') {
      // Allow only letters and spaces, max 50 characters
      const ownerLetters = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 50);
      setFormData(prev => ({ ...prev, [name]: ownerLetters }));
      return;
    }

    if (name === 'microchipId') {
      // Allow only digits and limit to max 15 characters
      const digitsOnly = value.replace(/\D/g, '').slice(0, 15);
      setFormData(prev => ({ ...prev, [name]: digitsOnly }));
      return;
    }

    if (name === 'weight') {
      // Do not allow negative values or minus sign
      if (value.includes('-') || (value !== '' && Number(value) < 0)) {
        return;
      }
      setFormData(prev => ({ ...prev, [name]: value }));
      return;
    }
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate Name (Nombre Mascota)
    const nameTrimmed = formData.name.trim();
    if (!nameTrimmed) {
      setFormError('El nombre de la mascota es obligatorio.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(nameTrimmed)) {
      setFormError('El nombre de la mascota solo debe contener letras.');
      return;
    }
    if (nameTrimmed.length < 4 || nameTrimmed.length > 20) {
      setFormError('El nombre de la mascota debe tener entre 4 y 20 caracteres.');
      return;
    }

    // Validate Breed (Raza)
    const breedTrimmed = formData.breed.trim();
    if (!breedTrimmed) {
      setFormError('La raza es obligatoria.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(breedTrimmed)) {
      setFormError('La raza solo debe contener letras.');
      return;
    }
    if (breedTrimmed.length < 4 || breedTrimmed.length > 20) {
      setFormError('La raza debe tener entre 4 y 20 caracteres.');
      return;
    }

    // Validate Color
    const colorTrimmed = formData.color.trim();
    if (!colorTrimmed) {
      setFormError('El color es obligatorio.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(colorTrimmed)) {
      setFormError('El color solo debe contener letras.');
      return;
    }
    if (colorTrimmed.length < 4 || colorTrimmed.length > 40) {
      setFormError('El color debe tener entre 4 y 40 caracteres.');
      return;
    }

    // Validate Owner Name
    const ownerNameTrimmed = formData.ownerName.trim();
    if (!ownerNameTrimmed) {
      setFormError('El nombre del propietario es obligatorio.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(ownerNameTrimmed)) {
      setFormError('El nombre del propietario solo debe contener letras.');
      return;
    }
    if (ownerNameTrimmed.length > 50) {
      setFormError('El nombre del propietario no puede superar los 50 caracteres.');
      return;
    }

    // Validate Notes
    const notesTrimmed = formData.notes.trim();
    if (notesTrimmed) {
      if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(notesTrimmed)) {
        setFormError('Las observaciones solo deben contener letras.');
        return;
      }
      if (notesTrimmed.length > 100) {
        setFormError('Las observaciones no pueden superar los 100 caracteres.');
        return;
      }
    }

    if (formData.weight !== '' && formData.weight !== undefined && Number(formData.weight) < 0) {
      setFormError('El peso (kg) no puede ser un valor negativo.');
      return;
    }

    if (formData.birthDate) {
      const birthValidation = validateBirthDate(formData.birthDate);
      if (!birthValidation.isValid) {
        setFormError(birthValidation.error || 'La fecha de nacimiento no es válida.');
        return;
      }
    }

    if (formData.microchipId.trim()) {
      const cleanMicrochip = formData.microchipId.trim();
      if (!/^\d{15}$/.test(cleanMicrochip)) {
        setFormError('El número de microchip debe constar de exactamente 15 dígitos numéricos (formato estándar ISO 11784/11785).');
        return;
      }
    }

    const newPet: Pet = {
      id: `pet-${Date.now()}`,
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      color: formData.color.trim(),
      gender: formData.gender,
      birthDate: formData.birthDate || new Date().toISOString().split('T')[0],
      weight: Number(formData.weight) || 10,
      microchipId: formData.microchipId || `981020000${Math.floor(100 + Math.random() * 900)}`,
      photoUrl: formData.photoUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400',
      status: 'Activo',
      ownerName: formData.ownerName,
      ownerPhone: formData.ownerPhone || '+34 600 000 000',
      ownerEmail: formData.ownerEmail || 'propietario@vetconnect.com',
      notes: formData.notes.trim()
    };

    onAddPet(newPet);
    setFormError(null);
    setSuccessMessage(`¡Mascota ${newPet.name} registrada con éxito!`);

    // Reset form
    setFormData({
      name: '',
      species: 'dog',
      breed: '',
      color: '',
      gender: 'Macho',
      birthDate: '',
      weight: '',
      microchipId: '',
      photoUrl: '',
      ownerName: '',
      ownerPhone: '',
      ownerEmail: '',
      notes: ''
    });

    // Auto-navigate to pets tab after a short delay
    setTimeout(() => {
      onNavigateToTab('pets');
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Header with back button */}
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigateToTab('pets')}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
              title="Volver a Mascotas"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-headline font-bold text-2xl text-slate-800 tracking-tight">Mascota</h1>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6 md:p-8 border border-[#006492]/10 bg-white shadow-xl relative overflow-hidden">
        
        {/* Background decorative shine */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#006492]/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

        {formError && (
          <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold text-center border border-red-100 animate-pulse">
            {formError}
          </div>
        )}

        {successMessage && (
          <div className="mt-4 p-4 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-semibold text-center border border-emerald-100 flex items-center justify-center gap-2 animate-fade-in">
            <Sparkle className="w-4 h-4 text-emerald-500 animate-spin" />
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          
          {/* Section: Pet Details */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-[#006492] uppercase tracking-wider">Datos de la Mascota</h4>

            <PhotoUpload
              value={formData.photoUrl}
              onChange={(url) => setFormData(prev => ({ ...prev, photoUrl: url }))}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Nombre de Mascota *</label>
                  <span className={`text-[9px] font-mono font-semibold ${formData.name.trim().length >= 4 && formData.name.trim().length <= 20 ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {formData.name.length}/20 (mín. 4)
                  </span>
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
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
                  value={formData.species}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                >
                  <option value="dog">Perro</option>
                  <option value="cat">Gato</option>
                </select>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Raza / Variedad *</label>
                  <span className={`text-[9px] font-mono font-semibold ${formData.breed.trim().length >= 4 && formData.breed.trim().length <= 20 ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {formData.breed.length}/20 (mín. 4)
                  </span>
                </div>
                <input
                  type="text"
                  name="breed"
                  value={formData.breed}
                  onChange={handleInputChange}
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
                  <span className={`text-[9px] font-mono font-semibold ${formData.color.trim().length >= 4 && formData.color.trim().length <= 40 ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {formData.color.length}/40 (mín. 4)
                  </span>
                </div>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleInputChange}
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
                  value={formData.gender}
                  onChange={handleInputChange}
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
                  value={formData.weight}
                  onChange={handleInputChange}
                  placeholder="12.5"
                  className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                />
                <p className="text-[9px] text-slate-400">No puede ser un valor negativo</p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">N° de Microchip</label>
                  {formData.microchipId && (
                    <span className={`text-[9px] font-mono font-semibold ${formData.microchipId.length === 15 ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {formData.microchipId.length}/15 dígitos
                    </span>
                  )}
                </div>
                <input
                  type="text"
                  name="microchipId"
                  value={formData.microchipId}
                  onChange={handleInputChange}
                  placeholder="Ej. 981020000123456"
                  maxLength={15}
                  className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all font-mono"
                />
                <p className="text-[9px] text-slate-400">Estándar ISO 11784/11785 (15 dígitos numéricos)</p>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Fecha de Nacimiento</label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  min={minBirthDate}
                  max={maxBirthDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                />
                <p className="text-[9px] text-slate-400">No puede ser mayor a 15 años atrás</p>
              </div>

              <div className="space-y-1 md:col-span-2">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">Observaciones</label>
                  <span className={`text-[9px] font-mono font-semibold ${formData.notes.length > 0 ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {formData.notes.length}/100
                  </span>
                </div>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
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
                  <span className={`text-[9px] font-mono font-semibold ${formData.ownerName.trim().length > 0 && formData.ownerName.trim().length <= 50 ? 'text-emerald-600' : 'text-slate-400'}`}>
                    {formData.ownerName.length}/50
                  </span>
                </div>
                <input
                  type="text"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleInputChange}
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
                  value={formData.ownerPhone}
                  onChange={handleInputChange}
                  placeholder="+34 600 112 233"
                  className="w-full px-3 py-2 bg-slate-50/50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492] focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[8px] font-bold text-slate-400 uppercase">Email</label>
                <input
                  type="email"
                  name="ownerEmail"
                  value={formData.ownerEmail}
                  onChange={handleInputChange}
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
              onClick={() => onNavigateToTab('pets')}
              className="px-4 py-2 text-slate-400 text-xs font-bold hover:bg-slate-100 rounded-xl transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#006492] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#004b6f] active:scale-95 transition-all shadow-md"
            >
              Registrar Mascota
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}

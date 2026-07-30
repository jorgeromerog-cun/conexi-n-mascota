import React, { useState } from 'react';
import { Veterinarian, Clinic } from '../types';
import ConfirmDialog from './ConfirmDialog';
import { 
  Building2, 
  UserCheck, 
  Plus, 
  Trash2, 
  Phone, 
  Mail, 
  Check, 
  AlertCircle,
  Search,
  User,
  HeartHandshake,
  MapPin,
  Pencil,
  X
} from 'lucide-react';

interface VeterinariansProps {
  vets: Veterinarian[];
  onAddVet: (newVet: Veterinarian) => void;
  onDeleteVet: (id: string) => void;
  onUpdateVet: (updatedVet: Veterinarian) => void;
  clinics: Clinic[];
  onAddClinic: (newClinic: Clinic) => void;
  onDeleteClinic: (id: string) => void;
  onUpdateClinic: (updatedClinic: Clinic) => void;
}

export default function Veterinarians({ 
  vets, 
  onAddVet, 
  onDeleteVet, 
  onUpdateVet,
  clinics, 
  onAddClinic, 
  onDeleteClinic,
  onUpdateClinic
}: VeterinariansProps) {
  // Navigation tabs for the module
  const [activeSubTab, setActiveSubTab] = useState<'clinics' | 'vets'>('clinics');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Form states - Clinic
  const [clinicForm, setClinicForm] = useState({
    name: '',
    phone: '',
    email: '',
    ciudad: '',
    dirección: '',
    barrios: ''
  });

  // Form states - Veterinarian
  const [vetForm, setVetForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    clinicId: ''
  });

  // Editing states
  const [editingClinic, setEditingClinic] = useState<Clinic | null>(null);
  const [editingVet, setEditingVet] = useState<Veterinarian | null>(null);

  const [clinicError, setClinicError] = useState<string | null>(null);
  const [clinicSuccess, setClinicSuccess] = useState<boolean>(false);

  const [vetError, setVetError] = useState<string | null>(null);
  const [vetSuccess, setVetSuccess] = useState<boolean>(false);

  // Deletion confirmation states
  const [deletingClinicId, setDeletingClinicId] = useState<string | null>(null);
  const [deletingVetId, setDeletingVetId] = useState<string | null>(null);

  const deletingClinic = clinics.find(c => c.id === deletingClinicId);
  const deletingVet = vets.find(v => v.id === deletingVetId);

  // Handlers - Edit Clinic
  const handleEditClinicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!editingClinic) return;
    const { name, value } = e.target;

    if (name === 'name') {
      setEditingClinic(prev => prev ? ({ ...prev, name: value.slice(0, 50) }) : null);
      return;
    }
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 15);
      setEditingClinic(prev => prev ? ({ ...prev, phone: digitsOnly }) : null);
      return;
    }
    if (name === 'ciudad') {
      const lettersAndSpacesOnly = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 30);
      setEditingClinic(prev => prev ? ({ ...prev, ciudad: lettersAndSpacesOnly }) : null);
      return;
    }
    if (name === 'barrios') {
      setEditingClinic(prev => prev ? ({ ...prev, barrios: value.slice(0, 30) }) : null);
      return;
    }

    setEditingClinic(prev => prev ? ({ ...prev, [name]: value }) : null);
  };

  const handleEditClinicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingClinic) return;

    const { name, phone, email, ciudad, dirección, barrios } = editingClinic;

    if (!name.trim()) {
      setClinicError('El nombre de la clínica es requerido.');
      return;
    }
    if (name.trim().length > 50) {
      setClinicError('El nombre de la clínica no puede superar los 50 caracteres.');
      return;
    }
    if (!phone.trim()) {
      setClinicError('El teléfono de la clínica es requerido.');
      return;
    }
    if (!/^\d+$/.test(phone.trim())) {
      setClinicError('El teléfono de contacto solo debe contener números.');
      return;
    }
    if (phone.trim().length > 15) {
      setClinicError('El teléfono de contacto no puede superar los 15 caracteres.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setClinicError('Por favor ingrese un correo electrónico válido.');
      return;
    }
    if (!ciudad?.trim()) {
      setClinicError('La ciudad es requerida.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(ciudad.trim())) {
      setClinicError('La ciudad solo debe contener letras.');
      return;
    }
    if (ciudad.trim().length > 30) {
      setClinicError('La ciudad no puede superar los 30 caracteres.');
      return;
    }
    if (!dirección?.trim()) {
      setClinicError('La dirección es requerida.');
      return;
    }
    if (!barrios?.trim()) {
      setClinicError('El barrio es requerido.');
      return;
    }
    if (barrios.trim().length > 30) {
      setClinicError('El barrio no puede superar los 30 caracteres.');
      return;
    }

    setClinicError(null);

    const updatedClinic: Clinic = {
      ...editingClinic,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      ciudad: ciudad.trim(),
      dirección: dirección.trim(),
      barrios: barrios.trim()
    };

    onUpdateClinic(updatedClinic);
    setClinicSuccess(true);
    setEditingClinic(null);

    setTimeout(() => {
      setClinicSuccess(false);
    }, 3000);
  };

  // Handlers - Edit Veterinarian
  const handleEditVetChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!editingVet) return;
    const { name, value } = e.target;

    if (name === 'firstName' || name === 'lastName') {
      const lettersAndSpacesOnly = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 30);
      setEditingVet(prev => prev ? ({ ...prev, [name]: lettersAndSpacesOnly }) : null);
      return;
    }

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 15);
      setEditingVet(prev => prev ? ({ ...prev, phone: digitsOnly }) : null);
      return;
    }

    setEditingVet(prev => prev ? ({ ...prev, [name]: value }) : null);
  };

  const handleEditVetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVet) return;

    const { firstName, lastName, phone, email, clinicId } = editingVet;

    if (!firstName.trim()) {
      setVetError('El nombre completo es requerido.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(firstName.trim())) {
      setVetError('El nombre completo solo debe contener letras.');
      return;
    }
    if (firstName.trim().length > 30) {
      setVetError('El nombre completo no puede superar los 30 caracteres.');
      return;
    }

    if (!lastName.trim()) {
      setVetError('El apellido es requerido.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(lastName.trim())) {
      setVetError('El apellido solo debe contener letras.');
      return;
    }
    if (lastName.trim().length > 30) {
      setVetError('El apellido no puede superar los 30 caracteres.');
      return;
    }
    if (!phone.trim()) {
      setVetError('El teléfono es requerido.');
      return;
    }
    if (!/^\d+$/.test(phone.trim())) {
      setVetError('El teléfono solo debe contener números.');
      return;
    }
    if (phone.trim().length > 15) {
      setVetError('El teléfono no puede superar los 15 caracteres.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setVetError('Por favor ingrese un correo electrónico válido.');
      return;
    }

    setVetError(null);

    const fullName = `${firstName.trim()} ${lastName.trim()}`;
    const updatedVet: Veterinarian = {
      ...editingVet,
      name: fullName,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      clinicId: clinicId || undefined
    };

    onUpdateVet(updatedVet);
    setVetSuccess(true);
    setEditingVet(null);

    setTimeout(() => {
      setVetSuccess(false);
    }, 3000);
  };

  // Handlers - Clinic
  const handleClinicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === 'name') {
      setClinicForm(prev => ({ ...prev, name: value.slice(0, 50) }));
      return;
    }
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 15);
      setClinicForm(prev => ({ ...prev, phone: digitsOnly }));
      return;
    }
    if (name === 'ciudad') {
      const lettersAndSpacesOnly = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 30);
      setClinicForm(prev => ({ ...prev, ciudad: lettersAndSpacesOnly }));
      return;
    }
    if (name === 'barrios') {
      setClinicForm(prev => ({ ...prev, barrios: value.slice(0, 30) }));
      return;
    }

    setClinicForm(prev => ({ ...prev, [name]: value }));
  };

  const handleClinicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, phone, email, ciudad, dirección, barrios } = clinicForm;

    if (!name.trim()) {
      setClinicError('El nombre de la clínica es requerido.');
      return;
    }
    if (name.trim().length > 50) {
      setClinicError('El nombre de la clínica no puede superar los 50 caracteres.');
      return;
    }
    if (!phone.trim()) {
      setClinicError('El teléfono de la clínica es requerido.');
      return;
    }
    if (!/^\d+$/.test(phone.trim())) {
      setClinicError('El teléfono de contacto solo debe contener números.');
      return;
    }
    if (phone.trim().length > 15) {
      setClinicError('El teléfono de contacto no puede superar los 15 caracteres.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setClinicError('Por favor ingrese un correo electrónico válido.');
      return;
    }
    if (!ciudad.trim()) {
      setClinicError('La ciudad es requerida.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(ciudad.trim())) {
      setClinicError('La ciudad solo debe contener letras.');
      return;
    }
    if (ciudad.trim().length > 30) {
      setClinicError('La ciudad no puede superar los 30 caracteres.');
      return;
    }
    if (!dirección.trim()) {
      setClinicError('La dirección es requerida.');
      return;
    }
    if (!barrios.trim()) {
      setClinicError('El barrio es requerido.');
      return;
    }
    if (barrios.trim().length > 30) {
      setClinicError('El barrio no puede superar los 30 caracteres.');
      return;
    }

    setClinicError(null);
    
    const newClinic: Clinic = {
      id: `clinic-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      ciudad: ciudad.trim(),
      dirección: dirección.trim(),
      barrios: barrios.trim()
    };

    onAddClinic(newClinic);
    setClinicSuccess(true);
    setClinicForm({ name: '', phone: '', email: '', ciudad: '', dirección: '', barrios: '' });

    setTimeout(() => {
      setClinicSuccess(false);
    }, 3000);
  };

  // Handlers - Veterinarian
  const handleVetChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'firstName' || name === 'lastName') {
      const lettersAndSpacesOnly = value.replace(/[^a-zA-ZáéíóúñÁÉÍÓÚÑ\s]/g, '').slice(0, 30);
      setVetForm(prev => ({ ...prev, [name]: lettersAndSpacesOnly }));
      return;
    }

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 15);
      setVetForm(prev => ({ ...prev, phone: digitsOnly }));
      return;
    }

    setVetForm(prev => ({ ...prev, [name]: value }));
  };

  const handleVetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { firstName, lastName, phone, email, clinicId } = vetForm;

    if (!firstName.trim()) {
      setVetError('El nombre completo es requerido.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(firstName.trim())) {
      setVetError('El nombre completo solo debe contener letras.');
      return;
    }
    if (firstName.trim().length > 30) {
      setVetError('El nombre completo no puede superar los 30 caracteres.');
      return;
    }

    if (!lastName.trim()) {
      setVetError('El apellido es requerido.');
      return;
    }
    if (!/^[a-zA-ZáéíóúñÁÉÍÓÚÑ\s]+$/.test(lastName.trim())) {
      setVetError('El apellido solo debe contener letras.');
      return;
    }
    if (lastName.trim().length > 30) {
      setVetError('El apellido no puede superar los 30 caracteres.');
      return;
    }
    if (!phone.trim()) {
      setVetError('El teléfono es requerido.');
      return;
    }
    if (!/^\d+$/.test(phone.trim())) {
      setVetError('El teléfono solo debe contener números.');
      return;
    }
    if (phone.trim().length > 15) {
      setVetError('El teléfono no puede superar los 15 caracteres.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setVetError('Por favor ingrese un correo electrónico válido.');
      return;
    }

    setVetError(null);

    const fullName = `${firstName.trim()} ${lastName.trim()}`;
    const newVet: Veterinarian = {
      id: `vet-${Date.now()}`,
      name: fullName,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      specialty: 'Medicina General', // default specialty for dropdown fallback compatibility
      licenseNumber: 'REG-' + Math.floor(Math.random() * 10000),
      status: 'Activo',
      clinicId: clinicId || undefined
    };

    onAddVet(newVet);
    setVetSuccess(true);
    setVetForm({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      clinicId: clinics[0]?.id || ''
    });

    setTimeout(() => {
      setVetSuccess(false);
    }, 3000);
  };

  // Pre-fill default clinic dropdown value when list changes
  React.useEffect(() => {
    if (clinics.length > 0 && !vetForm.clinicId) {
      setVetForm(prev => ({ ...prev, clinicId: clinics[0].id }));
    }
  }, [clinics]);

  // Filtering
  const filteredClinics = clinics.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVets = vets.filter(v => 
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.phone.includes(searchQuery) ||
    v.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div>
        <h1 className="font-headline font-bold text-3xl text-slate-800 tracking-tight">Gestión de Clínicas y veterinarios</h1>
        <p className="font-sans text-slate-500 text-sm mt-1">
          Registra tus centros veterinarios asociados y el personal médico para coordinar la atención.
        </p>
      </div>

      {/* Mini Tabs for Submodules */}
      <div className="flex border-b border-slate-150">
        <button
          onClick={() => { setActiveSubTab('clinics'); setSearchQuery(''); setEditingClinic(null); setEditingVet(null); }}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 text-xs font-bold uppercase tracking-wider transition-all ${
            activeSubTab === 'clinics'
              ? 'border-[#006492] text-[#006492] font-semibold'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Building2 className="w-4 h-4" /> Clínicas
        </button>
        <button
          onClick={() => { setActiveSubTab('vets'); setSearchQuery(''); setEditingClinic(null); setEditingVet(null); }}
          className={`flex items-center gap-2 px-5 py-3 border-b-2 text-xs font-bold uppercase tracking-wider transition-all ${
            activeSubTab === 'vets'
              ? 'border-[#006492] text-[#006492]'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <UserCheck className="w-4 h-4" /> Médicos Veterinarios
        </button>
      </div>

      {/* Submodule layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form (span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {activeSubTab === 'clinics' ? (
            editingClinic ? (
              <div className="glass-panel p-6 rounded-2xl border-2 border-[#006492]/20 bg-white shadow-xl text-left animate-enter">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-150">
                  <h3 className="font-headline font-bold text-base text-[#006492] flex items-center gap-2">
                    <Pencil className="w-5 h-5 text-[#006492]" />
                    Modificar Información
                  </h3>
                  <button
                    onClick={() => { setEditingClinic(null); setClinicError(null); }}
                    className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors"
                    type="button"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {clinicError && (
                  <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {clinicError}
                  </div>
                )}

                <form onSubmit={handleEditClinicSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nombre de la Clínica *</label>
                      <span className={`text-[9px] font-mono font-semibold ${editingClinic.name.trim().length > 0 && editingClinic.name.trim().length <= 50 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {editingClinic.name.length}/50
                      </span>
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={editingClinic.name}
                      onChange={handleEditClinicChange}
                      placeholder="Ej. Clínica Veterinaria San Francisco"
                      maxLength={50}
                      className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                    <p className="text-[9px] text-slate-400">Máximo 50 caracteres</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Teléfono de Contacto *</label>
                      <span className={`text-[9px] font-mono font-semibold ${editingClinic.phone.trim().length > 0 && editingClinic.phone.trim().length <= 15 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {editingClinic.phone.length}/15
                      </span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={editingClinic.phone}
                      onChange={handleEditClinicChange}
                      placeholder="Ej. 6013214567"
                      maxLength={15}
                      className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                    <p className="text-[9px] text-slate-400">Solo números (máximo 15 caracteres)</p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Correo Electrónico *</label>
                    <input
                      type="email"
                      name="email"
                      value={editingClinic.email}
                      onChange={handleEditClinicChange}
                      placeholder="Ej. contacto@clinicasf.com"
                      className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ciudad *</label>
                        <span className={`text-[9px] font-mono font-semibold ${(editingClinic.ciudad || '').trim().length > 0 && (editingClinic.ciudad || '').trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {(editingClinic.ciudad || '').length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="ciudad"
                        value={editingClinic.ciudad || ''}
                        onChange={handleEditClinicChange}
                        placeholder="Ej. Bogotá"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 30 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Barrio *</label>
                        <span className={`text-[9px] font-mono font-semibold ${(editingClinic.barrios || '').trim().length > 0 && (editingClinic.barrios || '').trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {(editingClinic.barrios || '').length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="barrios"
                        value={editingClinic.barrios || ''}
                        onChange={handleEditClinicChange}
                        placeholder="Ej. Chapinero"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Máximo 30 caracteres</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dirección *</label>
                    <input
                      type="text"
                      name="dirección"
                      value={editingClinic.dirección || ''}
                      onChange={handleEditClinicChange}
                      placeholder="Ej. Calle 100 #15-30"
                      className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => { setEditingClinic(null); setClinicError(null); }}
                      className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold text-[11px] hover:bg-slate-200 transition-all uppercase tracking-wide"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#006492] text-white font-bold text-[11px] uppercase tracking-wider hover:bg-[#004b6f] active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      Guardar Cambios
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="glass-panel p-6 rounded-2xl border-2 border-dashed border-[#006492]/20 bg-sky-50/10 text-left">
                <h3 className="font-headline font-bold text-base text-[#006492] mb-4 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#006492]" />
                  Registrar Nueva Clínica
                </h3>

                {clinicError && (
                  <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {clinicError}
                  </div>
                )}

                {clinicSuccess && (
                  <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0 text-emerald-600" />
                    ¡Clínica registrada correctamente!
                  </div>
                )}

                <form onSubmit={handleClinicSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nombre de la Clínica *</label>
                      <span className={`text-[9px] font-mono font-semibold ${clinicForm.name.trim().length > 0 && clinicForm.name.trim().length <= 50 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {clinicForm.name.length}/50
                      </span>
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={clinicForm.name}
                      onChange={handleClinicChange}
                      placeholder="Ej. Clínica Veterinaria San Francisco"
                      maxLength={50}
                      className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                    <p className="text-[9px] text-slate-400">Máximo 50 caracteres</p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Teléfono de Contacto *</label>
                      <span className={`text-[9px] font-mono font-semibold ${clinicForm.phone.trim().length > 0 && clinicForm.phone.trim().length <= 15 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {clinicForm.phone.length}/15
                      </span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={clinicForm.phone}
                      onChange={handleClinicChange}
                      placeholder="Ej. 6013214567"
                      maxLength={15}
                      className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                    <p className="text-[9px] text-slate-400">Solo números (máximo 15 caracteres)</p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Correo Electrónico *</label>
                    <input
                      type="email"
                      name="email"
                      value={clinicForm.email}
                      onChange={handleClinicChange}
                      placeholder="Ej. contacto@clinicasf.com"
                      className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ciudad *</label>
                        <span className={`text-[9px] font-mono font-semibold ${clinicForm.ciudad.trim().length > 0 && clinicForm.ciudad.trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {clinicForm.ciudad.length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="ciudad"
                        value={clinicForm.ciudad}
                        onChange={handleClinicChange}
                        placeholder="Ej. Bogotá"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 30 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Barrio *</label>
                        <span className={`text-[9px] font-mono font-semibold ${clinicForm.barrios.trim().length > 0 && clinicForm.barrios.trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {clinicForm.barrios.length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="barrios"
                        value={clinicForm.barrios}
                        onChange={handleClinicChange}
                        placeholder="Ej. Chapinero"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Máximo 30 caracteres</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dirección *</label>
                    <input
                      type="text"
                      name="dirección"
                      value={clinicForm.dirección}
                      onChange={handleClinicChange}
                      placeholder="Ej. Calle 100 #15-30"
                      className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-[#006492] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#004b6f] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Guardar Clínica
                  </button>
                </form>
              </div>
            )
          ) : (
            editingVet ? (
              <div className="glass-panel p-6 rounded-2xl border-2 border-[#006492]/20 bg-white shadow-xl text-left animate-enter">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-150">
                  <h3 className="font-headline font-bold text-base text-[#006492] flex items-center gap-2">
                    <Pencil className="w-5 h-5 text-[#006492]" />
                    Modificar Información
                  </h3>
                  <button
                    onClick={() => { setEditingVet(null); setVetError(null); }}
                    className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors"
                    type="button"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {vetError && (
                  <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {vetError}
                  </div>
                )}

                <form onSubmit={handleEditVetSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nombre Completo *</label>
                        <span className={`text-[9px] font-mono font-semibold ${editingVet.firstName.trim().length > 0 && editingVet.firstName.trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {editingVet.firstName.length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="firstName"
                        value={editingVet.firstName}
                        onChange={handleEditVetChange}
                        placeholder="Ej. Juan Carlos"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 30 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Apellido *</label>
                        <span className={`text-[9px] font-mono font-semibold ${editingVet.lastName.trim().length > 0 && editingVet.lastName.trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {editingVet.lastName.length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="lastName"
                        value={editingVet.lastName}
                        onChange={handleEditVetChange}
                        placeholder="Ej. Pérez Gómez"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 30 caracteres)</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Teléfono *</label>
                      <span className={`text-[9px] font-mono font-semibold ${editingVet.phone.trim().length > 0 && editingVet.phone.trim().length <= 15 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {editingVet.phone.length}/15
                      </span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={editingVet.phone}
                      onChange={handleEditVetChange}
                      placeholder="Ej. 3001234567"
                      maxLength={15}
                      className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                    <p className="text-[9px] text-slate-400">Solo números (máximo 15 caracteres)</p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Correo Electrónico *</label>
                    <input
                      type="email"
                      name="email"
                      value={editingVet.email}
                      onChange={handleEditVetChange}
                      placeholder="Ej. jperez@vetconnect.com"
                      className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clínica de Adscripción</label>
                    <select
                      name="clinicId"
                      value={editingVet.clinicId || ''}
                      onChange={handleEditVetChange}
                      className="w-full px-3 py-2.5 bg-slate-50/50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-700"
                    >
                      <option value="">Seleccionar Clínica...</option>
                      {clinics.map(clinic => (
                        <option key={clinic.id} value={clinic.id}>
                          {clinic.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => { setEditingVet(null); setVetError(null); }}
                      className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold text-[11px] hover:bg-slate-200 transition-all uppercase tracking-wide"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#006492] text-white font-bold text-[11px] uppercase tracking-wider hover:bg-[#004b6f] active:scale-95 transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      Guardar Cambios
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="glass-panel p-6 rounded-2xl border-2 border-dashed border-[#006492]/20 bg-sky-50/10 text-left">
                <h3 className="font-headline font-bold text-base text-[#006492] mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#006492]" />
                  Crear Veterinario
                </h3>

                {vetError && (
                  <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {vetError}
                  </div>
                )}

                {vetSuccess && (
                  <div className="mb-4 p-3 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0 text-emerald-600" />
                    ¡Veterinario creado correctamente!
                  </div>
                )}

                <form onSubmit={handleVetSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nombre Completo *</label>
                        <span className={`text-[9px] font-mono font-semibold ${vetForm.firstName.trim().length > 0 && vetForm.firstName.trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {vetForm.firstName.length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="firstName"
                        value={vetForm.firstName}
                        onChange={handleVetChange}
                        placeholder="Ej. Juan Carlos"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 30 caracteres)</p>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center">
                        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Apellido *</label>
                        <span className={`text-[9px] font-mono font-semibold ${vetForm.lastName.trim().length > 0 && vetForm.lastName.trim().length <= 30 ? 'text-emerald-600' : 'text-slate-400'}`}>
                          {vetForm.lastName.length}/30
                        </span>
                      </div>
                      <input
                        type="text"
                        name="lastName"
                        value={vetForm.lastName}
                        onChange={handleVetChange}
                        placeholder="Ej. Pérez Gómez"
                        maxLength={30}
                        className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                        required
                      />
                      <p className="text-[9px] text-slate-400">Solo letras y espacios (máximo 30 caracteres)</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Teléfono *</label>
                      <span className={`text-[9px] font-mono font-semibold ${vetForm.phone.trim().length > 0 && vetForm.phone.trim().length <= 15 ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {vetForm.phone.length}/15
                      </span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={vetForm.phone}
                      onChange={handleVetChange}
                      placeholder="Ej. 3001234567"
                      maxLength={15}
                      className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                    <p className="text-[9px] text-slate-400">Solo números (máximo 15 caracteres)</p>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Correo Electrónico *</label>
                    <input
                      type="email"
                      name="email"
                      value={vetForm.email}
                      onChange={handleVetChange}
                      placeholder="Ej. jperez@vetconnect.com"
                      className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clínica de Adscripción</label>
                    <select
                      name="clinicId"
                      value={vetForm.clinicId}
                      onChange={handleVetChange}
                      className="w-full px-3 py-2.5 bg-white rounded-xl border border-slate-200 focus:outline-[#006492] text-xs font-medium text-slate-700"
                    >
                      <option value="">Seleccionar Clínica...</option>
                      {clinics.map(clinic => (
                        <option key={clinic.id} value={clinic.id}>
                          {clinic.name}
                        </option>
                      ))}
                    </select>
                    {clinics.length === 0 && (
                      <span className="text-[10px] text-amber-600 font-medium">⚠️ Registre una clínica primero para poder asociarla.</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-[#006492] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#004b6f] active:scale-95 transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Crear Veterinario
                  </button>
                </form>
              </div>
            )
          )}

        </div>

        {/* Right Column: Listing (span 7) */}
        <div className="lg:col-span-7 space-y-4">
          
          {activeSubTab === 'clinics' ? (
            <div className="space-y-3">
              {filteredClinics.length === 0 ? (
                <div className="glass-panel p-8 text-center rounded-xl text-slate-400">
                  <Building2 className="w-10 h-10 text-slate-200 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-500">Ninguna clínica registrada coincide</p>
                </div>
              ) : (
                filteredClinics.map(clinic => {
                  const associatedVetsCount = vets.filter(v => v.clinicId === clinic.id).length;
                  return (
                    <div 
                      key={clinic.id} 
                      className="glass-panel p-4 rounded-xl border border-slate-100 bg-white hover:border-sky-100 hover:shadow-xs transition-all flex items-start justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-[#006492]/5 text-[#006492] flex items-center justify-center">
                            <Building2 className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-headline font-bold text-slate-800 text-xs">{clinic.name}</h4>
                            <span className="text-[10px] text-[#006492] font-bold uppercase tracking-wider">
                              {associatedVetsCount} {associatedVetsCount === 1 ? 'Especialista' : 'Especialistas'}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            {clinic.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            {clinic.email}
                          </span>
                        </div>

                        {(clinic.ciudad || clinic.dirección || clinic.barrios) && (
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400 bg-slate-50 px-2 py-1.5 rounded-lg w-fit">
                            <MapPin className="w-3.5 h-3.5 text-[#006492]" />
                            {clinic.ciudad && <span className="font-semibold text-slate-600">{clinic.ciudad}</span>}
                            {clinic.barrios && <span>Barrio: <strong className="text-slate-600 font-medium">{clinic.barrios}</strong></span>}
                            {clinic.dirección && <span className="text-slate-500 italic">{clinic.dirección}</span>}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 self-center">
                        <button
                          onClick={() => {
                            setEditingClinic(clinic);
                            setClinicError(null);
                          }}
                          className="p-1.5 border border-slate-100 hover:border-[#006492] hover:bg-sky-50 text-slate-400 hover:text-[#006492] rounded-full transition-all"
                          title="Modificar clínica"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setDeletingClinicId(clinic.id);
                          }}
                          className="p-1.5 border border-slate-100 hover:border-red-200 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-full transition-all"
                          title="Eliminar clínica"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredVets.length === 0 ? (
                <div className="glass-panel p-8 text-center rounded-xl text-slate-400">
                  <UserCheck className="w-10 h-10 text-slate-200 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-500">Ningún veterinario registrado coincide</p>
                </div>
              ) : (
                filteredVets.map(vet => {
                  const clinicObj = clinics.find(c => c.id === vet.clinicId);
                  return (
                    <div 
                      key={vet.id} 
                      className="glass-panel p-4 rounded-xl border border-slate-100 bg-white hover:border-sky-100 hover:shadow-xs transition-all flex items-start justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-sky-50 text-[#006492] flex items-center justify-center font-bold text-xs">
                            {vet.firstName ? vet.firstName.charAt(0) : 'V'}
                          </div>
                          <div>
                            <h4 className="font-headline font-bold text-slate-800 text-xs">
                              {vet.firstName} {vet.lastName}
                            </h4>
                            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                              <Building2 className="w-3 h-3" />
                              {clinicObj ? clinicObj.name : 'Clínica Independiente'}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-[11px] text-slate-500">
                          <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            {vet.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            {vet.email}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 self-center">
                        <button
                          onClick={() => {
                            setEditingVet(vet);
                            setVetError(null);
                          }}
                          className="p-1.5 border border-slate-100 hover:border-[#006492] hover:bg-sky-50 text-slate-400 hover:text-[#006492] rounded-full transition-all"
                          title="Modificar veterinario"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setDeletingVetId(vet.id);
                          }}
                          className="p-1.5 border border-slate-100 hover:border-red-200 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-full transition-all"
                          title="Eliminar veterinario"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

        </div>

      </div>

      {/* Custom confirm dialog for Clinic deletion */}
      <ConfirmDialog
        isOpen={deletingClinicId !== null}
        title="¿Eliminar clínica?"
        message={`¿Estás seguro de que deseas eliminar la clínica "${deletingClinic?.name || ''}"? Esta acción no se puede deshacer y borrará la clínica de todos los registros.`}
        onConfirm={() => {
          if (deletingClinicId) {
            onDeleteClinic(deletingClinicId);
            if (editingClinic?.id === deletingClinicId) {
              setEditingClinic(null);
            }
          }
          setDeletingClinicId(null);
        }}
        onCancel={() => setDeletingClinicId(null)}
      />

      {/* Custom confirm dialog for Veterinarian deletion */}
      <ConfirmDialog
        isOpen={deletingVetId !== null}
        title="¿Eliminar veterinario?"
        message={`¿Estás seguro de que deseas eliminar al médico ${deletingVet?.name || ''}? Esta acción no se puede deshacer.`}
        onConfirm={() => {
          if (deletingVetId) {
            onDeleteVet(deletingVetId);
            if (editingVet?.id === deletingVetId) {
              setEditingVet(null);
            }
          }
          setDeletingVetId(null);
        }}
        onCancel={() => setDeletingVetId(null)}
      />

    </div>
  );
}

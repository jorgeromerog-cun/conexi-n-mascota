import React, { useState, useRef, useEffect } from 'react';
import { Pet, VaccinationRecord, Veterinarian } from '../types';
import ConfirmDialog from './ConfirmDialog';
import { generateVaccinationCardPDF } from '../utils/pdfGenerator';
import { 
  X, 
  Plus, 
  Syringe, 
  Calendar, 
  User, 
  Trash2, 
  Pencil,
  Printer, 
  Download,
  Loader2,
  CheckCircle2, 
  ShieldCheck,
  FileText,
  Camera,
  Image as ImageIcon,
  Upload,
  Eye,
  ZoomIn,
  Phone,
  Mail,
  Award,
  QrCode
} from 'lucide-react';

interface VaccinationCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  pet: Pet;
  vaccinationRecords: VaccinationRecord[];
  vets: Veterinarian[];
  onAddVaccinationRecord: (record: VaccinationRecord) => void;
  onUpdateVaccinationRecord: (record: VaccinationRecord) => void;
  onDeleteVaccinationRecord: (id: string) => void;
}

export default function VaccinationCardModal({
  isOpen,
  onClose,
  pet,
  vaccinationRecords,
  vets,
  onAddVaccinationRecord,
  onUpdateVaccinationRecord,
  onDeleteVaccinationRecord
}: VaccinationCardModalProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);
  const [viewingPhotoUrl, setViewingPhotoUrl] = useState<string | null>(null);
  const [deletingRecord, setDeletingRecord] = useState<VaccinationRecord | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  
  const formRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showAddForm) {
      const timer = setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [showAddForm]);
  
  const [formData, setFormData] = useState({
    applicationDate: new Date().toISOString().split('T')[0],
    vaccineLot: '',
    nextDueDate: '',
    doctor: vets[0]?.name ? `Dra. ${vets[0].name}` : 'Dra. Sofía Martínez',
    notes: '',
    labelPhotoUrl: ''
  });

  if (!isOpen) return null;

  const petVaccines = vaccinationRecords.filter(v => v.petId === pet.id)
    .sort((a, b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime());

  const upcomingVaccine = petVaccines
    .filter(v => v.nextDueDate)
    .sort((a, b) => new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime())[0];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('El archivo es demasiado grande. Selecciona una imagen menor a 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, labelPhotoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOpenNewForm = () => {
    setEditingRecordId(null);
    setFormData({
      applicationDate: new Date().toISOString().split('T')[0],
      vaccineLot: '',
      nextDueDate: '',
      doctor: vets[0]?.name ? `Dra. ${vets[0].name}` : 'Dra. Sofía Martínez',
      notes: '',
      labelPhotoUrl: ''
    });
    setShowAddForm(true);
  };

  const handleStartEdit = (record: VaccinationRecord) => {
    setEditingRecordId(record.id);
    setFormData({
      applicationDate: record.applicationDate,
      vaccineLot: record.vaccineLot,
      nextDueDate: record.nextDueDate || '',
      doctor: record.doctor || '',
      notes: record.notes || '',
      labelPhotoUrl: record.labelPhotoUrl || ''
    });
    setShowAddForm(true);
  };

  const handleCancelForm = () => {
    setShowAddForm(false);
    setEditingRecordId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vaccineLot.trim() || !formData.applicationDate) {
      alert('Por favor completa los campos requeridos (*): Fecha de Aplicación y Vacuna/Lote.');
      return;
    }

    if (editingRecordId) {
      const updatedRecord: VaccinationRecord = {
        id: editingRecordId,
        petId: pet.id,
        applicationDate: formData.applicationDate,
        vaccineLot: formData.vaccineLot.trim(),
        nextDueDate: formData.nextDueDate,
        doctor: formData.doctor.trim() || 'Médico Veterinario',
        notes: formData.notes.trim(),
        labelPhotoUrl: formData.labelPhotoUrl || undefined
      };
      onUpdateVaccinationRecord(updatedRecord);
    } else {
      const newRecord: VaccinationRecord = {
        id: `vac-${Date.now()}`,
        petId: pet.id,
        applicationDate: formData.applicationDate,
        vaccineLot: formData.vaccineLot.trim(),
        nextDueDate: formData.nextDueDate,
        doctor: formData.doctor.trim() || 'Médico Veterinario',
        notes: formData.notes.trim(),
        labelPhotoUrl: formData.labelPhotoUrl || undefined
      };
      onAddVaccinationRecord(newRecord);
    }

    // Reset form
    setEditingRecordId(null);
    setFormData({
      applicationDate: new Date().toISOString().split('T')[0],
      vaccineLot: '',
      nextDueDate: '',
      doctor: vets[0]?.name ? `Dra. ${vets[0].name}` : 'Dra. Sofía Martínez',
      notes: '',
      labelPhotoUrl: ''
    });
    setShowAddForm(false);
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      await generateVaccinationCardPDF(pet, petVaccines);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden my-auto animate-enter text-left">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#006492] to-sky-800 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
              <Syringe className="w-6 h-6 text-sky-200" />
            </div>
            <div>
              <h2 className="font-headline font-bold text-xl text-white">Carnet de Vacunas</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider print:hidden disabled:opacity-50"
              title="Descargar archivo PDF del carnet"
            >
              {isGeneratingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-sky-200" />
                  <span>Generando PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-sky-200" />
                  <span className="hidden sm:inline">Descargar</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 text-white rounded-xl transition-colors print:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body / Printable Area */}
        <div id="vaccination-card-printable-area" className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 bg-white text-slate-800">
          


          {/* Pet Profile & Owner Bento Grid */}
          <div className="bg-slate-50/90 rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              
              {/* Pet Avatar + Core Information */}
              <div className="flex items-start gap-4 flex-1">
                <div className="relative shrink-0">
                  <img 
                    src={pet.photoUrl} 
                    alt={pet.name} 
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-xs"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 text-white rounded-full shadow-xs" title="Perfil Verificado">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="font-headline font-bold text-2xl text-slate-800 tracking-tight">{pet.name}</h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 text-xs pt-1">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Raza</span>
                      <span className="font-semibold text-slate-700">{pet.breed || 'Sin especificar'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sexo</span>
                      <span className="font-semibold text-slate-700">{pet.gender || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Peso</span>
                      <span className="font-semibold text-slate-700">{pet.weight ? `${pet.weight} kg` : 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Microchip / ID</span>
                      <span className="font-mono font-semibold text-slate-700">{pet.microchipId || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">F. Nacimiento</span>
                      <span className="font-semibold text-slate-700">{pet.birthDate || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Estado</span>
                      <span className="font-semibold text-emerald-600">{pet.status || 'Activo'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Owner Info & Form Toggle Button */}
              <div className="lg:w-72 border-t lg:border-t-0 lg:border-l border-slate-200/80 pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <User className="w-3 h-3 text-[#006492]" /> Datos del Propietario
                  </h4>
                  <div className="bg-white p-3 rounded-xl border border-slate-200/80 text-xs space-y-1.5">
                    <p className="font-bold text-slate-800">{pet.ownerName || 'Propietario no registrado'}</p>
                    <p className="text-slate-600 flex items-center gap-1.5 text-[11px]">
                      <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="font-medium text-slate-500">Celular:</span>
                      <span className="font-semibold text-slate-700">{pet.ownerPhone || 'No registrado'}</span>
                    </p>
                    <p className="text-slate-600 flex items-center gap-1.5 text-[11px] truncate">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="font-medium text-slate-500">Correo:</span>
                      <span className="font-semibold text-slate-700 truncate">{pet.ownerEmail || 'No registrado'}</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (showAddForm) {
                      handleCancelForm();
                    } else {
                      handleOpenNewForm();
                    }
                  }}
                  className="w-full py-2.5 bg-[#006492] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#004b6f] active:scale-95 transition-all shadow-xs flex items-center justify-center gap-1.5 shrink-0 print:hidden"
                >
                  {showAddForm ? (
                    <>
                      <X className="w-4 h-4" />
                      Cerrar Formulario
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Registrar Nueva Vacuna
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>

          {/* Immunization Key Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-100 text-[#006492] flex items-center justify-center shrink-0">
                <Syringe className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Vacunas Aplicadas</span>
                <span className="font-headline font-bold text-lg text-slate-800">{petVaccines.length} Dosis</span>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Última Aplicación</span>
                <span className="font-bold text-sm text-slate-800">{petVaccines[0]?.applicationDate || 'Sin registros'}</span>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Próximo Refuerzo</span>
                <span className="font-bold text-sm text-slate-800">
                  {upcomingVaccine?.nextDueDate ? upcomingVaccine.nextDueDate : (petVaccines.length > 0 ? 'Esquema al Día' : 'Sin programar')}
                </span>
              </div>
            </div>
          </div>

          {/* Vaccine Entry Form */}
          {showAddForm && (
            <div ref={formRef} className="bg-sky-50/50 rounded-2xl p-5 border border-sky-100 space-y-4 animate-enter print:hidden scroll-mt-6">
              <h4 className="font-bold text-xs text-[#006492] uppercase tracking-wider flex items-center gap-1.5">
                {editingRecordId ? (
                  <>
                    <Pencil className="w-4 h-4" /> Modificar Entrada del Carnet de Vacunas
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" /> Nueva Entrada al Carnet de Vacunas
                  </>
                )}
              </h4>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  
                  {/* Field 1: Fecha de Aplicación */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                      Fecha de Aplicación *
                    </label>
                    <input
                      ref={firstInputRef}
                      type="date"
                      name="applicationDate"
                      value={formData.applicationDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white text-xs rounded-xl border border-slate-200 outline-none focus:border-[#006492] transition-all"
                      required
                    />
                  </div>

                  {/* Field 2: Vacuna/Lote */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                      Vacuna / Lote *
                    </label>
                    <input
                      type="text"
                      name="vaccineLot"
                      value={formData.vaccineLot}
                      onChange={handleInputChange}
                      placeholder="Ej. Rabia - Lote #RB-9982"
                      className="w-full px-3 py-2 bg-white text-xs rounded-xl border border-slate-200 outline-none focus:border-[#006492] transition-all"
                      required
                    />
                  </div>

                  {/* Field 3: Próxima fecha de Vacuna */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                      Próxima fecha de Vacuna
                    </label>
                    <input
                      type="date"
                      name="nextDueDate"
                      value={formData.nextDueDate}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white text-xs rounded-xl border border-slate-200 outline-none focus:border-[#006492] transition-all"
                    />
                  </div>

                  {/* Field 4: Doctor */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                      Doctor
                    </label>
                    <input
                      type="text"
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleInputChange}
                      placeholder="Ej. Dra. Sofía Martínez"
                      className="w-full px-3 py-2 bg-white text-xs rounded-xl border border-slate-200 outline-none focus:border-[#006492] transition-all"
                    />
                  </div>

                  {/* Field 5: Observación */}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                      Observación
                    </label>
                    <input
                      type="text"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Ej. Dosis anual, sin reacciones adversas..."
                      className="w-full px-3 py-2 bg-white text-xs rounded-xl border border-slate-200 outline-none focus:border-[#006492] transition-all"
                    />
                  </div>

                  {/* Field 6: Fotografía de la Etiqueta de la Vacuna */}
                  <div className="space-y-1 sm:col-span-3">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
                      <Camera className="w-3 h-3 text-[#006492]" />
                      Fotografía de la Etiqueta de la Vacuna
                    </label>
                    
                    <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-center gap-4">
                      {formData.labelPhotoUrl ? (
                        <div className="relative group shrink-0">
                          <img 
                            src={formData.labelPhotoUrl} 
                            alt="Etiqueta vacuna" 
                            className="w-20 h-20 object-cover rounded-lg border border-slate-200 shadow-xs"
                          />
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, labelPhotoUrl: '' }))}
                            className="absolute -top-2 -right-2 p-1 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition-all"
                            title="Quitar imagen"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="w-20 h-20 bg-slate-50 rounded-lg border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 shrink-0">
                          <ImageIcon className="w-6 h-6 mb-1 text-slate-300" />
                          <span className="text-[9px]">Sin foto</span>
                        </div>
                      )}

                      <div className="flex-1 space-y-2 text-left w-full">
                        <div className="flex items-center gap-2 flex-wrap">
                          <label className="px-3 py-1.5 bg-[#006492] text-white text-xs font-bold rounded-lg cursor-pointer hover:bg-[#004b6f] transition-all inline-flex items-center gap-1.5 shadow-2xs">
                            <Upload className="w-3.5 h-3.5" />
                            Subir foto de etiqueta
                            <input 
                              type="file" 
                              accept="image/*" 
                              onChange={handleFileChange} 
                              className="hidden" 
                            />
                          </label>
                          <span className="text-slate-400 text-[11px]">o</span>
                          <input
                            type="text"
                            name="labelPhotoUrl"
                            value={formData.labelPhotoUrl}
                            onChange={handleInputChange}
                            placeholder="Pegar enlace/URL de foto de etiqueta..."
                            className="flex-1 min-w-[200px] px-3 py-1.5 bg-slate-50 text-xs rounded-lg border border-slate-200 outline-none focus:border-[#006492]"
                          />
                        </div>
                        <p className="text-[10px] text-slate-400">
                          Fotografía del frasco o sticker oficial con el número de lote y fecha de vencimiento.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleCancelForm}
                    className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-xl text-xs font-bold uppercase transition-all"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold uppercase hover:bg-emerald-700 transition-all shadow-sm"
                  >
                    {editingRecordId ? 'Guardar Cambios' : 'Guardar Vacuna'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Vaccination Records Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="font-headline font-bold text-sm text-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                Historial de Vacunación
              </h4>
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
                {petVaccines.length} registro(s)
              </span>
            </div>

            {petVaccines.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-slate-400 space-y-2">
                <Syringe className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-xs font-semibold text-slate-600">No hay vacunas registradas en el carnet para {pet.name}.</p>
                <button
                  type="button"
                  onClick={handleOpenNewForm}
                  className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#006492] text-white text-xs font-bold rounded-xl hover:bg-[#004b6f] transition-all shadow-2xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Registrar Nueva Vacuna
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-2xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-[10px] uppercase font-bold text-slate-600 tracking-wider border-b border-slate-200">
                      <th className="py-3 px-3.5 text-center w-10">#</th>
                      <th className="py-3 px-3.5">Etiqueta</th>
                      <th className="py-3 px-3.5">Fecha Aplicación</th>
                      <th className="py-3 px-3.5">Vacuna / Lote</th>
                      <th className="py-3 px-3.5">Próximo Refuerzo</th>
                      <th className="py-3 px-3.5">Médico Veterinario</th>
                      <th className="py-3 px-3.5">Observación</th>
                      <th className="py-3 px-3.5 text-right print:hidden">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs text-slate-700 bg-white">
                    {petVaccines.map((record, index) => (
                      <tr key={record.id} className="hover:bg-slate-50/80 transition-colors">
                        
                        {/* # Dosis */}
                        <td className="py-3 px-3.5 text-center font-bold text-slate-400 text-[11px]">
                          {String(petVaccines.length - index).padStart(2, '0')}
                        </td>

                        {/* Etiqueta / Foto */}
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          {record.labelPhotoUrl ? (
                            <button
                              onClick={() => setViewingPhotoUrl(record.labelPhotoUrl || null)}
                              className="relative group block rounded-lg overflow-hidden border border-slate-300 shadow-2xs hover:border-[#006492] transition-all focus:outline-none"
                              title="Ver etiqueta ampliada"
                            >
                              <img 
                                src={record.labelPhotoUrl} 
                                alt={record.vaccineLot} 
                                className="w-10 h-10 object-cover transition-transform group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                                <ZoomIn className="w-3.5 h-3.5" />
                              </div>
                            </button>
                          ) : (
                            <div className="w-10 h-10 bg-slate-50 rounded-lg border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
                              <Camera className="w-3.5 h-3.5 text-slate-300" />
                              <span className="text-[7px] mt-0.5">Sin foto</span>
                            </div>
                          )}
                        </td>

                        {/* Fecha de Aplicación */}
                        <td className="py-3 px-3.5 font-medium whitespace-nowrap">
                          <span className="flex items-center gap-1.5 text-slate-800 font-semibold">
                            <Calendar className="w-3.5 h-3.5 text-[#006492]" />
                            {record.applicationDate}
                          </span>
                        </td>

                        {/* Vacuna/Lote */}
                        <td className="py-3 px-3.5">
                          <span className="font-bold text-[#006492] block">{record.vaccineLot}</span>
                        </td>

                        {/* Próximo Refuerzo */}
                        <td className="py-3 px-3.5 whitespace-nowrap">
                          {record.nextDueDate ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-800 font-bold text-[11px] rounded-full border border-emerald-200">
                              <Calendar className="w-3 h-3 text-emerald-600" />
                              {record.nextDueDate}
                            </span>
                          ) : (
                            <span className="text-slate-400 italic text-[11px]">No programado</span>
                          )}
                        </td>

                        {/* Doctor */}
                        <td className="py-3 px-3.5 font-medium text-slate-700 whitespace-nowrap">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3 text-slate-400" />
                            {record.doctor}
                          </span>
                        </td>

                        {/* Observaciones */}
                        <td className="py-3 px-3.5 text-slate-600 max-w-xs leading-relaxed text-[11px]">
                          {record.notes || <span className="text-slate-300 italic">Sin observaciones</span>}
                        </td>

                        {/* Action column */}
                        <td className="py-3 px-3.5 text-right whitespace-nowrap print:hidden">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(record)}
                              className="p-1.5 text-slate-400 hover:text-[#006492] hover:bg-sky-50 rounded-lg transition-colors"
                              title="Modificar registro de vacuna"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingRecord(record)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Eliminar vacuna"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>



        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-between shrink-0 print:hidden">
          <p className="text-[11px] text-slate-400 font-medium">
            Conexión Mascota
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 text-slate-700 text-xs font-bold uppercase rounded-xl hover:bg-slate-300 transition-colors"
          >
            Cerrar
          </button>
        </div>

      </div>

      {/* Lightbox photo viewer for vaccine label */}
      {viewingPhotoUrl && (
        <div className="fixed inset-0 z-60 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in" onClick={() => setViewingPhotoUrl(null)}>
          <div className="relative max-w-2xl w-full bg-white rounded-3xl p-4 shadow-2xl overflow-hidden animate-enter" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-[#006492]" />
                <h4 className="font-headline font-bold text-slate-800 text-sm">Fotografía de la Etiqueta de Vacuna</h4>
              </div>
              <button
                onClick={() => setViewingPhotoUrl(null)}
                className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex justify-center bg-slate-950/5 rounded-2xl overflow-hidden p-2">
              <img 
                src={viewingPhotoUrl} 
                alt="Etiqueta de vacuna" 
                className="max-h-[70vh] w-auto object-contain rounded-xl shadow-md"
              />
            </div>
          </div>
        </div>
      )}

      {/* Confirmation dialog for deleting a vaccine record */}
      <ConfirmDialog
        isOpen={!!deletingRecord}
        title="¿Eliminar Registro de Vacuna?"
        message={deletingRecord ? `¿Estás seguro de que deseas eliminar el registro de vacuna "${deletingRecord.vaccineLot}" de ${pet.name}? Esta acción no se puede deshacer.` : ''}
        confirmText="Eliminar Vacuna"
        cancelText="Cancelar"
        onConfirm={() => {
          if (deletingRecord) {
            onDeleteVaccinationRecord(deletingRecord.id);
            setDeletingRecord(null);
          }
        }}
        onCancel={() => setDeletingRecord(null)}
      />

    </div>
  );
}


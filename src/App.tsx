import React, { useState, useEffect } from 'react';
import { Pet, MedicalRecord, TabType, Veterinarian, Clinic, VaccinationRecord, AuthUser } from './types';
import Login from './components/Login';
import { 
  INITIAL_PETS, 
  INITIAL_MEDICAL_RECORDS, 
  INITIAL_VACCINATION_RECORDS,
  INITIAL_VETS,
  INITIAL_CLINICS
} from './data';
import Dashboard from './components/Dashboard';
import Pets from './components/Pets';
import Veterinarians from './components/Veterinarians';
import RegisterPet from './components/RegisterPet';
import { 
  LayoutDashboard, 
  PawPrint, 
  Plus, 
  HelpCircle,
  Menu,
  X,
  Sparkle,
  HeartPulse,
  LogOut,
  Building2,
  ShieldCheck
} from 'lucide-react';

export default function App() {
  // Corporate authentication state
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('vet_auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Load initial states from localStorage if available, else use preset
  const [pets, setPets] = useState<Pet[]>(() => {
    const saved = localStorage.getItem('vet_pets');
    return saved ? JSON.parse(saved) : INITIAL_PETS;
  });

  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(() => {
    const saved = localStorage.getItem('vet_medical_records');
    return saved ? JSON.parse(saved) : INITIAL_MEDICAL_RECORDS;
  });

  const [vaccinationRecords, setVaccinationRecords] = useState<VaccinationRecord[]>(() => {
    const saved = localStorage.getItem('vet_vaccination_records');
    return saved ? JSON.parse(saved) : INITIAL_VACCINATION_RECORDS;
  });

  const [vets, setVets] = useState<Veterinarian[]>(() => {
    const saved = localStorage.getItem('vet_vets');
    return saved ? JSON.parse(saved) : INITIAL_VETS;
  });

  const [clinics, setClinics] = useState<Clinic[]>(() => {
    const saved = localStorage.getItem('vet_clinics');
    return saved ? JSON.parse(saved) : INITIAL_CLINICS;
  });

  const [activePetId, setActivePetId] = useState<string>(() => {
    const saved = localStorage.getItem('vet_active_pet_id');
    return saved || 'luna-123';
  });

  const [currentTab, setCurrentTab] = useState<TabType>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('vet_pets', JSON.stringify(pets));
  }, [pets]);

  useEffect(() => {
    localStorage.setItem('vet_medical_records', JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem('vet_vaccination_records', JSON.stringify(vaccinationRecords));
  }, [vaccinationRecords]);

  useEffect(() => {
    localStorage.setItem('vet_vets', JSON.stringify(vets));
  }, [vets]);

  useEffect(() => {
    localStorage.setItem('vet_clinics', JSON.stringify(clinics));
  }, [clinics]);

  useEffect(() => {
    localStorage.setItem('vet_active_pet_id', activePetId);
  }, [activePetId]);

  // Fetch veterinarians from backend on mount (which connects to Strapi if configured)
  const fetchVets = () => {
    fetch('/api/vets')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setVets(data);
        }
      })
      .catch(err => {
        console.warn("Could not fetch vets from backend API, using local storage state:", err);
      });
  };

  useEffect(() => {
    fetchVets();
  }, []);

  // Retrieve active pet object safely
  const activePet = pets.find(p => p.id === activePetId) || pets[0] || INITIAL_PETS[0];

  // Pet selection event hook
  const handleSelectPet = (pet: Pet) => {
    setActivePetId(pet.id);
  };

  // Safe global reset
  const handleResetState = () => {
    setPets(INITIAL_PETS);
    setMedicalRecords(INITIAL_MEDICAL_RECORDS);
    setVets(INITIAL_VETS);
    setClinics(INITIAL_CLINICS);
    setActivePetId('luna-123');
    setCurrentTab('dashboard');
    localStorage.clear();
  };

  // Add Pet handler
  const handleAddPet = (newPet: Pet) => {
    setPets(prev => [...prev, newPet]);
    setActivePetId(newPet.id);
  };

  // Delete Pet handler
  const handleDeletePet = (id: string) => {
    setPets(prev => prev.filter(p => p.id !== id));
    setMedicalRecords(prev => prev.filter(r => r.petId !== id));
  };

  // Update Pet handler
  const handleUpdatePet = (updatedPet: Pet) => {
    setPets(prev => prev.map(p => p.id === updatedPet.id ? updatedPet : p));
  };

  // Medical Record handler
  const handleAddMedicalRecord = (newRec: MedicalRecord) => {
    setMedicalRecords(prev => [newRec, ...prev]);
  };

  // Vaccination Record handlers
  const handleAddVaccinationRecord = (newVac: VaccinationRecord) => {
    setVaccinationRecords(prev => [newVac, ...prev]);
  };

  const handleUpdateVaccinationRecord = (updatedVac: VaccinationRecord) => {
    setVaccinationRecords(prev => prev.map(v => v.id === updatedVac.id ? updatedVac : v));
  };

  const handleDeleteVaccinationRecord = (id: string) => {
    setVaccinationRecords(prev => prev.filter(v => v.id !== id));
  };

  // Veterinarians operations
  const handleAddVet = (newVet: Veterinarian) => {
    setVets(prev => [newVet, ...prev]);
  };

  const handleDeleteVet = (id: string) => {
    setVets(prev => prev.filter(v => v.id !== id));
  };

  const handleUpdateVet = (updatedVet: Veterinarian) => {
    setVets(prev => prev.map(v => v.id === updatedVet.id ? updatedVet : v));
  };

  // Corporate Auth Handlers
  const handleLoginSuccess = (user: AuthUser) => {
    setAuthUser(user);
    localStorage.setItem('vet_auth_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setAuthUser(null);
    localStorage.removeItem('vet_auth_user');
  };

  // If not logged in, present corporate login screen
  if (!authUser) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Clinics operations
  const handleAddClinic = (newClinic: Clinic) => {
    setClinics(prev => [newClinic, ...prev]);
  };

  const handleDeleteClinic = (id: string) => {
    setClinics(prev => prev.filter(c => c.id !== id));
  };

  const handleUpdateClinic = (updatedClinic: Clinic) => {
    setClinics(prev => prev.map(c => c.id === updatedClinic.id ? updatedClinic : c));
  };

  return (
    <div id="app-viewport" className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col md:flex-row relative">
      
      {/* Side Navigation (Desktop Only) */}
      <nav id="desktop-sidebar" className="hidden md:flex flex-col w-64 border-r border-slate-100 bg-[#FFFFFF] p-6 gap-6 fixed left-0 top-0 bottom-0 z-40 transition-all">
        
        {/* Brand identity */}
        <div className="flex flex-col gap-1.5 pb-2 border-b border-slate-50">
          <h1 className="font-headline font-bold text-2xl text-[#006492] tracking-tight flex items-center gap-2">
            <Sparkle className="w-6 h-6 text-[#006492]" /> Conexión Mascota
          </h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-0.5">Cuidad a Tu Mejor Amigo</p>
        </div>

        {/* Menu Items Links */}
        <div className="flex-1 flex flex-col gap-1.5">
          <button
            onClick={() => { setCurrentTab('dashboard'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
              currentTab === 'dashboard'
                ? 'bg-[#006492]/10 text-[#006492] border-l-4 border-[#006492]'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            Dashboard
          </button>

          <button
            onClick={() => { setCurrentTab('pets'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
              currentTab === 'pets'
                ? 'bg-[#006492]/10 text-[#006492] border-l-4 border-[#006492]'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <PawPrint className="w-4 h-4 shrink-0" />
            Mascotas
          </button>

          <button
            onClick={() => { setCurrentTab('register-pet'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
              currentTab === 'register-pet'
                ? 'bg-[#006492]/10 text-[#006492] border-l-4 border-[#006492]'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Plus className="w-4 h-4 shrink-0" />
            Registrar Mascota
          </button>

          <button
            onClick={() => { setCurrentTab('vets'); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
              currentTab === 'vets'
                ? 'bg-[#006492]/10 text-[#006492] border-l-4 border-[#006492]'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <HeartPulse className="w-4 h-4 shrink-0" />
            CLINICAS
          </button>
        </div>

        {/* Corporate Auth User Info in Sidebar */}
        <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                {authUser.domain}
              </span>
            </div>
            <p className="text-xs font-bold text-slate-800 truncate">{authUser.name}</p>
            <p className="text-[10px] text-slate-500 font-medium truncate">{authUser.email}</p>
            <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-[#006492]/10 text-[#006492] text-[9px] font-bold">
              {authUser.role}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-all border border-rose-100"
            title="Cerrar sesión corporativa"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>

      </nav>

      {/* Slide-over Menu for Mobile View */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-900/30 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white p-6 justify-between animate-slide-right">
            
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                <h1 className="font-headline font-bold text-xl text-[#006492] flex items-center gap-2">
                  <Sparkle className="w-5 h-5 text-[#006492]" /> Conexión Mascota
                </h1>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded-full hover:bg-slate-100 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => { setCurrentTab('dashboard'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
                    currentTab === 'dashboard' ? 'bg-[#006492]/10 text-[#006492]' : 'text-slate-500'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </button>

                <button
                  onClick={() => { setCurrentTab('pets'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
                    currentTab === 'pets' ? 'bg-[#006492]/10 text-[#006492]' : 'text-slate-500'
                  }`}
                >
                  <PawPrint className="w-4 h-4" /> Mascotas
                </button>

                <button
                  onClick={() => { setCurrentTab('register-pet'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
                    currentTab === 'register-pet' ? 'bg-[#006492]/10 text-[#006492]' : 'text-slate-500'
                  }`}
                >
                  <Plus className="w-4 h-4" /> Registrar Mascota
                </button>

                <button
                  onClick={() => { setCurrentTab('vets'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-headline text-xs font-bold uppercase tracking-wider text-left transition-all ${
                    currentTab === 'vets' ? 'bg-[#006492]/10 text-[#006492]' : 'text-slate-500'
                  }`}
                >
                  <HeartPulse className="w-4 h-4" /> CLINICAS
                </button>
              </div>
            </div>

            {/* Mobile Auth Profile */}
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <div className="p-3 bg-slate-50 rounded-2xl">
                <p className="text-xs font-bold text-slate-800">{authUser.name}</p>
                <p className="text-[10px] text-slate-500">{authUser.email}</p>
                <p className="text-[9px] font-bold text-[#006492] mt-1">{authUser.role}</p>
              </div>
              <button
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Cerrar Sesión</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Main viewport frame container */}
      <div className="flex-1 flex flex-col md:ml-64 pb-20 md:pb-0">
        
        {/* Top Header App Bar */}
        <header id="app-header" className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-50 h-16 flex items-center justify-between px-6 z-30 shadow-xs">
          
          <div className="flex items-center gap-4">
            {/* Mobile burger button */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-1.5 rounded-xl hover:bg-slate-100 text-slate-700 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 id="header-brand-tag" className="font-headline font-bold text-[#006492] text-lg select-none">
              {currentTab === 'dashboard' ? 'Dashboard' : 
               currentTab === 'pets' ? 'Directorio de Mascotas' : 'Equipo Veterinario'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            
            {/* Corporate badge tag */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[#006492] text-[11px] font-bold border border-slate-200">
              <Building2 className="w-3.5 h-3.5 text-[#006492]" />
              <span className="truncate max-w-[150px]">{authUser.organization || authUser.domain}</span>
            </div>

            {/* Help guidelines links */}
            <button 
              onClick={() => alert(`SISTEMA CORPORATIVO CONEXIÓN MASCOTA\n\nUsuario activo: ${authUser.name}\nCorreo: ${authUser.email}\nRol: ${authUser.role}\nOrganización: ${authUser.organization}\n\nSi necesita asistencia adicional con su cuenta institucional, comuníquese con el departamento de TI.`)}
              className="p-2 text-slate-400 hover:text-[#006492] hover:bg-slate-50 rounded-full transition-colors"
              title="Información de Cuenta y Ayuda"
            >
              <HelpCircle className="w-4.5 h-4.5" />
            </button>

            {/* Clinical owner profile thumbnail picture */}
            <div className="flex items-center gap-2 border-l border-slate-100 pl-3">
              <div className="w-8 h-8 rounded-full bg-[#006492] text-white flex items-center justify-center font-bold text-xs shrink-0 select-none shadow-xs">
                {authUser.name.charAt(0).toUpperCase()}
              </div>
              <div className="hidden lg:block text-left text-xs pr-1">
                <p className="font-bold text-slate-800 leading-none truncate max-w-[120px]">{authUser.name}</p>
                <p className="text-[9px] text-[#006492] font-semibold mt-0.5 truncate max-w-[120px]">{authUser.role}</p>
              </div>

              <button
                onClick={handleLogout}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors ml-1"
                title="Cerrar sesión corporativa"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

          </div>

        </header>

        {/* Primary Page Canvas Content Area */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto animate-fade-in pb-16 md:pb-8">
          
          {/* Main Router Logic */}
          {currentTab === 'dashboard' && (
            <Dashboard 
              pets={pets}
              activePet={activePet}
              onSelectPet={handleSelectPet}
              medicalRecords={medicalRecords}
              vaccinationRecords={vaccinationRecords}
              vets={vets}
              onAddVaccinationRecord={handleAddVaccinationRecord}
              onUpdateVaccinationRecord={handleUpdateVaccinationRecord}
              onDeleteVaccinationRecord={handleDeleteVaccinationRecord}
              onNavigateToTab={(tab) => setCurrentTab(tab)}
              onAddNewPet={() => setCurrentTab('register-pet')}
            />
          )}

          {currentTab === 'pets' && (
            <Pets 
              pets={pets}
              medicalRecords={medicalRecords}
              vaccinationRecords={vaccinationRecords}
              vets={vets}
              onAddPet={handleAddPet}
              onDeletePet={handleDeletePet}
              onAddMedicalRecord={handleAddMedicalRecord}
              onAddVaccinationRecord={handleAddVaccinationRecord}
              onUpdateVaccinationRecord={handleUpdateVaccinationRecord}
              onDeleteVaccinationRecord={handleDeleteVaccinationRecord}
              onUpdatePet={handleUpdatePet}
              onSelectPet={handleSelectPet}
              onNavigateToTab={(tab) => setCurrentTab(tab)}
            />
          )}

          {currentTab === 'vets' && (
            <Veterinarians 
              vets={vets}
              onAddVet={handleAddVet}
              onDeleteVet={handleDeleteVet}
              onUpdateVet={handleUpdateVet}
              clinics={clinics}
              onAddClinic={handleAddClinic}
              onDeleteClinic={handleDeleteClinic}
              onUpdateClinic={handleUpdateClinic}
            />
          )}

          {currentTab === 'register-pet' && (
            <RegisterPet 
              onAddPet={handleAddPet}
              onNavigateToTab={(tab) => setCurrentTab(tab)}
            />
          )}

        </main>


      </div>

      {/* Bottom Sticky Tab Navigation Bar (Mobile Safari and Smartphone View Only) */}
      <nav id="mobile-footer" className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 z-40 flex items-center justify-around shadow-lg">
        
        <button
          onClick={() => { setCurrentTab('dashboard'); }}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
            currentTab === 'dashboard' ? 'text-[#006492] font-semibold' : 'text-slate-400'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px]">Inicio</span>
        </button>

        <button
          onClick={() => { setCurrentTab('pets'); }}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
            currentTab === 'pets' ? 'text-[#006492] font-semibold' : 'text-slate-400'
          }`}
        >
          <PawPrint className="w-5 h-5" />
          <span className="text-[10px]">Mascotas</span>
        </button>

        <button
          onClick={() => { setCurrentTab('vets'); }}
          className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
            currentTab === 'vets' ? 'text-[#006492] font-semibold' : 'text-slate-400'
          }`}
        >
          <HeartPulse className="w-5 h-5" />
          <span className="text-[10px]">Clínicas</span>
        </button>

      </nav>

    </div>
  );
}

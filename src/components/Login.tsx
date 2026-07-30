import React, { useState } from 'react';
import { AuthUser } from '../types';
import { 
  Building2, 
  ShieldCheck, 
  Mail, 
  Lock, 
  ArrowRight, 
  Sparkle, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  CheckCircle2,
  UserCheck
} from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: AuthUser) => void;
}

const PUBLIC_EMAIL_DOMAINS = [
  'gmail.com', 'hotmail.com', 'yahoo.com', 'outlook.com', 
  'live.com', 'icloud.com', 'aol.com', 'protonmail.com'
];

export default function Login({ onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('Usuario de prueba');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Quick preset corporate domains for testing
  const DEMO_ACCOUNTS = [
    { email: 'jorge.romerog@cun.edu.co', name: 'Jorge Romero', role: 'Usuario de prueba', org: 'CUN' },
    { email: 'diana.urregor@cun.edu.co', name: 'Diana Urrego', role: 'Usuario de prueba', org: 'CUN' },
    { email: 'manuel.castro@cun.edu.co', name: 'Manuel Castro', role: 'Usuario de prueba', org: 'CUN' },
    { email: 'cristian_ramirezr@cun.edu.co', name: 'Cristian Ramírez', role: 'Usuario de prueba', org: 'CUN' }
  ];

  const handleApplyDemo = (demo: typeof DEMO_ACCOUNTS[0]) => {
    setEmail(demo.email);
    setFullName(demo.name);
    setRole(demo.role);
    setPassword('Mascota2026*');
    setError(null);
  };

  const validateCorporateEmail = (emailStr: string): { valid: boolean; reason?: string; domain?: string } => {
    const trimmed = emailStr.trim().toLowerCase();
    if (!trimmed || !trimmed.includes('@')) {
      return { valid: false, reason: 'Ingrese una dirección de correo válida.' };
    }

    const parts = trimmed.split('@');
    if (parts.length !== 2 || !parts[1].includes('.')) {
      return { valid: false, reason: 'El formato del correo es inválido.' };
    }

    const domain = parts[1];
    if (PUBLIC_EMAIL_DOMAINS.includes(domain)) {
      return { 
        valid: false, 
        reason: `El dominio @${domain} es de uso personal. Utilice su correo electrónico corporativo o institucional.` 
      };
    }

    return { valid: true, domain };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateCorporateEmail(email);
    if (!validation.valid) {
      setError(validation.reason || 'Correo corporativo inválido.');
      return;
    }

    if (!password || password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const emailDomain = validation.domain || 'corporativo.com';
      // derive organization name from domain
      let orgName = emailDomain.split('.')[0].toUpperCase();
      if (emailDomain.includes('cun.edu.co')) orgName = 'CUN';
      else if (emailDomain.includes('vetclinica')) orgName = 'Clínica Veterinaria Integrada';

      const derivedName = fullName.trim() || email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());

      const authUser: AuthUser = {
        id: `user-${Date.now()}`,
        name: derivedName,
        email: email.trim().toLowerCase(),
        domain: emailDomain,
        role: role,
        organization: orgName,
        loginTime: new Date().toISOString()
      };

      setLoading(false);
      onLoginSuccess(authUser);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 md:p-8 relative overflow-hidden font-sans">
      
      {/* Subtle Background Glow Elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#006492]/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 relative z-10 border border-slate-100">
        
        {/* Left Side: Brand Banner */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#004f75] via-[#006492] to-[#003852] p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-48 h-48 bg-white/5 rounded-full blur-xl pointer-events-none"></div>

          <div>
            {/* Logo */}
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <Sparkle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-headline font-bold text-xl leading-none text-white tracking-tight">Conexión Mascota</h1>
              </div>
            </div>
          </div>

          {/* Quick Demo Credentials Footer */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-[11px] font-bold text-sky-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Cuentas corporativas de prueba:
            </p>
            <div className="space-y-1.5">
              {DEMO_ACCOUNTS.map((demo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyDemo(demo)}
                  className="w-full text-left px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all text-[11px] text-white flex items-center justify-between group border border-white/10"
                >
                  <div className="truncate pr-2">
                    <p className="font-semibold truncate">{demo.email}</p>
                    <p className="text-[9px] text-sky-200 truncate">{demo.role} • {demo.org}</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-300 opacity-80 group-hover:opacity-100 shrink-0">Usar →</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Corporate Login Form */}
        <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center bg-white">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-[#006492] text-[11px] font-bold tracking-wide uppercase mb-3">
              <Building2 className="w-3.5 h-3.5" />
              Ingreso Institucional
            </div>
            <h3 className="text-2xl font-bold font-headline text-slate-800">Iniciar Sesión</h3>
            <p className="text-xs text-slate-500 mt-1">
              Ingrese sus credenciales corporativas habilitadas por su organización.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-700 animate-fade-in text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 mt-0.5" />
              <div className="flex-1 font-medium">{error}</div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Corporate Email */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Correo Electrónico Corporativo *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(null); }}
                  placeholder="ejemplo@cun.edu.co o @miempresa.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-800 transition-all placeholder:text-slate-400"
                  required
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                * No se permiten correos de dominios públicos (Gmail, Hotmail, Yahoo, etc.)
              </p>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Contraseña Corporativa *
                </label>
                <span className="text-[11px] text-[#006492] font-semibold cursor-pointer hover:underline" onClick={() => alert('Por favor contacte al administrador de sistemas de su organización para restablecer su contraseña institucional.')}>
                  ¿Olvidó su contraseña?
                </span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:outline-[#006492] text-xs font-medium text-slate-800 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 px-6 bg-[#006492] hover:bg-[#004f75] text-white font-headline text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Verificando Dominio Corporativo...</span>
                </>
              ) : (
                <>
                  <span>Ingresar al Sistema</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

          </form>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
            <span>© 2026 Conexión Mascota Inc.</span>
          </div>

        </div>

      </div>

    </div>
  );
}


import React, { useRef, useState } from 'react';
import { Camera, Upload, Trash2, Image as ImageIcon } from 'lucide-react';

interface PhotoUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function PhotoUpload({ value, onChange, label = 'Foto de la Mascota' }: PhotoUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Por favor selecciona un archivo de imagen válido (JPG, PNG, WebP).');
      return;
    }
    // Limit to 5MB to avoid huge Base64 strings slowing down localStorage
    if (file.size > 5 * 1024 * 1024) {
      setError('La imagen excede los 5MB. Por favor elige una imagen más ligera.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.onerror = () => {
      setError('Error al leer el archivo de imagen.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wide flex items-center justify-between">
        <span>{label}</span>
        <span className="text-[9px] text-[#006492] font-normal lowercase">JPG, PNG o WebP desde PC / Móvil</span>
      </label>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      <div className="flex flex-col sm:flex-row items-center gap-4 p-3 bg-slate-50/70 rounded-xl border border-slate-200/80">
        {/* Image Preview Box */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center group ${
            dragActive
              ? 'border-[#006492] bg-sky-50/80 scale-105'
              : 'border-slate-300 hover:border-[#006492] bg-white'
          }`}
          title="Haz clic para seleccionar o arrastra una foto aquí"
        >
          {value ? (
            <>
              <img
                src={value}
                alt="Vista previa"
                className="w-full h-full object-cover group-hover:opacity-85 transition-opacity"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[9px] font-bold gap-1">
                <Camera className="w-4 h-4" />
                <span>Cambiar</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center text-slate-400 gap-1 p-2 text-center">
              <ImageIcon className="w-6 h-6 text-slate-300 group-hover:text-[#006492] transition-colors" />
              <span className="text-[8px] font-semibold text-slate-400 group-hover:text-[#006492]">Subir Foto</span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex-1 space-y-2 w-full">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 bg-[#006492] hover:bg-[#004b6f] text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all shadow-2xs active:scale-95"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Subir desde PC / Móvil</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-xl flex items-center gap-1 transition-all"
                title="Quitar foto actual"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Quitar</span>
              </button>
            )}
          </div>

          {error && (
            <p className="text-[10px] text-red-500 font-semibold">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
}

import { Eye, EyeOff, Moon, Sun, MoreVertical, Download, Upload, RotateCcw, FileSpreadsheet } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

export function Header({
  darkMode,
  onToggleDark,
  hideAmounts,
  onToggleHide,
  onExport,
  onExportCSV,
  onImport,
  onReset,
  onGoHome,
}) {
  const fileInputRef = useRef(null);
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="flex items-center justify-between gap-3 py-4">
      <button
        type="button"
        onClick={onGoHome}
        title="Volver al inicio"
        className="flex items-center gap-3 rounded-2xl text-left transition hover:opacity-90 active:scale-[0.98]"
      >
        <img
          src="/favicon.svg"
          alt="Logo de Basalto"
          className="h-11 w-11 rounded-2xl shadow-md shadow-violet-600/25"
        />
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Basalto
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Tu control diario sin vueltas
          </p>
        </div>
      </button>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleHide}
          title={hideAmounts ? 'Mostrar montos' : 'Ocultar montos'}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {hideAmounts ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={onToggleDark}
          title={darkMode ? 'Modo claro' : 'Modo oscuro'}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            title="Opciones"
            aria-label="Opciones y copia de seguridad"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-violet-300 hover:text-violet-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <MoreVertical className="h-4 w-4" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-lg dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => {
                  onExport();
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Download className="h-4 w-4" />
                Guardar copia (.json)
              </button>
              <button
                type="button"
                onClick={() => {
                  onExportCSV();
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Exportar a Excel (.csv)
              </button>
              <button
                type="button"
                onClick={() => {
                  fileInputRef.current?.click();
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Upload className="h-4 w-4" />
                Restaurar copia (.json)
              </button>
              <div className="my-1 border-t border-slate-100 dark:border-slate-700" />
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  if (window.confirm('¿Seguro que querés borrar todos los datos y empezar de cero?')) {
                    onReset();
                  }
                }}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50"
              >
                <RotateCcw className="h-4 w-4" />
                Borrar datos y reiniciar
              </button>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImport(file);
            e.target.value = '';
          }}
        />
      </div>
    </header>
  );
}
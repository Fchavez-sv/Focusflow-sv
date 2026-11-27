"use client";
import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { DEFAULT_SETTINGS, getFocusFlowSettings } from '@/lib/settings';

export default function SettingsPage() {
  const [pomodoroTime, setPomodoroTime] = useState(DEFAULT_SETTINGS.pomodoroTime);
  const [shortBreak, setShortBreak] = useState(DEFAULT_SETTINGS.shortBreak);
  const [saved, setSaved] = useState(false);
  const [invalidSettings, setInvalidSettings] = useState(false);

  useEffect(() => {
    const settings = getFocusFlowSettings();
    setPomodoroTime(settings.pomodoroTime);
    setShortBreak(settings.shortBreak);
  }, []);

  const handleSave = () => {
    if (!Number.isInteger(pomodoroTime) || pomodoroTime < 1 ||
        !Number.isInteger(shortBreak) || shortBreak < 1) {
      setInvalidSettings(true);
      setSaved(false);
      return;
    }

    localStorage.setItem('focusflow-settings', JSON.stringify({ pomodoroTime, shortBreak }));
    setInvalidSettings(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="flex flex-1 flex-col items-center p-8">
      <div className="w-full max-w-xl bg-paper p-8 rounded-2xl border border-line shadow-sm">
        <h2 className="text-2xl font-serif font-bold mb-6">Configuración</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-muted mb-2">Tiempo de Pomodoro (minutos)</label>
            <input 
              type="number" 
              min="1"
              step="1"
              value={pomodoroTime}
              onChange={(e) => { setPomodoroTime(Number(e.target.value)); setInvalidSettings(false); }}
              className="w-full bg-sand border border-line rounded-lg px-4 py-2 focus:outline-none focus:border-clay"
            />
          </div>
          
          <div>
            <label className="block text-sm text-muted mb-2">Tiempo de Descanso (minutos)</label>
            <input 
              type="number" 
              min="1"
              step="1"
              value={shortBreak}
              onChange={(e) => { setShortBreak(Number(e.target.value)); setInvalidSettings(false); }}
              className="w-full bg-sand border border-line rounded-lg px-4 py-2 focus:outline-none focus:border-clay"
            />
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-clay hover:bg-clay-dark py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-white"
          >
            <Save size={20} /> Guardar Cambios
          </button>

          {invalidSettings && <p className="text-red-700 text-center text-sm">Ingresa tiempos enteros mayores que cero.</p>}
          {saved && <p className="text-emerald-700 text-center text-sm font-medium">¡Configuración guardada correctamente!</p>}
        </div>
      </div>
    </div>
  );
}

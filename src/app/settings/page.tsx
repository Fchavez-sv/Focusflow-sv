"use client";
import { useState } from 'react';
import { Save } from 'lucide-react';

export default function SettingsPage() {
  const [pomodoroTime, setPomodoroTime] = useState(25);
  const [shortBreak, setShortBreak] = useState(5);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // Aquí guardaríamos en LocalStorage o base de datos externa
    localStorage.setItem('focusflow-settings', JSON.stringify({ pomodoroTime, shortBreak }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="flex flex-1 flex-col items-center p-8">
      <div className="w-full max-w-xl bg-slate-900 p-8 rounded-2xl border border-slate-800">
        <h2 className="text-2xl font-bold mb-6">Configuración</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-slate-400 mb-2">Tiempo de Pomodoro (minutos)</label>
            <input 
              type="number" 
              value={pomodoroTime}
              onChange={(e) => setPomodoroTime(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-violet-500"
            />
          </div>
          
          <div>
            <label className="block text-sm text-slate-400 mb-2">Tiempo de Descanso (minutos)</label>
            <input 
              type="number" 
              value={shortBreak}
              onChange={(e) => setShortBreak(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-violet-500"
            />
          </div>

          <button 
            onClick={handleSave}
            className="w-full bg-violet-600 hover:bg-violet-700 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Save size={20} /> Guardar Cambios
          </button>

          {saved && <p className="text-emerald-400 text-center text-sm font-medium">¡Configuración guardada correctamente!</p>}
        </div>
      </div>
    </div>
  );
}

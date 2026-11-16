"use client";
import { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('focusflow-tasks');
    if (saved) setTasks(JSON.parse(saved));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem('focusflow-tasks', JSON.stringify(tasks));
  }, [tasks, mounted]);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([{ id: Date.now().toString(), text: newTask, completed: false }, ...tasks]);
    setNewTask("");
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  if (!mounted) return null;

  return (
    <div className="flex flex-1 flex-col items-center p-8">
      <div className="w-full max-w-2xl">
        <h2 className="text-3xl font-bold mb-6">Mis Tareas</h2>
        
        <form onSubmit={addTask} className="flex gap-2 mb-8">
          <input 
            type="text" 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Añadir una nueva tarea..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-violet-500 transition-colors"
          />
          <button type="submit" className="bg-violet-600 hover:bg-violet-700 p-3 rounded-lg transition-colors">
            <Plus size={24} />
          </button>
        </form>

        <div className="space-y-3">
          {tasks.length === 0 && <p className="text-slate-500 text-center py-10">No hay tareas pendientes. ¡Excelente trabajo!</p>}
          {tasks.map(task => (
            <div key={task.id} className={`flex items-center justify-between p-4 rounded-lg border transition-all ${task.completed ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-900 border-slate-700'}`}>
              <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => toggleTask(task.id)}>
                {task.completed ? (
                  <CheckCircle2 className="text-emerald-500" size={24} />
                ) : (
                  <Circle className="text-slate-400" size={24} />
                )}
                <span className={`text-lg transition-all ${task.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                  {task.text}
                </span>
              </div>
              <button onClick={() => deleteTask(task.id)} className="text-slate-500 hover:text-red-400 p-2 transition-colors">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

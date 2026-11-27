"use client";

import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

export default function Dashboard() {
  const [timeLeft, setTimeLeft] = useState<number>(1500); // 25 min
  const [isActive, setIsActive] = useState<boolean>(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');
  const progress = ((1500 - timeLeft) / 1500) * 100;

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8">
      <div className="bg-paper/90 backdrop-blur-md p-12 rounded-3xl border border-line shadow-xl flex flex-col items-center w-full max-w-md">
        <h2 className="text-3xl font-serif font-bold mb-8 text-ink">Temporizador</h2>
        
        <div className="relative mb-10 w-full flex justify-center">
            <div className="text-8xl font-mono font-light tracking-tighter tabular-nums bg-gradient-to-b from-clay-dark to-clay bg-clip-text text-transparent">
            {minutes}:{seconds}
            </div>
        </div>

        <div className="w-full bg-track h-2 rounded-full mb-10 overflow-hidden">
            <div 
                className="h-full bg-clay transition-all duration-1000 ease-linear"
                style={{ width: `${progress}%` }}
            ></div>
        </div>

        <div className="flex gap-6">
          <button 
            onClick={() => setIsActive(!isActive)}
            className={`p-5 rounded-full transition-all text-white ${isActive ? 'bg-clay-dark hover:bg-clay shadow-clay-dark/30 shadow-lg' : 'bg-clay hover:bg-clay-dark shadow-clay/30 shadow-lg'}`}
          >
            {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
          </button>
          <button 
            onClick={() => { setIsActive(false); setTimeLeft(1500); }}
            className="p-5 bg-sand rounded-full hover:bg-track transition-colors shadow-lg"
          >
            <RotateCcw size={32} className="text-muted" />
          </button>
        </div>
      </div>
    </div>
  );
}

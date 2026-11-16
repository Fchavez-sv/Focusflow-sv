"use client";

export default function Error({ error, reset }: { error: Error, reset: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4">
      <div className="bg-slate-900 p-8 rounded-xl border border-red-900/50 text-center max-w-md">
        <h2 className="text-red-400 text-2xl font-bold mb-4">Algo salió mal</h2>
        <p className="text-slate-400 mb-6 text-sm">{error.message || "Error inesperado de la aplicación."}</p>
        <button 
          onClick={() => reset()}
          className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors font-medium text-white"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}

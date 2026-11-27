"use client";

export default function Error({ error, reset }: { error: Error, reset: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4">
      <div className="bg-paper p-8 rounded-xl border border-red-200 text-center max-w-md shadow-sm">
        <h2 className="text-red-700 text-2xl font-serif font-bold mb-4">Algo salió mal</h2>
        <p className="text-muted mb-6 text-sm">{error.message || "Error inesperado de la aplicación."}</p>
        <button 
          onClick={() => reset()}
          className="px-6 py-2 bg-red-700 hover:bg-red-800 rounded-lg transition-colors font-medium text-white"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  );
}

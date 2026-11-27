import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

async function getQuote() {
  // En producción, usa tu URL absoluta en fetch()
  // Aquí usamos un mock directo para la página principal del Server Component
  const quote = {
    text: "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    author: "Robert Collier"
  };
  return quote;
}

export default async function Home() {
  const quote = await getQuote();

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl">
        <h1 className="text-5xl font-serif font-bold mb-6 bg-gradient-to-r from-clay-dark to-clay bg-clip-text text-transparent">
          Bienvenido a FocusFlow
        </h1>
        <p className="text-xl text-muted mb-8">
          Tu entorno de productividad integral. Diseñado para maximizar tu enfoque usando la técnica Pomodoro y gestión de tareas eficiente.
        </p>
        
        <blockquote className="border-l-4 border-clay pl-6 italic mb-10 text-lg text-ink mx-auto text-left bg-paper p-4 rounded-r-lg shadow-sm">
          "{quote.text}"<br/>
          <span className="text-sm text-muted not-italic mt-2 block">— {quote.author}</span>
        </blockquote>
        
        <Link 
          href="/dashboard"
          className="inline-flex items-center gap-2 px-8 py-4 bg-clay hover:bg-clay-dark rounded-xl font-semibold transition-all hover:scale-105 shadow-lg shadow-clay/20 text-white"
        >
          Ir al Pomodoro <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}

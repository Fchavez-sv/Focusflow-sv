"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();
  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/dashboard', label: 'Pomodoro' },
    { href: '/tasks', label: 'Tareas' },
    { href: '/settings', label: 'Ajustes' },
  ];

  return (
    <nav className="p-4 bg-slate-900 border-b border-slate-800 flex gap-4 justify-center sticky top-0 z-50 shadow-md">
      {links.map(link => (
        <Link 
          key={link.href} 
          href={link.href}
          className={`px-4 py-2 rounded-lg transition-colors font-medium ${pathname === link.href ? 'bg-violet-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

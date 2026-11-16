# FocusFlow Pro 🚀

FocusFlow es una aplicación web de productividad desarrollada para demostrar el ciclo completo de la metodología **Vibe Coding**, donde la Inteligencia Artificial actúa como copiloto de desarrollo.

La aplicación integra la técnica Pomodoro y la gestión de tareas en un entorno fluido, construida bajo un escenario real de entrega con tiempo limitado para un desarrollador junior.

## 🛠️ Stack Tecnológico
- **Framework:** Next.js 16+ (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Despliegue:** Vercel
- **Copiloto de IA:** Gemini

## ✨ Funcionalidades Implementadas
Cumpliendo con los requerimientos técnicos de la rúbrica:
1. **Múltiples Rutas (App Router):** `/` (Inicio), `/dashboard` (Pomodoro), `/tasks` (Tareas), `/settings` (Configuración).
2. **Arquitectura Mixta:** Uso de *Server Components* (Inicio) y *Client Components* (Dashboard, Tareas) con hooks de React (`useState`, `useEffect`).
3. **Route Handlers (API Interna):** Consumo de datos desde `/api/motivation` validado mediante variables de entorno (`.env.local`).
4. **Manejo de Estados:** Interfaces de carga (`loading.tsx`) y límites de error (`error.tsx`) nativos.
5. **Persistencia Local:** Guardado de tareas y configuraciones utilizando `LocalStorage`.

## 🤖 Metodología Vibe Coding (Proceso de Desarrollo)
El proyecto fue construido iterando rápidamente junto a un asistente de IA:
1. **Concepción Inicial:** Se estructuró un MVP en un solo archivo React para validar la UI (Glassmorphism, Tailwind).
2. **Generación de Prompts:** Se aplicaron directivas específicas para escalar el código a la arquitectura exigida (TypeScript, App Router).
3. **Iteración de Componentes:** Generación automática de archivos empaquetados en un `.zip` para una rápida implementación local.
4. **Validación y Debugging:** Resolución de errores de dependencias (`ENOENT`, falta de `autoprefixer`) guiados paso a paso por la IA.
5. **Control de Versiones y Despliegue:** Configuración segura de `.gitignore`, manejo de historial en Git y despliegue exitoso en producción (Vercel) con inyección de variables de entorno.

## 🚀 Ejecución Local

1. Clona este repositorio:
   ```bash
   git clone [https://github.com/FloresCnzls/focusflow-pro.git](https://github.com/TU_USUARIO/focusflow-pro.git)

   




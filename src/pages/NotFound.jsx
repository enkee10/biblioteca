// src/pages/NotFound.jsx
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center py-16 text-center gap-4">
      <p className="text-6xl font-bold text-slate-200">404</p>
      <h2 className="text-2xl font-semibold text-slate-900">
        Página no encontrada
      </h2>
      <p className="max-w-md text-sm text-slate-600">
        Parece que la ruta que escribiste no existe. Esto es útil para enseñar a
        los estudiantes qué pasa cuando ninguna ruta coincide.
      </p>
      <Link
        to="/"
        className="mt-2 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-slate-50 shadow-sm hover:bg-slate-800 transition-colors"
      >
        Volver al inicio
      </Link>
    </section>
  );
}

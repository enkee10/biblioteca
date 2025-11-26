// src/components/Navbar.jsx
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const baseLink =
    "px-3 py-2 rounded-full text-sm font-medium transition-colors duration-200";
  const activeClasses = "bg-slate-900 text-slate-50 shadow-sm";
  const inactiveClasses =
    "text-slate-600 hover:bg-slate-100 hover:text-slate-900";

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-slate-900 text-slate-50 flex items-center justify-center text-sm font-semibold shadow-sm">
            CE
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-900">
              Centro de Estudios
            </p>
            <p className="text-xs text-slate-500">
              Demo React Router + Tailwind
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? activeClasses : inactiveClasses}`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/nosotros"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? activeClasses : inactiveClasses}`
            }
          >
            Nosotros
          </NavLink>
          <NavLink
            to="/contacto"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? activeClasses : inactiveClasses}`
            }
          >
            Contacto
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

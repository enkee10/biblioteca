// src/pages/Contacto.jsx
export default function Contacto() {
  return (
    <section className="max-w-lg space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">
          Contáctanos
        </h2>
        <p className="mt-2 text-slate-600">
          Esta sección sirve como ejemplo de un formulario de contacto con
          estilo suave. No envía datos reales, pero es ideal para practicar
          maquetación con Tailwind.
        </p>
      </div>

      <form className="space-y-4 rounded-2xl bg-white border border-slate-100 p-5 shadow-sm">
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Nombre completo
          </label>
          <input
            type="text"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 bg-slate-50"
            placeholder="Ingresa tu nombre"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Correo electrónico
          </label>
          <input
            type="email"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 bg-slate-50"
            placeholder="tucorreo@ejemplo.com"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Mensaje
          </label>
          <textarea
            rows={4}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 bg-slate-50 resize-none"
            placeholder="Escribe tu mensaje aquí…"
          />
        </div>

        <button
          type="button"
          className="w-full rounded-full bg-slate-900 text-slate-50 text-sm font-medium py-2.5 shadow-sm hover:bg-slate-800 transition-colors"
        >
          Enviar (demo)
        </button>

        <p className="text-xs text-slate-400 text-center">
          Este formulario es solo un ejemplo para practicar diseño de
          interfaces.
        </p>
      </form>
    </section>
  );
}

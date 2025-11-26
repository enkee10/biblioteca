// src/pages/Home.jsx
export default function Home() {
  return (
    <section className="grid gap-8 md:grid-cols-2 items-center">
      <div className="space-y-4">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-100">
          React Router · Navegación suave
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
          Bienvenido a tu primera SPA con{" "}
          <span className="text-emerald-600">React Router</span>
        </h1>
        <p className="text-slate-600 leading-relaxed">
          Esta es una pequeña demo para mostrar a tus estudiantes cómo crear
          una aplicación de una sola página (SPA) usando React Router y
          TailwindCSS con un estilo limpio, suave y moderno.
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 rounded-full bg-slate-900 text-slate-50 text-sm font-medium shadow-sm hover:bg-slate-800 transition-colors">
            Empezar ahora
          </button>
          <button className="px-4 py-2 rounded-full border border-slate-300 text-sm font-medium text-slate-700 hover:bg-white hover:shadow-sm transition">
            Ver código en clase
          </button>
        </div>
        <ul className="mt-4 space-y-1 text-sm text-slate-600">
          <li>• Navegación entre páginas sin recargar.</li>
          <li>• Componentes reutilizables con estilos suaves.</li>
          <li>• Ideal para explicar la idea de una SPA.</li>
        </ul>
      </div>

      <div className="md:block">
        <div className="relative max-w-md mx-auto">
          <div className="rounded-3xl bg-white shadow-lg border border-slate-100 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="h-8 w-8 rounded-full bg-slate-900 text-slate-50 flex items-center justify-center text-xs font-semibold">
                CE
              </div>
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-rose-400" />
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-900 mb-1">
              Tip del profesor 💡
            </p>
            <p className="text-sm text-slate-600">
              Usa esta demo para explicar qué es una ruta, cómo funciona el{" "}
              <span className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">
                &lt;BrowserRouter&gt;
              </span>{" "}
              y por qué no se recarga la página.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

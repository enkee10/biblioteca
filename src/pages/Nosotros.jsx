// src/pages/Nosotros.jsx
export default function Nosotros() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">
          Sobre este proyecto
        </h2>
        <p className="mt-2 text-slate-600 leading-relaxed">
          Esta página de ejemplo muestra cómo crear varias rutas y navegar entre
          ellas usando React Router. El estilo suave con Tailwind ayuda a que el
          contenido sea más agradable y fácil de leer para los estudiantes.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">
            React Router
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Maneja la navegación entre páginas sin recargar la ventana completa,
            creando una experiencia fluida.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">
            TailwindCSS
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Permite aplicar estilos con clases utilitarias, logrando diseños
            modernos y consistentes rápidamente.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-100 p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">
            Enfoque educativo
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            El código está pensado para ser claro, legible y fácil de explicar
            paso a paso en clase.
          </p>
        </div>
      </div>
    </section>
  );
}

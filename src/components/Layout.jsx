// src/components/Layout.jsx
import Navbar from "./navbar";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="mt-10 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-4 text-sm text-slate-500 flex justify-between items-center">
          <span>CETPRO · Demo React Router</span>
          <span className="hidden sm:inline">Hecho con ❤️ y TailwindCSS</span>
        </div>
      </footer>
    </div>
  );
}

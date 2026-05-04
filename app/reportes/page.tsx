import Link from 'next/link';
import ReportConsole from './report-console';

export const metadata = {
  title: 'Aplicación de reportes | Taller SOLID',
  description:
    'Pequeña aplicación para generar y consultar reportes financieros aplicando SOLID.'
};

export default function ReportsPage() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand brand-link" href="/">
            <span className="brand-mark">APP</span>
            <span>Reportes financieros</span>
          </Link>
          <nav className="nav" aria-label="Navegación de reportes">
            <Link href="/">Explicación</Link>
            <a href="#consulta">Consultar</a>
            <a href="#generar">Generar</a>
          </nav>
        </div>
      </header>

      <section className="app-hero">
        <div className="section-inner">
          <p className="eyebrow">Aplicación del taller</p>
          <h1>Consulta operativa de reportes</h1>
          <p className="hero-copy">
            Esta pantalla convierte el ejemplo SOLID en una app pequeña:
            selecciona una estrategia de reporte, genera un resultado financiero
            y consulta los registros creados durante la sesión.
          </p>
        </div>
      </section>

      <ReportConsole />
    </main>
  );
}

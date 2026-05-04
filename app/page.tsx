const badCode = `class FinancialReport {
  public void generateReport(String type) {
    if (type.equals("WEB")) {
      System.out.println("Reporte Web");
    } else if (type.equals("PRINT")) {
      System.out.println("Reporte Impreso");
    }
  }

  public void saveToDatabase() {
    System.out.println("Guardando...");
  }
}`;

const refactorCode = `interface Report {
  generate(): string;
}

class WebReport implements Report {
  generate() {
    return "Reporte Web";
  }
}

class PrintReport implements Report {
  generate() {
    return "Reporte Impreso";
  }
}

class ReportService {
  constructor(
    private readonly report: Report,
    private readonly repository: ReportRepository
  ) {}

  execute() {
    const output = this.report.generate();
    this.repository.save(output);
    return output;
  }
}`;

const factoryCode = `type ReportType = "WEB" | "PRINT" | "PDF";

class ReportFactory {
  private readonly strategies = new Map<ReportType, Report>();

  register(type: ReportType, report: Report) {
    this.strategies.set(type, report);
  }

  create(type: ReportType): Report {
    const report = this.strategies.get(type);
    if (!report) throw new Error("Tipo no soportado");
    return report;
  }
}`;

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <span className="brand-mark">SRP</span>
            <span>Taller SOLID</span>
          </div>
          <nav className="nav" aria-label="Secciones">
            <a href="#problema">Problema</a>
            <a href="#solucion">Solución</a>
            <a href="/reportes">Aplicación</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Refactorizacion de reportes financieros</p>
            <h1>Sistema de reportes aplicado a SOLID</h1>
            <p className="hero-copy">
              Aplicación en Next.js que explica las fallas del código base,
              muestra la refactorización y permite consultar una pequeña app de
              reporte sin modificar el servicio principal.
            </p>
            <div className="hero-actions">
              <a className="button" href="/reportes">
                Abrir aplicación
              </a>
              <a className="button secondary" href="#solucion">
                Ver diseño
              </a>
            </div>
          </div>
          <div className="system-visual" aria-label="Diagrama del sistema SOLID">
            <div className="terminal">
              <div className="terminal-bar">
                <span />
                <span />
                <span />
              </div>
              <pre>{`ReportService
  -> recibe Report por DI
  -> ejecuta generate()
  -> guarda con Repository

Nuevo reporte PDF:
  register("PDF", new PdfReport())
  sin editar ReportService`}</pre>
            </div>
            <div className="flow-strip">
              <div className="flow-node">
                <strong>Strategy</strong>
                <span>Cada reporte implementa la misma interfaz.</span>
              </div>
              <div className="flow-node">
                <strong>Factory</strong>
                <span>Centraliza la seleccion por tipo de reporte.</span>
              </div>
              <div className="flow-node">
                <strong>DIP</strong>
                <span>El servicio depende de abstracciones.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section lead" id="problema">
        <div className="section-inner split">
          <div>
            <p className="eyebrow">Codigo base</p>
            <h2>Un solo objeto hace demasiadas cosas</h2>
            <p className="muted">
              La clase original decide el formato, genera la salida y tambien
              persiste informacion. Eso mezcla responsabilidades y obliga a
              modificar codigo existente cada vez que aparece un nuevo tipo de
              reporte.
            </p>
          </div>
          <div className="code-window">
            <div className="code-title">
              <span>FinancialReport.java</span>
              <span>antes</span>
            </div>
            <pre>{badCode}</pre>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="problem-list">
            <article className="card">
              <span className="tag red">SRP</span>
              <h3>Responsabilidad unica violada</h3>
              <p>
                La clase genera reportes y guarda datos. Si cambia el destino
                de persistencia o el formato del reporte, cambia la misma clase.
              </p>
            </article>
            <article className="card">
              <span className="tag red">OCP</span>
              <h3>No esta abierta a extension</h3>
              <p>
                Agregar PDF, Excel o Email exige editar condicionales dentro de
                generateReport, aumentando el riesgo de regresiones.
              </p>
            </article>
            <article className="card">
              <span className="tag red">DIP</span>
              <h3>Depende de detalles</h3>
              <p>
                El flujo esta atado a decisiones concretas. No hay interfaces
                para cambiar generadores o repositorios por inyeccion.
              </p>
            </article>
            <article className="card">
              <span className="tag red">LSP</span>
              <h3>No hay sustitucion clara</h3>
              <p>
                Al no existir una abstraccion comun, no se puede reemplazar un
                reporte por otro sin que el cliente conozca sus detalles.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section lead" id="solucion">
        <div className="section-inner">
          <p className="eyebrow">Diseno propuesto</p>
          <h2>Separar responsabilidades y depender de contratos</h2>
          <div className="design-flow">
            <div className="design-step">
              <strong>Report</strong>
              <span>Contrato comun para generar salidas.</span>
            </div>
            <div className="design-step">
              <strong>Strategies</strong>
              <span>WebReport, PrintReport y PdfReport.</span>
            </div>
            <div className="design-step">
              <strong>Factory</strong>
              <span>Selecciona la estrategia registrada.</span>
            </div>
            <div className="design-step">
              <strong>Service</strong>
              <span>Orquesta sin conocer tipos concretos.</span>
            </div>
            <div className="design-step">
              <strong>Repository</strong>
              <span>Persiste por una interfaz inyectada.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="principle-grid">
            <article className="card">
              <span className="tag">SRP</span>
              <h3>Clases enfocadas</h3>
              <p>
                Los reportes generan contenido, el servicio coordina el caso de
                uso y el repositorio guarda resultados.
              </p>
            </article>
            <article className="card">
              <span className="tag">OCP</span>
              <h3>Extension sin edicion</h3>
              <p>
                Un nuevo reporte se agrega implementando Report y registrandolo
                en la Factory.
              </p>
            </article>
            <article className="card">
              <span className="tag">DIP</span>
              <h3>Inyeccion de dependencias</h3>
              <p>
                ReportService recibe Report y ReportRepository desde afuera, no
                los construye directamente.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section lead">
        <div className="section-inner split">
          <div className="code-window">
            <div className="code-title">
              <span>refactor.ts</span>
              <span>Strategy + DI</span>
            </div>
            <pre>{refactorCode}</pre>
          </div>
          <div className="code-window">
            <div className="code-title">
              <span>factory.ts</span>
              <span>Factory</span>
            </div>
            <pre>{factoryCode}</pre>
          </div>
        </div>
      </section>

      <section className="section" id="aplicacion">
        <div className="section-inner">
          <p className="eyebrow">Aplicación interna</p>
          <div className="app-callout">
            <div>
              <h2>Consulta y genera reportes financieros</h2>
              <p className="muted">
                La aplicación separa la explicación del uso práctico: permite
                crear reportes Web, Impresos y PDF, guardar resultados en
                memoria y consultar el historial con filtros.
              </p>
            </div>
            <a className="button" href="/reportes">
              Ir a reportes
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <span>Taller Practico: Refactorizando hacia SOLID</span>
          <span>Listo para desplegar en Vercel</span>
        </div>
      </footer>
    </main>
  );
}

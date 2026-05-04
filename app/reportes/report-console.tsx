'use client';

import { FormEvent, useMemo, useState } from 'react';

type ReportType = 'WEB' | 'PRINT' | 'PDF' | 'EXCEL';
type ReportStatus = 'Generado' | 'Revisado' | 'Archivado';

type ReportResult = {
  id: string;
  type: ReportType;
  title: string;
  period: string;
  area: string;
  delivery: string;
  status: ReportStatus;
  generatedAt: string;
  metrics: Array<{ label: string; value: string }>;
};

interface Report {
  type: ReportType;
  title: string;
  description: string;
  generate(input: ReportInput): Omit<ReportResult, 'id' | 'generatedAt'>;
}

type ReportInput = {
  period: string;
  area: string;
};

class WebReport implements Report {
  type: ReportType = 'WEB';
  title = 'Reporte Web';
  description = 'Tablero para consulta rápida en navegador.';

  generate(input: ReportInput) {
    return {
      type: this.type,
      title: this.title,
      period: input.period,
      area: input.area,
      delivery: 'Publicado en el portal interno',
      status: 'Generado' as const,
      metrics: [
        { label: 'Ingresos', value: '$ 128.4M' },
        { label: 'Margen', value: '24%' },
        { label: 'Sesiones', value: '18' }
      ]
    };
  }
}

class PrintReport implements Report {
  type: ReportType = 'PRINT';
  title = 'Reporte Impreso';
  description = 'Formato físico para revisión y archivo.';

  generate(input: ReportInput) {
    return {
      type: this.type,
      title: this.title,
      period: input.period,
      area: input.area,
      delivery: 'Enviado a impresión',
      status: 'Archivado' as const,
      metrics: [
        { label: 'Páginas', value: '12' },
        { label: 'Copias', value: '4' },
        { label: 'Costo', value: '$ 84.000' }
      ]
    };
  }
}

class PdfReport implements Report {
  type: ReportType = 'PDF';
  title = 'Reporte PDF';
  description = 'Archivo firmado para compartir con dirección.';

  generate(input: ReportInput) {
    return {
      type: this.type,
      title: this.title,
      period: input.period,
      area: input.area,
      delivery: 'PDF firmado digitalmente',
      status: 'Revisado' as const,
      metrics: [
        { label: 'Tamaño', value: '2.4 MB' },
        { label: 'Firmas', value: '2' },
        { label: 'Descargas', value: '31' }
      ]
    };
  }
}

class ExcelReport implements Report {
  type: ReportType = 'EXCEL';
  title = 'Reporte Excel';
  description = 'Nuevo tipo agregado sin cambiar ReportService.';

  generate(input: ReportInput) {
    return {
      type: this.type,
      title: this.title,
      period: input.period,
      area: input.area,
      delivery: 'Libro editable para análisis',
      status: 'Generado' as const,
      metrics: [
        { label: 'Hojas', value: '5' },
        { label: 'Filas', value: '1.248' },
        { label: 'Fórmulas', value: '36' }
      ]
    };
  }
}

class ReportFactory {
  private readonly reports = new Map<ReportType, Report>();

  register(report: Report) {
    this.reports.set(report.type, report);
  }

  list() {
    return Array.from(this.reports.values());
  }

  create(type: ReportType) {
    const report = this.reports.get(type);

    if (!report) {
      throw new Error(`Tipo de reporte no soportado: ${type}`);
    }

    return report;
  }
}

class MemoryReportRepository {
  constructor(private readonly records: ReportResult[]) {}

  save(record: ReportResult) {
    this.records.unshift(record);
    return record;
  }
}

class ReportService {
  constructor(
    private readonly report: Report,
    private readonly repository: MemoryReportRepository
  ) {}

  execute(input: ReportInput) {
    const result = this.report.generate(input);

    return this.repository.save({
      ...result,
      id: crypto.randomUUID(),
      generatedAt: new Date().toLocaleString('es-CO', {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    });
  }
}

const initialReports: ReportResult[] = [
  {
    id: 'seed-1',
    type: 'PDF',
    title: 'Reporte PDF',
    period: '2026-Q1',
    area: 'Finanzas',
    delivery: 'PDF firmado digitalmente',
    status: 'Revisado',
    generatedAt: '3 may 2026, 6:30 p. m.',
    metrics: [
      { label: 'Tamaño', value: '2.4 MB' },
      { label: 'Firmas', value: '2' },
      { label: 'Descargas', value: '31' }
    ]
  },
  {
    id: 'seed-2',
    type: 'WEB',
    title: 'Reporte Web',
    period: '2026-04',
    area: 'Gerencia',
    delivery: 'Publicado en el portal interno',
    status: 'Generado',
    generatedAt: '2 may 2026, 10:15 a. m.',
    metrics: [
      { label: 'Ingresos', value: '$ 128.4M' },
      { label: 'Margen', value: '24%' },
      { label: 'Sesiones', value: '18' }
    ]
  }
];

export default function ReportConsole() {
  const [records, setRecords] = useState<ReportResult[]>(initialReports);
  const [selectedType, setSelectedType] = useState<ReportType>('WEB');
  const [period, setPeriod] = useState('2026-05');
  const [area, setArea] = useState('Finanzas');
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<ReportType | 'TODOS'>('TODOS');

  const factory = useMemo(() => {
    const reportFactory = new ReportFactory();
    [new WebReport(), new PrintReport(), new PdfReport(), new ExcelReport()].forEach(
      (report) => reportFactory.register(report)
    );
    return reportFactory;
  }, []);

  const reports = factory.list();
  const selectedReport = factory.create(selectedType);
  const filteredRecords = records.filter((record) => {
    const matchesType = filterType === 'TODOS' || record.type === filterType;
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery =
      normalizedQuery.length === 0 ||
      record.title.toLowerCase().includes(normalizedQuery) ||
      record.area.toLowerCase().includes(normalizedQuery) ||
      record.period.toLowerCase().includes(normalizedQuery);

    return matchesType && matchesQuery;
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextRecords = [...records];
    const repository = new MemoryReportRepository(nextRecords);
    const service = new ReportService(selectedReport, repository);
    const savedRecord = service.execute({ period, area });

    setRecords(nextRecords);
    setQuery(savedRecord.area);
  }

  return (
    <section className="section app-workspace" id="generar">
      <div className="section-inner app-grid">
        <aside className="workspace-panel">
          <span className="tag">Factory + Strategy</span>
          <h2>Generar reporte</h2>
          <form className="report-form" onSubmit={handleSubmit}>
            <label>
              Tipo de reporte
              <select
                value={selectedType}
                onChange={(event) =>
                  setSelectedType(event.target.value as ReportType)
                }
              >
                {reports.map((report) => (
                  <option key={report.type} value={report.type}>
                    {report.title}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Periodo
              <input
                value={period}
                onChange={(event) => setPeriod(event.target.value)}
                placeholder="2026-05"
                required
              />
            </label>

            <label>
              Área solicitante
              <input
                value={area}
                onChange={(event) => setArea(event.target.value)}
                placeholder="Finanzas"
                required
              />
            </label>

            <div className="selected-strategy">
              <strong>{selectedReport.title}</strong>
              <span>{selectedReport.description}</span>
            </div>

            <button className="button" type="submit">
              Generar y guardar
            </button>
          </form>
        </aside>

        <section className="workspace-panel wide" id="consulta">
          <div className="panel-heading">
            <div>
              <span className="tag blue">Repositorio en memoria</span>
              <h2>Consultar reportes</h2>
            </div>
            <strong className="record-count">{filteredRecords.length}</strong>
          </div>

          <div className="filters">
            <label>
              Buscar
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Área, periodo o título"
              />
            </label>
            <label>
              Tipo
              <select
                value={filterType}
                onChange={(event) =>
                  setFilterType(event.target.value as ReportType | 'TODOS')
                }
              >
                <option value="TODOS">Todos</option>
                {reports.map((report) => (
                  <option key={report.type} value={report.type}>
                    {report.type}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="report-table" role="table" aria-label="Reportes generados">
            <div className="report-table-row head" role="row">
              <span>Reporte</span>
              <span>Periodo</span>
              <span>Área</span>
              <span>Estado</span>
            </div>
            {filteredRecords.map((record) => (
              <article className="report-table-row" key={record.id} role="row">
                <span>
                  <strong>{record.title}</strong>
                  <small>{record.delivery}</small>
                </span>
                <span>{record.period}</span>
                <span>{record.area}</span>
                <span>
                  <mark>{record.status}</mark>
                  <small>{record.generatedAt}</small>
                </span>
              </article>
            ))}
          </div>

          {filteredRecords[0] ? (
            <div className="latest-report">
              <h3>Último resultado consultado</h3>
              <div className="metric-cards">
                {filteredRecords[0].metrics.map((metric) => (
                  <div className="metric-card" key={metric.label}>
                    <span>{metric.label}</span>
                    <strong>{metric.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="muted">No hay reportes para los filtros aplicados.</p>
          )}
        </section>
      </div>
    </section>
  );
}

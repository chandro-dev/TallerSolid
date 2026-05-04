import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Taller SOLID | Reportes financieros',
  description:
    'Aplicación en Next.js para explicar una refactorización SOLID y consultar reportes financieros con Strategy, Factory e inyección de dependencias.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

# Taller SOLID en Next.js

Aplicacion educativa para presentar la refactorizacion de un sistema de reportes financieros aplicando SOLID, inyeccion de dependencias y los patrones Strategy y Factory.

## Rutas principales

- `/`: explicacion del problema, principios SOLID aplicados y diseno propuesto.
- `/reportes`: pequena app para generar reportes, guardarlos en memoria y consultar el historial con filtros.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000`.

## Construir para produccion

```bash
npm run build
```

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. En Vercel, selecciona **Add New Project**.
3. Importa el repositorio.
4. Usa la configuracion por defecto:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Output Directory: `.next`
5. Publica el proyecto.

La app no requiere variables de entorno.

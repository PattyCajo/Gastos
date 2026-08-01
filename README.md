# Mis gastos

Registro de gastos diarios, semanales y mensuales. Funciona 100% en el navegador: sin backend y sin base de datos — los datos se guardan en `localStorage` y se pueden exportar/importar como JSON.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- Recharts (gráfico de tendencia)
- date-fns (agrupación por día / semana / mes)

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # salida estática en dist/
npm run lint
```

El contenido de `dist/` es estático: se puede publicar en Vercel, Netlify o GitHub Pages.

## Funcionalidades

- Registro de gasto con monto, fecha, categoría y nota.
- Vistas Diario / Semanal / Mensual con total del periodo, promedio de los últimos periodos y número de registros.
- Gráfico de barras de los últimos 14 días / 8 semanas / 6 meses.
- Desglose por categoría del periodo actual.
- Selector de moneda.
- Exportar e importar los datos en JSON (respaldo o migración entre navegadores).

## Nota sobre `npm install`

Con npm 10.8 existe un [bug conocido](https://github.com/npm/cli/issues/4828) que omite dependencias opcionales
específicas de plataforma. Si `npm run build` o `npm run lint` falla con "Cannot find native binding", instala
el binario de tu plataforma, por ejemplo en Linux x64:

```bash
npm install --no-save @rolldown/binding-linux-x64-gnu @oxlint/binding-linux-x64-gnu
```

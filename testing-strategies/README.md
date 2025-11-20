## Estrategias de testing inteligentes

Aplicación Next.js diseñada para construir estrategias de testing basadas en riesgo, automatización y observabilidad. El planificador interactivo permite ajustar el contexto del producto y recibir recomendaciones accionables que incluyen distribución de tipos de pruebas, quality gates, metas de cobertura y actividades de equipo.

### 🧩 Características

- Planificador dinámico que recalcula el mix de pruebas según riesgo, cadencia, madurez del equipo y legado.
- Catálogo filtrable de estrategias con focos preventivos, detectivos y predictivos.
- Indicadores ejecutivos (riesgo residual, metas clave, sugerencias prioritarias) pensados para conversaciones con stakeholders.
- Suite de pruebas unitarias y de componentes usando Vitest + Testing Library.

### 🚀 Scripts disponibles

```bash
npm run dev      # servidor de desarrollo
npm run lint     # análisis estático con ESLint
npm run test     # pruebas unitarias y de componentes (Vitest)
npm run build    # build de producción optimizado
npm run start    # servidor de producción
```

### 🧪 Estrategia de pruebas

- `src/lib/recommendations.test.ts`: valida la lógica que calcula distribuciones, puntaje de riesgo y recomendaciones.
- `src/components/TestPlanBuilder.test.tsx`: comprueba el renderizado de información crítica y la interacción con el planificador.
- Configuración centralizada en `vitest.config.ts` con alias `@` y entorno jsdom para componentes React.

### 📦 Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4 usando `@tailwindcss/postcss`
- Testing Library + Vitest para cobertura de lógica y UI
- Fuentes Geist de Vercel

### ▶️ Puesta en marcha

```bash
npm install
npm run dev
```

Visita `http://localhost:3000` para interactuar con el planificador y ajustar tu estrategia de testing.

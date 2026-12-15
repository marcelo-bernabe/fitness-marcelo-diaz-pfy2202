# FitTrack · Seguimiento de entrenamientos

Evaluación sumativa Semana 8 – Desarrollo Frontend II (PFY2202)
"Desarrollando componentes frontend con calidad en el código"

Aplicación React donde el usuario lista entrenamientos, ve su detalle y arma su propio plan, marcando los que va completando.

![Listado](docs/lista.png)

## Funcionalidades

| Requisito | Implementación |
|---|---|
| API REST mock para listar entrenamientos (título, duración, categoría) | `GET /api/workouts` simulado con MSW (`src/mocks/handlers.js`) y consumido en `src/api/workoutsApi.js → fetchWorkouts()` |
| API GraphQL mock para detalles (ejercicios, repeticiones, calorías) | Query `GetWorkoutDetail` en `POST /graphql` simulada con `graphql.query` de MSW; consumida en `fetchWorkoutDetail(id)` |
| Listar entrenamientos y ver detalle individual | Rutas `/` y `/workouts/:id` (React Router) |
| Registrar y seguir planes de ejercicio | Ruta `/plan`: agregar, marcar completado, quitar, vaciar; muestra % de avance, minutos y calorías. Se guarda en `localStorage` |
| Extras | Filtro por categoría (cardio, fuerza, flexibilidad), buscador, manejo de carga, errores y 404 |

## Tecnologías

React 18 · Vite · React Router · Jest · React Testing Library · MSW 2 · Cypress · ESLint

## Instalación y ejecución

```bash
npm install
npm run dev          # http://localhost:5173
```

MSW se inicia en el navegador (`src/main.jsx`), así que la app funciona sin backend real.

## Linting

```bash
npm run lint
```

Configuración en `eslint.config.js` (reglas recomendadas de JS, React, React Hooks, Jest y Cypress).

## Pruebas unitarias (Jest + RTL + MSW)

```bash
npm test               # ejecuta las pruebas
npm run test:coverage  # ejecuta con reporte de cobertura (coverage/index.html)
```

- `jest.config.cjs` exige un **mínimo de 70 %** en Stmts, Funcs y Lines (`coverageThreshold`); si no se alcanza, el comando falla.
- `src/setupTests.js` levanta el servidor MSW (`src/mocks/server.js`) con los **mismos handlers** que usa el navegador. Los casos de error se simulan con `server.use(...)`.
- 32 pruebas en 7 suites dentro de `src/__tests__/`:

| Archivo | Qué prueba |
|---|---|
| `workoutsApi.test.js` | Respuestas REST y GraphQL, error HTTP 500 y error GraphQL |
| `planReducer.test.js` | Agregar, no duplicar, completar, quitar, vaciar y estadísticas del plan |
| `components.test.jsx` | CategoryFilter, WorkoutCard, ExerciseTable, PlanItem |
| `WorkoutsPage.test.jsx` | Carga, listado, filtro por categoría, búsqueda, error de API |
| `WorkoutDetailPage.test.jsx` | Detalle GraphQL, agregar al plan, entrenamiento inexistente |
| `PlanPage.test.jsx` | Plan vacío, progreso, quitar y vaciar |
| `App.test.jsx` | Flujo integrado listado → detalle → plan, 404, almacenamiento corrupto |

### Cobertura obtenida

```
File                    | % Stmts | % Branch | % Funcs | % Lines
All files               |     100 |    95.08 |     100 |     100
```

## Pruebas E2E (Cypress)

Con la app corriendo (`npm run dev`) en otra terminal:

```bash
npm run cypress:open   # modo interactivo
npm run cypress:run    # modo headless
```

O en un solo comando (levanta el servidor, corre Cypress y lo detiene):

```bash
npm run e2e
```

5 pruebas en `cypress/e2e/workouts.cy.js`:

1. Lista los entrenamientos desde la API REST.
2. Filtra por categoría y busca por nombre.
3. Abre el detalle (API GraphQL): calorías, ejercicios, series y repeticiones; vuelve al listado.
4. Agrega entrenamientos al plan, marca uno como completado y verifica que el progreso persiste al recargar.
5. Quita entrenamientos y vacía el plan.

## Estructura

```
src/
  api/workoutsApi.js        clientes REST y GraphQL
  mocks/                    handlers MSW (REST + GraphQL), worker del navegador y server de Node
  data/workouts.js          datos mock
  context/                  PlanContext (estado global) y planReducer (lógica pura)
  components/               Header, CategoryFilter, WorkoutCard, ExerciseTable, PlanItem
  pages/                    WorkoutsPage, WorkoutDetailPage, PlanPage, NotFoundPage
  __tests__/                pruebas unitarias
cypress/e2e/                pruebas E2E
```

![Detalle](docs/detalle.png)
![Mi plan](docs/plan.png)

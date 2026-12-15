import { http, graphql, HttpResponse } from 'msw';
import { workouts, workoutDetails } from '../data/workouts';

/**
 * Handlers de MSW compartidos por:
 *  - el navegador (src/mocks/browser.js) en desarrollo y en las pruebas E2E con Cypress
 *  - Node (src/mocks/server.js) en las pruebas unitarias con Jest
 */
export const handlers = [
  // API REST mock: listado de entrenamientos
  http.get('/api/workouts', () => HttpResponse.json(workouts)),

  // API GraphQL mock: detalle de un entrenamiento
  graphql.query('GetWorkoutDetail', ({ variables }) => {
    const base = workouts.find((w) => w.id === variables.id);
    const detail = workoutDetails[variables.id];
    if (!base || !detail) {
      return HttpResponse.json({ errors: [{ message: 'Entrenamiento no encontrado' }] });
    }
    return HttpResponse.json({ data: { workout: { ...base, ...detail } } });
  }),
];

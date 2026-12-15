import { http, graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { fetchWorkouts, fetchWorkoutDetail } from '../api/workoutsApi';

describe('workoutsApi - API REST', () => {
  test('fetchWorkouts retorna el listado de entrenamientos', async () => {
    const data = await fetchWorkouts();
    expect(data).toHaveLength(6);
    expect(data[0]).toEqual(
      expect.objectContaining({ title: 'Cardio HIIT matutino', duration: 30, category: 'cardio' }),
    );
  });

  test('fetchWorkouts lanza error cuando la API responde 500', async () => {
    server.use(http.get('/api/workouts', () => new HttpResponse(null, { status: 500 })));
    await expect(fetchWorkouts()).rejects.toThrow('No se pudieron cargar los entrenamientos');
  });
});

describe('workoutsApi - API GraphQL', () => {
  test('fetchWorkoutDetail retorna ejercicios, repeticiones y calorías', async () => {
    const workout = await fetchWorkoutDetail('2');
    expect(workout.title).toBe('Fuerza tren superior');
    expect(workout.calories).toBe(280);
    expect(workout.exercises[0]).toEqual({ name: 'Press de banca', sets: 4, reps: 10 });
  });

  test('fetchWorkoutDetail lanza el mensaje de error de GraphQL', async () => {
    await expect(fetchWorkoutDetail('999')).rejects.toThrow('Entrenamiento no encontrado');
  });

  test('fetchWorkoutDetail lanza error cuando la respuesta HTTP falla', async () => {
    server.use(graphql.query('GetWorkoutDetail', () => new HttpResponse(null, { status: 500 })));
    await expect(fetchWorkoutDetail('1')).rejects.toThrow('No se pudo cargar el detalle');
  });
});

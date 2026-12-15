const REST_URL = '/api/workouts';
const GRAPHQL_URL = '/graphql';

export const WORKOUT_DETAIL_QUERY = `
  query GetWorkoutDetail($id: ID!) {
    workout(id: $id) {
      id
      title
      duration
      category
      level
      description
      calories
      exercises { name sets reps }
    }
  }
`;

/** Obtiene el listado de entrenamientos desde la API REST */
export async function fetchWorkouts() {
  const response = await fetch(REST_URL);
  if (!response.ok) {
    throw new Error('No se pudieron cargar los entrenamientos');
  }
  return response.json();
}

/** Obtiene el detalle de un entrenamiento desde la API GraphQL */
export async function fetchWorkoutDetail(id) {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: WORKOUT_DETAIL_QUERY,
      operationName: 'GetWorkoutDetail',
      variables: { id },
    }),
  });
  if (!response.ok) {
    throw new Error('No se pudo cargar el detalle');
  }
  const { data, errors } = await response.json();
  if (errors && errors.length > 0) {
    throw new Error(errors[0].message);
  }
  return data.workout;
}

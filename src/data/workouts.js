/** Datos simulados que usan los mocks de las APIs REST y GraphQL */
export const workouts = [
  { id: '1', title: 'Cardio HIIT matutino', duration: 30, category: 'cardio', level: 'Intermedio' },
  { id: '2', title: 'Fuerza tren superior', duration: 45, category: 'fuerza', level: 'Avanzado' },
  { id: '3', title: 'Yoga flexibilidad', duration: 40, category: 'flexibilidad', level: 'Principiante' },
  { id: '4', title: 'Running intervalos', duration: 35, category: 'cardio', level: 'Avanzado' },
  { id: '5', title: 'Piernas y glúteos', duration: 50, category: 'fuerza', level: 'Intermedio' },
  { id: '6', title: 'Core y abdomen', duration: 20, category: 'fuerza', level: 'Principiante' },
];

export const workoutDetails = {
  1: {
    id: '1',
    description: 'Intervalos de alta intensidad para activar el metabolismo.',
    calories: 350,
    exercises: [
      { name: 'Burpees', sets: 4, reps: 12 },
      { name: 'Jumping jacks', sets: 4, reps: 30 },
      { name: 'Mountain climbers', sets: 4, reps: 20 },
    ],
  },
  2: {
    id: '2',
    description: 'Rutina de pecho, espalda, hombros y brazos.',
    calories: 280,
    exercises: [
      { name: 'Press de banca', sets: 4, reps: 10 },
      { name: 'Dominadas', sets: 4, reps: 8 },
      { name: 'Press militar', sets: 3, reps: 10 },
      { name: 'Curl de bíceps', sets: 3, reps: 12 },
    ],
  },
  3: {
    id: '3',
    description: 'Secuencia de posturas para mejorar la movilidad.',
    calories: 150,
    exercises: [
      { name: 'Saludo al sol', sets: 3, reps: 5 },
      { name: 'Perro boca abajo', sets: 3, reps: 1 },
      { name: 'Postura del guerrero', sets: 2, reps: 4 },
    ],
  },
  4: {
    id: '4',
    description: 'Series de carrera alternando ritmo rápido y suave.',
    calories: 420,
    exercises: [
      { name: 'Trote de calentamiento', sets: 1, reps: 1 },
      { name: 'Sprint 400 m', sets: 6, reps: 1 },
      { name: 'Trote de recuperación', sets: 6, reps: 1 },
    ],
  },
  5: {
    id: '5',
    description: 'Trabajo de fuerza para el tren inferior.',
    calories: 380,
    exercises: [
      { name: 'Sentadillas', sets: 4, reps: 12 },
      { name: 'Peso muerto rumano', sets: 4, reps: 10 },
      { name: 'Zancadas', sets: 3, reps: 12 },
      { name: 'Hip thrust', sets: 4, reps: 12 },
    ],
  },
  6: {
    id: '6',
    description: 'Fortalecimiento de la zona media.',
    calories: 160,
    exercises: [
      { name: 'Plancha', sets: 3, reps: 1 },
      { name: 'Crunch bicicleta', sets: 3, reps: 20 },
      { name: 'Elevación de piernas', sets: 3, reps: 15 },
    ],
  },
};

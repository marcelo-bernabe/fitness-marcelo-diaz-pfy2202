import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import WorkoutsPage, { filterWorkouts } from '../pages/WorkoutsPage';
import { renderWithProviders } from '../test-utils';

describe('WorkoutsPage', () => {
  test('muestra el estado de carga y luego lista los entrenamientos de la API REST', async () => {
    renderWithProviders(<WorkoutsPage />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos');
    expect(await screen.findAllByTestId('workout-card')).toHaveLength(6);
  });

  test('filtra por categoría', async () => {
    renderWithProviders(<WorkoutsPage />);
    await screen.findAllByTestId('workout-card');
    await userEvent.click(screen.getByRole('button', { name: 'Cardio' }));
    const cards = screen.getAllByTestId('workout-card');
    expect(cards).toHaveLength(2);
    cards.forEach((card) => expect(card).toHaveTextContent('cardio'));
  });

  test('filtra por texto y muestra mensaje si no hay coincidencias', async () => {
    renderWithProviders(<WorkoutsPage />);
    await screen.findAllByTestId('workout-card');
    const search = screen.getByRole('searchbox', { name: 'Buscar entrenamiento' });
    await userEvent.type(search, 'yoga');
    expect(screen.getAllByTestId('workout-card')).toHaveLength(1);
    await userEvent.clear(search);
    await userEvent.type(search, 'pilates');
    expect(screen.getByText('No hay entrenamientos que coincidan.')).toBeInTheDocument();
  });

  test('muestra un error cuando la API REST falla', async () => {
    server.use(http.get('/api/workouts', () => new HttpResponse(null, { status: 500 })));
    renderWithProviders(<WorkoutsPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar');
  });
});

describe('filterWorkouts', () => {
  const list = [
    { id: '1', title: 'Cardio HIIT', category: 'cardio' },
    { id: '2', title: 'Fuerza total', category: 'fuerza' },
  ];
  test('combina categoría y búsqueda sin distinguir mayúsculas', () => {
    expect(filterWorkouts(list, 'todas', '')).toHaveLength(2);
    expect(filterWorkouts(list, 'fuerza', '')).toEqual([list[1]]);
    expect(filterWorkouts(list, 'todas', '  HIIT ')).toEqual([list[0]]);
    expect(filterWorkouts(list, 'fuerza', 'hiit')).toEqual([]);
  });
});

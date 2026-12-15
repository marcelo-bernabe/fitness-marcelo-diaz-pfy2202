import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WorkoutDetailPage from '../pages/WorkoutDetailPage';
import { renderWithProviders } from '../test-utils';

const renderDetail = (id) =>
  renderWithProviders(<WorkoutDetailPage />, { route: `/workouts/${id}`, path: '/workouts/:id' });

describe('WorkoutDetailPage', () => {
  test('muestra el detalle obtenido desde la API GraphQL', async () => {
    renderDetail('5');
    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalle');
    expect(await screen.findByRole('heading', { name: 'Piernas y glúteos' })).toBeInTheDocument();
    expect(screen.getByTestId('calories')).toHaveTextContent('380 kcal');
    const table = screen.getByRole('table');
    expect(within(table).getAllByRole('row')).toHaveLength(5);
    expect(within(table).getByText('Hip thrust')).toBeInTheDocument();
  });

  test('permite agregar el entrenamiento al plan una sola vez', async () => {
    renderDetail('1');
    const button = await screen.findByRole('button', { name: 'Agregar a mi plan' });
    await userEvent.click(button);
    expect(screen.getByRole('button', { name: 'Agregado a mi plan' })).toBeDisabled();
    expect(JSON.parse(window.localStorage.getItem('fittrack-plan'))).toHaveLength(1);
  });

  test('muestra error si el entrenamiento no existe', async () => {
    renderDetail('999');
    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento no encontrado');
    expect(screen.getByRole('link', { name: /Volver al listado/ })).toBeInTheDocument();
  });
});

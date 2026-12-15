import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PlanPage from '../pages/PlanPage';
import { renderWithProviders } from '../test-utils';

const seedPlan = () =>
  window.localStorage.setItem(
    'fittrack-plan',
    JSON.stringify([
      { id: '1', title: 'Cardio HIIT matutino', duration: 30, calories: 350, completed: false },
      { id: '3', title: 'Yoga flexibilidad', duration: 40, calories: 150, completed: false },
    ]),
  );

describe('PlanPage', () => {
  test('muestra mensaje cuando el plan está vacío', () => {
    renderWithProviders(<PlanPage />);
    expect(screen.getByText('Aún no agregas entrenamientos a tu plan.')).toBeInTheDocument();
  });

  test('marca entrenamientos completados y actualiza el progreso', async () => {
    seedPlan();
    renderWithProviders(<PlanPage />);
    expect(screen.getAllByTestId('plan-item')).toHaveLength(2);
    expect(screen.getByTestId('plan-progress')).toHaveTextContent('Completados 0 de 2 (0%)');

    await userEvent.click(screen.getByRole('checkbox', { name: /Cardio HIIT/ }));
    expect(screen.getByTestId('plan-progress')).toHaveTextContent('Completados 1 de 2 (50%)');
    expect(screen.getByTestId('plan-progress')).toHaveTextContent('30 min entrenados · 350 kcal quemadas');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
  });

  test('permite quitar un entrenamiento y vaciar el plan', async () => {
    seedPlan();
    renderWithProviders(<PlanPage />);
    await userEvent.click(screen.getByRole('button', { name: 'Quitar Yoga flexibilidad' }));
    expect(screen.getAllByTestId('plan-item')).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: 'Vaciar plan' }));
    expect(screen.getByText('Aún no agregas entrenamientos a tu plan.')).toBeInTheDocument();
  });
});

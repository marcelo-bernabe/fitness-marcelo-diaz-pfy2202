import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { usePlan } from '../context/PlanContext';
import { routerFuture } from '../routerFuture';

const renderApp = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]} future={routerFuture}>
      <App />
    </MemoryRouter>,
  );

describe('App - flujo integrado', () => {
  test('navega del listado al detalle, agrega al plan y lo ve reflejado', async () => {
    renderApp();
    const cards = await screen.findAllByTestId('workout-card');
    await userEvent.click(cards[1].querySelector('a'));
    await userEvent.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }));
    expect(screen.getByTestId('plan-count')).toHaveTextContent('1');

    await userEvent.click(screen.getByTestId('nav-plan'));
    expect(screen.getByRole('heading', { name: 'Mi plan' })).toBeInTheDocument();
    expect(screen.getByText('Fuerza tren superior')).toBeInTheDocument();
  });

  test('muestra la página 404 en rutas desconocidas', () => {
    renderApp('/no-existe');
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  });

  test('ignora un plan guardado corrupto', async () => {
    window.localStorage.setItem('fittrack-plan', '{no-es-json');
    renderApp('/plan');
    expect(screen.getByText('Aún no agregas entrenamientos a tu plan.')).toBeInTheDocument();
  });

  test('usePlan lanza error fuera de PlanProvider', () => {
    const Broken = () => {
      usePlan();
      return null;
    };
    jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Broken />)).toThrow('usePlan debe usarse dentro de PlanProvider');
    console.error.mockRestore();
  });
});

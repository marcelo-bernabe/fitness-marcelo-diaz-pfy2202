import { render } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { PlanProvider } from './context/PlanContext';
import { routerFuture } from './routerFuture';

/** Renderiza un componente con router y contexto del plan */
export function renderWithProviders(ui, { route = '/', path = '/' } = {}) {
  return render(
    <PlanProvider>
      <MemoryRouter initialEntries={[route]} future={routerFuture}>
        <Routes>
          <Route path={path} element={ui} />
        </Routes>
      </MemoryRouter>
    </PlanProvider>,
  );
}

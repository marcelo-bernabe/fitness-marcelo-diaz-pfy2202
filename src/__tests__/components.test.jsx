import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { routerFuture } from '../routerFuture';

const Router = ({ children }) => <MemoryRouter future={routerFuture}>{children}</MemoryRouter>;
import CategoryFilter from '../components/CategoryFilter';
import WorkoutCard from '../components/WorkoutCard';
import ExerciseTable from '../components/ExerciseTable';
import PlanItem from '../components/PlanItem';

describe('CategoryFilter', () => {
  test('marca la categoría activa y notifica cambios', async () => {
    const onChange = jest.fn();
    render(<CategoryFilter value="todas" onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Todas' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Fuerza' }));
    expect(onChange).toHaveBeenCalledWith('fuerza');
  });
});

describe('WorkoutCard', () => {
  const workout = { id: '4', title: 'Running intervalos', duration: 35, category: 'cardio', level: 'Avanzado' };

  test('muestra título, duración, categoría y enlace al detalle', () => {
    render(<WorkoutCard workout={workout} inPlan={false} />, { wrapper: Router });
    expect(screen.getByRole('heading', { name: 'Running intervalos' })).toBeInTheDocument();
    expect(screen.getByText(/35 min/)).toBeInTheDocument();
    expect(screen.getByText('cardio')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver detalle' })).toHaveAttribute('href', '/workouts/4');
    expect(screen.queryByText(/En tu plan/)).not.toBeInTheDocument();
  });

  test('indica cuando el entrenamiento ya está en el plan', () => {
    render(<WorkoutCard workout={workout} inPlan />, { wrapper: Router });
    expect(screen.getByText(/En tu plan/)).toBeInTheDocument();
  });
});

describe('ExerciseTable', () => {
  test('lista cada ejercicio con series y repeticiones', () => {
    render(<ExerciseTable exercises={[{ name: 'Sentadillas', sets: 4, reps: 12 }]} />);
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(2);
    expect(rows[1]).toHaveTextContent('Sentadillas412');
  });
});

describe('PlanItem', () => {
  test('permite marcar como completado y quitar', async () => {
    const onToggle = jest.fn();
    const onRemove = jest.fn();
    const item = { id: '1', title: 'HIIT', duration: 30, calories: 350, completed: false };
    render(<PlanItem item={item} onToggle={onToggle} onRemove={onRemove} />);
    await userEvent.click(screen.getByRole('checkbox', { name: /Marcar HIIT/ }));
    expect(onToggle).toHaveBeenCalledWith('1');
    await userEvent.click(screen.getByRole('button', { name: 'Quitar HIIT' }));
    expect(onRemove).toHaveBeenCalledWith('1');
  });
});

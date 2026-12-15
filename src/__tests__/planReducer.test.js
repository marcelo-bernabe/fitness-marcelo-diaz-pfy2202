import { planReducer, getPlanStats } from '../context/planReducer';

const hiit = { id: '1', title: 'HIIT', duration: 30, calories: 350 };
const yoga = { id: '3', title: 'Yoga', duration: 40, calories: 150 };

describe('planReducer', () => {
  test('ADD agrega un entrenamiento sin completar', () => {
    const state = planReducer([], { type: 'ADD', workout: hiit });
    expect(state).toEqual([{ ...hiit, completed: false }]);
  });

  test('ADD no duplica entrenamientos', () => {
    const state = planReducer([{ ...hiit, completed: false }], { type: 'ADD', workout: hiit });
    expect(state).toHaveLength(1);
  });

  test('TOGGLE alterna el estado completado', () => {
    const state = planReducer([{ ...hiit, completed: false }], { type: 'TOGGLE', id: '1' });
    expect(state[0].completed).toBe(true);
  });

  test('REMOVE y CLEAR eliminan entrenamientos', () => {
    const initial = [{ ...hiit, completed: false }, { ...yoga, completed: false }];
    expect(planReducer(initial, { type: 'REMOVE', id: '1' })).toEqual([{ ...yoga, completed: false }]);
    expect(planReducer(initial, { type: 'CLEAR' })).toEqual([]);
  });

  test('una acción desconocida retorna el mismo estado', () => {
    const initial = [{ ...hiit, completed: false }];
    expect(planReducer(initial, { type: 'OTRA' })).toBe(initial);
  });
});

describe('getPlanStats', () => {
  test('retorna ceros con un plan vacío', () => {
    expect(getPlanStats([])).toEqual({ total: 0, completed: 0, minutes: 0, calories: 0, percent: 0 });
  });

  test('suma minutos y calorías solo de los completados', () => {
    const plan = [{ ...hiit, completed: true }, { ...yoga, completed: false }];
    expect(getPlanStats(plan)).toEqual({ total: 2, completed: 1, minutes: 30, calories: 350, percent: 50 });
  });
});

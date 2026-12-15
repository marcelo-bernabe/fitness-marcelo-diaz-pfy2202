/** Lógica pura del plan de entrenamiento del usuario */
export const initialPlan = [];

export function planReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      if (state.some((item) => item.id === action.workout.id)) return state;
      return [...state, { ...action.workout, completed: false }];
    }
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id);
    case 'TOGGLE':
      return state.map((item) =>
        item.id === action.id ? { ...item, completed: !item.completed } : item,
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

/** Resume el progreso del plan: total, completados, minutos y calorías */
export function getPlanStats(plan) {
  const completed = plan.filter((item) => item.completed);
  return {
    total: plan.length,
    completed: completed.length,
    minutes: completed.reduce((sum, item) => sum + item.duration, 0),
    calories: completed.reduce((sum, item) => sum + (item.calories || 0), 0),
    percent: plan.length === 0 ? 0 : Math.round((completed.length / plan.length) * 100),
  };
}

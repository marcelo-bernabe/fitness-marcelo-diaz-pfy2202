import { createContext, useContext, useEffect, useReducer } from 'react';
import { planReducer, initialPlan } from './planReducer';

const STORAGE_KEY = 'fittrack-plan';
const PlanContext = createContext(null);

function loadPlan() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialPlan;
  } catch {
    return initialPlan;
  }
}

export function PlanProvider({ children }) {
  const [plan, dispatch] = useReducer(planReducer, initialPlan, loadPlan);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // almacenamiento no disponible: el plan solo vive en memoria
    }
  }, [plan]);

  const value = {
    plan,
    addWorkout: (workout) => dispatch({ type: 'ADD', workout }),
    removeWorkout: (id) => dispatch({ type: 'REMOVE', id }),
    toggleWorkout: (id) => dispatch({ type: 'TOGGLE', id }),
    clearPlan: () => dispatch({ type: 'CLEAR' }),
    isInPlan: (id) => plan.some((item) => item.id === id),
  };

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (!context) {
    throw new Error('usePlan debe usarse dentro de PlanProvider');
  }
  return context;
}

import { Link } from 'react-router-dom';
import PlanItem from '../components/PlanItem';
import { usePlan } from '../context/PlanContext';
import { getPlanStats } from '../context/planReducer';

export default function PlanPage() {
  const { plan, toggleWorkout, removeWorkout, clearPlan } = usePlan();
  const stats = getPlanStats(plan);

  if (plan.length === 0) {
    return (
      <section>
        <h2>Mi plan</h2>
        <p className="empty">Aún no agregas entrenamientos a tu plan.</p>
        <Link to="/" className="btn">Explorar entrenamientos</Link>
      </section>
    );
  }

  return (
    <section>
      <h2>Mi plan</h2>
      <div className="progress" data-testid="plan-progress">
        <p>
          Completados {stats.completed} de {stats.total} ({stats.percent}%)
        </p>
        <div className="bar" role="progressbar" aria-valuenow={stats.percent} aria-valuemin={0} aria-valuemax={100}>
          <div className="fill" style={{ width: `${stats.percent}%` }} />
        </div>
        <p>
          {stats.minutes} min entrenados · {stats.calories} kcal quemadas
        </p>
      </div>
      <ul className="plan-list">
        {plan.map((item) => (
          <PlanItem key={item.id} item={item} onToggle={toggleWorkout} onRemove={removeWorkout} />
        ))}
      </ul>
      <button type="button" className="btn-link" onClick={clearPlan}>
        Vaciar plan
      </button>
    </section>
  );
}

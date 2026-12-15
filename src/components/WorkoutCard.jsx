import { Link } from 'react-router-dom';

export default function WorkoutCard({ workout, inPlan }) {
  return (
    <article className="card" data-testid="workout-card">
      <span className={`tag tag-${workout.category}`}>{workout.category}</span>
      <h3>{workout.title}</h3>
      <p className="meta">
        ⏱ {workout.duration} min · {workout.level}
      </p>
      {inPlan && <p className="in-plan">✔ En tu plan</p>}
      <Link to={`/workouts/${workout.id}`} className="btn">
        Ver detalle
      </Link>
    </article>
  );
}

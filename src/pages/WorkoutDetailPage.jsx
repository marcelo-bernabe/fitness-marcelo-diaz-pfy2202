import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchWorkoutDetail } from '../api/workoutsApi';
import ExerciseTable from '../components/ExerciseTable';
import { usePlan } from '../context/PlanContext';

export default function WorkoutDetailPage() {
  const { id } = useParams();
  const [workout, setWorkout] = useState(null);
  const [error, setError] = useState(null);
  const { addWorkout, isInPlan } = usePlan();

  useEffect(() => {
    let active = true;
    setWorkout(null);
    setError(null);
    fetchWorkoutDetail(id)
      .then((data) => active && setWorkout(data))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, [id]);

  if (error) {
    return (
      <section>
        <p role="alert">{error}</p>
        <Link to="/">← Volver al listado</Link>
      </section>
    );
  }
  if (!workout) return <p role="status">Cargando detalle...</p>;

  const added = isInPlan(workout.id);

  return (
    <section className="detail">
      <Link to="/">← Volver al listado</Link>
      <h2>{workout.title}</h2>
      <p>{workout.description}</p>
      <ul className="stats">
        <li>
          <strong>Categoría:</strong> {workout.category}
        </li>
        <li>
          <strong>Duración:</strong> {workout.duration} min
        </li>
        <li>
          <strong>Nivel:</strong> {workout.level}
        </li>
        <li data-testid="calories">
          <strong>Calorías quemadas:</strong> {workout.calories} kcal
        </li>
      </ul>
      <h3>Ejercicios</h3>
      <ExerciseTable exercises={workout.exercises} />
      <button
        type="button"
        className="btn"
        disabled={added}
        onClick={() => addWorkout(workout)}
      >
        {added ? 'Agregado a mi plan' : 'Agregar a mi plan'}
      </button>
    </section>
  );
}

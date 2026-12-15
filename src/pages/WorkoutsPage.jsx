import { useEffect, useMemo, useState } from 'react';
import { fetchWorkouts } from '../api/workoutsApi';
import CategoryFilter from '../components/CategoryFilter';
import WorkoutCard from '../components/WorkoutCard';
import { usePlan } from '../context/PlanContext';

/** Filtra entrenamientos por categoría y texto de búsqueda */
export function filterWorkouts(workouts, category, search) {
  const term = search.trim().toLowerCase();
  return workouts.filter(
    (w) =>
      (category === 'todas' || w.category === category) &&
      (term === '' || w.title.toLowerCase().includes(term)),
  );
}

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [category, setCategory] = useState('todas');
  const [search, setSearch] = useState('');
  const { isInPlan } = usePlan();

  useEffect(() => {
    let active = true;
    fetchWorkouts()
      .then((data) => {
        if (active) {
          setWorkouts(data);
          setStatus('success');
        }
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(
    () => filterWorkouts(workouts, category, search),
    [workouts, category, search],
  );

  if (status === 'loading') return <p role="status">Cargando entrenamientos...</p>;
  if (status === 'error') return <p role="alert">No se pudieron cargar los entrenamientos.</p>;

  return (
    <section>
      <h2>Entrenamientos disponibles</h2>
      <input
        type="search"
        className="search"
        placeholder="Buscar entrenamiento..."
        aria-label="Buscar entrenamiento"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <CategoryFilter value={category} onChange={setCategory} />
      {visible.length === 0 ? (
        <p className="empty">No hay entrenamientos que coincidan.</p>
      ) : (
        <div className="grid">
          {visible.map((w) => (
            <WorkoutCard key={w.id} workout={w} inPlan={isInPlan(w.id)} />
          ))}
        </div>
      )}
    </section>
  );
}

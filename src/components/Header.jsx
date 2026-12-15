import { NavLink } from 'react-router-dom';
import { usePlan } from '../context/PlanContext';

export default function Header() {
  const { plan } = usePlan();
  return (
    <header className="header">
      <h1 className="logo">💪 FitTrack</h1>
      <nav aria-label="Navegación principal">
        <NavLink to="/" end>Entrenamientos</NavLink>
        <NavLink to="/plan" data-testid="nav-plan">
          Mi plan <span className="badge" data-testid="plan-count">{plan.length}</span>
        </NavLink>
      </nav>
    </header>
  );
}

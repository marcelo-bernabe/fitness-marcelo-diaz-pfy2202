import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import WorkoutsPage from './pages/WorkoutsPage';
import WorkoutDetailPage from './pages/WorkoutDetailPage';
import PlanPage from './pages/PlanPage';
import NotFoundPage from './pages/NotFoundPage';
import { PlanProvider } from './context/PlanContext';
import './App.css';

export default function App() {
  return (
    <PlanProvider>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<WorkoutsPage />} />
          <Route path="/workouts/:id" element={<WorkoutDetailPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </PlanProvider>
  );
}

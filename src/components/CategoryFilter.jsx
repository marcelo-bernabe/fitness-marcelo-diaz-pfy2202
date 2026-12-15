export const CATEGORIES = [
  { value: 'todas', label: 'Todas' },
  { value: 'cardio', label: 'Cardio' },
  { value: 'fuerza', label: 'Fuerza' },
  { value: 'flexibilidad', label: 'Flexibilidad' },
];

export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filtrar por categoría">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          type="button"
          className={value === cat.value ? 'chip active' : 'chip'}
          aria-pressed={value === cat.value}
          onClick={() => onChange(cat.value)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

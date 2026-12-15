export default function PlanItem({ item, onToggle, onRemove }) {
  return (
    <li className={item.completed ? 'plan-item done' : 'plan-item'} data-testid="plan-item">
      <label>
        <input
          type="checkbox"
          checked={item.completed}
          onChange={() => onToggle(item.id)}
          aria-label={`Marcar ${item.title} como completado`}
        />
        <span>{item.title}</span>
      </label>
      <span className="meta">
        {item.duration} min · {item.calories} kcal
      </span>
      <button
        type="button"
        className="btn-link"
        onClick={() => onRemove(item.id)}
        aria-label={`Quitar ${item.title}`}
      >
        Quitar
      </button>
    </li>
  );
}

export default function ExerciseTable({ exercises }) {
  return (
    <table className="exercises">
      <thead>
        <tr>
          <th>Ejercicio</th>
          <th>Series</th>
          <th>Repeticiones</th>
        </tr>
      </thead>
      <tbody>
        {exercises.map((ex) => (
          <tr key={ex.name}>
            <td>{ex.name}</td>
            <td>{ex.sets}</td>
            <td>{ex.reps}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

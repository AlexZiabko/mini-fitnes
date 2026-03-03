interface WorkoutCardProps {
  workout: {
    id: number;
    name: string;
    duration: number;
  };
}

export default function WorkoutCard({ workout }: WorkoutCardProps) {
  return (
    <div className="workout-card">
      <h3>{workout.name}</h3>
      <p>Duration: {workout.duration} min</p>
    </div>
  );
}

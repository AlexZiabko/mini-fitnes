"use client";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../store/index";
import WorkoutCard from "../../components/WorkoutCard";
import { fetchWorkouts, searchWorkouts } from "../../store/workoutsEpic";

export default function Workouts() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    allList: workouts,
    list: filtered,
    loading,
    error,
  } = useSelector((state: RootState) => state.workouts);

  const [query, setQuery] = useState("");

  useEffect(() => {
    dispatch(fetchWorkouts());
  }, [dispatch]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    console.log(value);
    dispatch(searchWorkouts(value));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Workouts</h2>
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search workouts..."
        style={{ marginBottom: "16px", padding: "8px", width: "100%" }}
      />
      {filtered.map((w) => (
        <WorkoutCard key={w.id} workout={w} />
      ))}
    </div>
  );
}

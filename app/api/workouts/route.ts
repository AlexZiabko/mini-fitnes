import { NextResponse } from "next/server";

export async function GET() {
  // mock данные
  const workouts = [
    { id: 1, name: "Push-ups", duration: 10 },
    { id: 2, name: "Running", duration: 30 },
    { id: 3, name: "Jumping Jacks", duration: 5 },
  ];

  return NextResponse.json(workouts);
}

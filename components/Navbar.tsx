"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link> | <Link href="/workouts">Workouts</Link> |{" "}
      <Link href="/profile">Profile</Link>
    </nav>
  );
}

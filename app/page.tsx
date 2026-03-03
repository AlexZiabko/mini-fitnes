export default async function Home() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div>
      <h1>Mini Fitness Tracker</h1>
      <p>Добро пожаловать!</p>
      {users.map((u: { name: string }, i: number) => (
        <p key={i}>{`${++i}. ${u.name}`}</p>
      ))}
    </div>
  );
}

export default function ProfileCard({ name, group }) {
  return (
    <section className="hero">
      <small>ЛИЧНЫЙ КАБИНЕТ</small>
      <h1>{name}</h1>
      {group}　 /　 2 курс　 /　 glinskiy@example.edu
    </section>
  );
}

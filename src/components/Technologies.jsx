const skills = {
  Frontend: "React, Next.js, TypeScript, Redux, Tailwind CSS",
  Backend: "Node.js, Express, ASP.NET Core",
  Infrastructure: "AWS, Docker",
  Databases: "MongoDB, PostgreSQL",
};

export default function Technologies() {
  return (
    <section id="skills" className="split">
      <h2>Skills</h2>
      <dl>{Object.entries(skills).map(([name, tools]) => (
        <div key={name}><dt>{name}</dt><dd>{tools}</dd></div>
      ))}</dl>
    </section>
  );
}

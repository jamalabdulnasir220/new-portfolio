import { EXPERIENCES } from "../constants";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {EXPERIENCES.map(job => (
        <article className="entry" key={job.company}>
          <span>{job.year}</span>
          <div>
            <h3>{job.company}</h3>
            <strong>{job.role}</strong>
            <p>{job.description}</p>
            <small>{job.technologies.join(" · ")}</small>
          </div>
        </article>
      ))}
    </section>
  );
}

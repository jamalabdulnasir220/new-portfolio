import { PROJECTS } from "../constants";
import { FiArrowUpRight } from "react-icons/fi";

export default function Projects() {
  return (
    <section id="projects">
      <h2>Selected projects</h2>
      {PROJECTS.map(({title,image,srcSet,study,description,technologies,live,code}) => (
        <article className="project" key={title}>
          <a href={image} target="_blank" rel="noreferrer" aria-label={"Enlarge " + title + " screenshot"}>
            <img src={image} srcSet={srcSet} sizes="(max-width: 760px) 95vw, (max-width: 1152px) 54vw, 610px"
              width="1672" height="941" loading={title === "ShowQueue" ? "eager" : "lazy"} alt={title + " interface"}/>
          </a>
          <div>
            <h3>{title}</h3>
            <p>{description}</p>
            <small>{technologies.join(" · ")}</small>
            <div className="links">
              {study && <a className="study-link" aria-label={"Read case study: " + title} href={study}>Read case study →</a>}
              {live && <a href={live} target="_blank" rel="noreferrer" aria-label={title + " live demo"}>Live demo <FiArrowUpRight/></a>}
              {code && <a href={code} target="_blank" rel="noreferrer" aria-label={title + " on GitHub"}>GitHub <FiArrowUpRight/></a>}
              {!live && !code && <a href={image} target="_blank" rel="noreferrer">View screenshot <FiArrowUpRight/></a>}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

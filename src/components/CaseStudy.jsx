import PropTypes from "prop-types";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

export default function CaseStudy({ project, lead, alt, children }) {
  return (
    <article className="story">
      <div className="links"><a href="/#projects"><FiArrowLeft/> All projects</a></div>
      <h1>{project.title}</h1>
      <p className="lead">{lead}</p>
      <div className="links">
        {project.live && <a href={project.live}>Live demo <FiArrowUpRight/></a>}
        {project.frontend && <a href={project.frontend}>Frontend on GitHub <FiArrowUpRight/></a>}
        <a href={project.code}>{project.frontend ? "Backend" : "Source"} on GitHub <FiArrowUpRight/></a>
      </div>
      <img src={project.image} srcSet={project.srcSet} sizes="(max-width: 920px) 94vw, 860px"
        width="1672" height="941" alt={alt}/>
      <div className="prose">
        {children}
        <div className="links"><a href="/#projects"><FiArrowLeft/> Back to projects</a></div>
      </div>
    </article>
  );
}

CaseStudy.propTypes = {
  project: PropTypes.object.isRequired,
  lead: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

import { CONTACT, HERO_CONTENT, PROJECTS } from "../constants";
import Experience from "./Experience";
import Technologies from "./Technologies";
import ResumeDownload from "./ResumeDownload";

export default function Resume() {
  return (
    <div className="resume">
      <h1>Abdul Nasir <em>Jamal</em></h1>
      <p>{HERO_CONTENT}</p>
      Accra, Ghana · <a href={"mailto:" + CONTACT.email}>{CONTACT.email}</a> · <a href={"tel:" + CONTACT.phoneNo.replace(/\s/g, "")}>{CONTACT.phoneNo}</a>
      <div className="links">
        <button onClick={() => window.print()}>Print or save as PDF</button>
        <ResumeDownload/>
      </div>
      <Experience/>
      <Technologies/>
      <section>
        <h2>Selected projects</h2>
        {PROJECTS.map(project => <p key={project.title}><strong><a href={project.study}>{project.title}</a></strong> — {project.description}</p>)}
      </section>
      <section>
        <h2>Education</h2>
        <p><strong>BSc in Computer Engineering</strong><br/>
          Kwame Nkrumah University of Science and Technology, Kumasi, Ghana<br/>
          August 2018 – October 2022</p>
      </section>
      <section>
        <h2>Robotics and STEM education</h2>
        <p>I teach students how to apply mathematics, science and programming to robotics, connecting classroom concepts to how robots move and respond.</p>
      </section>
    </div>
  );
}

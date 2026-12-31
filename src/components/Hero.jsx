import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { HERO_CONTENT, CONTACT } from "../constants";

export default function Hero() {
  return (
    <header className="intro">
      <div>
        <h1>Abdul Nasir <em>Jamal</em></h1>
        <p>{HERO_CONTENT}</p>
        <div className="links">
          <a className="primary" href="#projects">View projects <FiArrowDown/></a>
          <a href={"mailto:" + CONTACT.email}>Email me <FiArrowUpRight/></a>
        </div>
      </div>
      <a className="rover" href="/#teaching" aria-label="Read my robotics teaching note">
        <img src="/rover.svg" alt="" width="360" height="290"/>
      </a>
    </header>
  );
}

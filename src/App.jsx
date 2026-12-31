import DevConnect from "./components/DevConnect";
import GhanaBite from "./components/GhanaBite";
import PropTypes from "prop-types";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";
import Resume from "./components/Resume";
import ShowQueue from "./components/ShowQueue";

function Portfolio() {
  return (
    <>
      <Hero/>
      <Projects/>
      <Experience/>
      <Technologies/>
      <About/>
      <Contact/>
    </>
  );
}

export default function App({ page }) {
  const Page = { portfolio: Portfolio, resume: Resume, showqueue: ShowQueue, devconnect: DevConnect, ghanabite: GhanaBite }[page];
  return (
    <div className="mx-auto max-w-6xl px-5 antialiased md:px-8">
      <Navbar/>
      <main><Page/></main>
      <Footer/>
    </div>
  );
}

App.propTypes = { page: PropTypes.oneOf(["portfolio", "resume", "showqueue", "devconnect", "ghanabite"]).isRequired };

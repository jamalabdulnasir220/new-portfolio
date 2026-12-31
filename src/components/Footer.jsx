import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <footer>
      <div>
        <p>
          &copy; {new Date().getFullYear()} Abdul Nasir Jamal. All rights reserved.
        </p>

        <div>
          <a
            href="https://www.linkedin.com/in/jamalabdulnasir/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"

          >
            <FaLinkedin size={20} />
          </a>
          <a
            href="https://github.com/jamalabdulnasir220"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"

          >
            <FaGithub size={20} />
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"

          >
            <FaArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

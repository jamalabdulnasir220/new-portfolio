import resume from '../assets/resume.pdf'

export const HERO_CONTENT = "I’m a software engineer at Aijalons. I build full-stack web applications and teach students robotics and STEM.";

export const ABOUT_TEXT = "At Aijalons, I work on both sides of a web application, from the interface in Next.js to the services behind it in Node.js. In the classroom, I help students connect what they learn in math and science to the way robots move and respond.";

export const EXPERIENCES = [
  {
    year: "September 2026 – Present",
    role: "Software Engineer",
    company: "Aijalons",
    description: "I build full-stack web applications with Next.js and TypeScript, connecting user interfaces to backend services I develop with Node.js.",
    technologies: ["Next.js", "TypeScript", "Node.js"],
  },
  {
    year: "January 2024 – June 2026",
    role: "Full Stack Engineer",
    company: "Pkay Software Consultancy",
    description: "I built responsive React interfaces and connected them to APIs backed by Node.js, Express, and MongoDB. I also worked with stakeholders to define requirements and plan delivery timelines.",
    technologies: ["JavaScript", "React.js", "Node.js", "Express", "MongoDB", "Redux"],
  },
  {
    year: "January 2023 – October 2023",
    role: "IT Technician",
    company: "Driver and Vehicle Licensing Authority, Ghana",
    description: `I supported staff in Wenchi, maintained driver and vehicle records and guided applicants through licensing and registration.`,
    technologies: [
      "HTML",
      "CSS",
      "Microsoft Word",
      "Excel",
      "PowerPoint",
      "Networking",
    ],
  },
  {
    year: "2021 – 2022",
    role: "Team Lead",
    company: "Computer Engineering Department - KNUST",
    description: `Designed the software architecture. Wrote high-quality and maintainable code. Coordinated team activities and presented end-product to supervisor.`,
    technologies: ["HTML", "CSS", "JavaScript"],
  },
];

function screenshot(name) {
  const base = "/images/" + name + "-";
  return {
    image: base + "1672.webp",
    srcSet: [640, 1200, 1672].map(w => base + w + ".webp " + w + "w").join(", "),
  };
}

export const PROJECTS = [
  {
    title: "ShowQueue",
    ...screenshot("showqueue"),
    study: "/showqueue/",
    description:
      "Discover movies, choose a screening, and reserve seats on an interactive cinema map.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Stripe", "Inngest", "Node.js", "Express", "MongoDB"],
    live: 'https://moviestore-afrik.vercel.app',
    code: 'https://github.com/jamalabdulnasir220/movieStore'
  },
  {
    title: "DevConnect",
    ...screenshot("devconnect"),
    study: "/devconnect/",
    frontend: "https://github.com/jamalabdulnasir220/devConnect-frontend",
    description:
      "Browse developer profiles, swipe to express interest, and connect with potential collaborators.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    live: 'http://13.51.237.44/',
    code: 'https://github.com/jamalabdulnasir220/devConnect'
  },
  {
    title: "GhanaBite",
    ...screenshot("ghanabite"),
    study: "/ghanabite/",
    frontend: "https://github.com/jamalabdulnasir220/mern-food-ordering-app-frontend",
    code: "https://github.com/jamalabdulnasir220/mern-food-ordering-app-backend",
    description:
      "Order from Ghanaian restaurants, pay with Stripe, and track delivery. A separate dashboard helps managers handle orders.",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Node.js", "MongoDB", "Auth0", "Stripe"],
  },

];

export const CONTACT = {
  address: "",
  phoneNo: "+233 54 657 3849",
  email: "techwithjamal@gmail.com",
};

export const RESUME = {
  url: resume,
  filename: "Abdul-Nasir-Jamal-Resume.pdf",
};

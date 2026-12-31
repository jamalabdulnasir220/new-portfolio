import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const site = "https://new-portfolio-virid-eta.vercel.app/";
const person = {
  "@type": "Person",
  name: "Abdul Nasir Jamal",
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Aijalons" },
  url: site,
  sameAs: ["https://github.com/jamalabdulnasir220", "https://www.linkedin.com/in/jamalabdulnasir/"],
};
const pages = {
  portfolio: {
    title: "Abdul Nasir Jamal | Full-Stack Software Engineer",
    description: "Explore Abdul Nasir Jamal’s full-stack projects, work at Aijalons, and robotics teaching notes, with case studies on ShowQueue, DevConnect and GhanaBite.",
  },
  showqueue: {
    title: "ShowQueue case study | Abdul Nasir Jamal",
    description: "Try a cinema seat picker and follow a reservation through React, Express, MongoDB, Stripe Checkout and Inngest, from selection to payment or release.",
  },
  devconnect: {
    title: "DevConnect case study | Abdul Nasir Jamal",
    description: "Try both sides of a connection request and see how DevConnect uses MongoDB to manage suggestions, pending requests and mutual connections.",
  },
  ghanabite: {
    title: "GhanaBite case study | Abdul Nasir Jamal",
    description: "Reprice a sample lunch order and follow GhanaBite’s restaurant cart through React, TypeScript, Stripe Checkout and payment confirmation.",
  },
  resume: {
    title: "Résumé | Abdul Nasir Jamal, Software Engineer",
    description: "Read or print Abdul Nasir Jamal’s résumé, including full-stack engineering experience, Next.js and Node.js skills, and selected projects.",
  },
};
function pageUrl(name) {
  return site + (name === "portfolio" ? "" : name + "/");
}

function metadata(html) {
  const name = html.match(/data-page="(\w+)"/)[1];
  const { title, description } = pages[name];
  const url = pageUrl(name);
  const article = ["showqueue", "devconnect", "ghanabite"].includes(name);
  const image = site + "images/" + (article ? name : "portfolio") + "-share.jpg";
  const schema = {
    "@context": "https://schema.org",
    ...(article ? { "@type": "TechArticle", author: person, headline: title }
      : { "@type": "ProfilePage", mainEntity: person }),
    name: title, description, url, image,
  };
  return html.replace("<!-- metadata -->", `
    <title>${title}</title>
    <meta name="description" content="${description}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="${article ? "article" : "website"}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:alt" content="${title}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${image}">
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`);
}

export default defineConfig({
  plugins: [react(), {
    name: "portfolio-metadata",
    transformIndexHtml: metadata,
    generateBundle() {
      const urls = Object.keys(pages).map(name => "<url><loc>" + pageUrl(name) + "</loc></url>");
      this.emitFile({ type: "asset", fileName: "sitemap.xml",
        source: '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join("") + "</urlset>" });
      this.emitFile({ type: "asset", fileName: "robots.txt",
        source: "User-agent: *\nAllow: /\nSitemap: " + site + "sitemap.xml\n" });
    },
  }],
  build: { rollupOptions: { input: Object.keys(pages).map(name => name === "portfolio" ? "index.html" : name + "/index.html") } },
});

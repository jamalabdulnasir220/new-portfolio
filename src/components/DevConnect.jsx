import { useState } from "react";
import { PROJECTS } from "../constants";
import CaseStudy from "./CaseStudy";

const project = PROJECTS.find(item => item.title === "DevConnect");
const routes = project.code + "/blob/e06499e602800edb4d63818a300f53c66e68a0af/src/routes/";
const descriptions = {
  new: "Ama sees Kojo in her feed. What should she do?",
  Interested: "Kojo has a request from Ama. How should he respond?",
  Ignored: "Kojo leaves Ama’s feed. He receives no request.",
  Accepted: "Ama and Kojo now appear in each other’s connections.",
  Rejected: "The request leaves Kojo’s inbox. Neither person gains a connection.",
};

function RequestDemo() {
  const [status, setStatus] = useState("new");
  return (
    <figure className="picker">
      <figcaption>Try a connection request</figcaption>
      <p>Play both sides of a sample exchange. No messages are sent.</p>
      <div aria-live="polite">{descriptions[status]}</div>
      <div className="sample-actions">
        {status === "new" && <>
          <button onClick={() => setStatus("Interested")}>Interested</button>
          <button onClick={() => setStatus("Ignored")}>Ignore</button>
        </>}
        {status === "Interested" && <>
          <button onClick={() => setStatus("Accepted")}>Accept</button>
          <button onClick={() => setStatus("Rejected")}>Reject</button>
        </>}
        {status !== "new" && <button onClick={() => setStatus("new")}>Reset</button>}
      </div>
    </figure>
  );
}

export default function DevConnect() {
  return (
    <CaseStudy project={project} alt="DevConnect welcome and sign-in screen"
      lead="If two developers discover each other, how many requests should it take to connect them?">
      <h2>One request, two views</h2>
      <p>Ama wants to collaborate with Kojo. When she taps Interested, his profile leaves her feed. Kojo sees her in his inbox instead. They only appear in each other’s connections once he accepts.</p>
      <p>DevConnect represents those views with one MongoDB record. It stores who sent the request, who received it and the current status. The direction matters while Kojo is deciding. Once he accepts, either person can look up the connection.</p>
      <RequestDemo/>
      <h2>Keeping the feed useful</h2>
      <p>Hiding Kojo’s profile in the browser would work until Ama refreshed the page. Instead, the <a href={routes + "user.js"}>feed query</a> looks for a request in either direction for each candidate. It removes anyone with a matching record before sorting and paginating the results.</p>
      <p>That order matters. If the first ten profiles all belonged to people Ama had already seen, filtering after pagination would give her an empty page even if more developers were waiting.</p>
      <h2>Who can say yes?</h2>
      <p>The <a href={routes + "requests.js"}>review route</a> checks the request ID, the signed-in recipient and the pending status together. That means Ama can express interest, but she can’t accept on Kojo’s behalf. Ignoring a profile also creates a record, so the same suggestion stays out of the feed.</p>
      <h2>What I’d change next</h2>
      <p>I’d give people a way to revisit profiles they ignored. A quick dismissal can mean “not today.” I’d keep those profiles out of the regular feed and let the person who dismissed them choose which ones to restore.</p>
    </CaseStudy>
  );
}

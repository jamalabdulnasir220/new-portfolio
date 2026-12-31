import { useState } from "react";
import { CONTACT } from "../constants";
import ResumeDownload from "./ResumeDownload";

export default function Contact() {
  const [message, setMessage] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setMessage("Copied");
    } catch {
      setMessage("Select the email address to copy it manually.");
    }
  }
  return (
    <section id="contact" className="split">
      <h2>Contact</h2>
      <div>
        <a className="email" href={"mailto:" + CONTACT.email}>{CONTACT.email}</a>
        <div className="links">
          <button onClick={copyEmail} aria-live="polite">{message || "Copy email"}</button>
          <a href={"tel:" + CONTACT.phoneNo.replace(/\s/g, "")}>{CONTACT.phoneNo}</a>
          <ResumeDownload/>
        </div>
      </div>
    </section>
  );
}

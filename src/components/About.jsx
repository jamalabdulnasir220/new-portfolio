import { ABOUT_TEXT } from "../constants";

export default function About() {
  return (
    <>
      <section id="about" className="split"><h2>About me</h2><p>{ABOUT_TEXT}</p></section>
      <section id="teaching" className="split">
        <h2>Robotics &amp; STEM</h2>
        <div>
          <p>I teach students robotics and STEM. Here’s a short exercise that brings measurement, programming and problem-solving together.</p>
          <details>
            <summary>Teaching note · Why does a rover drift?</summary>
            <p>Give both motors the same speed and ask the rover to travel one metre. Mark the start and finish with tape. How far to the left or right does it end up?</p>
            <p>Repeat the run three times. If it consistently veers left, try slowing the right wheel slightly. Keep the surface, starting position and run time the same. Compare the new measurements with the first three.</p>
            <p>Now change the surface. Does the same correction still work? That question leads into feedback control: how could a sensor help the rover correct its course while it moves?</p>
          </details>
        </div>
      </section>
    </>
  );
}

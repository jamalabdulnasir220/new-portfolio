import { useState } from "react";
import CaseStudy from "./CaseStudy";
import { PROJECTS } from "../constants";

const project = PROJECTS.find(item => item.title === "ShowQueue");
const source = project.code + "/blob/0821d9017b72ff0df6d1cfc0d457d64aede68788/";
const occupied = ["A3", "B1", "B4", "B5", "C6"];

function SeatPicker() {
  const [selected, setSelected] = useState([]);
  const [limit, setLimit] = useState(false);
  function toggle(seat) {
    const chosen = selected.includes(seat);
    if (!chosen && selected.length >= 5) {
      setLimit(true);
      return;
    }
    setLimit(false);
    setSelected(chosen ? selected.filter(id => id !== seat) : [...selected, seat]);
  }
  return (
    <figure className="picker">
      <figcaption>Try the seat picker</figcaption>
      <p>Select up to five seats. Crossed-out seats are taken. This example uses sample data and makes no bookings.</p>
      <div className="seats" role="group" aria-label="Sample cinema seats">
        {Array.from({length:18}, (_, i) => {
          const id = "ABC"[Math.floor(i / 6)] + (i % 6 + 1);
          const taken = occupied.includes(id);
          return (
            <button key={id} disabled={taken} aria-label={id + (taken ? " occupied" : "")}
              aria-pressed={selected.includes(id)} onClick={() => toggle(id)}>{id}</button>
          );
        })}
      </div>
      <div aria-live="polite">
        {limit ? "Five seats selected. Deselect one to make a change." :
          selected.length ? "Selected: " + selected.join(", ") : "No seats selected"}
      </div>
    </figure>
  );
}

export default function ShowQueue() {
  return (
    <CaseStudy project={project} alt="ShowQueue movie listings and cinema seat selection screen"
      lead="What happens to a cinema seat between the moment you choose it and the moment you pay?">
        <h2>One seat, two showtimes</h2>
        <p>Imagine you want seats B2 and B3 for the evening screening. Someone else booked those seats for the afternoon. The movie and the chairs are the same, but the availability is different. That’s why ShowQueue stores occupied seats on each screening.</p>
        <p>When you pick a time, the <a href={source + "client/src/pages/SeatLayout.jsx"}>React seat map</a> requests the occupied seats for that show. It blocks those seats and lets you select up to five others. Tapping a selected seat removes it.</p>
        <SeatPicker/>
        <h2>From selection to payment</h2>
        <p>Choosing B2 and B3 only changes the selection in the browser. When you continue, the <a href={source + "backend/controllers/bookingController.js"}>Express controller</a> checks availability again. That matters if someone else booked a seat while you were deciding.</p>
        <p>The server calculates the total from the show price and seat count. It creates a booking in MongoDB, marks the seats as occupied and opens Stripe Checkout. The booking ID travels with the checkout session so the <a href={source + "backend/controllers/stripeWebhook.js"}>payment webhook</a> can mark the right booking as paid.</p>
        <h2>When someone closes the tab</h2>
        <p>A browser can disappear halfway through checkout. The server still needs to decide when to put those seats back on sale. An <a href={source + "backend/innjest/index.js"}>Inngest job</a> waits ten minutes, checks the payment status and releases the seats if the booking is unpaid.</p>
        <h2>What I’d change next</h2>
        <p>The seat hold lasts ten minutes, but the Stripe session lasts thirty. At minute twelve, a customer could still have checkout open after their seats went back on sale. I’d give both systems a shared deadline and test a payment arriving just as the hold expires.</p>
        <p>I’d also combine the availability check and seat assignment into one conditional database update. To test it, I’d submit two requests for B2 at the same time and verify that only one succeeds.</p>
    </CaseStudy>
  );
}

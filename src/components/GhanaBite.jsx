import { useState } from "react";
import { PROJECTS } from "../constants";
import CaseStudy from "./CaseStudy";

const project = PROJECTS.find(item => item.title === "GhanaBite");
const client = project.frontend + "/blob/bea4b187f4d4a9a58f339477582cfccc8d3a11a8/src/";
const server = project.code + "/blob/76584246249a61e96cb5bd24dc36f539247f0f79/src/controllers/orderController.ts";
const money = value => "GH₵" + (value / 100).toFixed(2);

function OrderDemo() {
  const [quantity, setQuantity] = useState(2);
  const [today, setToday] = useState(false);
  const price = today ? 3800 : 3500;
  const delivery = 1000;
  return (
    <figure className="picker">
      <figcaption>Reprice a lunch order</figcaption>
      <p>Try today’s menu price or change the number of portions. These are sample prices. No order is placed.</p>
      <div className="sample-actions">
        <button disabled={quantity === 1} aria-label="Remove one portion" onClick={() => setQuantity(quantity - 1)}>−</button>
        <span>{quantity} × Jollof rice</span>
        <button aria-label="Add one portion" onClick={() => setQuantity(quantity + 1)}>+</button>
      </div>
      <dl className="receipt" aria-live="polite">
        <div><dt>{today ? "Today’s price" : "Previous price"} per portion</dt><dd>{money(price)}</dd></div>
        <div><dt>Food subtotal</dt><dd>{money(quantity * price)}</dd></div>
        <div><dt>Delivery</dt><dd>{money(delivery)}</dd></div>
        <div><dt>Total</dt><dd>{money(quantity * price + delivery)}</dd></div>
      </dl>
      <div className="sample-actions">
        <button onClick={() => setToday(!today)}>{today ? "Compare previous price" : "Use today’s price"}</button>
      </div>
    </figure>
  );
}

export default function GhanaBite() {
  return (
    <CaseStudy project={project} alt="GhanaBite restaurant discovery and food ordering interface"
      lead="When you reorder last week’s lunch, should the cart remember what you bought or what you paid?">
      <h2>The same lunch at a new price</h2>
      <p>Last week, two portions of jollof rice cost GH₵35 each. Today, the restaurant charges GH₵38. A repeat order should save you the work of finding those dishes again, while giving you a chance to review the new total before paying.</p>
      <p>GhanaBite’s <a href={client + "pages/DetailPage.tsx"}>restaurant page</a> matches past order items against the current menu. It carries over quantities, uses the latest prices and tells the customer the cart has been updated. Each restaurant has its own cart in session storage.</p>
      <OrderDemo/>
      <h2>Two portions, one delivery</h2>
      <p>The <a href={client + "components/OrderSummary.tsx"}>React order summary</a> multiplies each item’s price by its quantity, adds the line totals and applies the delivery fee once. In the example, the food goes from GH₵70 to GH₵76. Delivery stays at GH₵10.</p>
      <h2>From cart to kitchen</h2>
      <p>The <a href={server}>TypeScript order controller</a> looks up menu prices on the server and builds Stripe Checkout line items from the item IDs and quantities. Delivery is a separate charge. The order starts as placed, and a payment webhook marks it paid.</p>
      <p>That distinction matters when a customer closes the checkout tab. The restaurant can still receive the payment update. As the kitchen progresses, the manager can update the order status and the customer can follow it on the <a href={client + "components/OrderStatusTracker.tsx"}>order tracker</a>.</p>
      <h2>What I’d change next</h2>
      <p>I’d show the price difference beside each reordered dish. In this example, “GH₵3 more per portion” explains the GH₵6 increase without asking the customer to open an old receipt. I’d also flag unavailable dishes so customers can choose a replacement before checkout.</p>
    </CaseStudy>
  );
}

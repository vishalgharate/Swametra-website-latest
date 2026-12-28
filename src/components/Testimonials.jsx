import { MessageSquareQuote } from "lucide-react";
import { feedbackHighlights, verifiedReviews } from "../data/testimonials";

export default function Testimonials() {
  const hasReviews = verifiedReviews.length > 0;

  return (
    <section id="testimonials" className="container-x py-8">
      <p className="flex items-center gap-2 text-xs font-medium"><span className="h-1 w-5 rounded bg-brand-orange" /> Testimonials</p>
      <h2 className="mt-1 text-2xl font-bold">{hasReviews ? "What Our Clients Say" : "Feedback on Our ERP Solutions"}</h2>
      {!hasReviews && <p className="mt-1 text-sm text-soft">A summary of the positive feedback we have received.</p>}
      <ul className="mt-5 grid gap-4 md:grid-cols-3">
        {(hasReviews ? verifiedReviews : feedbackHighlights).map((item) => (
          <li key={item.name || item.title} className="card-glow flex gap-3 p-4 hover:border-brand-orange">
            <MessageSquareQuote className="shrink-0 text-brand-orange" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold">{item.name || item.title}</h3>
              {item.role && <p className="text-[11px] text-brand-orange">{item.role}</p>}
              <p className="mt-1 text-xs text-soft">{item.feedback || item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
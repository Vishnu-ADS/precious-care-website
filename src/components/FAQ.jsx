import { Plus } from "lucide-react";
import { FAQS } from "../data/siteData";

export function FAQ() {
  return (
    <div className="faq-list">
      {FAQS.map((item) => (
        <details key={item.question}>
          <summary>
            {item.question}
            <Plus size={20} className="shrink-0 text-primary" />
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

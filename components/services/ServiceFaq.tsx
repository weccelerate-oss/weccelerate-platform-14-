import type { ServiceFaqItem } from '@/lib/services-faqs';

/**
 * Visible FAQ for a service page. Native <details> so it works without JS
 * and is keyboard-accessible. The matching FAQPage JSON-LD is emitted by
 * <ServicePageSchema faqs={…}> in page.tsx from the same data.
 */
export function ServiceFaq({ items, title = 'שאלות נפוצות' }: { items: ServiceFaqItem[]; title?: string }) {
  if (!items?.length) return null;
  return (
    <section id="faq" aria-labelledby="service-faq-title" className="section-padding">
      <div className="container-corporate">
        <h2 id="service-faq-title" className="mb-6">{title}</h2>
        <div className="max-w-[46rem]">
          {items.map((item) => (
            <details key={item.question} className="pm-qa">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

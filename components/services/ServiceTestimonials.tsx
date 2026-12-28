import { TESTIMONIALS } from '@/lib/testimonials';

/**
 * Three client quotes above the FAQ and the lead form on every service
 * page. Quotes only — no metrics, no outcomes — by owner decision.
 */
export function ServiceTestimonials({ title = 'מה אומרים יזמים שעבדו איתנו' }: { title?: string }) {
  return (
    <section aria-labelledby="service-testimonials-title" className="section-padding">
      <div className="container-corporate">
        <h2 id="service-testimonials-title" className="mb-8">{title}</h2>
        <ul className="pm-facts">
          {TESTIMONIALS.map((t) => (
            <li key={t.name}>
              <figure>
                <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-4"><strong>{t.name}</strong>, {t.role}, {t.company}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { BentoWelcomingGrid } from '@/components/home/BentoWelcomingGrid';
import {
  getSiteContent,
  getSiteSettings,
  ensureTestimonialsSeeded,
} from '@/lib/site-content-server';
import { Testimonial } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [content, settings, testimonialsCol] = await Promise.all([
    getSiteContent(),
    getSiteSettings(),
    ensureTestimonialsSeeded(),
  ]);

  const testimonials: Testimonial[] = await testimonialsCol.find(
    { isPublished: true },
    { sort: { displayOrder: 1 } }
  );

  return (
    <main>
      <BentoWelcomingGrid
        bento={content.bento}
        settings={settings}
        testimonials={testimonials}
      />
    </main>
  );
}

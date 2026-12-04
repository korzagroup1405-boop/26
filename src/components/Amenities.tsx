import { Umbrella, Martini, Music4, CarFront } from 'lucide-react';
import Reveal from './Reveal';

export const AMENITIES = [
  {
    title: 'Teras & Bahçe',
    description:
      'Asma dalları ve ışık zincirleri altında mum ışıklı bir teras — ilk kahveden son köze kadar açık.',
    Icon: Umbrella,
    note: 'Bahçe & teras',
  },
  {
    title: 'Premium Bar',
    description:
      'Küçük seri içkiler, ev yapımı infüzyonlar ve nasıl sevdiğinizi tam olarak hatırlayan bir barmen.',
    Icon: Martini,
    note: '48 marka',
  },
  {
    title: 'Canlı Müzik',
    description:
      'Ud, perküsyon ve caz trioları perşembeden cumartesiye 21:00’den itibaren salonda dolaşır.',
    Icon: Music4,
    note: 'Perş – Cmt',
  },
  {
    title: 'Vale Hizmeti',
    description:
      'Anahtarlarınızı kapıda bırakın ve doğrudan akşama adım atın. Akşam yemeği misafirlerimize ücretsizdir.',
    Icon: CarFront,
    note: 'Ücretsiz',
  },
];

export default function Amenities({ withHeading = false }: { withHeading?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {AMENITIES.map(({ title, description, Icon, note }, index) => (
        <Reveal key={title} delay={index * 90}>
          <article className="group relative h-full overflow-hidden rounded-xl2 card-surface p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-gold">
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/5 blur-2xl transition-opacity duration-500 group-hover:bg-gold/15"
            />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 group-hover:border-gold group-hover:bg-gold/10">
              <Icon size={22} strokeWidth={1.4} />
            </span>
            <h3 className="mt-6 font-display text-2xl text-cream">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-beige">{description}</p>
            <span className="mt-6 inline-block text-[9px] uppercase tracking-[0.28em] text-gold/70">
              {note}
            </span>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

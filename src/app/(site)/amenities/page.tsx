import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Amenities from '@/components/Amenities';
import { Section, SectionHeading } from '@/components/Section';
import Reveal from '@/components/Reveal';
import { getGallery } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Ayrıcalıklar',
  description:
    'Açık hava oturma alanı, premium bar, canlı müzik ve vale hizmeti — MEKAN 76 KAFE NARGILE’nin dört sessiz lüksü.',
};

export default async function AmenitiesPage() {
  const gallery = await getGallery();
  const rituals = [
    {
      title: 'Kahve ritüeli',
      copy: 'Türk kahvesi sipariş üzerine öğütülür, sıcak bakır kumda ağır ağır pişer; lokum ve bir bardak soğuk suyla masanıza gelir.',
      image: gallery[6]?.image ?? gallery[0]?.image,
      label: 'Kafe',
    },
    {
      title: 'Nargile ritüeli',
      copy: 'Tütün evimizde harmanlanır, elde doldurulur ve hindistan cevizi közüyle taçlandırılır — pirinç tepsi ve yeni bir ağızlıkla masanıza getirilir.',
      image: gallery[3]?.image ?? gallery[0]?.image,
      label: 'Nargile',
    },
    {
      title: 'Köz ritüeli',
      copy: 'Kuzu, tavuk ve köfte ızgaraya ancak köz beyaz bir ateşe dönüştükten sonra çıkar — ana yemeklerimizin ateş değil duman kokmasının sebebi budur.',
      image: gallery[11]?.image ?? gallery[0]?.image,
      label: 'Mangal',
    },
  ].filter((ritual) => Boolean(ritual.image));

  return (
    <>
      <PageHeader
        eyebrow="Ayrıcalıklar"
        title={
          <>
            Dört sessiz <span className="italic text-gold">lüks</span>
          </>
        }
        description="Bir akşam yemeğini gecenin kendisine dönüştüren detaylar — asmaların altındaki teras, siparişinizi bilen bir bar, canlı ud ve arabayı hazır tutan bir vale."
      />

      <Section className="pt-12 sm:pt-16">
        <div className="container-x">
          <Amenities />
        </div>
      </Section>

      <Section tone="wine">
        <div className="container-x">
          <SectionHeading
            eyebrow="Ev Ritüelleri"
            title={
              <>
                Acele etmeyi reddettiğimiz <span className="italic text-gold">üç şey</span>
              </>
            }
          />
          <div className="mt-12 space-y-16">
            {rituals.map((ritual, index) => (
              <Reveal key={ritual.title}>
                <div
                  className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${
                    index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                  }`}
                >
                  <figure className="relative overflow-hidden rounded-xl2 border border-gold/15">
                    <img
                      src={ritual.image}
                      alt={ritual.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="absolute bottom-4 left-4 rounded-full border border-gold/40 bg-ink/70 px-4 py-1.5 text-[9px] uppercase tracking-[0.28em] text-gold backdrop-blur">
                      {ritual.label}
                    </figcaption>
                  </figure>
                  <div>
                    <h3 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-tight text-cream">
                      {ritual.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-beige">
                      {ritual.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-4">
            <Link href="/reservations" className="btn-gold">
              Masa ayırt <ArrowRight size={15} />
            </Link>
            <Link href="/gallery" className="btn-outline">
              Salonları görün
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

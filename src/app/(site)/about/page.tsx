import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import Amenities from '@/components/Amenities';
import { Section, SectionHeading } from '@/components/Section';
import Reveal from '@/components/Reveal';
import { getContent } from '@/lib/content';
import { ABOUT_IMAGE, LOUNGE_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description:
    'MEKAN 76 KAFE NARGILE’nin hikâyesi — İstanbul’da, 1976’dan beri köze, kakuleye ve sohbete adanmış bir nargile salonu ve kafe.',
};

const TIMELINE = [
  ['1976', 'İlk salon', 'Kordon Caddesi’nin hemen yanında on iki masalı bir kafe açılır; mahalleye kahve ve nargile sunar.'],
  ['1998', 'Izgara gelir', 'Salonun arkasına kömür mangalı kurulur ve mutfak yavaş yavaş sahnenin ortasına yerleşir.'],
  ['2014', 'Pirinç bar', 'Bakır kaplı bir bar eklenir ve ilk ev kokteylleri sunulur.'],
  ['Bugün', 'Uzun akşam', 'Üç salon, bir teras ve bir bar — hâlâ kehribar lambalarla aydınlanıyor, hâlâ acelesi yok.'],
];

export default async function AboutPage() {
  const content = await getContent();

  return (
    <>
      <PageHeader
        eyebrow="Hikâyemiz"
        title={
          <>
            1976’dan beri, <span className="italic text-gold">acelesiz</span>
          </>
        }
        description="İstanbul’un kalbinde bir nargile salonu ve kafe — bitmeyi reddeden akşamlar için kurulmuş."
        image={ABOUT_IMAGE}
      />

      <Section className="pt-12 sm:pt-16">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-4 rounded-[40px] border border-gold/15" />
              <img
                src={LOUNGE_IMAGE}
                alt="MEKAN 76 KAFE NARGILE’nin loş kehribar lambalarla aydınlanan terası"
                className="relative aspect-[4/5] w-full rounded-xl2 object-cover shadow-soft"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <span className="eyebrow">Ev</span>
            <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.08] text-cream text-balance">
              {content.about_title}
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-beige sm:text-base">
              {content.about_text}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-beige/85 sm:text-base">
              {content.about_text_2}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-beige/85 sm:text-base">
              Burada hiçbir şey hızlı bitmek için tasarlanmadı. Közler erken yakılır, kahve sipariş
              üzerine öğütülür ve müzik, sohbetin gece boyu sürmesine izin verecek kadar kısık
              tutulur.
            </p>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-gold/15 pt-7">
              {[
                ['1976', 'Kuruluş'],
                ['3', 'Salon & teras'],
                ['60', 'Davetlik kişi'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-gold">{value}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.24em] text-beige/60">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="wine">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Dönüm noktaları"
            title={
              <>
                Dört salon, <span className="italic text-gold">tek uzun akşam</span>
              </>
            }
          />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE.map(([year, title, copy], index) => (
              <Reveal key={year} delay={index * 100}>
                <li className="relative h-full rounded-xl2 border border-gold/15 bg-ink/40 p-6">
                  <span className="font-display text-2xl text-gold">{year}</span>
                  <span aria-hidden="true" className="mt-3 block h-px w-8 bg-gold/40" />
                  <h3 className="mt-4 font-display text-xl text-cream">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-beige">{copy}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="container-x">
          <SectionHeading
            eyebrow="Detaylar"
            title={
              <>
                Salona bu hissi veren <span className="italic text-gold">şeyler</span>
              </>
            }
            description="Bir akşamın nefes almasını sağladığı için seçilmiş dört ayrıcalık."
          />
          <div className="mt-12">
            <Amenities />
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <Link href="/reservations" className="btn-gold">
              Masa ayırt <ArrowRight size={15} />
            </Link>
            <Link href="/menu" className="btn-outline">
              Menüyü keşfet
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

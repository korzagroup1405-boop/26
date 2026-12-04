import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import MenuExplorer from '@/components/MenuExplorer';
import TableBanner from '@/components/TableBanner';
import { Section } from '@/components/Section';
import { getContent } from '@/lib/content';
import { getMenuItems, LOUNGE_IMAGE } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Menü',
  description:
    'MEKAN 76 KAFE NARGILE menüsünü keşfedin — nargile çeşitleri, imza kokteyller, kahve, taze meyve suları, tatlılar, ana yemekler ve başlangıçlar.',
};

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ masa?: string | string[] }>;
}) {
  const [items, content] = await Promise.all([getMenuItems(), getContent()]);
  const params = await searchParams;
  const rawTable = Array.isArray(params.masa) ? params.masa[0] : params.masa;
  const parsedTable = Number(rawTable);
  const tableNo =
    Number.isInteger(parsedTable) && parsedTable > 0 && parsedTable <= 999 ? parsedTable : null;

  return (
    <>
      <PageHeader
        eyebrow="Mutfak & Bar"
        title={
          <>
            Duman ve altının <span className="italic text-gold">yedi bölümü</span>
          </>
        }
        description="Közde pişen ana yemekler, ağır ağır hazırlanan mezeler, kakuleli kahve ve köz, narenciye ve baharat üzerine kurulu kokteyller. Bölüme göre filtreleyin, canınızın çektiğini arayın ve tepsinizi oluşturun."
        image={LOUNGE_IMAGE}
      />

      <Section className="pt-14 sm:pt-16">
        <div className="container-x">
          {tableNo && (
            <div className="mb-6">
              <TableBanner tableNo={tableNo} />
            </div>
          )}
          <MenuExplorer items={items} note={content.menu_note} />
        </div>
      </Section>

      <Section tone="wine" className="py-16 sm:py-20">
        <div className="container-x grid gap-8 sm:grid-cols-3">
          {[
            ['01', 'Tepsinizi oluşturun', 'Gezinirken yemekleri ve içecekleri siparişinize ekleyin.'],
            ['02', 'Siparişi verin', 'Adınızı ve numaranızı bırakın — çevrimiçi ödeme alınmaz.'],
            ['03', 'Gerisini biz hallederiz', 'Ekibimiz telefonla onaylar ve her şeyi siparişinize göre hazırlar.'],
          ].map(([step, title, copy]) => (
            <div key={step} className="flex gap-4">
              <span className="font-display text-3xl text-gold/40">{step}</span>
              <div>
                <h2 className="font-display text-xl text-cream">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-beige">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

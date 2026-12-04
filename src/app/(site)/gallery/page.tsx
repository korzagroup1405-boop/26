import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import GalleryGrid from '@/components/GalleryGrid';
import { Section } from '@/components/Section';
import { getGallery } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Galeri',
  description:
    'MEKAN 76 KAFE NARGILE’nin içinden — kehribar salon, pirinç bar, teras ve ağır ağır geçen bir akşamın közü.',
};

export default async function GalleryPage() {
  const images = await getGallery();

  return (
    <>
      <PageHeader
        eyebrow="Galeri"
        title={
          <>
            Salonlar, <span className="italic text-gold">karanlık bastıktan sonra</span>
          </>
        }
        description="Kadife, bakır ve mum ışığı. Herhangi bir kareye tıklayarak tam ekran açın — akşamda ilerlemek için ok tuşlarını kullanın."
      />
      <Section className="pt-12 sm:pt-16">
        <div className="container-x">
          <GalleryGrid images={images} />
        </div>
      </Section>
    </>
  );
}

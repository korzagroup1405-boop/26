import { query } from './db';

export const CONTENT_DEFAULTS: Record<string, string> = {
  brand_name: 'MEKAN 76',
  brand_sub: 'KAFE NARGILE',
  hero_eyebrow: 'İstanbul · 1976’dan beri',
  hero_title: 'Uzun Akşamın Sanatı',
  hero_subtitle:
    'Köz ateşinde pişen lezzetler, elde demlenen kahveler ve ağır ağır tüten nargile — İstanbul esintili salonumuzun kehribar ışığı altında.',
  hero_note: 'Rezervasyonsuz da gelebilirsiniz · 19:00 sonrası rezervasyon önerilir',
  about_title: 'Dumanın, baharatın ve uzun sohbetlerin evi.',
  about_text:
    'MEKAN 76 KAFE NARGILE, şehrin telaşından kaçmak isteyenler için düşünüldü — bakır tepsilerin, kadife koltukların ve közün hafif çıtırtısının akşamın ritmini belirlediği, loş kehribar lambalarla aydınlanan bir salon.',
  about_text_2:
    'Mutfağımız Anadolu sofrasından ilham alır: közde ızgara etler, ağır ağır hazırlanan mezeler ve antepfıstığı ile gül kokan tatlılar. Barımız sipariş üzerine öğütülen kahveler ve duman, narenciye ve baharat üzerine kurulu kokteyller sunar.',
  address: 'Kordon Caddesi 76, Beşiktaş, İstanbul',
  phone: '+90 (212) 000 76 76',
  email: 'reservations@mekan76.com',
  hours_week: 'Pazartesi – Perşembe · 11:00 – 01:00',
  hours_weekend: 'Cuma – Pazar · 11:00 – 02:00',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  tiktok: 'https://tiktok.com',
  reservation_note:
    'Masalar rezervasyon saatinden 20 dakika sonrasına kadar tutulur. 8 kişiden kalabalık gruplar için lütfen bizi doğrudan arayın.',
  menu_note: 'Fiyatlar örnek amaçlıdır — yönetim panelinden düzenlenebilir.',
  table_count: '20',
};

export type Content = Record<string, string>;

export async function getContent(): Promise<Content> {
  try {
    const rows = await query<{ key: string; value: string }>('SELECT key, value FROM site_content');
    const stored: Content = {};
    for (const row of rows) stored[row.key] = row.value;
    return { ...CONTENT_DEFAULTS, ...stored };
  } catch {
    return { ...CONTENT_DEFAULTS };
  }
}

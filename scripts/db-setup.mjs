#!/usr/bin/env node
/**
 * Idempotent database bootstrap for MEKAN 76 KAFE NARGILE.
 * Creates the schema (if missing) and seeds demo content without
 * overwriting anything the owner has edited in the dashboard.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import pg from 'pg';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const connectionString =
  process.env.DATABASE_URL || 'postgres://******@db:5432/mekan76';

const img = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const CONTENT = {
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
};

const MENU = [
  // Nargile
  {
    name: 'Limonlu Nargile',
    description: 'Taze limon ve nane ile harmanlanmış klasik tütün, hindistan cevizi közüyle.',
    price: 260,
    category: 'Nargile',
    image: img('1635547821500-77542481940c'),
    badge: 'Klasik',
    featured: true,
  },
  {
    name: 'Çift Elma',
    description: 'Geleneksel çift elma tütünü, gül ve tarçın dokunuşuyla.',
    price: 240,
    category: 'Nargile',
    image: img('1763637675322-a8ee73f79deb'),
    badge: null,
    featured: false,
  },
  {
    name: 'Love 76',
    description: 'Kavun, çilek ve nane notalarıyla ev harmanımız.',
    price: 290,
    category: 'Nargile',
    image: img('1635547821500-77542481940c'),
    badge: 'Ev Harmanı',
    featured: true,
  },
  {
    name: 'Üzüm & Nane',
    description: 'Tatlı üzüm ve serin nane; uzun bir akşam için hafif bir seçim.',
    price: 250,
    category: 'Nargile',
    image: img('1763637675322-a8ee73f79deb'),
    badge: null,
    featured: false,
  },
  // İmza Kokteyller
  {
    name: 'Mekan 76 İmza',
    description: 'İsli burbon, siyah incir, kakule balı ve bir damla gül suyu.',
    price: 420,
    category: 'İmza Kokteyller',
    image: img('1514362545857-3bc16c4c7d1b'),
    badge: 'Ev İkonu',
    featured: true,
  },
  {
    name: 'Köz Old Fashioned',
    description: 'Kavrulmuş portakal kabuğu ve karanfil bitteriyle karıştırılmış eski viski.',
    price: 380,
    category: 'İmza Kokteyller',
    image: img('1536935338788-846bb9981813'),
    badge: null,
    featured: true,
  },
  {
    name: 'Altın Gül Spritz',
    description: 'Prosecco, nar, mürver çiçeği ve yenilebilir altın kenar.',
    price: 340,
    category: 'İmza Kokteyller',
    image: img('1544145945-f90425340c7e'),
    badge: null,
    featured: false,
  },
  {
    name: 'Boğaz Negroni',
    description: 'Cin, acı portakal, vermut ve elde kesilmiş lokum garnitürü.',
    price: 360,
    category: 'İmza Kokteyller',
    image: img('1551024709-8f23befc6f87'),
    badge: null,
    featured: false,
  },
  // Kahve
  {
    name: 'Mekan Türk Kahvesi',
    description: 'Bakır kumda ağır ağır pişen taş öğütüm arabica, lokumla servis edilir.',
    price: 120,
    category: 'Kahve',
    image: img('1495474472287-4d71bcdd2085'),
    badge: 'Ritüel',
    featured: true,
  },
  {
    name: 'Kadife Flat White',
    description: 'Çift ristretto, ipeksi süt ve kakao tozu.',
    price: 140,
    category: 'Kahve',
    image: img('1509042239860-f550ce710b93'),
    badge: null,
    featured: false,
  },
  {
    name: 'Kakuleli Latte',
    description: 'Yavaş çekilmiş espresso, yeşil kakule ve kır çiçeği balı.',
    price: 155,
    category: 'Kahve',
    image: img('1442512595331-e89e73853f31'),
    badge: null,
    featured: false,
  },
  {
    name: 'Espresso Noir',
    description: 'En koyu kavurmamız — kakao, kuru incir ve uzun, acı-tatlı bir bitiş.',
    price: 110,
    category: 'Kahve',
    image: img('1461023058943-07fcbe16d735'),
    badge: null,
    featured: false,
  },
  // Taze Meyve Suları
  {
    name: 'Nar Sıkım',
    description: 'Soğuk sıkım nar, misket limonu ve bir dokunuş portakal çiçeği.',
    price: 170,
    category: 'Taze Meyve Suları',
    image: img('1600271886742-f049cd451bba'),
    badge: 'Soğuk Sıkım',
    featured: true,
  },
  {
    name: 'Narenciye Gün Doğumu',
    description: 'Kan portakalı, greyfurt ve zencefil, kırılmış buz üzerinde.',
    price: 160,
    category: 'Taze Meyve Suları',
    image: img('1613478223719-2ab802602423'),
    badge: null,
    featured: false,
  },
  {
    name: 'Yeşil Bahçe',
    description: 'Salatalık, yeşil elma, nane ve kereviz — temiz ve ferah.',
    price: 165,
    category: 'Taze Meyve Suları',
    image: img('1622597467836-f3285f2131b8'),
    badge: null,
    featured: false,
  },
  {
    name: 'Mango İpeği',
    description: 'Alphonso mango, hindistan cevizi kreması ve misket limonu kabuğu.',
    price: 180,
    category: 'Taze Meyve Suları',
    image: img('1553530666-ba11a7da3888'),
    badge: null,
    featured: false,
  },
  // Tatlılar
  {
    name: 'Antep Fıstıklı Baklava',
    description: 'Kırk kat yufka, Antep fıstığı ve sıcak bal şerbeti.',
    price: 210,
    category: 'Tatlılar',
    image: img('1519676867240-f03562e64548'),
    badge: 'Ev Favorisi',
    featured: true,
  },
  {
    name: 'Gül & İrmik Tatlısı',
    description: 'Gül şerbetine batırılmış, kaymak ile servis edilir.',
    price: 190,
    category: 'Tatlılar',
    image: img('1563805042-7684c019e1cb'),
    badge: null,
    featured: false,
  },
  {
    name: 'Bitter Çikolatalı Künefe',
    description: 'Çıtır kadayıf, akan çikolata ve bir top damla sakızlı dondurma.',
    price: 230,
    category: 'Tatlılar',
    image: img('1578985545062-69928b1d9587'),
    badge: null,
    featured: false,
  },
  {
    name: 'İncir & Ballı Cheesecake',
    description: 'Fırınlanmış cheesecake, kavrulmuş incir ve çam balı.',
    price: 200,
    category: 'Tatlılar',
    image: img('1551024506-0bccd828d307'),
    badge: null,
    featured: false,
  },
  // Ana Yemekler
  {
    name: 'Köz Kuzu Kebap',
    description: 'Adana baharatlı kuzu, közde, sumaklı soğan ve ızgara pide ile.',
    price: 640,
    category: 'Ana Yemekler',
    image: img('1544025162-d76694265947'),
    badge: 'Şefin Masası',
    featured: true,
  },
  {
    name: 'Sultan Karışık Izgara',
    description: 'Kuzu pirzola, tavuk şiş ve köfte, isli patlıcanla.',
    price: 780,
    category: 'Ana Yemekler',
    image: img('1529042410759-befb1204b468'),
    badge: null,
    featured: true,
  },
  {
    name: 'Osmanlı Tavuk Şiş',
    description: 'Yoğurtta marine edilmiş tavuk, közlenmiş biber ve safranlı pilav.',
    price: 520,
    category: 'Ana Yemekler',
    image: img('1600891964092-4316c288032e'),
    badge: null,
    featured: false,
  },
  {
    name: 'Safranlı Pilav & Kuzu',
    description: 'Ağır ağır pişirilmiş kuzu omuz, kızılcıklı pilav ve kavrulmuş badem.',
    price: 590,
    category: 'Ana Yemekler',
    image: img('1512058564366-18510be2db19'),
    badge: null,
    featured: false,
  },
  // Başlangıçlar
  {
    name: 'Meze Üçlüsü',
    description: 'Humus, muhammara ve labne, sıcak susamlı pide ile.',
    price: 260,
    category: 'Başlangıçlar',
    image: img('1546069901-ba9599a7e63c'),
    badge: 'Vejetaryen',
    featured: true,
  },
  {
    name: 'Izgara Hellim',
    description: 'Közlenmiş hellim, incir reçeli, nane ve fıstık kırıntısı.',
    price: 240,
    category: 'Başlangıçlar',
    image: img('1555939594-58d7cb561ad1'),
    badge: null,
    featured: false,
  },
  {
    name: 'Humus & Sıcak Pide',
    description: 'Kremalı nohut, tahin, zeytinyağı ve kimyonlu tereyağı.',
    price: 190,
    category: 'Başlangıçlar',
    image: img('1572695157366-5e585ab2b69f'),
    badge: 'Vejetaryen',
    featured: false,
  },
  {
    name: 'Çıtır Kalamar',
    description: 'İrmik kaplı kalamar, limonlu aioli ve isli kırmızı biber.',
    price: 280,
    category: 'Başlangıçlar',
    image: img('1599487488170-d11ec9c172f0'),
    badge: null,
    featured: false,
  },
];

const GALLERY = [
  { title: 'Kehribar Salon', category: 'İç Mekan', image: img('1552566626-52f8b828add9', 1400) },
  { title: 'İki Kişilik Masa', category: 'İç Mekan', image: img('1414235077428-338989a2e8c0', 1400) },
  { title: 'Köz & Duman', category: 'Nargile', image: img('1635547821500-77542481940c', 1400) },
  { title: 'İşlemeli Nargileler', category: 'Nargile', image: img('1763637675322-a8ee73f79deb', 1400) },
  { title: 'Uzun Bar', category: 'İç Mekan', image: img('1514933651103-005eec06c04b', 1400) },
  { title: 'Yavaş Demlenen Kahve', category: 'Detay', image: img('1470337458703-46ad1756a187', 1400) },
  { title: 'Loş Işık, Uzun Geceler', category: 'İç Mekan', image: img('1543007630-9710e4a00a20', 1400) },
  { title: 'Yemek Salonu', category: 'İç Mekan', image: img('1466978913421-dad2ebd01d17', 1400) },
  { title: 'Bakır & Mum Işığı', category: 'Detay', image: img('1517248135467-4c7edcad34c4', 1400) },
  { title: 'Meze Saati', category: 'Mutfak', image: img('1546069901-ba9599a7e63c', 1400) },
  { title: 'Köz Izgara', category: 'Mutfak', image: img('1529042410759-befb1204b468', 1400) },
  { title: 'Lamba Işığı', category: 'Detay', image: img('1574238919966-5cb3d9693a4b', 1400) },
];

async function main() {
  const client = new pg.Client({ connectionString });
  await client.connect();

  const schema = readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
  await client.query(schema);

  for (const [key, value] of Object.entries(CONTENT)) {
    await client.query(
      'INSERT INTO site_content (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING',
      [key, value],
    );
  }

  const { rows: existingMenu } = await client.query('SELECT count(*)::int AS c FROM menu_items');
  if (existingMenu[0].c === 0) {
    let order = 0;
    for (const item of MENU) {
      await client.query(
        `INSERT INTO menu_items (name, description, price, category, image, badge, is_featured, sort_order)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          item.name,
          item.description,
          item.price,
          item.category,
          item.image,
          item.badge,
          item.featured,
          order++,
        ],
      );
    }
  }

  const { rows: existingGallery } = await client.query('SELECT count(*)::int AS c FROM gallery_images');
  if (existingGallery[0].c === 0) {
    let order = 0;
    for (const image of GALLERY) {
      await client.query(
        'INSERT INTO gallery_images (title, category, image, sort_order) VALUES ($1, $2, $3, $4)',
        [image.title, image.category, image.image, order++],
      );
    }
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@mekan76.com';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'Mekan76!2026';
  const adminHash = await bcrypt.hash(adminPassword, 10);
  await client.query(
    `INSERT INTO users (name, email, phone, password_hash, role)
     VALUES ($1, $2, $3, $4, 'ADMIN')
     ON CONFLICT (email) DO NOTHING`,
    ['Mekan 76 Sahibi', adminEmail, '+90 212 000 76 76', adminHash],
  );

  const demoHash = await bcrypt.hash('Demo1234!', 10);
  await client.query(
    `INSERT INTO users (name, email, phone, password_hash, role)
     VALUES ($1, $2, $3, $4, 'CUSTOMER')
     ON CONFLICT (email) DO NOTHING`,
    ['Elif Demir', 'elif@example.com', '+90 532 111 22 33', demoHash],
  );

  const { rows: existingRes } = await client.query('SELECT count(*)::int AS c FROM reservations');
  if (existingRes[0].c === 0) {
    const today = new Date();
    const iso = (offset) => {
      const d = new Date(today);
      d.setUTCDate(d.getUTCDate() + offset);
      return d.toISOString().slice(0, 10);
    };
    const demo = [
      ['Elif Demir', 'elif@example.com', '+90 532 111 22 33', iso(1), '20:00', 2, 'Pencere kenarı, yıl dönümü', 'CONFIRMED'],
      ['Kerem Yilmaz', 'kerem@example.com', '+90 533 444 55 66', iso(2), '21:00', 4, 'Terasta nargile', 'PENDING'],
      ['Nadia Rossi', 'nadia@example.com', '+90 534 777 88 99', iso(3), '19:30', 6, 'Doğum günü — lütfen mum hazırlayın', 'PENDING'],
      ['Ahmet Kaya', 'ahmet@example.com', '+90 535 222 33 44', iso(-2), '22:00', 3, null, 'SEATED'],
    ];
    for (const r of demo) {
      await client.query(
        `INSERT INTO reservations (name, email, phone, date, time, guests, requests, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
        r,
      );
    }
  }

  await client.end();
  console.log('[db-setup] schema ready and demo content seeded');
}

main().catch((error) => {
  console.error('[db-setup] failed:', error);
  process.exit(1);
});

import type { MenuItem } from '@/types/menu';

export const LUNCH_ITEMS: MenuItem[] = [
  {
    id: 'lunch-standard-set',
    name: {
      en: 'Standard Lunch Set (Naan / Rice + 1 Curry)',
      ja: 'スタンダド ランチセット (ナン/ライス+ランチカレー)',
      hi: 'स्टैंडर्ड लंच सेट (नान / चावल + 1 करी)',
    },
    src: 'naan.png',
    priceYen: 880,
    priceFormatted: '¥880',
  },
  {
    id: 'lunch-special-set',
    name: {
      en: 'Special Lunch Set (Naan / Rice + 2 Curries)',
      ja: 'スペシャル ランチセット (ナン/ライス+ランチカレー 2種)',
      hi: 'स्पेशल लंच सेट (नान / चावल + 2 करी)',
    },
    src: 'butter-chicken.png',
    priceYen: 1000,
    priceFormatted: '¥1,000',
  },
  {
    id: 'lunch-kids-set',
    name: {
      en: "Kid's Set (Naan / Rice + Lunch Curry)",
      ja: 'キッズセット (ナン/ライス+ランチカレー)',
      hi: 'किड्स सेट (नान / चावल + लंच करी)',
    },
    src: 'paneer-butter-masala.png',
    priceYen: 500,
    priceFormatted: '¥500',
  },
  {
    id: 'lunch-extra-rice',
    name: {
      en: 'Extra Rice (Lunch Add-on)',
      ja: '追加ライス',
      hi: 'एक्स्ट्रा चावल',
    },
    src: 'basmati-rice.png',
    priceYen: 250,
    priceFormatted: '¥250',
  },
  {
    id: 'lunch-extra-naan',
    name: {
      en: 'Extra Naan (Lunch Add-on)',
      ja: '追加ナン',
      hi: 'एक्स्ट्रा नान',
    },
    src: 'naan.png',
    priceYen: 250,
    priceFormatted: '¥250',
  },
  {
    id: 'lunch-extra-curry',
    name: {
      en: 'Extra Curry (Lunch Add-on)',
      ja: '追加カレー',
      hi: 'एक्स्ट्रा करी',
    },
    src: 'chicken-masala.png',
    priceYen: 600,
    priceFormatted: '¥600',
  },
];

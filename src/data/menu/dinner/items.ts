import type { MenuItem } from '@/types/menu';

export const DINNER_ITEMS: MenuItem[] = [
  {
    id: 'dinner-mithila-special-thali',
    name: {
      en: 'Mithila Special Dinner Thali (Naan / Rice + 2 Curries)',
      ja: 'ミティラスペシャルディナーターリー (ナン/ご飯+ディナーカレー2種)',
      hi: 'मिथिला स्पेशल डिनर थाली (नान / चावल + 2 करी)',
    },
    src: 'butter-chicken.png',
    priceYen: 2000,
    priceFormatted: '¥2,000',
  },
  {
    id: 'dinner-naan',
    name: {
      en: 'Naan (Dinner Add-on)',
      ja: 'ナン',
      hi: 'नान',
    },
    src: 'naan.png',
    priceYen: 300,
    priceFormatted: '¥300',
  },
  {
    id: 'dinner-cheese-naan',
    name: {
      en: 'Cheese Naan (Dinner Add-on)',
      ja: 'チーズナン',
      hi: 'चीज़ नान',
    },
    src: 'cheese-naan.png',
    priceYen: 400,
    priceFormatted: '¥400',
  },
  {
    id: 'dinner-japanese-rice',
    name: {
      en: 'Japanese Rice (Dinner Add-on)',
      ja: 'ライス',
      hi: 'जापानी चावल',
    },
    src: 'japanese-rice.png',
    priceYen: 300,
    priceFormatted: '¥300',
  },
  {
    id: 'dinner-basmati-rice',
    name: {
      en: 'Basmati Rice (Dinner Add-on)',
      ja: 'バスマティライス',
      hi: 'बासमती चावल',
    },
    src: 'basmati-rice.png',
    priceYen: 300,
    priceFormatted: '¥300',
  },
  {
    id: 'dinner-jeera-rice',
    name: {
      en: 'Jeera Rice (Dinner Add-on)',
      ja: 'ジーラ (クミン) ライス',
      hi: 'जीरा राइस',
    },
    src: 'jeera-rice.png',
    priceYen: 300,
    priceFormatted: '¥300',
  },
];

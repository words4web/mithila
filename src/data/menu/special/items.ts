import type { MenuItem } from '@/types/menu';

export const SPECIAL_ITEMS: MenuItem[] = [
  {
    id: 'special-veg-biryani',
    name: {
      en: 'Vegetable Special Biryani + Raita & Papad',
      ja: '特製ベジタブルビリヤニ + ライタ&パーパド',
      hi: 'वेजिटेबल स्पेशल बिरयानी + रायता और पापड़',
    },
    src: 'basmati-rice.png',
    priceYen: 1500,
    priceFormatted: '¥1,500',
  },
  {
    id: 'special-hyderabadi-chicken-biryani',
    name: {
      en: 'Hyderabadi Chicken Biryani + Raita & Papad',
      ja: 'ハイデラバード チキンビリヤニ + ライタ&パーパド',
      hi: 'हैदराबादी चिकन बिरयानी + रायता और पापड़',
    },
    src: 'jeera-rice.png',
    priceYen: 1500,
    priceFormatted: '¥1,500',
  },
  {
    id: 'special-mutton-biryani',
    name: {
      en: 'Mutton Biryani + Raita & Papad',
      ja: 'マトンビリヤニ + ライタ&パーパド',
      hi: 'मटन बिरयानी + रायता और पापड़',
    },
    src: 'mutton-masala.png',
    priceYen: 1600,
    priceFormatted: '¥1,600',
  },
  {
    id: 'special-idli-medu-vada',
    name: {
      en: 'Idli & Medu Vada (2pcs) + Sambhar & Chutney',
      ja: 'イドゥリ&メドゥワダ (2個) + サンバル&チャツネ',
      hi: 'इडली और मेदू वड़ा (2 पीस) + सांभर और चटनी',
    },
    src: 'samosa.png',
    priceYen: 1100,
    priceFormatted: '¥1,100',
  },
  {
    id: 'special-masala-dosa',
    name: {
      en: 'Masala Dosa + Sambhar & Chutney',
      ja: 'マサラドーサ + サンバル&チャツネ',
      hi: 'मसाला डोसा + सांभर और चटनी',
    },
    src: 'naan.png',
    priceYen: 1000,
    priceFormatted: '¥1,000',
  },
  {
    id: 'special-chhole-bhatura',
    name: {
      en: 'Chhole Bhatura',
      ja: 'チョーレー バトゥーラ',
      hi: 'छोले भटूरे',
    },
    src: 'chole-bhature.png',
    priceYen: 1000,
    priceFormatted: '¥1,000',
  },
];

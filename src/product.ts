import { Leaf, Sparkles, Salad, Cookie } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export type NutritionItem = {
  label: string;
  value: string;
  note?: string;
};

export const product = {
  brand: '테몰',
  name: '아보카도칩스 씨솔트맛',
  tagline: '건강한 아보카도 오일로 구워낸 나쵸칩',
  subcopy:
    '튀기지 않고 아보카도 오일에 구워낸 씨솔트 나쵸칩. 죄책감은 덜고 바삭한 짭조름함은 그대로.',
  image: '/avocado-chips.png',
  priceOriginal: 5300,
  priceSale: 4200,
  buyUrl:
    'https://sugarnope.com/product/테몰-아보카도칩스-씨솔트맛/89/category/26/display/1/',
  soldOut: true,
  badge: '아보카도 오일 베이크',
} as const;

export const discountPercent = Math.round(
  (1 - product.priceSale / product.priceOriginal) * 100
);

export const features: Feature[] = [
  {
    icon: Leaf,
    title: '아보카도 오일 베이크',
    desc: '기름에 튀기지 않고 건강한 아보카도 오일로 구워낸 나쵸칩.',
  },
  {
    icon: Salad,
    title: '가볍게 즐기는 한 봉',
    desc: '부담스러운 간식은 가라. 바삭하지만 가볍게 즐기는 스낵.',
  },
  {
    icon: Sparkles,
    title: '씨솔트 풍미',
    desc: '깔끔한 바다 소금의 짭조름함이 칩 본연의 고소함을 살렸어요.',
  },
  {
    icon: Cookie,
    title: '죄책감 없는 스낵',
    desc: '오후 3시에도, 밤 11시에도. 입은 즐겁고 마음은 가볍게.',
  },
];

// NOTE: 정확한 영양 수치는 상품 페이지에서 확인되지 않아 플레이스홀더로 둠.
// 실제 값(열량/당류/나트륨/중량)을 받으면 value를 교체할 것.
export const nutrition: NutritionItem[] = [
  { label: '핵심 오일', value: '아보카도 오일', note: '튀기지 않고 베이크' },
  { label: '맛', value: '씨솔트', note: '바다 소금 풍미' },
  { label: '열량', value: '{{TODO}}', note: 'kcal / 1봉 기준' },
  { label: '당류', value: '{{TODO}}', note: 'g / 1봉 기준' },
];

import { product, discountPercent } from '../product';
import BuyButton from './BuyButton';

const krw = (n: number) => n.toLocaleString('ko-KR') + '원';

export default function BuyCTA() {
  return (
    <section className="bg-gradient-to-b from-[#e3ecdb] to-[#f6f3ec] py-20 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-4xl font-semibold text-[#1f2a1d] tracking-tight leading-tight">
          오늘의 가벼운 한 봉,
          <br className="hidden sm:block" /> 지금 만나보세요
        </h2>

        <div className="mt-7 flex items-end justify-center gap-3">
          <span className="text-base text-[#9aa896] line-through">
            {krw(product.priceOriginal)}
          </span>
          <span className="text-4xl font-semibold text-[#1f2a1d]">
            {krw(product.priceSale)}
          </span>
          <span className="mb-1.5 rounded-full bg-[#336443] text-white text-xs font-bold px-2.5 py-1">
            {discountPercent}% OFF
          </span>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <BuyButton size="lg" label="sugarnope에서 구매하기" />
        </div>

        {product.soldOut && (
          <p className="mt-4 text-sm text-[#4b5b47]">
            현재 품절 — 상품 페이지에서 예약 주문이 가능합니다.
          </p>
        )}
      </div>
    </section>
  );
}

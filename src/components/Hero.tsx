import { Sparkles } from 'lucide-react';
import { product, discountPercent } from '../product';
import BuyButton from './BuyButton';

const krw = (n: number) => n.toLocaleString('ko-KR') + '원';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f6f3ec] via-[#eef2e6] to-[#e3ecdb]">
      {/* soft glow accents */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#85AB8B]/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-[#85AB8B]/20 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 grid md:grid-cols-2 gap-10 md:gap-8 items-center">
        {/* Copy */}
        <div className="order-2 md:order-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-white/60 px-3 py-1 text-xs font-semibold text-[#336443] mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            {product.badge}
          </div>

          <h1
            className="font-normal leading-[0.98] text-[#1f2a1d] text-[2.25rem] sm:text-5xl md:text-[3.5rem] tracking-tight"
            style={{ letterSpacing: '-0.03em' }}
          >
            {product.brand}{' '}
            <span className="text-[#336443]">{product.name}</span>
          </h1>

          <p className="mt-5 text-[#4b5b47] text-base sm:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
            {product.tagline}. {product.subcopy}
          </p>

          {/* Price */}
          <div className="mt-7 flex items-end justify-center md:justify-start gap-3">
            <span className="text-sm text-[#9aa896] line-through">
              {krw(product.priceOriginal)}
            </span>
            <span className="text-3xl sm:text-4xl font-semibold text-[#1f2a1d]">
              {krw(product.priceSale)}
            </span>
            <span className="mb-1 rounded-full bg-[#336443] text-white text-xs font-bold px-2.5 py-1">
              {discountPercent}% OFF
            </span>
          </div>

          <div className="mt-8 flex items-center justify-center md:justify-start gap-4 flex-wrap">
            <BuyButton size="lg" />
            {product.soldOut && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4b5b47]">
                <span className="w-2 h-2 rounded-full bg-[#d99a4e]" />
                현재 예약 주문
              </span>
            )}
          </div>
        </div>

        {/* Product image */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative">
            <div className="absolute inset-6 rounded-full bg-[#85AB8B]/30 blur-2xl" />
            <img
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              className="relative w-64 sm:w-80 md:w-full max-w-md drop-shadow-2xl"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

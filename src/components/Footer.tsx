import { product } from '../product';

export default function Footer() {
  return (
    <footer className="bg-[#f6f3ec] border-t border-[#1f2a1d]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="text-lg font-semibold text-[#1f2a1d]">{product.brand}</div>
          <div className="text-sm text-[#4b5b47]">
            {product.name} · SugarNope
          </div>
        </div>
        <div className="flex items-center gap-5 text-sm text-[#4b5b47]">
          <a
            href={product.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1f2a1d] transition-colors"
          >
            상품 페이지
          </a>
          <a
            href="https://sugarnope.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1f2a1d] transition-colors"
          >
            SugarNope
          </a>
        </div>
      </div>
      <div className="border-t border-[#1f2a1d]/5 py-4 text-center text-xs text-[#9aa896]">
        © {product.brand}. 본 페이지는 제품 소개용 랜딩이며, 구매는 SugarNope 상품 페이지에서 진행됩니다.
      </div>
    </footer>
  );
}

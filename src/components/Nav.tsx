import { product } from '../product';
import BuyButton from './BuyButton';

export default function Nav() {
  return (
    <nav className="sticky top-0 z-40 backdrop-blur-md bg-[#f6f3ec]/80 border-b border-[#1f2a1d]/5">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 md:px-10 py-3.5">
        <div className="flex items-baseline gap-2">
          <span className="text-lg sm:text-xl font-semibold tracking-tight text-[#1f2a1d]">
            {product.brand}
          </span>
          <span className="hidden sm:inline text-sm font-medium text-[#4b5b47]">
            아보카도칩스
          </span>
        </div>
        <BuyButton />
      </div>
    </nav>
  );
}

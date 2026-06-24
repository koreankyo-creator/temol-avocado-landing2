import { ShoppingBag } from 'lucide-react';
import { product } from '../product';

type Props = {
  className?: string;
  size?: 'sm' | 'lg';
  label?: string;
  showIcon?: boolean;
};

export default function BuyButton({
  className = '',
  size = 'sm',
  label = '구매하러 가기',
  showIcon = true,
}: Props) {
  const sizing =
    size === 'lg'
      ? 'text-base px-8 py-4 gap-2.5'
      : 'text-sm px-5 py-2.5 gap-2';
  return (
    <a
      href={product.buyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-[#1f2a1d] text-white font-semibold transition-colors hover:bg-[#2a3827] shadow-sm ${sizing} ${className}`}
    >
      {showIcon && <ShoppingBag className={size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />}
      {label}
    </a>
  );
}

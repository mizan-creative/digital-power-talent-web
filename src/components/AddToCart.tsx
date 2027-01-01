'use client';
import { useCart, type CartItem } from './CartProvider';
export default function AddToCart({ item }: { item: CartItem }) {
  const { add, items } = useCart();
  const inside = items.some(i => i.slug === item.slug);
  return <button className="btn btn-primary w-full" onClick={() => add(item)}>{inside ? 'Di Daftar Minat ✓' : 'Tambah ke Daftar Minat'}</button>;
}

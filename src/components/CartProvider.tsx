'use client';
import { createContext, useContext, useEffect, useState } from 'react';
export interface CartItem { slug: string; name: string; price: number | null; priceUnit: string }
const Ctx = createContext<{ items: CartItem[]; add: (i: CartItem) => void; remove: (slug: string) => void; clear: () => void }>({ items: [], add: () => {}, remove: () => {}, clear: () => {} });
export const useCart = () => useContext(Ctx);
export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem('dpt-cart') || '[]')); } catch {} }, []);
  const save = (next: CartItem[]) => { setItems(next); localStorage.setItem('dpt-cart', JSON.stringify(next)); };
  return <Ctx.Provider value={{
    items,
    add: (i) => save(items.some(x => x.slug === i.slug) ? items : [...items, i]),
    remove: (slug) => save(items.filter(x => x.slug !== slug)),
    clear: () => save([]),
  }}>{children}</Ctx.Provider>;
}

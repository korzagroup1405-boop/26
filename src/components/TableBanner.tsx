'use client';

import { useEffect } from 'react';
import { QrCode } from 'lucide-react';
import { useCart } from './cart/CartProvider';

export default function TableBanner({ tableNo }: { tableNo: number }) {
  const { setTableNo } = useCart();

  useEffect(() => {
    setTableNo(tableNo);
  }, [tableNo, setTableNo]);

  return (
    <div className="flex items-center gap-3 rounded-xl2 border border-gold/25 bg-gold/8 px-4 py-3">
      <QrCode size={18} className="shrink-0 text-gold" />
      <p className="text-sm text-beige">
        <span className="font-display text-base text-gold">Masa {tableNo}</span>
        <span> · Siparişiniz bu masaya hazırlanır.</span>
      </p>
    </div>
  );
}

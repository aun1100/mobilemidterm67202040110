'use client';

import React from 'react';
import { Product } from '@/types/order';
import { Minus, Plus, AlertCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  quantity: number;
  rawInput: string;
  onQuantityChange: (productId: string, value: string) => void;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  error?: string;
}

export default function ProductCard({
  product,
  quantity,
  rawInput,
  onQuantityChange,
  onIncrement,
  onDecrement,
  error,
}: ProductCardProps) {
  const lineTotal = quantity > 0 ? quantity * product.price : 0;

  return (
    <div
      className={`rounded-2xl border p-4 transition-all bg-white shadow-sm ${
        error ? 'border-red-400 bg-red-50/40' : quantity > 0 ? 'border-amber-400 ring-1 ring-amber-200' : 'border-stone-200'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-2xl">
          {product.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-stone-900 truncate">{product.name}</h3>
          <p className="text-xs text-stone-500 mt-0.5 line-clamp-2">{product.description}</p>
          <div className="mt-1.5 flex items-baseline gap-1">
            <span className="text-base font-extrabold text-amber-700">{product.price}</span>
            <span className="text-xs text-stone-500">บาท / {product.unit}</span>
          </div>
        </div>
      </div>

      {/* แถวควบคุมจำนวน (กดง่ายบนมือถือ ขั้นต่ำ 40px) */}
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onDecrement(product.id)}
            aria-label={`ลดจำนวน ${product.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-300 bg-stone-50 text-stone-700 active:scale-95 transition"
          >
            <Minus className="h-4 w-4" />
          </button>

          <input
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={rawInput}
            onChange={(e) => onQuantityChange(product.id, e.target.value)}
            placeholder="0"
            aria-label={`จำนวน ${product.name}`}
            className={`h-10 w-16 rounded-xl border text-center text-sm font-bold outline-none focus:ring-2 ${
              error
                ? 'border-red-400 bg-white text-red-600 focus:ring-red-200'
                : 'border-stone-300 bg-white text-stone-900 focus:border-amber-500 focus:ring-amber-200'
            }`}
          />

          <button
            type="button"
            onClick={() => onIncrement(product.id)}
            aria-label={`เพิ่มจำนวน ${product.name}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white active:scale-95 transition hover:bg-amber-700"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="text-right">
          <p className="text-[11px] text-stone-400">รวมรายการ</p>
          <p className="text-sm font-bold text-stone-800">{lineTotal.toLocaleString()} ฿</p>
        </div>
      </div>

      {/* Conditional Rendering: แสดงข้อความแจ้งเตือน Validation */}
      {error && (
        <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-red-100 px-2.5 py-1.5 text-xs font-medium text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
'use client';

import React from 'react';
import { DeliveryMethod } from '@/types/order';
import { Tag, Truck, Store } from 'lucide-react';

interface OrderSummaryCardProps {
  subtotal: number;
  totalItems: number;
  discountRate: number;
  discountAmount: number;
  deliveryMethod: DeliveryMethod;
  deliveryFee: number;
  netTotal: number;
  depositAmount: number;
  remainingBalance: number;
}

export default function OrderSummaryCard({
  subtotal,
  totalItems,
  discountRate,
  discountAmount,
  deliveryMethod,
  deliveryFee,
  netTotal,
  depositAmount,
  remainingBalance,
}: OrderSummaryCardProps) {
  const missingForDiscount = Math.max(0, 500 - subtotal);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm space-y-3">
      <h2 className="text-base font-bold text-stone-900">สรุปยอดคำสั่งซื้อ</h2>

      {/* แถบแจ้งเตือนเงื่อนไขส่วนลด */}
      {subtotal > 0 && discountRate === 0 ? (
        <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 border border-amber-200">
          <Tag className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
          <p>
            สั่งเพิ่มอีก <span className="font-bold">{missingForDiscount.toLocaleString()} บาท</span>{' '}
            เพื่อรับส่วนลด <span className="font-bold">10%</span> (เมื่อยอดรวมตั้งแต่ 500 บาทขึ้นไป)
          </p>
        </div>
      ) : discountRate > 0 ? (
        <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800 border border-emerald-200">
          <Tag className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
          <p>
            ยินดีด้วย! คุณได้รับส่วนลด <span className="font-bold">{discountRate * 100}%</span>{' '}
            (ประหยัดไป {discountAmount.toLocaleString()} บาท)
          </p>
        </div>
      ) : null}

      <div className="space-y-2 text-sm border-t border-stone-100 pt-3">
        <div className="flex justify-between text-stone-600">
          <span>ยอดรวมสินค้า ({totalItems} กล่อง)</span>
          <span className="font-medium text-stone-900">{subtotal.toLocaleString()} บาท</span>
        </div>

        <div className="flex justify-between text-emerald-700">
          <span>ส่วนลด ({discountRate > 0 ? `${discountRate * 100}%` : 'ยังไม่ถึงเงื่อนไข'})</span>
          <span className="font-semibold">
            {discountAmount > 0 ? `-${discountAmount.toLocaleString()} บาท` : '0 บาท'}
          </span>
        </div>

        <div className="flex justify-between items-center text-stone-600">
          <span className="flex items-center gap-1.5">
            {deliveryMethod === 'pickup' ? (
              <Store className="h-4 w-4 text-amber-600" />
            ) : (
              <Truck className="h-4 w-4 text-amber-600" />
            )}
            {deliveryMethod === 'pickup' ? 'รับที่จุดจำหน่าย (อาชีวศึกษาสุโขทัย)' : 'บริการจัดส่ง'}
          </span>
          <span className="font-medium text-stone-900">
            {deliveryFee === 0 ? 'ฟรี' : `${deliveryFee} บาท`}
          </span>
        </div>

        <div className="flex justify-between border-t border-dashed border-stone-300 pt-2.5 text-base font-extrabold text-stone-900">
          <span>ยอดสุทธิที่ต้องชำระ</span>
          <span className="text-amber-700">{netTotal.toLocaleString()} บาท</span>
        </div>
      </div>

      {/* สรุปยอดมัดจำและยอดคงเหลือ */}
      <div className="grid grid-cols-2 gap-2.5 pt-2">
        <div className="rounded-xl bg-amber-50 p-3 border border-amber-200">
          <p className="text-[11px] font-medium text-amber-800">ยอดมัดจำ (50%)</p>
          <p className="text-lg font-extrabold text-amber-700 mt-0.5">
            {depositAmount.toLocaleString()} ฿
          </p>
        </div>
        <div className="rounded-xl bg-stone-100 p-3 border border-stone-200">
          <p className="text-[11px] font-medium text-stone-600">ยอดคงเหลือวันรับ</p>
          <p className="text-lg font-extrabold text-stone-900 mt-0.5">
            {remainingBalance.toLocaleString()} ฿
          </p>
        </div>
      </div>
    </div>
  );
}
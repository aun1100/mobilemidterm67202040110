'use client';

import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '@/data/products';
import { DeliveryMethod, Step } from '@/types/order';
import ProductCard from '@/components/ProductCard';
import OrderSummaryCard from '@/components/OrderSummaryCard';
import { CheckCircle2, ChevronLeft, ShoppingBag, Store, Truck } from 'lucide-react';

export default function HomePage() {
  const [step, setStep] = useState<Step>('order');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderCode, setOrderCode] = useState('');

  // เก็บทั้งค่าตัวเลขที่ใช้งานได้ และค่า raw string เพื่อให้ผู้ใช้พิมพ์แก้และเห็น Validation ทันที
  const [rawInputs, setRawInputs] = useState<Record<string, string>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.id, '0']))
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  // แปลง rawInputs เป็นจำนวนตัวเลข
  const quantities = useMemo(() => {
    const result: Record<string, number> = {};
    for (const product of PRODUCTS) {
      const val = Number(rawInputs[product.id]);
      result[product.id] = Number.isFinite(val) && val > 0 ? Math.floor(val) : 0;
    }
    return result;
  }, [rawInputs]);

  // จัดการการเปลี่ยนจำนวนสินค้า + Validation
  const handleQuantityChange = (productId: string, value: string) => {
    setRawInputs((prev) => ({ ...prev, [productId]: value }));

    if (value.trim() === '') {
      setErrors((prev) => ({ ...prev, [productId]: 'กรุณากรอกจำนวนสินค้า (ต้องมากกว่า 0)' }));
      return;
    }

    const num = Number(value);
    if (Number.isNaN(num)) {
      setErrors((prev) => ({ ...prev, [productId]: 'กรุณากรอกเป็นตัวเลขเท่านั้น' }));
    } else if (num < 0) {
      setErrors((prev) => ({ ...prev, [productId]: 'จำนวนสินค้าต้องไม่ติดลบ' }));
    } else if (!Number.isInteger(num)) {
      setErrors((prev) => ({ ...prev, [productId]: 'กรุณากรอกจำนวนเป็นจำนวนเต็ม' }));
    } else if (num === 0) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[productId];
        return next;
      });
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[productId];
        return next;
      });
    }
  };

  const handleIncrement = (productId: string) => {
    const current = Math.max(0, Number(rawInputs[productId]) || 0);
    handleQuantityChange(productId, String(current + 1));
  };

  const handleDecrement = (productId: string) => {
    const current = Number(rawInputs[productId]) || 0;
    const next = Math.max(0, current - 1);
    handleQuantityChange(productId, String(next));
  };

  // คำนวณยอดรวม ส่วนลด ค่าจัดส่ง มัดจำ แบบเรียลไทม์
  const summary = useMemo(() => {
    let subtotal = 0;
    let totalItems = 0;

    for (const product of PRODUCTS) {
      const qty = quantities[product.id] || 0;
      subtotal += qty * product.price;
      totalItems += qty;
    }

    // เงื่อนไขส่วนลด (Conditional Logic)
    let discountRate = 0;
    if (subtotal >= 500) {
      discountRate = 0.1; // ลด 10% เมื่อยอดรวมตั้งแต่ 500 บาทขึ้นไป
    }

    const discountAmount = Math.round(subtotal * discountRate);
    const deliveryFee = deliveryMethod === 'delivery' && totalItems > 0 ? 40 : 0;
    const netTotal = Math.max(0, subtotal - discountAmount + deliveryFee);
    const depositAmount = Math.round(netTotal * 0.5);
    const remainingBalance = netTotal - depositAmount;

    return {
      subtotal,
      totalItems,
      discountRate,
      discountAmount,
      deliveryFee,
      netTotal,
      depositAmount,
      remainingBalance,
    };
  }, [quantities, deliveryMethod]);

  const hasValidationError = Object.keys(errors).length > 0;
  const canProceedToSummary = summary.totalItems > 0 && !hasValidationError;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setOrderCode(`STVC-NY27-${randomNum}`);
    setStep('confirmation');
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-[390px] bg-stone-50 shadow-xl flex flex-col overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-amber-700 px-4 py-3.5 text-white shadow-sm">
        <div className="flex items-center gap-2">
          {step !== 'order' && step !== 'confirmation' && (
            <button
              type="button"
              onClick={() => setStep('order')}
              aria-label="ย้อนกลับ"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <h1 className="text-base font-bold truncate">STVC New Year Treats</h1>
            <p className="text-[11px] text-amber-100">เบเกอรี่เทศกาลปีใหม่ วิทยาลัยอาชีวศึกษาสุโขทัย</p>
          </div>
          <ShoppingBag className="h-5 w-5 shrink-0 text-amber-200" />
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4">
        {step === 'order' && (
          <>
            <div className="rounded-xl bg-amber-100/80 px-3 py-2 text-xs text-amber-900 font-medium">
              โปรโมชันปีใหม่: สั่งครบ <span className="font-bold">500 บาทขึ้นไป ลดทันที 10%</span>
            </div>

            <div className="space-y-3">
              {PRODUCTS.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={quantities[product.id] || 0}
                  rawInput={rawInputs[product.id]}
                  onQuantityChange={handleQuantityChange}
                  onIncrement={handleIncrement}
                  onDecrement={handleDecrement}
                  error={errors[product.id]}
                />
              ))}
            </div>

            {/* วิธีรับสินค้า */}
            <div className="rounded-2xl border border-stone-200 bg-white p-4 space-y-2.5 shadow-sm">
              <h2 className="text-sm font-bold text-stone-900">วิธีรับสินค้า</h2>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-semibold transition ${
                    deliveryMethod === 'pickup'
                      ? 'border-amber-600 bg-amber-50 text-amber-800'
                      : 'border-stone-200 bg-white text-stone-600'
                  }`}
                >
                  <Store className="h-5 w-5" />
                  <span>รับที่จุดจำหน่าย (ฟรี)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-semibold transition ${
                    deliveryMethod === 'delivery'
                      ? 'border-amber-600 bg-amber-50 text-amber-800'
                      : 'border-stone-200 bg-white text-stone-600'
                  }`}
                >
                  <Truck className="h-5 w-5" />
                  <span>จัดส่ง (+40 ฿)</span>
                </button>
              </div>
            </div>

            {/* แสดงสรุปยอดแบบย่อด้านล่าง */}
            <OrderSummaryCard
              subtotal={summary.subtotal}
              totalItems={summary.totalItems}
              discountRate={summary.discountRate}
              discountAmount={summary.discountAmount}
              deliveryMethod={deliveryMethod}
              deliveryFee={summary.deliveryFee}
              netTotal={summary.netTotal}
              depositAmount={summary.depositAmount}
              remainingBalance={summary.remainingBalance}
            />

            <button
              type="button"
              disabled={!canProceedToSummary}
              onClick={() => setStep('summary')}
              className="w-full h-12 rounded-xl bg-amber-600 text-sm font-bold text-white shadow-sm transition hover:bg-amber-700 disabled:bg-stone-300 disabled:cursor-not-allowed active:scale-[0.99]"
            >
              ถัดไป: ตรวจสอบและยืนยันคำสั่งซื้อ
            </button>
          </>
        )}

        {step === 'summary' && (
          <form onSubmit={handleConfirmOrder} className="space-y-4">
            <OrderSummaryCard
              subtotal={summary.subtotal}
              totalItems={summary.totalItems}
              discountRate={summary.discountRate}
              discountAmount={summary.discountAmount}
              deliveryMethod={deliveryMethod}
              deliveryFee={summary.deliveryFee}
              netTotal={summary.netTotal}
              depositAmount={summary.depositAmount}
              remainingBalance={summary.remainingBalance}
            />

            <div className="rounded-2xl border border-stone-200 bg-white p-4 space-y-3 shadow-sm">
              <h2 className="text-sm font-bold text-stone-900">ข้อมูลผู้จอง</h2>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  ชื่อ-นามสกุล
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="เช่น นางสาวสมหญิง ใจดี"
                  className="w-full h-11 rounded-xl border border-stone-300 px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-600 mb-1">
                  เบอร์โทรศัพท์ติดต่อ
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="08X-XXX-XXXX"
                  className="w-full h-11 rounded-xl border border-stone-300 px-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-emerald-600 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.99]"
            >
              ยืนยันการจอง ({summary.netTotal.toLocaleString()} บาท)
            </button>
          </form>
        )}

        {step === 'confirmation' && (
          <div className="rounded-2xl border border-emerald-200 bg-white p-5 text-center space-y-4 shadow-sm mt-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-stone-900">จองสินค้าสำเร็จ!</h2>
              <p className="text-xs text-stone-500 mt-1">
                กรุณาบันทึกรหัสคำสั่งซื้อเพื่อใช้รับสินค้าและชำระยอดคงเหลือ
              </p>
            </div>

            <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5 space-y-1.5 text-sm">
              <p className="text-xs text-stone-500">รหัสคำสั่งซื้อ</p>
              <p className="text-xl font-extrabold tracking-wider text-amber-700">{orderCode}</p>
              <div className="pt-2 border-t border-stone-200 text-xs text-stone-600 space-y-1">
                <p>สถานะ: <span className="font-bold text-amber-600">รอชำระเงินมัดจำ ({summary.depositAmount.toLocaleString()} ฿)</span></p>
                <p>ผู้จอง: {customerName} ({customerPhone})</p>
                <p>ยอดคงเหลือวันรับ: {summary.remainingBalance.toLocaleString()} บาท</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setRawInputs(Object.fromEntries(PRODUCTS.map((p) => [p.id, '0'])));
                setErrors({});
                setDeliveryMethod('pickup');
                setCustomerName('');
                setCustomerPhone('');
                setOrderCode('');
                setStep('order');
              }}
              className="w-full h-11 rounded-xl border border-amber-600 text-sm font-bold text-amber-700 hover:bg-amber-50 transition"
            >
              สั่งจองรายการใหม่
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
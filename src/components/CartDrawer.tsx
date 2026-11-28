import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
  onExploreProducts: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onExploreProducts,
}) => {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-stone-200">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-stone-900" />
              <h3 className="text-base font-bold text-stone-900">
                আপনার শপিং ব্যাগ ({items.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200/50 transition-colors"
              aria-label="বন্ধ করুন"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-stone-500">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-stone-800">আপনার ব্যাগ খালি</h4>
                  <p className="text-xs text-stone-500 mt-1 max-w-xs">
                    আপনার পছন্দের গেঞ্জি, টি-শার্ট অথবা পোলো শার্ট যোগ করে অর্ডার সম্পন্ন করুন।
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onExploreProducts();
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-stone-900 hover:bg-stone-800 rounded-lg transition-colors"
                >
                  পোশাক দেখুন
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex gap-3 relative"
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-18 bg-stone-200 rounded-lg overflow-hidden shrink-0 relative">
                    <img
                      src={item.image}
                      alt={item.titleBn}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span
                      className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                      style={{ backgroundColor: item.selectedColor.hex }}
                      title={item.selectedColor.nameBn}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-stone-900 leading-snug line-clamp-1">
                          {item.titleBn}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-stone-400 hover:text-red-600 transition-colors"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Specs */}
                      <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-1">
                        <span>সাইজ: <strong className="text-stone-800 font-mono-num">{item.selectedSize}</strong></span>
                        <span aria-hidden="true">·</span>
                        <span>রঙ: <strong className="text-stone-800">{item.selectedColor.nameBn}</strong></span>
                      </div>
                    </div>

                    {/* Stepper & Price */}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-stone-200/80">
                      <div className="flex items-center border border-stone-300 rounded bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold font-mono-num text-stone-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-stone-100 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-black text-stone-900 font-mono-num">
                          ৳{item.unitPrice * item.quantity}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Bar */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-stone-200 bg-stone-50 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600 font-medium">সাবটোটাল:</span>
                <span className="text-lg font-black text-stone-900 font-mono-num">
                  ৳{subtotal}
                </span>
              </div>
              <p className="text-[11px] text-stone-500">
                * ডেলিভারি চার্জ: ঢাকা ৳৭০ / ঢাকার বাইরে ৳১৩০ (ক্যাশ অন ডেলিভারি)
              </p>

              <button
                onClick={onProceedToCheckout}
                className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-white bg-stone-900 hover:bg-stone-800 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>অর্ডার সম্পন্ন করতে এগিয়ে যান</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

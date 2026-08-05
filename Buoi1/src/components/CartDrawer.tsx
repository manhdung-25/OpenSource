import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const freeShippingThreshold = 499000;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShip = freeShippingThreshold - subtotal;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AURA100K') {
      setDiscountAmount(100000);
    } else if (promoCode.trim().toUpperCase() === 'CHAO2026') {
      setDiscountAmount(Math.round(subtotal * 0.15));
    } else {
      alert('Mã giảm giá không hợp lệ. Hãy thử: AURA100K hoặc CHAO2026');
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      setTimeout(() => {
        setCheckoutSuccess(false);
        onClearCart();
        onClose();
      }, 3000);
    }, 1500);
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50"
          />

          {/* Drawer Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#F97316]" />
                <h3 className="text-lg font-bold text-[#111827]">
                  Giỏ Hàng ({cartItems.reduce((a, b) => a + b.quantity, 0)})
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 text-gray-400 hover:text-[#111827] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="bg-orange-50 px-5 py-3 border-b border-orange-100 text-left">
              {progressPercent >= 100 ? (
                <p className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Bạn đã đủ điều kiện Miễn phí vận chuyển!
                </p>
              ) : (
                <p className="text-xs text-gray-700 font-medium">
                  Mua thêm <span className="font-bold text-[#F97316]">{formatPrice(remainingForFreeShip)}</span> để nhận FREESHIP
                </p>
              )}
              <div className="w-full h-1.5 bg-orange-200 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#F97316] transition-all duration-500 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-bold text-gray-700">Giỏ hàng của bạn đang trống</h4>
                  <p className="text-xs text-gray-500 max-w-xs mx-auto">
                    Hãy lựa chọn những mẫu áo tuyệt vời nhất cho tủ đồ của bạn ngay bây giờ.
                  </p>
                  <button
                    onClick={onClose}
                    className="inline-block bg-[#111827] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-[#F97316] transition-colors"
                  >
                    Tiếp tục mua sắm
                  </button>
                </div>
              ) : checkoutSuccess ? (
                <div className="text-center py-16 space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-xl font-bold text-[#111827]">Đặt hàng thành công!</h4>
                  <p className="text-xs text-gray-600">
                    Mã đơn hàng: <span className="font-bold text-[#F97316]">#AURA-202688</span>. Cảm ơn bạn đã tin tưởng lựa chọn AURA!
                  </p>
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                    className="flex gap-4 p-3 bg-[#F5F5F4] rounded-xl border border-stone-200/80 items-center"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg border border-stone-200 bg-white"
                    />

                    <div className="flex-1 min-w-0 text-left">
                      <h4 className="text-sm font-bold text-[#111827] truncate">
                        {item.product.name}
                      </h4>

                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>Size: <strong className="text-gray-800">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <span>Màu: <strong className="text-gray-800">{item.selectedColor}</strong></span>
                      </div>

                      <div className="text-sm font-extrabold text-[#F97316] mt-1">
                        {formatPrice(item.product.price)}
                      </div>

                      {/* Quantity Modifier */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden">
                          <button
                            onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                            className="p-1 hover:bg-stone-100 text-gray-600"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-[#111827]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                            className="p-1 hover:bg-stone-100 text-gray-600"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(idx)}
                          className="text-gray-400 hover:text-red-500 p-1 transition-colors"
                          title="Xóa sản phẩm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer & Total Calculation */}
            {cartItems.length > 0 && !checkoutSuccess && (
              <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-3 text-left">
                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Mã giảm giá (ví dụ: AURA100K)"
                    className="flex-1 bg-white border border-stone-300 rounded-lg px-3 py-2 text-xs text-[#111827] focus:outline-none focus:ring-1 focus:ring-[#F97316]"
                  />
                  <button
                    type="submit"
                    className="bg-stone-800 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-[#F97316] transition-colors"
                  >
                    Áp dụng
                  </button>
                </form>

                {/* Subtotal & Discount Lines */}
                <div className="space-y-1.5 text-xs pt-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Tạm tính:</span>
                    <span className="font-semibold text-gray-900">{formatPrice(subtotal)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Giảm giá:</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-600">
                    <span>Phí vận chuyển:</span>
                    <span className="font-semibold text-gray-900">
                      {progressPercent >= 100 ? 'MIỄN PHÍ' : formatPrice(30000)}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-extrabold text-[#111827] pt-2 border-t border-stone-200">
                    <span>Tổng cộng:</span>
                    <span className="text-[#F97316]">
                      {formatPrice(
                        Math.max(
                          0,
                          subtotal -
                            discountAmount +
                            (progressPercent >= 100 ? 0 : 30000)
                        )
                      )}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-[#111827] hover:bg-[#F97316] text-white py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
                >
                  {isCheckingOut ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Thanh toán ngay</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

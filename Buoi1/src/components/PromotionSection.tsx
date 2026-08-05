import React, { useState, useEffect } from 'react';
import { ShoppingBag, Flame, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface PromotionSectionProps {
  onBuyNowClick: () => void;
}

export const PromotionSection: React.FC<PromotionSectionProps> = ({ onBuyNowClick }) => {
  // Countdown state: 2 days, 14 hours, 35 mins, 20 secs
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 20
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="promotions" className="py-16 sm:py-20 bg-gradient-to-r from-[#111827] via-gray-900 to-[#111827] text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#F97316]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-12 lg:p-16 text-center max-w-4xl mx-auto shadow-2xl">
          
          <div className="inline-flex items-center gap-2 bg-[#F97316]/20 border border-[#F97316]/40 text-[#F97316] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <Flame className="w-4 h-4 animate-bounce" />
            <span>Ưu Đãi Đặc Biệt Tháng Này</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 font-['Poppins',sans-serif]">
            Giảm đến <span className="text-[#F97316]">50%</span> cho bộ sưu tập mới
          </h2>

          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Áp dụng cho tất cả đơn hàng áo thun, polo, sơ mi & hoodie. Số lượng sản phẩm khuyến mãi có hạn, mua ngay kẻo lỡ!
          </p>

          {/* Countdown Timer */}
          <div className="flex items-center justify-center gap-3 sm:gap-6 mb-10">
            <div className="flex flex-col items-center">
              <div className="w-14 sm:w-20 h-14 sm:h-20 bg-white/10 rounded-2xl border border-white/15 flex items-center justify-center text-xl sm:text-3xl font-extrabold text-white">
                {String(timeLeft.days).padStart(2, '0')}
              </div>
              <span className="text-[11px] text-gray-400 mt-2 font-medium uppercase tracking-wider">Ngày</span>
            </div>

            <span className="text-xl sm:text-3xl font-bold text-[#F97316] -mt-5">:</span>

            <div className="flex flex-col items-center">
              <div className="w-14 sm:w-20 h-14 sm:h-20 bg-white/10 rounded-2xl border border-white/15 flex items-center justify-center text-xl sm:text-3xl font-extrabold text-white">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <span className="text-[11px] text-gray-400 mt-2 font-medium uppercase tracking-wider">Giờ</span>
            </div>

            <span className="text-xl sm:text-3xl font-bold text-[#F97316] -mt-5">:</span>

            <div className="flex flex-col items-center">
              <div className="w-14 sm:w-20 h-14 sm:h-20 bg-white/10 rounded-2xl border border-white/15 flex items-center justify-center text-xl sm:text-3xl font-extrabold text-white">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <span className="text-[11px] text-gray-400 mt-2 font-medium uppercase tracking-wider">Phút</span>
            </div>

            <span className="text-xl sm:text-3xl font-bold text-[#F97316] -mt-5">:</span>

            <div className="flex flex-col items-center">
              <div className="w-14 sm:w-20 h-14 sm:h-20 bg-white/10 rounded-2xl border border-white/15 flex items-center justify-center text-xl sm:text-3xl font-extrabold text-white">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <span className="text-[11px] text-gray-400 mt-2 font-medium uppercase tracking-wider">Giây</span>
            </div>
          </div>

          {/* CTA Button: Mua ngay */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBuyNowClick}
            className="inline-flex items-center gap-3 bg-[#F97316] hover:bg-orange-600 text-white font-bold px-10 py-4.5 rounded-xl transition-all duration-300 shadow-xl shadow-orange-500/30 text-base uppercase tracking-wider"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Mua ngay</span>
          </motion.button>

        </div>
      </div>
    </section>
  );
};

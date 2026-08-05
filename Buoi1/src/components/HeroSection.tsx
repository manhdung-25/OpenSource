import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onBuyNowClick: () => void;
  onExploreCollectionClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBuyNowClick,
  onExploreCollectionClick
}) => {
  return (
    <section id="hero" className="relative bg-[#F5F5F4] overflow-hidden py-12 lg:py-24">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#111827_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 sm:space-y-8 text-left"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-xs border border-stone-200 text-xs font-bold text-[#111827]">
              <Sparkles className="w-4 h-4 text-[#F97316]" />
              <span className="uppercase tracking-[0.2em] font-['Syne',sans-serif]">Bộ Sưu Tập Áo Thời Trang 2026</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#111827] tracking-tight leading-[1.1] font-['Syne',sans-serif]">
              Phong Cách <br />
              <span className="italic font-normal font-['Italiana',serif] text-[#111827] text-5xl sm:text-7xl lg:text-8xl">
                Của Bạn
              </span>
              <span className="block text-2xl sm:text-4xl lg:text-5xl font-light text-[#F97316] mt-2 font-['Italiana',serif]">
                — Dấu Ấn Riêng Của Bạn —
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
              Khám phá bộ sưu tập áo thời trang mới nhất với chất liệu cao cấp, thiết kế hiện đại và giá cả hợp lý.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              {/* Button 1: Mua ngay */}
              <button
                onClick={onBuyNowClick}
                className="inline-flex items-center justify-center gap-3 bg-[#111827] hover:bg-[#F97316] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] text-base"
              >
                <span>Mua ngay</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Button 2: Xem bộ sưu tập */}
              <button
                onClick={onExploreCollectionClick}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-50 text-[#111827] font-semibold px-8 py-4 rounded-xl border border-stone-300 transition-all duration-300 text-base shadow-xs hover:border-stone-400"
              >
                <span>Xem bộ sưu tập</span>
              </button>
            </div>

            {/* Highlight Badges */}
            <div className="pt-6 border-t border-stone-200/80 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#F97316] shadow-2xs">
                  <Star className="w-4 h-4 fill-[#F97316]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">4.9/5 ⭐</p>
                  <p className="text-[11px] text-gray-500">10k+ Khách hàng</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#F97316] shadow-2xs">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">100% Cotton</p>
                  <p className="text-[11px] text-gray-500">Chất lượng chuẩn EU</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#F97316] shadow-2xs">
                  <Truck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#111827]">Freeship 499k</p>
                  <p className="text-[11px] text-gray-500">Giao hàng 2-4 ngày</p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Right Fashion Model Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Background decorative element */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#F97316]/20 to-stone-300 rounded-3xl transform -rotate-2 blur-xs -z-10" />

              {/* Main Model Card */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white border border-stone-200 group">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop"
                  alt="Thời trang áo AURA 2026"
                  className="w-full h-[460px] sm:h-[540px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />

                {/* Overlaid Float Badge 1: New Collection */}
                <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg border border-white/50 text-xs font-bold text-[#111827] flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] animate-ping" />
                  BST MỚI RA MẮT
                </div>

                {/* Overlaid Float Badge 2: Product Showcase Mini Card */}
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#F97316] font-bold block">
                      Best Seller 2026
                    </span>
                    <p className="text-sm font-bold text-[#111827] truncate">
                      Áo Polo Pique Luxury Classic
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-bold text-[#F97316]">399.000đ</span>
                      <span className="text-[11px] text-gray-400 line-through">550.000đ</span>
                    </div>
                  </div>

                  <button
                    onClick={onBuyNowClick}
                    className="bg-[#111827] hover:bg-[#F97316] text-white text-xs font-bold px-3.5 py-2.5 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Khám phá
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

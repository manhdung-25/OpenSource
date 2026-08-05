import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface NewCollectionSectionProps {
  onExploreClick: () => void;
}

export const NewCollectionSection: React.FC<NewCollectionSectionProps> = ({ onExploreClick }) => {
  return (
    <section id="collection" className="py-16 sm:py-24 bg-[#111827] text-white overflow-hidden relative">
      {/* Decorative ambient gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316]/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-stone-800/40 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Large Visual Banner Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 relative group"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] shadow-2xl border border-gray-800">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop"
                alt="New Collection 2026"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Float Badge */}
              <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-xs font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F97316]" />
                <span>Xu Hướng Áo Thu Đông 2026</span>
              </div>
            </div>
          </motion.div>

          {/* Banner Text Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-6 text-left"
          >
            <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#F97316] font-['Syne',sans-serif]">
              Bộ Sưu Tập Mới
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Syne',sans-serif]">
              New Collection <span className="font-normal italic font-['Italiana',serif] text-4xl sm:text-6xl text-[#F97316]">2026</span>
            </h2>
            <p className="text-gray-300 text-base leading-relaxed">
              Trải nghiệm sự đột phá trong từng phom dáng áo thời trang. Sự kết hợp tinh tế giữa phong cách tối giản Bắc Âu và tính ứng dụng cao cho cuộc sống hiện đại.
            </p>

            <div className="pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-3 bg-[#F97316] hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Khám phá ngay</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

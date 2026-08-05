import React from 'react';
import { WHY_CHOOSE_US } from '../data/mockData';
import { ShieldCheck, Sparkles, Truck, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyChooseUsSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-[#F97316]" />;
      case 'Sparkles':
        return <Sparkles className="w-7 h-7 text-[#F97316]" />;
      case 'Truck':
        return <Truck className="w-7 h-7 text-[#F97316]" />;
      case 'RotateCcw':
        return <RotateCcw className="w-7 h-7 text-[#F97316]" />;
      default:
        return <Sparkles className="w-7 h-7 text-[#F97316]" />;
    }
  };

  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white border-y border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Giá Trị Thượng Hạng
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mt-1 tracking-tight font-['Poppins',sans-serif]">
            Vì Sao Chọn Chúng Tôi?
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            AURA cam kết đem tới trải nghiệm mua sắm hoàn hảo và sản phẩm áo thời trang chất lượng nhất.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-[#F5F5F4] p-8 rounded-2xl border border-stone-200/80 hover:border-[#F97316]/50 transition-all duration-300 hover:shadow-lg text-left group"
            >
              <div className="w-14 h-14 bg-white rounded-xl shadow-xs flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#111827] transition-all duration-300">
                {getIcon(item.iconName)}
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2 group-hover:text-[#F97316] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-normal">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

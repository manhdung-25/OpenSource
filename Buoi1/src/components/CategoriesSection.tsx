import React from 'react';
import { CATEGORIES } from '../data/mockData';
import { CategoryItem } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CategoriesSectionProps {
  onSelectCategory: (slug: CategoryItem['slug']) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onSelectCategory }) => {
  return (
    <section id="categories" className="py-16 sm:py-24 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F97316] font-['Syne',sans-serif]">
              Danh Mục Sản Phẩm
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mt-1 tracking-tight font-['Syne',sans-serif]">
              Khám Phá <span className="font-normal italic font-['Italiana',serif] text-4xl sm:text-5xl">Phong Cách</span> Bạn Yêu Thích
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-md">
            Đa dạng các mẫu áo từ dạo phố năng động đến công sở thanh lịch. Chọn ngay thiết kế phù hợp với phong cách cá nhân của bạn.
          </p>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => onSelectCategory(cat.slug)}
              className="group cursor-pointer rounded-2xl bg-[#F5F5F4] p-3 sm:p-4 border border-stone-200/60 hover:border-[#F97316] transition-all duration-300 hover:shadow-xl flex flex-col justify-between h-full relative overflow-hidden"
            >
              {/* Category Image */}
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-4 bg-stone-200">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Top Item Count Badge */}
                <span className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#111827] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-2xs">
                  {cat.itemCount} sản phẩm
                </span>

                {/* Bottom Overlay Arrow */}
                <div className="absolute bottom-2.5 right-2.5 w-7 h-7 bg-white text-[#111827] group-hover:bg-[#F97316] group-hover:text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-sm">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Category Title & Description */}
              <div>
                <h3 className="text-base font-bold text-[#111827] group-hover:text-[#F97316] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-1 mt-0.5 font-normal">
                  {cat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

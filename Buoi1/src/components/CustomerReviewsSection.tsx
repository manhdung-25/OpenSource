import React from 'react';
import { REVIEWS } from '../data/mockData';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const CustomerReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-16 sm:py-24 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Đánh Giá Từ Khách Hàng
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mt-1 tracking-tight font-['Poppins',sans-serif]">
            Khách Hàng Nói Gì Về AURA?
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Hơn 10.000+ khách hàng trên toàn quốc đã tin dùng và đồng hành cùng chúng tôi.
          </p>
        </div>

        {/* 3 Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-[#F5F5F4] p-8 rounded-2xl border border-stone-200/80 hover:border-stone-300 transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between text-left relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-300 pointer-events-none" />

              <div>
                {/* 5 Star Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-gray-700 leading-relaxed italic mb-6">
                  "{review.comment}"
                </p>
              </div>

              {/* Customer Avatar & Name */}
              <div className="flex items-center gap-4 pt-4 border-t border-stone-200">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-2xs"
                  loading="lazy"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-bold text-[#111827]">{review.name}</h4>
                    <CheckCircle className="w-3.5 h-3.5 text-[#F97316]" title="Đã mua hàng" />
                  </div>
                  <p className="text-[11px] text-gray-500">{review.purchaseItem}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

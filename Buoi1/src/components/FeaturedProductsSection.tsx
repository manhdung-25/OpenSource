import React, { useState } from 'react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';
import { ShoppingBag, Eye, Star, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeaturedProductsSectionProps {
  activeCategory: string;
  onSelectCategory: (categorySlug: string) => void;
  onAddToCart: (product: Product, size?: string, color?: string) => void;
  onQuickView: (product: Product) => void;
}

export const FeaturedProductsSection: React.FC<FeaturedProductsSectionProps> = ({
  activeCategory,
  onSelectCategory,
  onAddToCart,
  onQuickView
}) => {
  const [wishlist, setWishlist] = useState<string[]>([]);

  const categoriesTab = [
    { label: 'Tất cả', slug: 'all' },
    { label: 'Áo Thun', slug: 'ao-thun' },
    { label: 'Áo Polo', slug: 'ao-polo' },
    { label: 'Áo Sơ Mi', slug: 'ao-so-mi' },
    { label: 'Áo Hoodie', slug: 'ao-hoodie' },
    { label: 'Áo Khoác', slug: 'ao-khoac' },
    { label: 'Áo Sweater', slug: 'ao-sweater' }
  ];

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.categorySlug === activeCategory);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <section id="products" className="py-16 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">

        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F97316] font-['Syne',sans-serif]">
            Sản Phẩm Nổi Bật
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mt-1 tracking-tight font-['Syne',sans-serif]">
            Bộ Sưu Tập <span className="font-normal italic font-['Italiana',serif] text-4xl sm:text-5xl">Yêu Thích</span> Nhất
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Những thiết kế áo thời trang được chọn lọc tinh tế, bán chạy nhất trong năm 2026.
          </p>
        </div>

        {/* Category Filter Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categoriesTab.map((tab) => {
            const isActive = activeCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                onClick={() => onSelectCategory(tab.slug)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'bg-[#111827] text-white shadow-md scale-105'
                    : 'bg-white text-gray-600 hover:text-[#111827] hover:bg-stone-200/70 border border-stone-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 8 Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => {
              const isLiked = wishlist.includes(product.id);
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 hover:border-stone-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Image Container with Badges */}
                  <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
                    {/* Primary Image */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Secondary Image on Hover */}
                    <img
                      src={product.secondaryImage}
                      alt={`${product.name} view 2`}
                      className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      loading="lazy"
                    />

                    {/* Top Left Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                      {product.isNew && (
                        <span className="bg-[#111827] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-xs">
                          Mới
                        </span>
                      )}
                      {product.isSale && product.discountPercent && (
                        <span className="bg-[#F97316] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-xs">
                          -{product.discountPercent}%
                        </span>
                      )}
                    </div>

                    {/* Top Right Wishlist & Quick View */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                      <button
                        onClick={(e) => toggleWishlist(product.id, e)}
                        className={`w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-md transition-all duration-300 hover:scale-110 ${
                          isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                        }`}
                        title="Yêu thích"
                      >
                        <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500' : ''}`} />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-gray-700 hover:text-[#F97316] shadow-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                        title="Xem nhanh"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Color Dots Overlay on Hover */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/80 backdrop-blur-xs px-2 py-1 rounded-full shadow-2xs opacity-0 group-hover:opacity-100 transition-opacity">
                      {product.colors.map((c, i) => (
                        <span
                          key={i}
                          className="w-3 h-3 rounded-full border border-stone-300"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Rating Stars & Category */}
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
                        <span className="font-medium text-gray-400 uppercase tracking-wider text-[10px]">
                          {product.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="font-bold text-[#111827]">{product.rating}</span>
                          <span className="text-gray-400">({product.reviewCount})</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3
                        onClick={() => onQuickView(product)}
                        className="text-base font-bold text-[#111827] hover:text-[#F97316] transition-colors cursor-pointer line-clamp-1 mb-2"
                      >
                        {product.name}
                      </h3>

                      {/* Pricing */}
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-lg font-extrabold text-[#F97316]">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-400 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* CTA Button: Thêm vào giỏ hàng */}
                    <button
                      onClick={() => onAddToCart(product)}
                      className="w-full bg-[#111827] hover:bg-[#F97316] text-white py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-xs hover:shadow-md active:scale-[0.98]"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>Thêm vào giỏ hàng</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

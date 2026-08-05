import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShoppingBag, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Tiêu chuẩn');
  const [activeImage, setActiveImage] = useState<string>(product.image);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-3xl max-w-4xl w-full shadow-2xl z-50 overflow-hidden border border-stone-200 text-left my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-[#111827] bg-stone-100 hover:bg-stone-200 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Image Gallery */}
            <div className="p-6 bg-stone-100 flex flex-col justify-between">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-sm border border-stone-200 mb-4">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {[product.image, product.secondaryImage].map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-16 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      activeImage === imgUrl ? 'border-[#F97316] scale-105' : 'border-stone-300 opacity-70'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Product Info */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-[#111827]">{product.rating}</span>
                    <span className="text-gray-400">({product.reviewCount} đánh giá)</span>
                  </div>
                </div>

                <h3 className="text-2xl font-extrabold text-[#111827] leading-snug">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-extrabold text-[#F97316]">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  {product.discountPercent && (
                    <span className="bg-orange-100 text-[#F97316] text-xs font-bold px-2.5 py-0.5 rounded-md">
                      Tiết kiệm {product.discountPercent}%
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>

                {/* Fabric Info */}
                <div className="bg-stone-100 p-3 rounded-xl text-xs text-gray-700">
                  <strong className="text-gray-900">Chất liệu:</strong> {product.fabricInfo}
                </div>

                {/* Color Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Màu sắc: <span className="text-[#F97316]">{selectedColor}</span>
                  </label>
                  <div className="flex items-center gap-2.5">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-8 h-8 rounded-full border-2 transition-transform flex items-center justify-center ${
                          selectedColor === color.name ? 'border-[#F97316] scale-110 shadow-sm' : 'border-stone-300'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Size Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Kích thước Size: <span className="text-[#F97316]">{selectedSize}</span>
                  </label>
                  <div className="flex items-center gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          selectedSize === size
                            ? 'bg-[#111827] text-white shadow-sm'
                            : 'bg-stone-100 text-gray-700 hover:bg-stone-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Guarantees */}
              <div className="pt-2 border-t border-stone-200 grid grid-cols-3 gap-2 text-[11px] text-gray-500">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                  <span>Chính hãng</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#F97316]" />
                  <span>Giao 2-4 ngày</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RefreshCcw className="w-4 h-4 text-[#F97316]" />
                  <span>Đổi trả 30 ngày</span>
                </div>
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={handleAdd}
                className="w-full bg-[#111827] hover:bg-[#F97316] text-white font-bold py-4 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Thêm vào giỏ hàng - {formatPrice(product.price)}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

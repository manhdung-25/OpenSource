import React, { useState } from 'react';
import { PRODUCTS } from '../data/mockData';
import { Product } from '../types';
import { Search, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const results = searchTerm.trim() === ''
    ? []
    : PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Search Modal Content */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.98 }}
          className="relative bg-white rounded-2xl max-w-2xl w-full shadow-2xl z-50 overflow-hidden border border-stone-200 text-left"
        >
          {/* Input Header */}
          <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center gap-3 bg-stone-50">
            <Search className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm kiếm áo thun, polo, sơ mi, hoodie..."
              autoFocus
              className="flex-1 bg-transparent text-base text-[#111827] placeholder-gray-400 focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-[#111827] rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Suggested Quick Searches */}
          {searchTerm === '' && (
            <div className="p-6 text-xs text-gray-500 space-y-3">
              <span className="font-bold text-gray-700 uppercase tracking-wider block">Gợi ý tìm kiếm:</span>
              <div className="flex flex-wrap gap-2">
                {['Áo thun basic', 'Polo Luxury', 'Sơ mi Oxford', 'Hoodie Fleece', 'Áo khoác Bomber'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchTerm(tag)}
                    className="bg-stone-100 hover:bg-[#F97316] hover:text-white px-3 py-1.5 rounded-lg text-gray-700 font-medium transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results List */}
          {searchTerm !== '' && (
            <div className="max-h-96 overflow-y-auto p-4 space-y-3">
              {results.length === 0 ? (
                <div className="text-center py-10 text-gray-500 text-sm">
                  Không tìm thấy sản phẩm phù hợp với từ khóa "<strong className="text-[#111827]">{searchTerm}</strong>"
                </div>
              ) : (
                results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex items-center gap-4 p-3 hover:bg-stone-50 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-stone-200"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 object-cover rounded-lg border border-stone-200 bg-stone-100"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-[#F97316]">
                        {product.category}
                      </span>
                      <h4 className="text-sm font-bold text-[#111827] truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs font-bold text-gray-800">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                ))
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

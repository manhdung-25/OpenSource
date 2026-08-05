import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenAccount,
  onNavigateSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Trang chủ', id: 'hero' },
    { label: 'Sản phẩm', id: 'products' },
    { label: 'Bộ sưu tập', id: 'collection' },
    { label: 'Khuyến mãi', id: 'promotions' },
    { label: 'Liên hệ', id: 'footer' }
  ];

  const handleNavClick = (id: string) => {
    onNavigateSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#111827] text-white text-xs py-2 px-4 text-center tracking-wide font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#F97316] animate-pulse" />
        <span>Miễn phí vận chuyển cho đơn hàng từ 499.000đ | Đổi trả trong 30 ngày tận nhà</span>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-white border-b border-stone-100 py-4.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-9 h-9 bg-[#111827] text-white rounded-md flex items-center justify-center font-extrabold text-xl tracking-wider font-['Syne',sans-serif] group-hover:bg-[#F97316] transition-colors shadow-sm">
              A
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-[0.2em] text-[#111827] uppercase block leading-none font-['Syne',sans-serif]">
                AURA
              </span>
              <span className="text-[9px] tracking-[0.3em] text-[#F97316] block font-bold uppercase mt-1">
                STUDIO • EST 2026
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-xs font-semibold text-gray-800 hover:text-[#F97316] uppercase tracking-[0.15em] transition-colors relative py-1 focus:outline-none after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#F97316] hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Icons & CTA */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Icon */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-gray-700 hover:text-[#F97316] hover:bg-stone-100 rounded-full transition-colors focus:outline-none"
              title="Tìm kiếm"
              aria-label="Tìm kiếm sản phẩm"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Account Icon */}
            <button
              onClick={onOpenAccount}
              className="p-2 text-gray-700 hover:text-[#F97316] hover:bg-stone-100 rounded-full transition-colors hidden sm:flex focus:outline-none"
              title="Tài khoản"
              aria-label="Tài khoản cá nhân"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Cart Icon with badge */}
            <button
              onClick={onOpenCart}
              className="p-2 text-gray-700 hover:text-[#F97316] hover:bg-stone-100 rounded-full transition-colors relative focus:outline-none"
              title="Giỏ hàng"
              aria-label="Xem giỏ hàng"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#F97316] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scaleIn">
                  {cartCount}
                </span>
              )}
            </button>

            {/* CTA Mua Ngay Button */}
            <button
              onClick={() => handleNavClick('products')}
              className="hidden lg:inline-flex items-center justify-center bg-[#111827] hover:bg-[#F97316] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              Mua ngay
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-[#111827] md:hidden focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-stone-200 overflow-hidden sticky top-[57px] z-30 shadow-lg"
          >
            <div className="px-5 py-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full text-left py-2.5 text-base font-medium text-gray-800 hover:text-[#F97316] border-b border-stone-100 last:border-none"
                >
                  {item.label}
                </button>
              ))}

              <div className="pt-2 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAccount();
                  }}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 py-2"
                >
                  <User className="w-4 h-4 text-[#F97316]" />
                  Tài khoản cá nhân
                </button>

                <button
                  onClick={() => handleNavClick('products')}
                  className="w-full bg-[#111827] text-white py-3 rounded-lg text-sm font-semibold uppercase tracking-wider text-center hover:bg-[#F97316] transition-colors"
                >
                  Mua ngay
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

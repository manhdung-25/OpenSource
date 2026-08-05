import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProductsSection } from './components/FeaturedProductsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { NewCollectionSection } from './components/NewCollectionSection';
import { CustomerReviewsSection } from './components/CustomerReviewsSection';
import { PromotionSection } from './components/PromotionSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { AccountModal } from './components/AccountModal';
import { Toast } from './components/Toast';
import { Product, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3500);
  };

  const handleAddToCart = (product: Product, size?: string, color?: string) => {
    const selectedSize = size || product.sizes[0] || 'M';
    const selectedColor = color || product.colors[0]?.name || 'Tiêu chuẩn';

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [...prev, { product, selectedSize, selectedColor, quantity: 1 }];
      }
    });

    showToast(`Đã thêm "${product.name}" (Size ${selectedSize}) vào giỏ hàng!`);
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
    showToast('Đã xóa sản phẩm khỏi giỏ hàng.');
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleNavigateSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategoryFromGrid = (slug: string) => {
    setActiveCategory(slug);
    handleNavigateSection('products');
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Header */}
      <Header
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection
          onBuyNowClick={() => handleNavigateSection('products')}
          onExploreCollectionClick={() => handleNavigateSection('collection')}
        />

        {/* 2. Categories Section (6 Items) */}
        <CategoriesSection onSelectCategory={handleSelectCategoryFromGrid} />

        {/* 3. Featured Products Grid (8 Items) */}
        <FeaturedProductsSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onAddToCart={handleAddToCart}
          onQuickView={(prod) => setQuickViewProduct(prod)}
        />

        {/* 4. Why Choose Us Section (4 features) */}
        <WhyChooseUsSection />

        {/* 5. New Collection 2026 Section */}
        <NewCollectionSection
          onExploreClick={() => {
            setActiveCategory('all');
            handleNavigateSection('products');
          }}
        />

        {/* 6. Customer Reviews Section */}
        <CustomerReviewsSection />

        {/* 7. Promotion Banner Section (-50%) */}
        <PromotionSection onBuyNowClick={() => handleNavigateSection('products')} />

        {/* 8. Newsletter Section */}
        <NewsletterSection
          onSubscribeSuccess={(email) =>
            showToast(`Cảm ơn! Voucher 100K đã được gửi tới ${email}`)
          }
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(prod) => setQuickViewProduct(prod)}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onSuccessToast={showToast}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}

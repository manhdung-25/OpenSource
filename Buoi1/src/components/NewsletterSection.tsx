import React, { useState } from 'react';
import { Mail, ArrowRight, Check } from 'lucide-react';

interface NewsletterSectionProps {
  onSubscribeSuccess: (email: string) => void;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ onSubscribeSuccess }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    setSubscribed(true);
    onSubscribeSuccess(email);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <section id="newsletter" className="py-16 sm:py-20 bg-[#F5F5F4] border-b border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="w-12 h-12 bg-[#111827] text-[#F97316] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
          <Mail className="w-6 h-6" />
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#111827] tracking-tight mb-3 font-['Poppins',sans-serif]">
          Nhận thông tin khuyến mãi mới nhất
        </h2>
        
        <p className="text-sm sm:text-base text-gray-600 max-w-lg mx-auto mb-8">
          Đăng ký bản tin AURA để nhận voucher 100K cho đơn hàng đầu tiên và cập nhật sớm nhất các bộ sưu tập giới hạn.
        </p>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto relative flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Mail className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập địa chỉ email của bạn..."
              required
              className="w-full bg-white border border-stone-300 rounded-xl pl-12 pr-4 py-3.5 text-sm text-[#111827] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent transition-all shadow-2xs"
            />
          </div>

          {/* Button "Đăng ký" */}
          <button
            type="submit"
            disabled={subscribed}
            className="bg-[#111827] hover:bg-[#F97316] text-white text-sm font-bold uppercase tracking-wider px-7 py-3.5 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.98]"
          >
            {subscribed ? (
              <>
                <Check className="w-4 h-4 text-[#F97316]" />
                <span>Đã đăng ký</span>
              </>
            ) : (
              <>
                <span>Đăng ký</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-4">
          Chúng tôi cam kết bảo mật thông tin và không gửi spam.
        </p>

      </div>
    </section>
  );
};

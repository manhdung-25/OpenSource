import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Music2, ShieldCheck, RefreshCw, Truck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-[#111827] text-white pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800">
          
          {/* Col 1: Logo & Brand Intro */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#F97316] text-white rounded-lg flex items-center justify-center font-bold text-lg tracking-wider">
                A
              </div>
              <div>
                <span className="text-xl font-bold tracking-widest text-white uppercase block leading-none font-['Poppins',sans-serif]">
                  AURA
                </span>
                <span className="text-[10px] tracking-[0.2em] text-gray-400 block font-medium uppercase mt-0.5">
                  APPAREL STUDIO
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              AURA là thương hiệu thời trang tối giản hàng đầu Việt Nam. Chúng tôi cam kết tạo ra những mẫu áo cao cấp, phom dáng chuẩn mực và nâng tầm phong cách ăn mặc hàng ngày của bạn.
            </p>

            {/* Social Icons (Facebook, Instagram, TikTok) */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#F97316] flex items-center justify-center transition-colors text-white"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#F97316] flex items-center justify-center transition-colors text-white"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#F97316] flex items-center justify-center transition-colors text-white"
                aria-label="TikTok"
              >
                <Music2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Liên hệ (Hotline, Email, Địa chỉ) */}
          <div className="space-y-3 text-left">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Thông Tin Liên Hệ
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-gray-400">Hotline tư vấn</span>
                  <a href="tel:19001234" className="font-semibold text-white hover:text-[#F97316] transition-colors">
                    1900 1234 (8:00 - 22:00)
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-gray-400">Email hỗ trợ</span>
                  <a href="mailto:support@aurafashion.vn" className="font-medium text-gray-300 hover:text-[#F97316] transition-colors">
                    support@aurafashion.vn
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs text-gray-400">Địa chỉ Showroom</span>
                  <span className="text-gray-300">123 Đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 3: Chính sách */}
          <div className="space-y-3 text-left">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Chính Sách Khách Hàng
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <a href="#footer" className="hover:text-[#F97316] flex items-center gap-2 transition-colors">
                  <ShieldCheck className="w-4 h-4 text-[#F97316]" />
                  <span>Chính sách bảo hành</span>
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-[#F97316] flex items-center gap-2 transition-colors">
                  <RefreshCw className="w-4 h-4 text-[#F97316]" />
                  <span>Chính sách đổi trả 30 ngày</span>
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-[#F97316] flex items-center gap-2 transition-colors">
                  <Truck className="w-4 h-4 text-[#F97316]" />
                  <span>Chính sách vận chuyển</span>
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-[#F97316] transition-colors">
                  Điều khoản dịch vụ
                </a>
              </li>
              <li>
                <a href="#footer" className="hover:text-[#F97316] transition-colors">
                  Chính sách bảo mật
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Danh Mục Sản Phẩm Links */}
          <div className="space-y-3 text-left">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Sản Phẩm AURA
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#products" className="hover:text-[#F97316] transition-colors">Áo Thun Premium</a></li>
              <li><a href="#products" className="hover:text-[#F97316] transition-colors">Áo Polo Lịch Lãm</a></li>
              <li><a href="#products" className="hover:text-[#F97316] transition-colors">Áo Sơ Mi Oxford</a></li>
              <li><a href="#products" className="hover:text-[#F97316] transition-colors">Áo Hoodie Nỉ Chân Cua</a></li>
              <li><a href="#products" className="hover:text-[#F97316] transition-colors">Áo Khoác Bomber</a></li>
              <li><a href="#products" className="hover:text-[#F97316] transition-colors">Áo Sweater Dệt Kim</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© 2026 AURA Apparel Studio. Tất cả quyền được bảo lưu.</p>
          <div className="flex items-center gap-6">
            <span>Thiết kế landing page thời trang chuyên nghiệp</span>
            <span className="hidden sm:inline">|</span>
            <span className="text-[#F97316] font-semibold">AURA Vietnam</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

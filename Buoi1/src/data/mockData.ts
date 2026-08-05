import { Product, CategoryItem, CustomerReview, FeaturePoint } from '../types';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'cat-1',
    title: 'Áo Thun',
    slug: 'ao-thun',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    itemCount: 42,
    description: 'Chất liệu 100% Organic Cotton thoáng mát, co giãn 4 chiều'
  },
  {
    id: 'cat-2',
    title: 'Áo Polo',
    slug: 'ao-polo',
    image: 'https://images.unsplash.com/photo-1625910513413-7fc21e3446ed?q=80&w=800&auto=format&fit=crop',
    itemCount: 28,
    description: 'Phong cách thanh lịch, lịch sự và hiện đại cho quý ông'
  },
  {
    id: 'cat-3',
    title: 'Áo Sơ Mi',
    slug: 'ao-so-mi',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
    itemCount: 35,
    description: 'Thiết kế phom dáng chuẩn, không nhăn, chống nhăn tự nhiên'
  },
  {
    id: 'cat-4',
    title: 'Áo Hoodie',
    slug: 'ao-hoodie',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    itemCount: 19,
    description: 'Ấm áp, năng động với vải nỉ chân cua cao cấp'
  },
  {
    id: 'cat-5',
    title: 'Áo Khoác',
    slug: 'ao-khoac',
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop',
    itemCount: 24,
    description: 'Chống nước nhẹ, cản gió thời thượng phong cách minimalist'
  },
  {
    id: 'cat-6',
    title: 'Áo Sweater',
    slug: 'ao-sweater',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop',
    itemCount: 16,
    description: 'Thiết kế len dệt kim mềm mịn, tôn dáng người mặc'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Áo Thun Basic Heavyweight Cotton',
    category: 'Áo Thun',
    categorySlug: 'ao-thun',
    price: 299000,
    originalPrice: 420000,
    rating: 4.9,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
    isNew: true,
    isSale: true,
    discountPercent: 28,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Đen Trắng', hex: '#111827' },
      { name: 'Trắng Tinh', hex: '#FFFFFF' },
      { name: 'Xám Xi Măng', hex: '#9CA3AF' }
    ],
    description: 'Áo thun phom Oversized hiện đại, được dệt từ 100% sợi Cotton Compact 250gsm dầy dặn, không xù lông và cực kỳ bền màu sau nhiều lần giặt.',
    fabricInfo: '100% Cotton 250gsm cao cấp'
  },
  {
    id: 'prod-2',
    name: 'Áo Polo Pique Luxury Classic Fit',
    category: 'Áo Polo',
    categorySlug: 'ao-polo',
    price: 399000,
    originalPrice: 550000,
    rating: 5.0,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1625910513413-7fc21e3446ed?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop',
    isNew: true,
    isSale: true,
    discountPercent: 27,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Xanh Navy', hex: '#1E3A8A' },
      { name: 'Trắng Kem', hex: '#F5F5F4' },
      { name: 'Đen Tuyển', hex: '#111827' }
    ],
    description: 'Áo Polo cổ bo thun tinh tế, chất liệu vải cá sấu Cotton co giãn 4 chiều thấm hút mồ hôi tối đa, lịch lãm khi đi làm lẫn dạo phố.',
    fabricInfo: '95% Cotton Pique, 5% Spandex'
  },
  {
    id: 'prod-3',
    name: 'Áo Sơ Mi Oxford Cotton Regular Fit',
    category: 'Áo Sơ Mi',
    categorySlug: 'ao-so-mi',
    price: 450000,
    originalPrice: 600000,
    rating: 4.8,
    reviewCount: 76,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    isNew: false,
    isSale: true,
    discountPercent: 25,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Xanh Nhạt', hex: '#93C5FD' },
      { name: 'Trắng Ngà', hex: '#FAFAFA' },
      { name: 'Be Nhạt', hex: '#E5E7EB' }
    ],
    description: 'Áo sơ mi Oxford chất liệu vải dệt nổi cấu trúc rõ nét, phom ôm dáng đứng form, mang lại nét cuốn hút và tối giản đỉnh cao.',
    fabricInfo: 'Vải Oxford Cotton cao cấp chống nhăn'
  },
  {
    id: 'prod-4',
    name: 'Áo Hoodie Streetwear Minimalist Fleece',
    category: 'Áo Hoodie',
    categorySlug: 'ao-hoodie',
    price: 590000,
    originalPrice: 790000,
    rating: 4.9,
    reviewCount: 152,
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=800&auto=format&fit=crop',
    isNew: true,
    isSale: true,
    discountPercent: 25,
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Be Cát', hex: '#D6C7B2' },
      { name: 'Đen Nhám', hex: '#1F2937' },
      { name: 'Màu Cam Đất', hex: '#EA580C' }
    ],
    description: 'Hoodie phom rộng sành điệu, có nón 2 lớp giữ phom phồng đẹp mắt, lót nỉ bông mịn giữ ấm hoàn hảo cho những ngày se lạnh.',
    fabricInfo: 'Nỉ Cotton Chân Cua 380gsm'
  },
  {
    id: 'prod-5',
    name: 'Áo Khoác Bomber Minimalist Water-Resistant',
    category: 'Áo Khoác',
    categorySlug: 'ao-khoac',
    price: 699000,
    originalPrice: 950000,
    rating: 5.0,
    reviewCount: 68,
    image: 'https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
    isNew: true,
    isSale: true,
    discountPercent: 26,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Xanh Rêu', hex: '#365314' },
      { name: 'Đen Mờ', hex: '#111827' }
    ],
    description: 'Áo khoác Bomber hai lớp trượt nước nhẹ, khóa kéo mạ titan sáng bóng, thiết kế đa năng vừa phong cách vừa tiện dụng.',
    fabricInfo: 'Vải Polyester trượt nước cao cấp & Lót Lụa'
  },
  {
    id: 'prod-6',
    name: 'Áo Sweater Soft Knit Premium',
    category: 'Áo Sweater',
    categorySlug: 'ao-sweater',
    price: 480000,
    originalPrice: 650000,
    rating: 4.8,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop',
    isNew: false,
    isSale: true,
    discountPercent: 26,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Xám Ghi', hex: '#6B7280' },
      { name: 'Trắng Sữa', hex: '#F3F4F6' },
      { name: 'Xanh Đen', hex: '#1E293B' }
    ],
    description: 'Sweater dệt kim sợi tự nhiên siêu mịn, không gây ngứa ngáy, bo gấu chắc chắn giữ form chuẩn qua năm tháng.',
    fabricInfo: '70% Wool Cotton, 30% Acrylic'
  },
  {
    id: 'prod-7',
    name: 'Áo Sơ Mi Linen Cổ Tàu Thoáng Khí',
    category: 'Áo Sơ Mi',
    categorySlug: 'ao-so-mi',
    price: 499000,
    originalPrice: 680000,
    rating: 4.9,
    reviewCount: 110,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
    isNew: true,
    isSale: true,
    discountPercent: 26,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Trắng Tinh', hex: '#FFFFFF' },
      { name: 'Vàng Cát', hex: '#EAB308' },
      { name: 'Xanh Mint', hex: '#A7F3D0' }
    ],
    description: 'Áo sơ mi linen cổ trụ hiện đại, mang lại cảm giác phóng khoáng, mát mẻ tối đa cho thời tiết mùa hè nhiệt đới.',
    fabricInfo: '100% Linen tự nhiên cao cấp'
  },
  {
    id: 'prod-8',
    name: 'Áo Thun Graphic Vintage Modern Art',
    category: 'Áo Thun',
    categorySlug: 'ao-thun',
    price: 320000,
    originalPrice: 450000,
    rating: 4.9,
    reviewCount: 140,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
    isNew: true,
    isSale: true,
    discountPercent: 28,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Đen Than', hex: '#111827' },
      { name: 'Trắng', hex: '#FFFFFF' },
      { name: 'Cam Đất', hex: '#C2410C' }
    ],
    description: 'Áo thun in họa tiết nghệ thuật tối giản kỹ thuật in lụa nổi 3D, mực in bền lâu không bong tróc.',
    fabricInfo: '100% Premium Comb Cotton 230gsm'
  }
];

export const WHY_CHOOSE_US: FeaturePoint[] = [
  {
    id: 'why-1',
    iconName: 'ShieldCheck',
    title: 'Chất Liệu Cao Cấp',
    description: '100% vải hữu cơ tự nhiên, thoáng mát, bền màu và êm ái với làn da.'
  },
  {
    id: 'why-2',
    iconName: 'Sparkles',
    title: 'Thiết Kế Thời Trang',
    description: 'Cập nhật các xu hướng thiết kế tối giản, sang trọng và hiện đại nhất 2026.'
  },
  {
    id: 'why-3',
    iconName: 'Truck',
    title: 'Giao Hàng Toàn Quốc',
    description: 'Giao hàng hỏa tốc trong 2-4 ngày làm việc, đóng gói hộp quà sang trọng.'
  },
  {
    id: 'why-4',
    iconName: 'RotateCcw',
    title: 'Đổi Trả Trong 30 Ngày',
    description: 'Hỗ trợ đổi size và đổi mẫu tận nơi hoàn toàn miễn phí trong vòng 30 ngày.'
  }
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Nguyễn Văn Minh',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'Vải áo thun cực kỳ dầy dặn và mát. Giặt máy vài lần rồi mà cổ áo không hề bị nhão hay bai xù. Sẽ tiếp tục ủng hộ AURA!',
    purchaseItem: 'Áo Thun Basic Heavyweight Cotton',
    date: '15/07/2026'
  },
  {
    id: 'rev-2',
    name: 'Trần Thị Thu Thảo',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'Mua tặng bạn trai áo Polo và Hoodie, anh ấy thích lắm! Đường may sắc nét, hộp đóng gói rất chỉn chu, giao hàng nhanh thần tốc.',
    purchaseItem: 'Áo Polo Pique Luxury Classic',
    date: '02/08/2026'
  },
  {
    id: 'rev-3',
    name: 'Lê Hoàng Anh',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    comment: 'Áo sơ mi Oxford phom cực chuẩn, mặc đi làm vừa lịch sự lại vừa thoải mái. CSKH hỗ trợ tư vấn chọn size rất nhiệt tình.',
    purchaseItem: 'Áo Sơ Mi Oxford Cotton',
    date: '28/07/2026'
  }
];

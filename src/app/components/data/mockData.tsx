export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: string[];
  description: string;
  features: string[];
  specifications: Record<string, string>;
  brand: string;
  tags: string[];
  isFeatured: boolean;
  isTrending: boolean;
  isBestSeller: boolean;
  isNew: boolean;
  color?: string[];
  size?: string[];
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  helpful: number;
  verified: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  status: 'placed' | 'processing' | 'shipped' | 'out_for_delivery' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
  trackingNumber: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Address {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  avatar: string;
  createdAt: string;
  phone?: string;
  address?: Address;
}

export const CATEGORIES = [
  { id: 'electronics', name: 'Electronics', icon: '💻', count: 8, image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop&auto=format' },
  { id: 'fashion', name: 'Fashion', icon: '👗', count: 6, image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop&auto=format' },
  { id: 'home', name: 'Home & Kitchen', icon: '🏠', count: 4, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop&auto=format' },
  { id: 'sports', name: 'Sports & Fitness', icon: '🏋️', count: 3, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&auto=format' },
  { id: 'beauty', name: 'Beauty', icon: '✨', count: 3, image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop&auto=format' },
  { id: 'books', name: 'Books & Media', icon: '📚', count: 2, image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop&auto=format' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    category: 'Electronics',
    subcategory: 'Audio',
    price: 329.99,
    originalPrice: 399.99,
    discount: 18,
    rating: 4.8,
    reviewCount: 3247,
    stock: 45,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The WH-1000XM5 delivers industry-leading noise cancellation with our integrated Processor V1 and HD Noise Canceling Processor QN1. With 30-hour battery life, multipoint Bluetooth connectivity, and crystal-clear hands-free calling, these are the ultimate wireless headphones.',
    features: ['Industry-leading noise cancellation', '30-hour battery life', 'Multipoint Bluetooth', 'Speak-to-Chat technology', 'LDAC Hi-Res Audio'],
    specifications: { 'Driver': '30mm', 'Frequency': '4Hz–40,000Hz', 'Battery': '30 hours', 'Weight': '250g', 'Connectivity': 'Bluetooth 5.2' },
    brand: 'Sony',
    tags: ['wireless', 'noise-canceling', 'premium', 'audio'],
    isFeatured: true, isTrending: true, isBestSeller: true, isNew: false,
    color: ['Black', 'Silver'],
  },
  {
    id: '2',
    name: 'Apple MacBook Pro 16" M3 Pro',
    category: 'Electronics',
    subcategory: 'Laptops',
    price: 2499.00,
    originalPrice: 2499.00,
    discount: 0,
    rating: 4.9,
    reviewCount: 1892,
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1611186871525-6f6eca3b2c6c?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Supercharged by M3 Pro, the MacBook Pro 16" delivers exceptional performance for demanding workflows. With up to 22 hours battery, Liquid Retina XDR display, and advanced camera and audio systems.',
    features: ['M3 Pro chip', '36GB unified memory', '512GB SSD', 'Liquid Retina XDR display', '22-hour battery'],
    specifications: { 'Chip': 'Apple M3 Pro', 'RAM': '36GB', 'Storage': '512GB SSD', 'Display': '16.2-inch Liquid Retina XDR', 'Battery': '22 hours' },
    brand: 'Apple',
    tags: ['laptop', 'apple', 'professional', 'premium'],
    isFeatured: true, isTrending: false, isBestSeller: true, isNew: false,
    color: ['Space Black', 'Silver'],
  },
  {
    id: '3',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Electronics',
    subcategory: 'Smartphones',
    price: 1199.99,
    originalPrice: 1299.99,
    discount: 8,
    rating: 4.7,
    reviewCount: 2156,
    stock: 28,
    images: [
      'https://images.unsplash.com/photo-1601784551446-c478aba75483?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The Galaxy S24 Ultra redefines what a smartphone can do. With a 200MP camera, built-in S Pen, and Galaxy AI, experience next-level productivity and creativity.',
    features: ['200MP camera system', 'Built-in S Pen', 'Galaxy AI features', '5000mAh battery', 'Titanium frame'],
    specifications: { 'Display': '6.8-inch Dynamic AMOLED', 'Camera': '200MP main', 'Battery': '5000mAh', 'RAM': '12GB', 'Storage': '256GB' },
    brand: 'Samsung',
    tags: ['smartphone', 'android', 'flagship', '5g'],
    isFeatured: true, isTrending: true, isBestSeller: false, isNew: true,
    color: ['Titanium Black', 'Titanium Gray', 'Titanium Violet'],
  },
  {
    id: '4',
    name: 'Nike Air Max 270 React',
    category: 'Fashion',
    subcategory: 'Sneakers',
    price: 150.00,
    originalPrice: 180.00,
    discount: 17,
    rating: 4.6,
    reviewCount: 4521,
    stock: 67,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3ceb57e?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Combining the Max Air 270 unit with React foam, these shoes deliver exceptional comfort and energy return. The bold design and oversized Air unit make them a standout in any collection.',
    features: ['Max Air 270 unit', 'React foam midsole', 'Breathable mesh upper', 'Rubber outsole', 'Heel pull tab'],
    specifications: { 'Upper': 'Mesh & synthetic', 'Midsole': 'React foam + Air unit', 'Outsole': 'Rubber', 'Closure': 'Lace-up', 'Weight': '310g' },
    brand: 'Nike',
    tags: ['shoes', 'sneakers', 'running', 'lifestyle'],
    isFeatured: false, isTrending: true, isBestSeller: true, isNew: false,
    size: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    color: ['White/Black', 'Black/Red', 'Blue/White'],
  },
  {
    id: '5',
    name: 'Apple Watch Series 9 GPS 45mm',
    category: 'Electronics',
    subcategory: 'Wearables',
    price: 429.00,
    originalPrice: 429.00,
    discount: 0,
    rating: 4.8,
    reviewCount: 2891,
    stock: 34,
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Apple Watch Series 9 with the powerful S9 chip delivers new on-device capabilities with a brighter Always-On Retina display. Track your health, stay connected, and do even more with your iPhone.',
    features: ['S9 chip with Neural Engine', 'Bright Always-On Retina display', 'Double tap gesture', 'Precision Finding', 'Advanced health sensors'],
    specifications: { 'Case': '45mm Aluminum', 'Display': 'Always-On Retina', 'GPS': 'Built-in', 'Battery': '18 hours', 'Water resistance': '50m' },
    brand: 'Apple',
    tags: ['smartwatch', 'fitness', 'health', 'apple'],
    isFeatured: true, isTrending: false, isBestSeller: true, isNew: true,
    color: ['Midnight', 'Starlight', 'Product RED', 'Silver', 'Pink'],
  },
  {
    id: '6',
    name: 'Dyson V15 Detect Absolute',
    category: 'Home & Kitchen',
    subcategory: 'Cleaning',
    price: 749.99,
    originalPrice: 849.99,
    discount: 12,
    rating: 4.7,
    reviewCount: 1245,
    stock: 19,
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The most intelligent Dyson vacuum. Built-in laser detects invisible dust, and the piezo sensor scientifically proves deep floor cleaning by automatically adapting suction.',
    features: ['Built-in laser reveals hidden dust', 'Piezo sensor counts particles', 'HEPA filtration', '60-min run time', 'LCD screen'],
    specifications: { 'Suction': '230 AW', 'Battery': '60 minutes', 'Bin volume': '0.77L', 'Weight': '3.1kg', 'Filtration': 'Whole-machine HEPA' },
    brand: 'Dyson',
    tags: ['vacuum', 'cleaning', 'cordless', 'home'],
    isFeatured: false, isTrending: false, isBestSeller: true, isNew: false,
    color: ['Yellow/Nickel'],
  },
  {
    id: '7',
    name: 'Canon EOS R6 Mark II Mirrorless Camera',
    category: 'Electronics',
    subcategory: 'Cameras',
    price: 2499.00,
    originalPrice: 2699.00,
    discount: 7,
    rating: 4.9,
    reviewCount: 876,
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The EOS R6 Mark II features a 24.2MP full-frame CMOS sensor with exceptional low-light performance, advanced subject tracking AF with deep learning, and 4K 60p video capability.',
    features: ['24.2MP full-frame sensor', 'Subject Tracking AF', '4K 60p video', '40fps burst shooting', 'In-body image stabilization'],
    specifications: { 'Sensor': '24.2MP Full-Frame CMOS', 'AF': 'Dual Pixel CMOS AF II', 'Video': '4K 60p', 'ISO': '100-102400', 'Weight': '670g' },
    brand: 'Canon',
    tags: ['camera', 'mirrorless', 'photography', 'professional'],
    isFeatured: true, isTrending: false, isBestSeller: false, isNew: true,
    color: ['Black'],
  },
  {
    id: '8',
    name: 'Adidas Ultraboost 23 Running Shoes',
    category: 'Fashion',
    subcategory: 'Sneakers',
    price: 189.99,
    originalPrice: 220.00,
    discount: 14,
    rating: 4.7,
    reviewCount: 3102,
    stock: 52,
    images: [
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The Ultraboost 23 delivers incredible energy return with boost midsole, Primeknit+ upper that wraps your foot, and a supportive Linear Energy Push system for powerful push-off.',
    features: ['Boost midsole for energy return', 'Primeknit+ upper', 'Linear Energy Push system', 'Continental rubber outsole', 'TORSION SYSTEM'],
    specifications: { 'Upper': 'Primeknit+', 'Midsole': 'Boost foam', 'Outsole': 'Continental rubber', 'Drop': '10mm', 'Weight': '310g' },
    brand: 'Adidas',
    tags: ['running', 'shoes', 'performance', 'boost'],
    isFeatured: false, isTrending: true, isBestSeller: true, isNew: false,
    size: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'],
    color: ['Core Black', 'White', 'Blue/White'],
  },
  {
    id: '9',
    name: 'KitchenAid Artisan 5-Qt Stand Mixer',
    category: 'Home & Kitchen',
    subcategory: 'Appliances',
    price: 449.99,
    originalPrice: 499.99,
    discount: 10,
    rating: 4.9,
    reviewCount: 5621,
    stock: 23,
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The KitchenAid Artisan Stand Mixer is an icon. With 10 speeds, a 5-quart stainless steel bowl, and 59 available attachments, it transforms into any appliance you need.',
    features: ['10 speed settings', '5-quart capacity', '59 attachments available', 'Tilt-head design', 'Power Hub for attachments'],
    specifications: { 'Motor': '325 watts', 'Capacity': '5 quarts', 'Speeds': '10', 'Weight': '12.7kg', 'Color options': '20+' },
    brand: 'KitchenAid',
    tags: ['kitchen', 'mixer', 'baking', 'appliance'],
    isFeatured: false, isTrending: false, isBestSeller: true, isNew: false,
    color: ['Empire Red', 'Onyx Black', 'Contour Silver', 'Ice Blue', 'Pistachio'],
  },
  {
    id: '10',
    name: 'Sony PlayStation 5 Console',
    category: 'Electronics',
    subcategory: 'Gaming',
    price: 499.99,
    originalPrice: 499.99,
    discount: 0,
    rating: 4.8,
    reviewCount: 8921,
    stock: 5,
    images: [
      'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The PS5 delivers a revolutionary gaming experience. Ultra-high speed SSD, haptic feedback, and adaptive triggers create an unparalleled sense of immersion.',
    features: ['Custom AMD processor', 'Ultra HD Blu-ray player', 'Tempest 3D AudioTech', 'Haptic feedback controller', '825GB SSD'],
    specifications: { 'CPU': 'AMD Zen 2', 'GPU': 'AMD RDNA 2', 'Storage': '825GB SSD', 'RAM': '16GB GDDR6', 'Optical': 'Ultra HD Blu-ray' },
    brand: 'Sony',
    tags: ['gaming', 'console', 'ps5', 'playstation'],
    isFeatured: true, isTrending: true, isBestSeller: true, isNew: false,
    color: ['White'],
  },
  {
    id: '11',
    name: 'The North Face Thermoball Eco Jacket',
    category: 'Fashion',
    subcategory: 'Outerwear',
    price: 220.00,
    originalPrice: 260.00,
    discount: 15,
    rating: 4.6,
    reviewCount: 1823,
    stock: 41,
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e4?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Warm, packable insulation made from 100% post-consumer recycled materials. ThermoBall Eco clusters trap warm air to keep you warm even when wet.',
    features: ['ThermoBall Eco insulation', 'Water-repellent finish', 'Packable design', 'Recycled materials', 'Zip pockets'],
    specifications: { 'Material': '100% recycled polyester', 'Insulation': 'ThermoBall Eco', 'Fit': 'Standard', 'Pockets': '4', 'Water resistance': 'DWR' },
    brand: 'The North Face',
    tags: ['jacket', 'outdoor', 'winter', 'insulated'],
    isFeatured: false, isTrending: true, isBestSeller: false, isNew: false,
    size: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    color: ['Black', 'Navy', 'Red', 'Forest Green'],
  },
  {
    id: '12',
    name: 'Samsung 65" 4K Neo QLED Smart TV',
    category: 'Electronics',
    subcategory: 'TVs',
    price: 1799.99,
    originalPrice: 2199.99,
    discount: 18,
    rating: 4.7,
    reviewCount: 2341,
    stock: 7,
    images: [
      'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Experience brilliant 4K Neo QLED picture with Quantum HDR 32x, Neural Quantum Processor 4K, and Object Tracking Sound+ for cinema-quality entertainment.',
    features: ['Neo QLED 4K technology', 'Neural Quantum Processor 4K', 'Quantum HDR 32x', 'Object Tracking Sound+', 'Gaming Hub'],
    specifications: { 'Screen': '65-inch 4K Neo QLED', 'Refresh rate': '120Hz', 'HDR': 'Quantum HDR 32x', 'Audio': '60W', 'Smart': 'Tizen OS' },
    brand: 'Samsung',
    tags: ['tv', '4k', 'qled', 'smart-tv'],
    isFeatured: false, isTrending: false, isBestSeller: false, isNew: false,
    color: ['Black'],
  },
  {
    id: '13',
    name: 'Vitamix 5200 Professional Blender',
    category: 'Home & Kitchen',
    subcategory: 'Appliances',
    price: 549.95,
    originalPrice: 649.95,
    discount: 15,
    rating: 4.8,
    reviewCount: 7823,
    stock: 31,
    images: [
      'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Professional-grade blending power. Variable speed control and pulse feature let you create everything from silky smoothies to hot soups in minutes.',
    features: ['2-Peak HP motor', '64 oz container', 'Variable speed control', 'Self-cleaning', '7-year warranty'],
    specifications: { 'Motor': '2 HP (peak)', 'Container': '64 oz', 'Speeds': 'Variable + Pulse', 'Material': 'Aircraft-grade steel blades', 'Warranty': '7 years' },
    brand: 'Vitamix',
    tags: ['blender', 'kitchen', 'smoothie', 'professional'],
    isFeatured: false, isTrending: false, isBestSeller: true, isNew: false,
    color: ['Black', 'White', 'Red'],
  },
  {
    id: '14',
    name: 'Ray-Ban Aviator Classic Sunglasses',
    category: 'Fashion',
    subcategory: 'Accessories',
    price: 163.00,
    originalPrice: 163.00,
    discount: 0,
    rating: 4.7,
    reviewCount: 9234,
    stock: 88,
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'The original aviator silhouette since 1937. Crafted with a lightweight metal frame and UV400 protection lenses. A timeless icon that never goes out of style.',
    features: ['UV400 protection', 'Crystal clear lenses', 'Metal frame', '100% UV protection', 'Italian craftsmanship'],
    specifications: { 'Frame': 'Metal', 'Lens': 'Crystal glass', 'UV protection': '100% UV400', 'Frame width': '58mm', 'Origin': 'Italy' },
    brand: 'Ray-Ban',
    tags: ['sunglasses', 'aviator', 'classic', 'fashion'],
    isFeatured: false, isTrending: true, isBestSeller: true, isNew: false,
    color: ['Gold/Green', 'Gold/Brown', 'Silver/Blue', 'Black/Grey'],
  },
  {
    id: '15',
    name: 'Lululemon Align High-Rise Leggings 28"',
    category: 'Fashion',
    subcategory: 'Activewear',
    price: 98.00,
    originalPrice: 118.00,
    discount: 17,
    rating: 4.8,
    reviewCount: 12456,
    stock: 76,
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Buttery-soft Nulu fabric hugs your body with minimal coverage and maximum comfort. The Align pant is designed for yoga and feels like almost nothing.',
    features: ['Nulu fabric', 'Feels like nothing', 'High-rise waistband', 'Hidden waistband pocket', 'Four-way stretch'],
    specifications: { 'Fabric': 'Nulu (81% nylon, 19% Lycra elastane)', 'Rise': 'High-rise', 'Length': '28 inches', 'Pockets': '1 hidden', 'Care': 'Machine wash cold' },
    brand: 'Lululemon',
    tags: ['leggings', 'yoga', 'activewear', 'women'],
    isFeatured: false, isTrending: true, isBestSeller: true, isNew: false,
    size: ['XS', 'S', 'M', 'L', 'XL'],
    color: ['Black', 'Navy', 'Dark Olive', 'Bone', 'Blueberry'],
  },
  {
    id: '16',
    name: 'Le Creuset Signature Enameled Cast Iron Dutch Oven',
    category: 'Home & Kitchen',
    subcategory: 'Cookware',
    price: 379.95,
    originalPrice: 449.95,
    discount: 16,
    rating: 4.9,
    reviewCount: 4521,
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Le Creuset\'s iconic 5.5-quart round Dutch oven is crafted in France from premium enameled cast iron. Perfect for slow-cooked stews, braises, soups, and baking.',
    features: ['Enameled cast iron', '5.5-quart capacity', 'Tight-fitting lid', 'Works on all cooktops', 'Oven safe to 500°F'],
    specifications: { 'Material': 'Enameled cast iron', 'Capacity': '5.5 quarts', 'Oven safe': '500°F', 'Compatible': 'All cooktops including induction', 'Origin': 'France' },
    brand: 'Le Creuset',
    tags: ['cookware', 'cast-iron', 'dutch-oven', 'kitchen'],
    isFeatured: false, isTrending: false, isBestSeller: true, isNew: false,
    color: ['Cerise', 'Marseille', 'Sage', 'Volcanic', 'Caribbean'],
  },
  {
    id: '17',
    name: 'Bose QuietComfort 45 Wireless Headphones',
    category: 'Electronics',
    subcategory: 'Audio',
    price: 249.00,
    originalPrice: 329.00,
    discount: 24,
    rating: 4.6,
    reviewCount: 4123,
    stock: 37,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Noise cancelling headphones with Quiet and Aware modes, 24-hour battery life, and a balanced sound that is distinctly Bose. The QuietComfort difference is audible.',
    features: ['High-fidelity audio', 'Quiet and Aware modes', '24-hour battery life', 'Comfortable over-ear design', 'Bose SimpleSync technology'],
    specifications: { 'Noise canceling': 'Active (Quiet/Aware)', 'Battery': '24 hours', 'Charging': 'USB-C', 'Weight': '239g', 'Connectivity': 'Bluetooth 5.1' },
    brand: 'Bose',
    tags: ['headphones', 'wireless', 'noise-canceling', 'bose'],
    isFeatured: false, isTrending: false, isBestSeller: true, isNew: false,
    color: ['Triple Black', 'White Smoke'],
  },
  {
    id: '18',
    name: 'Instant Pot Duo Plus 9-in-1 Electric Pressure Cooker',
    category: 'Home & Kitchen',
    subcategory: 'Appliances',
    price: 99.95,
    originalPrice: 129.95,
    discount: 23,
    rating: 4.7,
    reviewCount: 18923,
    stock: 92,
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=600&h=600&fit=crop&auto=format',
    ],
    description: '9 appliances in 1: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, egg cooker, warmer, and sterilizer. The Instant Pot that does it all.',
    features: ['9-in-1 functionality', '6-quart capacity', '15 one-touch programs', 'Smart programs technology', 'Safety features'],
    specifications: { 'Functions': '9-in-1', 'Capacity': '6 quarts', 'Programs': '15 smart programs', 'Power': '1000W', 'Safety': '10 safety mechanisms' },
    brand: 'Instant Pot',
    tags: ['pressure-cooker', 'kitchen', 'cooking', 'appliance'],
    isFeatured: false, isTrending: false, isBestSeller: true, isNew: false,
    color: ['Stainless Steel'],
  },
  {
    id: '19',
    name: 'Allbirds Men\'s Tree Runners',
    category: 'Fashion',
    subcategory: 'Casual Shoes',
    price: 125.00,
    originalPrice: 125.00,
    discount: 0,
    rating: 4.5,
    reviewCount: 6782,
    stock: 54,
    images: [
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Made from sustainable eucalyptus tree fiber, the Tree Runner is naturally breathable, moisture-wicking, and odor-resistant. Light, airy, and comfortable for all-day wear.',
    features: ['Eucalyptus fiber upper', 'Natural odor resistance', 'Sugarcane-based insoles', 'Machine washable', 'Carbon neutral'],
    specifications: { 'Upper': 'TENCEL Lyocell from eucalyptus', 'Insole': 'ZQ Merino wool', 'Outsole': 'Natural rubber', 'Weight': '238g', 'Care': 'Machine washable' },
    brand: 'Allbirds',
    tags: ['sustainable', 'shoes', 'casual', 'eco-friendly'],
    isFeatured: false, isTrending: true, isBestSeller: false, isNew: false,
    size: ['US 7', 'US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
    color: ['Natural Black', 'Blizzard', 'Bay Blue'],
  },
  {
    id: '20',
    name: 'Apple AirPods Pro (2nd Generation)',
    category: 'Electronics',
    subcategory: 'Audio',
    price: 249.00,
    originalPrice: 249.00,
    discount: 0,
    rating: 4.8,
    reviewCount: 11423,
    stock: 63,
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1629367494173-c78a56567877?w=600&h=600&fit=crop&auto=format',
    ],
    description: 'Rebuilt from the ground up, AirPods Pro feature the H2 chip delivering up to 2x more Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio.',
    features: ['H2 chip', 'Up to 2x noise cancellation', 'Adaptive Transparency', 'Personalized Spatial Audio', '30-hour total battery with case'],
    specifications: { 'Chip': 'Apple H2', 'ANC': '2x improved', 'Battery': '6h ANC + 24h case', 'Resistance': 'IPX4', 'Connectivity': 'Bluetooth 5.3' },
    brand: 'Apple',
    tags: ['earbuds', 'wireless', 'apple', 'noise-canceling'],
    isFeatured: true, isTrending: true, isBestSeller: true, isNew: false,
    color: ['White'],
  },
];

export const MOCK_REVIEWS: Review[] = [
  { id: 'r1', productId: '1', userId: 'u2', userName: 'Sarah Mitchell', userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&auto=format', rating: 5, title: 'Best headphones I\'ve ever owned', body: 'The noise cancellation is absolutely incredible. I wear these on my daily commute and the outside world completely disappears. Sound quality is studio-grade. Worth every penny.', date: '2024-12-15', helpful: 234, verified: true },
  { id: 'r2', productId: '1', userId: 'u3', userName: 'James Rodriguez', userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&auto=format', rating: 5, title: 'Game changer for work from home', body: 'The multipoint connection is a lifesaver - seamlessly switches between my laptop and phone. Battery life is excellent. Comfortable for 8+ hour work days.', date: '2024-11-28', helpful: 189, verified: true },
  { id: 'r3', productId: '2', userId: 'u2', userName: 'Emma Thompson', userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&auto=format', rating: 5, title: 'The perfect professional machine', body: 'Switched from a Windows laptop and never looking back. The M3 Pro chip handles everything I throw at it - video editing, coding, design work. The display is stunning.', date: '2024-12-10', helpful: 156, verified: true },
  { id: 'r4', productId: '5', userId: 'u3', userName: 'Alex Chen', userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&auto=format', rating: 5, title: 'My favorite Apple product ever', body: 'The double tap gesture is genuinely magical. Health tracking is accurate and comprehensive. Battery easily makes it through a full day. The new Precision Finding is also super helpful.', date: '2024-12-20', helpful: 201, verified: true },
  { id: 'r5', productId: '10', userId: 'u2', userName: 'Marcus Williams', userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&auto=format', rating: 5, title: 'Next-gen gaming is real', body: 'The haptic feedback completely changes how games feel. Spider-Man: Miles Morales is jaw-dropping on PS5. The SSD load times are absurdly fast. Best gaming purchase I\'ve made.', date: '2024-11-15', helpful: 312, verified: true },
  { id: 'r6', productId: '20', userId: 'u3', userName: 'Priya Patel', userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&auto=format', rating: 5, title: 'ANC is on another level', body: 'The new noise cancellation with H2 chip is significantly better than the previous gen. Personalized Spatial Audio is a feature I didn\'t know I needed. Sound quality and comfort are superb.', date: '2024-12-28', helpful: 178, verified: true },
];

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@novacart.com',
    password: 'admin123',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&auto=format',
    createdAt: '2024-01-01',
    phone: '+1 (555) 000-0001',
    address: { name: 'Admin User', street: '1 Nova HQ', city: 'San Francisco', state: 'CA', zip: '94105', country: 'United States', phone: '+1 (555) 000-0001' },
  },
  {
    id: 'u2',
    name: 'Sarah Mitchell',
    email: 'sarah@example.com',
    password: 'sarah123',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&auto=format',
    createdAt: '2024-03-15',
    phone: '+1 (555) 234-5678',
    address: { name: 'Sarah Mitchell', street: '142 Oak Avenue', city: 'Austin', state: 'TX', zip: '78701', country: 'United States', phone: '+1 (555) 234-5678' },
  },
  {
    id: 'u3',
    name: 'James Rodriguez',
    email: 'james@example.com',
    password: 'james123',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&auto=format',
    createdAt: '2024-05-22',
    phone: '+1 (555) 345-6789',
    address: { name: 'James Rodriguez', street: '89 Pine Street', city: 'Seattle', state: 'WA', zip: '98101', country: 'United States', phone: '+1 (555) 345-6789' },
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ORD-2024-001',
    userId: 'u2',
    items: [
      { productId: '1', name: 'Sony WH-1000XM5 Wireless Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=80&h=80&fit=crop', price: 329.99, quantity: 1 },
      { productId: '5', name: 'Apple Watch Series 9 GPS 45mm', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=80&h=80&fit=crop', price: 429.00, quantity: 1 },
    ],
    subtotal: 758.99, shipping: 0, tax: 60.72, discount: 0, total: 819.71,
    status: 'delivered',
    shippingAddress: { name: 'Sarah Mitchell', street: '142 Oak Avenue', city: 'Austin', state: 'TX', zip: '78701', country: 'United States', phone: '+1 (555) 234-5678' },
    paymentMethod: 'Credit Card ending in 4242',
    createdAt: '2024-12-01T10:30:00Z',
    updatedAt: '2024-12-06T14:20:00Z',
    estimatedDelivery: '2024-12-06',
    trackingNumber: 'NV1234567890US',
  },
  {
    id: 'ORD-2024-002',
    userId: 'u2',
    items: [
      { productId: '2', name: 'Apple MacBook Pro 16" M3 Pro', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=80&h=80&fit=crop', price: 2499.00, quantity: 1 },
    ],
    subtotal: 2499.00, shipping: 0, tax: 199.92, discount: 0, total: 2698.92,
    status: 'shipped',
    shippingAddress: { name: 'Sarah Mitchell', street: '142 Oak Avenue', city: 'Austin', state: 'TX', zip: '78701', country: 'United States', phone: '+1 (555) 234-5678' },
    paymentMethod: 'Credit Card ending in 4242',
    createdAt: '2024-12-20T09:15:00Z',
    updatedAt: '2024-12-22T11:00:00Z',
    estimatedDelivery: '2024-12-28',
    trackingNumber: 'NV9876543210US',
  },
  {
    id: 'ORD-2024-003',
    userId: 'u3',
    items: [
      { productId: '4', name: 'Nike Air Max 270 React', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop', price: 150.00, quantity: 2 },
      { productId: '14', name: 'Ray-Ban Aviator Classic Sunglasses', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=80&h=80&fit=crop', price: 163.00, quantity: 1 },
    ],
    subtotal: 463.00, shipping: 9.99, tax: 37.04, discount: 25, total: 484.03,
    status: 'processing',
    shippingAddress: { name: 'James Rodriguez', street: '89 Pine Street', city: 'Seattle', state: 'WA', zip: '98101', country: 'United States', phone: '+1 (555) 345-6789' },
    paymentMethod: 'PayPal',
    createdAt: '2024-12-28T16:45:00Z',
    updatedAt: '2024-12-28T17:00:00Z',
    estimatedDelivery: '2025-01-04',
    trackingNumber: 'NV1122334455US',
  },
];

export const TESTIMONIALS = [
  { id: 1, name: 'Emma Thompson', role: 'UX Designer', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format', text: 'NovaCart has completely changed how I shop online. The curated product selection and seamless checkout experience is unmatched. Delivery was faster than expected!', rating: 5 },
  { id: 2, name: 'Marcus Williams', role: 'Software Engineer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format', text: 'The product quality is consistently excellent. I\'ve made 12 orders and every single one has been perfect. Customer service is also incredibly responsive and helpful.', rating: 5 },
  { id: 3, name: 'Priya Patel', role: 'Product Manager', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&auto=format', text: 'What sets NovaCart apart is the attention to detail. Every aspect of the shopping experience feels premium. The wishlist feature and order tracking are especially useful.', rating: 5 },
  { id: 4, name: 'Alex Chen', role: 'Creative Director', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format', text: 'I was skeptical at first, but after my first purchase I was completely sold. The product recommendations are spot-on and the UI is the most beautiful shopping experience I\'ve used.', rating: 5 },
];

export const BRANDS = [
  { name: 'Apple', logo: '🍎' },
  { name: 'Sony', logo: '📱' },
  { name: 'Samsung', logo: '📺' },
  { name: 'Nike', logo: '✓' },
  { name: 'Adidas', logo: '👟' },
  { name: 'KitchenAid', logo: '🥣' },
  { name: 'Dyson', logo: '🌀' },
  { name: 'Canon', logo: '📷' },
];

export const PROMO_CODES: Record<string, number> = {
  'NOVA20': 20,
  'WELCOME10': 10,
  'FLASH50': 50,
  'MEMBER15': 15,
};

export function seedLocalStorage() {
  if (!localStorage.getItem('nc_seeded')) {
    localStorage.setItem('nc_products', JSON.stringify(MOCK_PRODUCTS));
    localStorage.setItem('nc_users', JSON.stringify(MOCK_USERS));
    localStorage.setItem('nc_orders', JSON.stringify(MOCK_ORDERS));
    localStorage.setItem('nc_seeded', 'true');
  }
}

export function getProducts(): Product[] {
  const stored = localStorage.getItem('nc_products');
  return stored ? JSON.parse(stored) : MOCK_PRODUCTS;
}

export function getProduct(id: string): Product | undefined {
  return getProducts().find(p => p.id === id);
}

export function getOrders(userId?: string): Order[] {
  const stored = localStorage.getItem('nc_orders');
  const orders: Order[] = stored ? JSON.parse(stored) : MOCK_ORDERS;
  return userId ? orders.filter(o => o.userId === userId) : orders;
}

export function addOrder(order: Order): void {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem('nc_orders', JSON.stringify(orders));
}

export function getUsers(): User[] {
  const stored = localStorage.getItem('nc_users');
  return stored ? JSON.parse(stored) : MOCK_USERS;
}

export function findUser(email: string, password: string): User | undefined {
  return getUsers().find(u => u.email === email && u.password === password);
}

export function registerUser(user: User): void {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('nc_users', JSON.stringify(users));
}

export function updateUserInStorage(updatedUser: User): void {
  const users = getUsers().map(u => u.id === updatedUser.id ? updatedUser : u);
  localStorage.setItem('nc_users', JSON.stringify(users));
}

export function saveProduct(product: Product): void {
  const products = getProducts().map(p => p.id === product.id ? product : p);
  if (!products.find(p => p.id === product.id)) products.unshift(product);
  localStorage.setItem('nc_products', JSON.stringify(products));
}

export function deleteProduct(id: string): void {
  const products = getProducts().filter(p => p.id !== id);
  localStorage.setItem('nc_products', JSON.stringify(products));
}

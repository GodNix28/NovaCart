import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, RotateCcw, Truck, Headphones, Star, TrendingUp, Zap, Award } from 'lucide-react';
import { ProductCard } from '../ui/ProductCard';
import { QuickViewModal } from '../ui/QuickViewModal';
import { useApp } from '../context/AppContext';
import { getProducts, CATEGORIES, TESTIMONIALS, BRANDS, type Product } from '../data/mockData';

const STATS = [
  { value: '2M+', label: 'Happy Customers', icon: '😊' },
  { value: '50K+', label: 'Products', icon: '📦' },
  { value: '4.9', label: 'Avg. Rating', icon: '⭐' },
  { value: '24/7', label: 'Support', icon: '🛎️' },
];

const TRUST_FEATURES = [
  { icon: Truck, title: 'Free Shipping', description: 'On all orders over $100. Free returns too.', color: 'text-primary' },
  { icon: ShieldCheck, title: 'Secure Payment', description: 'Your payment information is always secure.', color: 'text-green-500' },
  { icon: RotateCcw, title: '30-Day Returns', description: 'Changed your mind? No problem at all.', color: 'text-amber-500' },
  { icon: Headphones, title: '24/7 Support', description: 'Our expert team is always here to help.', color: 'text-purple-500' },
];

export function LandingPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(8);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, -150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    const allProducts = getProducts();
    setProducts(allProducts);
  }, []);

  const featured = products.filter(p => p.isFeatured);
  const trending = products.filter(p => p.isTrending);
  const bestSellers = products.filter(p => p.isBestSeller);

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/30 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/25 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }} />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-white/80 text-sm font-medium mb-6"
              >
                <Sparkles size={14} className="text-yellow-400" />
                <span>2025's Most Trusted Shopping Platform</span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.05]"
              >
                Shop the
                <br />
                <span style={{ background: 'linear-gradient(135deg, #818CF8, #A78BFA, #22D3EE)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Future
                </span>
                <br />
                of Retail
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-white/70 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Discover over 50,000 premium products curated for the discerning shopper. From cutting-edge electronics to timeless fashion — experience retail reimagined.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link
                  to="/products"
                  className="group flex items-center justify-center gap-2 px-8 py-4 nova-gradient text-white font-semibold rounded-2xl shadow-2xl shadow-indigo-500/30 hover:opacity-90 hover:scale-105 transition-all text-base"
                >
                  Explore Products
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="flex items-center justify-center gap-2 px-8 py-4 glass border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all text-base"
                >
                  Our Story
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap gap-6 mt-10 justify-center lg:justify-start"
              >
                {STATS.map((stat, i) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-2xl font-black text-white">{stat.icon} {stat.value}</div>
                    <div className="text-xs text-white/60 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Floating Product Cards */}
            <div className="flex-1 relative w-full max-w-md lg:max-w-none h-[480px] hidden lg:block">
              {[
                { product: products[0], x: '0%', y: '0%', delay: 0.4, rotate: -8, scale: 0.9 },
                { product: products[2], x: '45%', y: '10%', delay: 0.5, rotate: 5, scale: 0.85 },
                { product: products[4], x: '20%', y: '55%', delay: 0.6, rotate: -4, scale: 0.88 },
              ].map(({ product, x, y, delay, rotate, scale }, i) => product && (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 60, rotate }}
                  animate={{ opacity: 1, y: 0, rotate }}
                  transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
                  style={{ left: x, top: y, scale }}
                  className="absolute glass border border-white/15 rounded-2xl p-3 shadow-2xl shadow-black/30 w-52 cursor-pointer hover:scale-100 hover:z-10 transition-all"
                  whileHover={{ scale: 1.05, rotate: 0 }}
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  <img src={product.images[0]} alt={product.name} className="w-full h-28 object-cover rounded-xl mb-3" />
                  <p className="text-white text-xs font-semibold line-clamp-1">{product.name}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-white font-bold">${product.price.toFixed(0)}</span>
                    <div className="flex items-center gap-1">
                      <Star size={10} className="text-amber-400 fill-amber-400" />
                      <span className="text-white/70 text-xs">{product.rating}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              {/* Floating decorative elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 right-8 w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/40 to-violet-500/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-2xl shadow-xl"
              >
                🛒
              </motion.div>
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-12 right-4 w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/40 to-blue-500/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-xl shadow-xl"
              >
                ⭐
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-1 h-1.5 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Trust Features */}
      <section className="py-12 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_FEATURES.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-2xl hover:bg-muted transition-colors"
              >
                <div className={`p-2.5 rounded-xl bg-muted ${feat.color}`}>
                  <feat.icon size={20} />
                </div>
                <div>
                  <p className="font-semibold text-sm">{feat.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 hidden sm:block">{feat.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Featured</span>
            </div>
            <h2 className="font-black">Editor's Picks</h2>
            <p className="text-muted-foreground mt-2 max-w-xl">Handpicked by our curation team for exceptional quality and value.</p>
          </div>
          <Link to="/products?filter=featured" className="flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
            View all <ArrowRight size={15} />
          </Link>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.slice(0, 8).map((product, i) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} index={i} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Award size={16} className="text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Categories</span>
            </div>
            <h2 className="font-black mb-3">Shop by Category</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Find exactly what you're looking for across our curated collections.</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link
                  to={`/products?category=${cat.name}`}
                  className="group block relative rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all card-hover"
                >
                  <div className="relative" style={{ paddingBottom: '100%' }}>
                    <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-white font-bold text-sm">{cat.name}</p>
                      <p className="text-white/70 text-xs">{cat.count} products</p>
                    </div>
                    <div className="absolute top-3 right-3 text-2xl">{cat.icon}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Trending Now</span>
            </div>
            <h2 className="font-black">What's Hot</h2>
            <p className="text-muted-foreground mt-2">The most-loved products this season.</p>
          </div>
          <Link to="/products?filter=trending" className="flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
            See more <ArrowRight size={15} />
          </Link>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {trending.slice(0, 4).map((product, i) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} index={i} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600" />
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)`
          }} />
          <div className="relative px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-white text-xs font-semibold mb-3">
                <Zap size={12} className="text-yellow-300" /> LIMITED TIME OFFER
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
                Flash Sale — Up to 50% Off
              </h2>
              <p className="text-white/80 text-sm">Use code <span className="font-bold bg-white/20 px-2 py-0.5 rounded">FLASH50</span> at checkout</p>
            </div>
            <Link
              to="/products"
              className="flex items-center gap-2 px-8 py-4 bg-white text-indigo-700 font-bold rounded-2xl hover:scale-105 hover:shadow-xl transition-all whitespace-nowrap shadow-lg"
            >
              Shop Now <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Award size={16} className="text-amber-500" />
                <span className="text-sm font-semibold text-amber-500 uppercase tracking-wider">Best Sellers</span>
              </div>
              <h2 className="font-black">Most Popular</h2>
              <p className="text-muted-foreground mt-2">Customer favorites with thousands of 5-star reviews.</p>
            </div>
            <Link to="/products?filter=bestseller" className="flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              View all <ArrowRight size={15} />
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {bestSellers.slice(0, 5).map((product, i) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Star size={16} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Testimonials</span>
          </div>
          <h2 className="font-black mb-3">Loved by Thousands</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Don't just take our word for it. Here's what our customers say.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-5 card-hover"
            >
              <div className="flex gap-0.5 mb-3">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brand Partners */}
      <section className="py-12 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-8">Trusted Brands We Carry</p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {BRANDS.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2 px-5 py-3 bg-muted rounded-xl hover:bg-muted/70 transition-colors cursor-pointer"
              >
                <span className="text-xl">{brand.logo}</span>
                <span className="font-bold text-sm text-muted-foreground">{brand.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendations */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-3xl p-8 nova-gradient-subtle gradient-border"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 nova-gradient rounded-xl flex items-center justify-center text-white">
                  <Sparkles size={16} />
                </div>
                <span className="text-sm font-bold text-primary uppercase tracking-wider">AI Powered</span>
              </div>
              <h3 className="font-black text-2xl mb-3">Personalized for You</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our AI analyzes millions of shopping patterns to recommend products you'll love. Sign in to unlock your personalized shopping experience.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 nova-gradient text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105 transition-all"
              >
                Get Personalized Picks <Sparkles size={15} />
              </Link>
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-2 gap-3">
                {products.slice(0, 4).map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => navigate(`/products/${p.id}`)}
                    className="bg-muted rounded-xl p-2.5 cursor-pointer hover:bg-card hover:shadow-md transition-all"
                  >
                    <img src={p.images[0]} alt={p.name} className="w-full h-20 object-cover rounded-lg mb-2" />
                    <p className="text-xs font-semibold line-clamp-1">{p.name}</p>
                    <p className="text-xs text-primary font-bold">${p.price.toFixed(2)}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}

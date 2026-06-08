import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingCart, Heart, Star, ChevronLeft, ChevronRight, Check,
  Package, RotateCcw, Shield, Share2, GitCompare, Zap, ArrowRight, Minus, Plus
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getProduct, getProducts, MOCK_REVIEWS, type Product } from '../data/mockData';
import { ProductCard } from '../ui/ProductCard';
import { QuickViewModal } from '../ui/QuickViewModal';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, addRecentlyViewed, addToCompare } = useApp();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const p = id ? getProduct(id) : null;
    setProduct(p || null);
    if (p) {
      setSelectedColor(p.color?.[0] || '');
      setSelectedSize(p.size?.[0] || '');
      addRecentlyViewed(p.id);
      const allProducts = getProducts();
      setRelated(allProducts.filter(ap => ap.category === p.category && ap.id !== p.id).slice(0, 4));
    }
    setImgIndex(0);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="font-black text-2xl mb-2">Product Not Found</h2>
          <Link to="/products" className="text-primary hover:underline">← Back to Products</Link>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === product.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const ORDER_STEPS = [
    { icon: '✓', label: 'Order Placed' },
    { icon: '📦', label: 'Processing' },
    { icon: '🚚', label: 'Shipped' },
    { icon: '🏠', label: 'Delivered' },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-primary transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div
              className="relative rounded-3xl overflow-hidden bg-muted cursor-zoom-in"
              style={{ paddingBottom: '80%' }}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={product.images[imgIndex]}
                alt={product.name}
                className={`absolute inset-0 w-full h-full object-cover transition-transform duration-300 ${isZoomed ? 'scale-150' : 'scale-100'}`}
                style={isZoomed ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
              />
              {/* Nav arrows */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setImgIndex(i => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card shadow-lg transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setImgIndex(i => (i + 1) % product.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card shadow-lg transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && <span className="px-3 py-1 nova-gradient text-white text-xs font-bold rounded-full">NEW</span>}
                {product.discount > 0 && <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">-{product.discount}%</span>}
              </div>
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className={`flex-1 rounded-xl overflow-hidden border-2 transition-all ${i === imgIndex ? 'border-primary' : 'border-border hover:border-primary/40'}`}
                    style={{ paddingBottom: '20%', position: 'relative' }}
                  >
                    <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Link to={`/products?category=${product.category}`} className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full hover:bg-primary/20 transition-colors">
                  {product.category}
                </Link>
                {product.brand && <span className="text-xs text-muted-foreground border border-border px-2 py-1 rounded-full">{product.brand}</span>}
              </div>
              <h1 className="font-black text-3xl mb-2 leading-tight">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={16} className={i <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted'} />
                  ))}
                </div>
                <span className="font-bold">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviewCount.toLocaleString()} reviews)</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${product.stock > 0 ? 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400' : 'text-red-600 bg-red-100'}`}>
                  {product.stock > 0 ? `${product.stock > 10 ? 'In Stock' : `Only ${product.stock} left!`}` : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 py-4 border-y border-border">
              <span className="text-4xl font-black">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="text-sm font-bold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                    Save ${(product.originalPrice - product.price).toFixed(2)} ({product.discount}% off)
                  </span>
                </>
              )}
            </div>

            {/* Colors */}
            {product.color && product.color.length > 0 && (
              <div>
                <p className="text-sm font-semibold mb-2">
                  Color: <span className="font-medium text-muted-foreground">{selectedColor}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.color.map(c => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                        selectedColor === c ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.size && product.size.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold">Size: <span className="font-medium text-muted-foreground">{selectedSize}</span></p>
                  <button className="text-xs text-primary hover:underline">Size Guide</button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {product.size.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`min-w-[48px] py-2 px-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                        selectedSize === s ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/50'
                      }`}
                    >
                      {s.replace('US ', '')}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & CTA */}
            <div className="space-y-3">
              <p className="text-sm font-semibold">Quantity</p>
              <div className="flex gap-3">
                <div className="flex items-center bg-muted rounded-2xl overflow-hidden">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-12 h-12 flex items-center justify-center hover:bg-card transition-colors">
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-bold">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-12 h-12 flex items-center justify-center hover:bg-card transition-colors">
                    <Plus size={16} />
                  </button>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => addToCart(product, qty, selectedColor, selectedSize)}
                  className="flex-1 flex items-center justify-center gap-2 nova-gradient text-white font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all"
                >
                  <ShoppingCart size={18} />
                  Add to Cart — ${(product.price * qty).toFixed(2)}
                </motion.button>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { addToCart(product, qty, selectedColor, selectedSize); navigate('/checkout'); }}
                  className="flex-1 py-3.5 bg-foreground text-background font-semibold rounded-2xl hover:opacity-90 transition-opacity"
                >
                  Buy Now
                </button>
                <button
                  onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id)}
                  className={`p-3.5 rounded-2xl border-2 transition-all ${inWishlist ? 'border-red-500 bg-red-50 dark:bg-red-950 text-red-500' : 'border-border hover:border-red-300 hover:text-red-500'}`}
                >
                  <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={() => addToCompare(product.id)}
                  className="p-3.5 rounded-2xl border-2 border-border hover:border-primary/50 hover:text-primary transition-all"
                >
                  <GitCompare size={18} />
                </button>
                <button
                  onClick={() => { navigator.clipboard.writeText(window.location.href); }}
                  className="p-3.5 rounded-2xl border-2 border-border hover:border-primary/50 hover:text-primary transition-all"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-3 py-4 border-t border-border">
              {[
                { icon: Package, text: 'Free shipping on $100+' },
                { icon: RotateCcw, text: '30-day free returns' },
                { icon: Shield, text: 'Secure checkout' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 text-center p-3 bg-muted rounded-xl">
                  <Icon size={16} className="text-primary" />
                  <span className="text-xs text-muted-foreground font-medium">{text}</span>
                </div>
              ))}
            </div>

            {/* Features */}
            <div>
              <p className="text-sm font-bold mb-2">Key Features</p>
              <div className="space-y-2">
                {product.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <Check size={14} className="text-green-500 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex gap-1 bg-muted p-1 rounded-2xl w-fit mb-8">
            {(['description', 'specs', 'reviews'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 rounded-xl text-sm font-semibold transition-all capitalize ${
                  activeTab === tab ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {activeTab === tab && (
                  <motion.div layoutId="tab-bg" className="absolute inset-0 bg-card rounded-xl shadow-sm" />
                )}
                <span className="relative">
                  {tab === 'reviews' ? `Reviews (${reviews.length || product.reviewCount > 100 ? '100+' : reviews.length})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'description' && (
              <motion.div key="desc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="prose prose-sm max-w-none">
                <p className="text-muted-foreground leading-relaxed text-base">{product.description}</p>
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {product.features.map((feat, i) => (
                    <div key={i} className="bg-card border border-border rounded-2xl p-4 text-center">
                      <div className="text-2xl mb-2">{'⚡🎯✨💎'[i % 4]}</div>
                      <p className="text-sm font-medium">{feat}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'specs' && (
              <motion.div key="specs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                  {Object.entries(product.specifications).map(([key, value], i) => (
                    <div key={key} className={`flex items-center gap-4 px-6 py-4 ${i % 2 === 0 ? '' : 'bg-muted/50'}`}>
                      <span className="w-40 text-sm font-semibold text-muted-foreground flex-shrink-0">{key}</span>
                      <span className="text-sm font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'reviews' && (
              <motion.div key="reviews" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                {/* Rating summary */}
                <div className="bg-card border border-border rounded-2xl p-6 mb-6 flex flex-col sm:flex-row items-center gap-8">
                  <div className="text-center">
                    <div className="text-6xl font-black gradient-text">{product.rating}</div>
                    <div className="flex gap-0.5 justify-center my-2">
                      {[1,2,3,4,5].map(i => <Star key={i} size={18} className={i <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted'} />)}
                    </div>
                    <div className="text-sm text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</div>
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    {[5,4,3,2,1].map(stars => {
                      const pct = stars === 5 ? 72 : stars === 4 ? 18 : stars === 3 ? 6 : stars === 2 ? 2 : 2;
                      return (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-xs w-3">{stars}</span>
                          <Star size={12} className="text-amber-400 fill-amber-400 flex-shrink-0" />
                          <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                            <div className="nova-gradient h-full rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-xs text-muted-foreground w-8">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  {reviews.length > 0 ? reviews.map(review => (
                    <div key={review.id} className="bg-card border border-border rounded-2xl p-5">
                      <div className="flex items-start gap-3 mb-3">
                        <img src={review.userAvatar} alt={review.userName} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm">{review.userName}</span>
                            {review.verified && (
                              <span className="text-xs text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Check size={10} /> Verified Purchase
                              </span>
                            )}
                            <span className="text-xs text-muted-foreground ml-auto">{new Date(review.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                          </div>
                          <div className="flex gap-0.5 mt-1">
                            {[1,2,3,4,5].map(i => <Star key={i} size={12} className={i <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-muted'} />)}
                          </div>
                        </div>
                      </div>
                      <p className="font-semibold text-sm mb-1">{review.title}</p>
                      <p className="text-sm text-muted-foreground">{review.body}</p>
                      <div className="flex items-center gap-3 mt-3 pt-3 border-t border-border">
                        <span className="text-xs text-muted-foreground">Helpful? ({review.helpful})</span>
                        <button className="text-xs text-primary hover:underline">Yes</button>
                        <button className="text-xs text-muted-foreground hover:underline">No</button>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-12">
                      <div className="text-5xl mb-3">💬</div>
                      <p className="text-muted-foreground">No written reviews yet. Be the first!</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-black text-2xl">You May Also Like</h3>
              <Link to={`/products?category=${product.category}`} className="flex items-center gap-2 text-sm text-primary font-semibold hover:gap-3 transition-all">
                See more <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}

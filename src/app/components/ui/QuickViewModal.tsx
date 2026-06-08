import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, Heart, Star, ChevronLeft, ChevronRight, Check, Package, RotateCcw, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../data/mockData';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  const [imgIndex, setImgIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.color?.[0] ?? '');
  const [selectedSize, setSelectedSize] = useState(product?.size?.[0] ?? '');
  const [qty, setQty] = useState(1);

  if (!product) return null;
  const inWishlist = isInWishlist(product.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={e => e.stopPropagation()}
          className="bg-card border border-border rounded-3xl shadow-2xl shadow-black/30 w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        >
          <div className="flex flex-col sm:flex-row">
            {/* Images */}
            <div className="sm:w-1/2 relative bg-muted rounded-tl-3xl rounded-tr-3xl sm:rounded-tr-none sm:rounded-bl-3xl overflow-hidden flex-shrink-0">
              <div style={{ paddingBottom: '100%' }} className="relative">
                <img
                  src={product.images[imgIndex]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setImgIndex(i => (i - 1 + product.images.length) % product.images.length)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors shadow-lg"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => setImgIndex(i => (i + 1) % product.images.length)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors shadow-lg"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
                    {product.images.map((_, i) => (
                      <button key={i} onClick={() => setImgIndex(i)} className={`w-1.5 h-1.5 rounded-full transition-all ${i === imgIndex ? 'bg-primary w-3' : 'bg-white/60'}`} />
                    ))}
                  </div>
                </>
              )}
              {product.discount > 0 && (
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  -{product.discount}%
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full inline-block mb-2">{product.category}</p>
                  <h2 className="font-bold text-lg leading-tight">{product.name}</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">{product.brand}</p>
                </div>
                <button onClick={onClose} className="p-2 rounded-xl hover:bg-muted transition-colors flex-shrink-0">
                  <X size={18} />
                </button>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={14} className={i <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted'} />
                  ))}
                </div>
                <span className="text-sm font-semibold">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviewCount.toLocaleString()} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black">${product.price.toFixed(2)}</span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                    <span className="text-sm text-green-600 dark:text-green-400 font-semibold">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{product.description}</p>

              {/* Colors */}
              {product.color && product.color.length > 0 && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Color: <span className="text-foreground normal-case font-medium">{selectedColor}</span></p>
                  <div className="flex gap-2 flex-wrap">
                    {product.color.map(c => (
                      <button
                        key={c}
                        onClick={() => setSelectedColor(c)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          selectedColor === c ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/50 text-muted-foreground'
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
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Size: <span className="text-foreground normal-case font-medium">{selectedSize}</span></p>
                  <div className="flex gap-2 flex-wrap">
                    {product.size.map(s => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`w-10 h-10 rounded-lg text-xs font-semibold border transition-all ${
                          selectedSize === s ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/50 text-muted-foreground'
                        }`}
                      >
                        {s.replace('US ', '')}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Qty + CTA */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-muted rounded-xl p-1">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-8 h-8 rounded-lg hover:bg-card flex items-center justify-center font-bold transition-colors">-</button>
                  <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-8 h-8 rounded-lg hover:bg-card flex items-center justify-center font-bold transition-colors">+</button>
                </div>
                <button
                  onClick={() => { addToCart(product, qty, selectedColor, selectedSize); onClose(); }}
                  className="flex-1 flex items-center justify-center gap-2 py-3 nova-gradient text-white font-semibold rounded-xl hover:opacity-90 hover:scale-[1.02] transition-all shadow-lg shadow-primary/25"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>
                <button
                  onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id)}
                  className={`p-3 rounded-xl border transition-all ${inWishlist ? 'border-red-500 bg-red-50 dark:bg-red-950 text-red-500' : 'border-border hover:border-red-300 hover:text-red-500'}`}
                >
                  <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Trust badges */}
              <div className="flex items-center gap-4 pt-2 border-t border-border">
                {[
                  { icon: Package, text: 'Free shipping on $100+' },
                  { icon: RotateCcw, text: '30-day returns' },
                  { icon: Shield, text: 'Secure checkout' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Icon size={12} className="text-primary flex-shrink-0" />
                    <span className="hidden sm:inline">{text}</span>
                  </div>
                ))}
              </div>

              <Link
                to={`/products/${product.id}`}
                onClick={onClose}
                className="text-sm text-primary font-semibold hover:underline text-center"
              >
                View full details →
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

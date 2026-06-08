import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Heart, ShoppingCart, Star, Eye, GitCompare, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  index?: number;
}

export function ProductCard({ product, onQuickView, index = 0 }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, addToCompare } = useApp();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const inWishlist = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.4, 0, 0.2, 1] }}
      className="group relative bg-card border border-border rounded-2xl overflow-hidden card-hover"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {product.isNew && (
          <span className="px-2.5 py-1 nova-gradient text-white text-[10px] font-bold rounded-full shadow-lg shadow-primary/30">NEW</span>
        )}
        {product.discount > 0 && (
          <span className="px-2.5 py-1 bg-red-500 text-white text-[10px] font-bold rounded-full">-{product.discount}%</span>
        )}
        {product.isBestSeller && !product.isNew && (
          <span className="px-2.5 py-1 bg-amber-500 text-white text-[10px] font-bold rounded-full">BESTSELLER</span>
        )}
        {product.stock <= 5 && (
          <span className="px-2.5 py-1 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-[10px] font-bold rounded-full border border-red-200 dark:border-red-800">
            Only {product.stock} left!
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-2 group-hover:translate-x-0">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => inWishlist ? removeFromWishlist(product.id) : addToWishlist(product.id)}
          className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors ${
            inWishlist
              ? 'bg-red-500 text-white'
              : 'bg-card/90 backdrop-blur-sm text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950'
          }`}
        >
          <Heart size={14} fill={inWishlist ? 'currentColor' : 'none'} />
        </motion.button>
        {onQuickView && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onQuickView(product)}
            className="w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
          >
            <Eye size={14} />
          </motion.button>
        )}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => addToCompare(product.id)}
          className="w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
        >
          <GitCompare size={14} />
        </motion.button>
      </div>

      {/* Image */}
      <Link to={`/products/${product.id}`} className="block relative overflow-hidden bg-muted" style={{ paddingBottom: '75%' }}>
        {!imgLoaded && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        <img
          src={product.images[imgIndex]}
          alt={product.name}
          onLoad={() => setImgLoaded(true)}
          onMouseEnter={() => product.images[1] && setImgIndex(1)}
          onMouseLeave={() => setImgIndex(0)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-1 mb-1.5">
          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{product.category}</span>
          {product.brand && <span className="text-xs text-muted-foreground">· {product.brand}</span>}
        </div>

        <Link to={`/products/${product.id}`} className="block mb-2 hover:text-primary transition-colors">
          <h3 className="font-semibold text-sm leading-tight line-clamp-2">{product.name}</h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(i => (
              <Star
                key={i}
                size={12}
                className={i <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted'}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount.toLocaleString()})</span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            {product.originalPrice > product.price && (
              <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                Save ${(product.originalPrice - product.price).toFixed(2)}
              </span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 px-3 py-2 nova-gradient text-white text-xs font-semibold rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            <ShoppingCart size={12} />
            Add to Cart
          </motion.button>
        </div>

        {/* Free Shipping */}
        {product.price >= 100 && (
          <div className="mt-2.5 flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
            <Zap size={10} />
            <span className="font-medium">Free shipping</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

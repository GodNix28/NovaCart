import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getProducts } from '../data/mockData';
import { ProductCard } from '../ui/ProductCard';

export function WishlistPage() {
  const { wishlistItems, removeFromWishlist, addToCart } = useApp();
  const allProducts = getProducts();
  const wishlistProducts = allProducts.filter(p => wishlistItems.includes(p.id));
  const suggestions = allProducts.filter(p => !wishlistItems.includes(p.id)).slice(0, 4);

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-black text-3xl flex items-center gap-3">
              <Heart className="text-red-500 fill-red-500" size={32} />
              My Wishlist
            </h1>
            <p className="text-muted-foreground mt-1">{wishlistItems.length} saved item{wishlistItems.length !== 1 ? 's' : ''}</p>
          </div>
          {wishlistProducts.length > 0 && (
            <button
              onClick={() => { wishlistProducts.forEach(p => addToCart(p)); }}
              className="flex items-center gap-2 px-5 py-3 nova-gradient text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity text-sm"
            >
              <ShoppingCart size={16} />
              Add All to Cart
            </button>
          )}
        </div>

        {wishlistProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="text-8xl mb-6">💔</div>
            <h2 className="font-black text-3xl mb-3">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">Save items you love and come back later. Browse our collection and find something you adore!</p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 nova-gradient text-white font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105 transition-all"
            >
              Explore Products <ArrowRight size={18} />
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-12">
              <AnimatePresence>
                {wishlistProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.05 }}
                    className="group relative bg-card border border-border rounded-2xl overflow-hidden card-hover"
                  >
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 shadow-lg"
                    >
                      <Trash2 size={12} />
                    </button>
                    <Link to={`/products/${product.id}`}>
                      <div style={{ paddingBottom: '75%' }} className="relative bg-muted">
                        <img src={product.images[0]} alt={product.name} className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                        {product.discount > 0 && (
                          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-{product.discount}%</span>
                        )}
                      </div>
                    </Link>
                    <div className="p-3">
                      <Link to={`/products/${product.id}`} className="font-semibold text-sm line-clamp-2 hover:text-primary transition-colors leading-tight">
                        {product.name}
                      </Link>
                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <p className="font-black text-base">${product.price.toFixed(2)}</p>
                          {product.originalPrice > product.price && (
                            <p className="text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</p>
                          )}
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="w-9 h-9 nova-gradient text-white rounded-xl flex items-center justify-center hover:opacity-90 shadow-lg shadow-primary/25 transition-opacity"
                        >
                          <ShoppingCart size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div>
                <h3 className="font-black text-2xl mb-6">You Might Also Like</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {suggestions.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

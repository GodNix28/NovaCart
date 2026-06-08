import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Tag, X, Package, RotateCcw, Shield, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function CartPage() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateCartQuantity, cartTotal, promoDiscount, appliedPromo, applyPromo, removePromo, addToWishlist, user } = useApp();
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const discount = subtotal * promoDiscount / 100;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping - discount + tax;

  const handlePromo = () => {
    if (!promoInput.trim()) return;
    const success = applyPromo(promoInput);
    if (!success) setPromoError('Invalid or expired promo code');
    else setPromoError('');
    setPromoInput('');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="font-black text-3xl mb-3">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">Looks like you haven't added anything to your cart yet. Explore our curated collection and find something you love!</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-4 nova-gradient text-white font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105 transition-all"
          >
            <ShoppingBag size={18} />
            Start Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-black text-3xl mb-2">Shopping Cart</h1>
        <p className="text-muted-foreground mb-8">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card border border-border rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex gap-4">
                    <Link to={`/products/${item.product.id}`} className="flex-shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl hover:scale-105 transition-transform"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-primary mb-1">{item.product.category}</p>
                          <Link to={`/products/${item.product.id}`} className="font-semibold text-sm sm:text-base leading-tight hover:text-primary transition-colors line-clamp-2">
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-muted-foreground mt-1">{item.product.brand}</p>
                          {(item.selectedColor || item.selectedSize) && (
                            <div className="flex gap-2 mt-1 flex-wrap">
                              {item.selectedColor && <span className="text-xs bg-muted px-2 py-0.5 rounded-full">{item.selectedColor}</span>}
                              {item.selectedSize && <span className="text-xs bg-muted px-2 py-0.5 rounded-full">{item.selectedSize}</span>}
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all flex-shrink-0"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3 flex-wrap gap-3">
                        <div className="flex items-center bg-muted rounded-xl overflow-hidden">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-card transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-9 text-center text-sm font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                            className="w-9 h-9 flex items-center justify-center hover:bg-card transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-black text-lg">${(item.product.price * item.quantity).toFixed(2)}</p>
                          <p className="text-xs text-muted-foreground">${item.product.price.toFixed(2)} each</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mt-3 pt-3 border-t border-border">
                        <button
                          onClick={() => { addToWishlist(item.product.id); removeFromCart(item.product.id); }}
                          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors font-medium"
                        >
                          <Heart size={12} /> Save for later
                        </button>
                        {item.product.originalPrice > item.product.price && (
                          <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                            You save ${((item.product.originalPrice - item.product.price) * item.quantity).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:w-80 xl:w-96 space-y-4">
            {/* Promo Code */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Tag size={16} className="text-primary" />
                <h3 className="font-bold">Promo Code</h3>
              </div>
              {appliedPromo ? (
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 dark:text-green-400 font-mono font-bold text-sm">{appliedPromo}</span>
                    <span className="text-xs text-green-600 dark:text-green-400">— {promoDiscount}% off</span>
                  </div>
                  <button onClick={removePromo} className="text-muted-foreground hover:text-destructive transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    value={promoInput}
                    onChange={e => { setPromoInput(e.target.value); setPromoError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handlePromo()}
                    placeholder="Enter code (try NOVA20)"
                    className="flex-1 px-3 py-2.5 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors font-mono"
                  />
                  <button
                    onClick={handlePromo}
                    className="px-4 py-2.5 nova-gradient text-white font-semibold rounded-xl text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>
              )}
              {promoError && <p className="text-xs text-destructive mt-2">{promoError}</p>}
              <div className="flex flex-wrap gap-2 mt-3">
                {['NOVA20', 'WELCOME10', 'FLASH50'].map(code => (
                  <button
                    key={code}
                    onClick={() => { setPromoInput(code); setPromoError(''); }}
                    className="text-xs font-mono text-primary border border-primary/20 bg-primary/5 px-2.5 py-1 rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <h3 className="font-bold mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={`font-medium ${shipping === 0 ? 'text-green-600 dark:text-green-400' : ''}`}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Discount ({appliedPromo})</span>
                    <span className="font-medium text-green-600 dark:text-green-400">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (8%)</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-black text-lg pt-3 border-t border-border">
                  <span>Total</span>
                  <span className="gradient-text">${total.toFixed(2)}</span>
                </div>
              </div>

              {subtotal < 100 && (
                <div className="bg-primary/10 rounded-xl p-3 mb-4">
                  <p className="text-xs text-primary font-medium">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping! 🚚
                  </p>
                  <div className="mt-2 bg-primary/20 rounded-full h-1.5">
                    <div className="nova-gradient h-1.5 rounded-full transition-all" style={{ width: `${Math.min(100, (subtotal / 100) * 100)}%` }} />
                  </div>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(user ? '/checkout' : '/login?redirect=checkout')}
                className="w-full flex items-center justify-center gap-2 py-4 nova-gradient text-white font-bold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </motion.button>

              <div className="flex items-center gap-3 mt-4 justify-center text-xs text-muted-foreground">
                <Shield size={12} className="text-primary" />
                <span>256-bit SSL encrypted checkout</span>
              </div>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-4 mt-3">
                {[
                  { icon: Package, text: 'Fast delivery' },
                  { icon: RotateCcw, text: 'Easy returns' },
                  { icon: Shield, text: 'Secure' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Icon size={11} className="text-primary" /> {text}
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/products"
              className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

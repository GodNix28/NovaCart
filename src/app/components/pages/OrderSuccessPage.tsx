import { useLocation, Link } from 'react-router';
import { motion } from 'motion/react';
import { Package, Check, ArrowRight, Truck, MapPin, Clock } from 'lucide-react';
import type { Order } from '../data/mockData';

const ORDER_STAGES = [
  { key: 'placed', label: 'Order Placed', icon: '📋', desc: 'Your order is confirmed' },
  { key: 'processing', label: 'Processing', icon: '⚙️', desc: 'We\'re preparing your items' },
  { key: 'shipped', label: 'Shipped', icon: '📦', desc: 'Your order is on the way' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: '🚚', desc: 'Almost there!' },
  { key: 'delivered', label: 'Delivered', icon: '🏠', desc: 'Enjoy your purchase!' },
];

export function OrderSuccessPage() {
  const { state } = useLocation();
  const order: Order | undefined = state?.order;

  const currentStageIndex = order ? ORDER_STAGES.findIndex(s => s.key === order.status) : 0;

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        {/* Success animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="flex justify-center mb-8"
        >
          <div className="relative w-28 h-28">
            <div className="absolute inset-0 nova-gradient rounded-full opacity-20 animate-ping" />
            <div className="relative w-28 h-28 nova-gradient rounded-full flex items-center justify-center shadow-2xl shadow-primary/40">
              <Check size={52} className="text-white" strokeWidth={3} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-10"
        >
          <h1 className="font-black text-4xl mb-3">Order Confirmed! 🎉</h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Thank you for your purchase! Your order has been placed successfully and will be processed shortly.
          </p>
          {order && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full font-semibold text-sm">
              <Package size={15} />
              Order ID: {order.id}
            </div>
          )}
        </motion.div>

        {/* Order Tracking */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-3xl p-6 mb-6"
          >
            <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
              <Truck size={18} className="text-primary" /> Track Your Order
            </h3>
            <div className="relative">
              {/* Progress line */}
              <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-border" />
              <div
                className="absolute left-5 top-5 w-0.5 nova-gradient transition-all duration-1000"
                style={{ height: `${(currentStageIndex / (ORDER_STAGES.length - 1)) * 100}%` }}
              />
              <div className="space-y-6">
                {ORDER_STAGES.map((stage, i) => {
                  const isComplete = i <= currentStageIndex;
                  const isCurrent = i === currentStageIndex;
                  return (
                    <motion.div
                      key={stage.key}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 transition-all ${
                        isComplete ? 'nova-gradient shadow-lg shadow-primary/30 scale-110' :
                        'bg-muted'
                      } ${isCurrent ? 'ring-4 ring-primary/20' : ''}`}>
                        {isComplete ? (i === currentStageIndex ? stage.icon : <Check size={16} className="text-white" />) : stage.icon}
                      </div>
                      <div className="flex-1 pt-1">
                        <p className={`font-semibold text-sm ${isComplete ? '' : 'text-muted-foreground'}`}>{stage.label}</p>
                        <p className={`text-xs mt-0.5 ${isComplete ? 'text-muted-foreground' : 'text-muted-foreground/60'}`}>{stage.desc}</p>
                        {isCurrent && (
                          <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-primary font-medium">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                            Current Status
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Order details */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card border border-border rounded-3xl p-6 mb-6 space-y-4"
          >
            <h3 className="font-bold">Order Details</h3>
            <div className="space-y-3">
              {order.items.map(item => (
                <div key={item.productId} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-border space-y-2">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Tax</span><span>${order.tax.toFixed(2)}</span></div>
              <div className="flex justify-between font-black text-base pt-2 border-t border-border">
                <span>Total</span><span className="gradient-text">${order.total.toFixed(2)}</span>
              </div>
            </div>
            <div className="p-4 bg-muted rounded-xl flex items-start gap-3">
              <MapPin size={16} className="text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Delivering to</p>
                <p className="text-sm font-medium">{order.shippingAddress.name}</p>
                <p className="text-xs text-muted-foreground">{order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-primary/10 rounded-xl">
              <Clock size={14} className="text-primary" />
              <span className="text-xs text-primary font-medium">
                Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </motion.div>
        )}

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Link to="/orders" className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-card border border-border font-semibold rounded-2xl hover:border-primary/40 hover:text-primary transition-all text-sm">
            <Package size={16} /> View My Orders
          </Link>
          <Link to="/products" className="flex-1 flex items-center justify-center gap-2 py-3.5 nova-gradient text-white font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity text-sm">
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

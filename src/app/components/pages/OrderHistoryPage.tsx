import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Package, ChevronDown, ChevronUp, ExternalLink, Truck, Check, Clock, X, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Order } from '../data/mockData';

const STATUS_CONFIG = {
  placed: { label: 'Order Placed', color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400', icon: Package },
  processing: { label: 'Processing', color: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400', icon: Clock },
  shipped: { label: 'Shipped', color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400', icon: Truck },
  out_for_delivery: { label: 'Out for Delivery', color: 'text-cyan-600 bg-cyan-100 dark:bg-cyan-900/30 dark:text-cyan-400', icon: Truck },
  delivered: { label: 'Delivered', color: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400', icon: Check },
  cancelled: { label: 'Cancelled', color: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400', icon: X },
};

const ORDER_STAGES = ['placed', 'processing', 'shipped', 'out_for_delivery', 'delivered'] as const;

function OrderCard({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[order.status];
  const StatusIcon = status.icon;
  const stageIndex = ORDER_STAGES.indexOf(order.status as any);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl overflow-hidden"
    >
      <div className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 nova-gradient-subtle rounded-xl flex items-center justify-center flex-shrink-0">
              <Package size={20} className="text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-sm">{order.id}</span>
                <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                  <StatusIcon size={11} />
                  {status.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-black text-xl gradient-text">${order.total.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">{order.paymentMethod}</p>
            </div>
            <button onClick={() => setExpanded(!expanded)} className="p-2 rounded-xl hover:bg-muted transition-colors">
              {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          </div>
        </div>

        {/* Progress bar for active orders */}
        {order.status !== 'cancelled' && order.status !== 'delivered' && stageIndex >= 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-1">
              {ORDER_STAGES.map((stage, i) => (
                <div key={stage} className="flex items-center flex-1">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    i <= stageIndex ? 'nova-gradient shadow-sm' : 'bg-muted'
                  }`}>
                    {i < stageIndex ? <Check size={10} className="text-white" /> :
                     i === stageIndex ? <div className="w-2 h-2 bg-white rounded-full" /> :
                     <div className="w-2 h-2 bg-muted-foreground/30 rounded-full" />}
                  </div>
                  {i < ORDER_STAGES.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-1 transition-colors ${i < stageIndex ? 'bg-primary' : 'bg-border'}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-1.5">
              {ORDER_STAGES.map((stage, i) => (
                <span key={stage} className={`text-[10px] ${i <= stageIndex ? 'text-primary font-medium' : 'text-muted-foreground'} ${i === 0 ? 'text-left' : i === ORDER_STAGES.length - 1 ? 'text-right' : 'text-center'} flex-1`}>
                  {stage.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                </span>
              ))}
            </div>
          </div>
        )}

        {order.status === 'delivered' && (
          <div className="mt-3 flex items-center gap-2 text-xs text-green-600 dark:text-green-400 font-medium">
            <Check size={12} className="flex-shrink-0" />
            Delivered on {new Date(order.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        )}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border"
          >
            <div className="p-5 space-y-5">
              {/* Items */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Items</p>
                <div className="space-y-3">
                  {order.items.map(item => (
                    <div key={item.productId} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <Link to={`/products/${item.productId}`} className="text-sm font-medium hover:text-primary transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                      </div>
                      <span className="font-semibold text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-muted rounded-xl p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span></div>
                  {order.discount > 0 && <div className="flex justify-between"><span className="text-muted-foreground">Discount</span><span className="text-green-600 dark:text-green-400">-${order.discount.toFixed(2)}</span></div>}
                  <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>${order.tax.toFixed(2)}</span></div>
                  <div className="flex justify-between font-bold pt-2 border-t border-border"><span>Total</span><span>${order.total.toFixed(2)}</span></div>
                </div>
              </div>

              {/* Shipping & Tracking */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-muted rounded-xl p-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Shipping To</p>
                  <p className="text-sm font-medium">{order.shippingAddress.name}</p>
                  <p className="text-xs text-muted-foreground">{order.shippingAddress.street}</p>
                  <p className="text-xs text-muted-foreground">{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
                </div>
                <div className="bg-muted rounded-xl p-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Tracking</p>
                  <p className="text-sm font-mono font-medium">{order.trackingNumber}</p>
                  <p className="text-xs text-muted-foreground mt-1">Est. delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 flex-wrap">
                {order.status === 'delivered' && (
                  <Link to={`/products?q=${order.items[0]?.name.split(' ')[0]}`} className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-semibold hover:bg-primary/20 transition-colors">
                    <RotateCcw size={14} /> Reorder
                  </Link>
                )}
                <Link to={`/products/${order.items[0]?.productId}`} className="flex items-center gap-2 px-4 py-2 bg-muted rounded-xl text-sm font-semibold hover:bg-muted/70 transition-colors">
                  <ExternalLink size={14} /> View Product
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function OrderHistoryPage() {
  const { orders } = useApp();
  const [filter, setFilter] = useState<string>('all');

  const filters = [
    { value: 'all', label: 'All Orders' },
    { value: 'active', label: 'Active' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  const filteredOrders = orders.filter(o => {
    if (filter === 'all') return true;
    if (filter === 'active') return !['delivered', 'cancelled'].includes(o.status);
    return o.status === filter;
  });

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-black text-3xl">My Orders</h1>
            <p className="text-muted-foreground mt-1">{orders.length} orders total</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex bg-muted p-1 rounded-xl w-fit gap-1 mb-6 flex-wrap">
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all ${filter === f.value ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {filter === f.value && (
                <motion.div layoutId="order-filter" className="absolute inset-0 bg-card rounded-lg shadow-sm" />
              )}
              <span className="relative">{f.label}</span>
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="font-bold text-xl mb-2">No orders found</h3>
            <p className="text-muted-foreground mb-6">
              {filter === 'all' ? "You haven't placed any orders yet." : `No ${filter} orders.`}
            </p>
            <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 nova-gradient text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map(order => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Package, Heart, ShoppingBag, TrendingUp, Edit2, Save, X, Camera, Clock, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getProducts, type Product } from '../data/mockData';

export function UserDashboard() {
  const { user, orders, wishlistItems, updateUser, recentlyViewed } = useApp();
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'wishlist' | 'recent'>('overview');

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    }
  });

  const totalSpend = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => !['delivered', 'cancelled'].includes(o.status)).length;

  const wishlistProducts = getProducts().filter(p => wishlistItems.includes(p.id));
  const recentProducts = getProducts().filter(p => recentlyViewed.includes(p.id)).slice(0, 6);

  const onSubmit = (data: any) => {
    updateUser(data);
    setEditMode(false);
  };

  const STATS = [
    { label: 'Total Orders', value: orders.length, icon: Package, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Total Spent', value: `$${totalSpend.toFixed(0)}`, icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'Pending Orders', value: pendingOrders, icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'Wishlist Items', value: wishlistItems.length, icon: Heart, color: 'text-red-500', bg: 'bg-red-500/10' },
  ];

  const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'profile', label: 'Profile' },
    { id: 'wishlist', label: `Wishlist (${wishlistItems.length})` },
    { id: 'recent', label: 'Recently Viewed' },
  ];

  const inputClass = "w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors disabled:opacity-60";

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative nova-gradient rounded-3xl p-6 sm:p-8 mb-8 overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `radial-gradient(circle at 80% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)`
          }} />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative group">
              <img
                src={user?.avatar || 'https://ui-avatars.com/api/?name=User&background=6366f1&color=fff&size=80'}
                alt={user?.name}
                className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white/20 shadow-2xl"
              />
              <button className="absolute inset-0 rounded-2xl bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera size={18} className="text-white" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-black text-white">{user?.name}</h1>
                {user?.role === 'admin' && (
                  <span className="px-2.5 py-0.5 bg-white/20 text-white text-xs font-bold rounded-full">Admin</span>
                )}
              </div>
              <p className="text-white/80 text-sm">{user?.email}</p>
              <p className="text-white/60 text-xs mt-1">Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'N/A'}</p>
            </div>
            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white font-semibold rounded-xl hover:bg-white/30 transition-colors text-sm whitespace-nowrap"
              >
                Admin Panel →
              </Link>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-2xl p-5 card-hover"
            >
              <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mb-3`}>
                <stat.icon size={18} className={stat.color} />
              </div>
              <p className="text-2xl font-black">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex bg-muted p-1 rounded-xl w-fit gap-1 mb-6 flex-wrap">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {activeTab === tab.id && <motion.div layoutId="dash-tab" className="absolute inset-0 bg-card rounded-lg shadow-sm" />}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Recent Orders</h3>
                <Link to="/orders" className="text-sm text-primary hover:underline font-medium">View all →</Link>
              </div>
              {orders.length === 0 ? (
                <div className="text-center py-8">
                  <ShoppingBag size={40} className="text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">No orders yet</p>
                  <Link to="/products" className="text-primary text-sm hover:underline mt-1 block">Start shopping →</Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} className="flex items-center gap-4 p-3 bg-muted rounded-xl">
                      <img src={order.items[0]?.image} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold line-clamp-1">{order.items.map(i => i.name).join(', ')}</p>
                        <p className="text-xs text-muted-foreground">{order.id} · {new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">${order.total.toFixed(2)}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          order.status === 'delivered' ? 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400' :
                          'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400'
                        }`}>
                          {order.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {recentProducts.length > 0 && (
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Recently Viewed</h3>
                  <Link to="/products" className="text-sm text-primary hover:underline font-medium">See all →</Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {recentProducts.slice(0, 3).map(p => (
                    <Link key={p.id} to={`/products/${p.id}`} className="flex items-center gap-3 p-3 bg-muted rounded-xl hover:bg-muted/70 transition-colors">
                      <img src={p.images[0]} alt={p.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold line-clamp-2 leading-tight">{p.name}</p>
                        <p className="text-xs text-primary font-bold mt-1">${p.price.toFixed(2)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Profile Information</h3>
              {editMode ? (
                <div className="flex gap-2">
                  <button onClick={() => setEditMode(false)} className="flex items-center gap-1.5 px-3 py-2 bg-muted rounded-xl text-sm font-medium hover:bg-muted/70 transition-colors">
                    <X size={14} /> Cancel
                  </button>
                </div>
              ) : (
                <button onClick={() => setEditMode(true)} className="flex items-center gap-1.5 px-3 py-2 nova-gradient text-white rounded-xl text-sm font-medium shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity">
                  <Edit2 size={14} /> Edit
                </button>
              )}
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Full Name</label>
                  <input {...register('name', { required: 'Name required' })} disabled={!editMode} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Email</label>
                  <input {...register('email')} disabled className={inputClass} />
                  <p className="text-xs text-muted-foreground mt-1">Email cannot be changed</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Phone</label>
                  <input {...register('phone')} disabled={!editMode} className={inputClass} placeholder="+1 (555) 000-0000" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Member Since</label>
                  <input value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''} disabled className={inputClass} />
                </div>
              </div>
              {editMode && (
                <div className="flex gap-3 mt-6">
                  <button type="submit" className="flex items-center gap-2 px-6 py-3 nova-gradient text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity">
                    <Save size={16} /> Save Changes
                  </button>
                  <button type="button" onClick={() => setEditMode(false)} className="px-6 py-3 bg-muted rounded-xl font-semibold text-sm hover:bg-muted/70 transition-colors">
                    Cancel
                  </button>
                </div>
              )}
            </form>
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="text-center py-20">
                <Heart size={48} className="text-muted-foreground mx-auto mb-3" />
                <h3 className="font-bold text-xl mb-2">Your wishlist is empty</h3>
                <p className="text-muted-foreground mb-6">Save items you love to your wishlist</p>
                <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 nova-gradient text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-primary/25">
                  Explore Products
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {wishlistProducts.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden card-hover"
                  >
                    <Link to={`/products/${p.id}`}>
                      <div style={{ paddingBottom: '70%' }} className="relative bg-muted">
                        <img src={p.images[0]} alt={p.name} className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                      </div>
                    </Link>
                    <div className="p-3">
                      <Link to={`/products/${p.id}`} className="font-semibold text-xs line-clamp-2 hover:text-primary transition-colors">{p.name}</Link>
                      <div className="flex items-center justify-between mt-2">
                        <p className="font-black text-sm">${p.price.toFixed(2)}</p>
                        <div className="flex items-center gap-0.5">
                          <Star size={11} className="text-amber-400 fill-amber-400" />
                          <span className="text-xs">{p.rating}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'recent' && (
          <div>
            {recentProducts.length === 0 ? (
              <div className="text-center py-20">
                <Clock size={48} className="text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No recently viewed products</p>
                <Link to="/products" className="text-primary hover:underline text-sm mt-2 block">Browse products →</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {recentProducts.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden card-hover"
                  >
                    <Link to={`/products/${p.id}`}>
                      <div style={{ paddingBottom: '70%' }} className="relative bg-muted">
                        <img src={p.images[0]} alt={p.name} className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                      </div>
                    </Link>
                    <div className="p-3">
                      <Link to={`/products/${p.id}`} className="font-semibold text-xs line-clamp-2 hover:text-primary transition-colors">{p.name}</Link>
                      <p className="font-black text-sm mt-1">${p.price.toFixed(2)}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

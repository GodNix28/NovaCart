import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  LayoutDashboard, Package, ShoppingBag, Users, TrendingUp, DollarSign,
  Eye, Edit, Trash2, Plus, Search, Filter, ArrowUpRight, MoreHorizontal,
  ShieldCheck, Star, X, Save, ChevronDown
} from 'lucide-react';
import { getProducts, getOrders, getUsers, saveProduct, deleteProduct, type Product, type Order, type User } from '../data/mockData';
import { toast } from 'sonner';

const REVENUE_DATA = [
  { month: 'Jul', revenue: 24500, orders: 89 },
  { month: 'Aug', revenue: 31200, orders: 124 },
  { month: 'Sep', revenue: 28900, orders: 108 },
  { month: 'Oct', revenue: 38400, orders: 156 },
  { month: 'Nov', revenue: 52100, orders: 210 },
  { month: 'Dec', revenue: 67800, orders: 287 },
];

const CATEGORY_DATA = [
  { name: 'Electronics', value: 45, color: '#6366F1' },
  { name: 'Fashion', value: 28, color: '#8B5CF6' },
  { name: 'Home', value: 15, color: '#06B6D4' },
  { name: 'Sports', value: 8, color: '#10B981' },
  { name: 'Other', value: 4, color: '#F59E0B' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl p-3 shadow-lg">
        <p className="text-xs font-semibold text-muted-foreground mb-1">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} className="text-sm font-bold" style={{ color: entry.color }}>
            {entry.name === 'revenue' ? `$${entry.value.toLocaleString()}` : entry.value.toLocaleString()}
            {' '}<span className="font-normal text-xs capitalize">{entry.name}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<'overview' | 'products' | 'orders' | 'users'>('overview');
  const [products, setProducts] = useState<Product[]>(() => getProducts());
  const [orders] = useState<Order[]>(() => getOrders());
  const [users] = useState<User[]>(() => getUsers());
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const activeOrders = orders.filter(o => !['delivered', 'cancelled'].includes(o.status)).length;
  const avgOrderValue = totalRevenue / (orders.length || 1);

  const STATS = [
    { label: 'Total Revenue', value: `$${totalRevenue.toFixed(0)}`, change: '+18.2%', icon: DollarSign, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Total Orders', value: orders.length, change: '+12.5%', icon: ShoppingBag, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Products Listed', value: products.length, change: '+4.1%', icon: Package, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
    { label: 'Total Customers', value: users.filter(u => u.role === 'user').length, change: '+28.3%', icon: Users, color: 'text-green-500', bg: 'bg-green-500/10' },
  ];

  const filteredProducts = useMemo(() => {
    if (!searchQuery) return products;
    const q = searchQuery.toLowerCase();
    return products.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }, [products, searchQuery]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter(o => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const handleDeleteProduct = (id: string) => {
    deleteProduct(id);
    setProducts(prev => prev.filter(p => p.id !== id));
    toast.success('Product deleted');
  };

  const handleSaveProduct = (p: Product) => {
    saveProduct(p);
    setProducts(prev => {
      const exists = prev.find(pp => pp.id === p.id);
      return exists ? prev.map(pp => pp.id === p.id ? p : pp) : [p, ...prev];
    });
    setEditingProduct(null);
    toast.success('Product saved');
  };

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package, count: products.length },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, count: orders.length },
    { id: 'users', label: 'Users', icon: Users, count: users.length },
  ];

  const STATUS_COLORS: Record<string, string> = {
    placed: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400',
    processing: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400',
    shipped: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400',
    out_for_delivery: 'text-cyan-600 bg-cyan-100 dark:bg-cyan-900/30 dark:text-cyan-400',
    delivered: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400',
    cancelled: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck size={20} className="text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Admin Panel</span>
            </div>
            <h1 className="font-black text-3xl">Dashboard</h1>
          </div>
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">← Back to Store</Link>
        </div>

        {/* Nav */}
        <div className="flex bg-muted p-1 rounded-xl gap-1 mb-8 flex-wrap">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id as any)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeSection === item.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {activeSection === item.id && <motion.div layoutId="admin-nav" className="absolute inset-0 bg-card rounded-lg shadow-sm" />}
              <span className="relative flex items-center gap-2">
                <item.icon size={15} />
                {item.label}
                {item.count !== undefined && (
                  <span className="w-5 h-5 nova-gradient text-white text-[10px] font-bold rounded-full flex items-center justify-center">{item.count > 9 ? '9+' : item.count}</span>
                )}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* OVERVIEW */}
          {activeSection === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {STATS.map((stat, i) => (
                  <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                    className="bg-card border border-border rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}>
                        <stat.icon size={18} className={stat.color} />
                      </div>
                      <span className="flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400">
                        <ArrowUpRight size={12} /> {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-black">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Charts Row 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold">Revenue & Orders</h3>
                    <span className="text-xs text-muted-foreground">Last 6 months</span>
                  </div>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} width={45} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="revenue" stroke="#6366F1" strokeWidth={2.5} fill="url(#colorRevenue)" name="revenue" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Category Pie */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-bold mb-4">Sales by Category</h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                        {CATEGORY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => `${v}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-1.5 mt-2">
                    {CATEGORY_DATA.map(item => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="text-xs flex-1">{item.name}</span>
                        <span className="text-xs font-semibold">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Monthly Orders Bar Chart */}
              <div className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">Monthly Orders</h3>
                  <span className="text-xs text-muted-foreground bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-medium">↑ 37% this month</span>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={REVENUE_DATA} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} width={30} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="orders" fill="#8B5CF6" radius={[6, 6, 0, 0]} name="orders" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Recent Orders Table */}
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="p-5 flex items-center justify-between border-b border-border">
                  <h3 className="font-bold">Recent Orders</h3>
                  <button onClick={() => setActiveSection('orders')} className="text-sm text-primary hover:underline font-medium">View all →</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        {['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date'].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order, i) => {
                        const u = users.find(u => u.id === order.userId);
                        return (
                          <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                            <td className="px-4 py-3 text-sm font-mono font-medium">{order.id}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                {u && <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />}
                                <span className="text-sm font-medium">{u?.name || 'Unknown'}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{order.items.length} items</td>
                            <td className="px-4 py-3 text-sm font-bold">${order.total.toFixed(2)}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[order.status] || ''}`}>
                                {order.status.replace(/_/g, ' ')}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* PRODUCTS */}
          {activeSection === 'products' && (
            <motion.div key="products" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-9 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm outline-none focus:border-primary/40 transition-colors"
                  />
                </div>
                <button
                  onClick={() => setEditingProduct({
                    id: `p_${Date.now()}`, name: '', category: 'Electronics', subcategory: '', price: 0, originalPrice: 0,
                    discount: 0, rating: 4.5, reviewCount: 0, stock: 10,
                    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop'],
                    description: '', features: [], specifications: {}, brand: '', tags: [],
                    isFeatured: false, isTrending: false, isBestSeller: false, isNew: true
                  })}
                  className="flex items-center gap-2 px-4 py-2.5 nova-gradient text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <Plus size={16} /> Add Product
                </button>
              </div>

              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        {['Product', 'Category', 'Price', 'Stock', 'Rating', 'Actions'].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map(product => (
                        <tr key={product.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                              <div>
                                <p className="text-sm font-semibold line-clamp-1">{product.name}</p>
                                <p className="text-xs text-muted-foreground">{product.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">{product.category}</td>
                          <td className="px-4 py-3">
                            <p className="text-sm font-bold">${product.price.toFixed(2)}</p>
                            {product.discount > 0 && <p className="text-xs text-red-500">-{product.discount}%</p>}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${product.stock > 10 ? 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400' : product.stock > 0 ? 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400' : 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400'}`}>
                              {product.stock > 0 ? `${product.stock} units` : 'Out of stock'}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              <Star size={12} className="text-amber-400 fill-amber-400" />
                              <span className="text-sm font-medium">{product.rating}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Link to={`/products/${product.id}`} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
                                <Eye size={15} />
                              </Link>
                              <button onClick={() => setEditingProduct(product)} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-primary transition-colors">
                                <Edit size={15} />
                              </button>
                              <button onClick={() => handleDeleteProduct(product.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* ORDERS */}
          {activeSection === 'orders' && (
            <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="flex gap-2 mb-6 flex-wrap">
                {['all', 'placed', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                  <button
                    key={s}
                    onClick={() => setOrderStatusFilter(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all capitalize ${
                      orderStatusFilter === s ? 'border-primary bg-primary/10 text-primary' : 'border-border hover:border-primary/40 text-muted-foreground'
                    }`}
                  >
                    {s.replace(/_/g, ' ')} {s === 'all' ? `(${orders.length})` : `(${orders.filter(o => o.status === s).length})`}
                  </button>
                ))}
              </div>
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        {['Order', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date'].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map(order => {
                        const u = users.find(u => u.id === order.userId);
                        return (
                          <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                            <td className="px-4 py-3 text-sm font-mono font-medium">{order.id}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                {u && <img src={u.avatar} alt={u.name} className="w-7 h-7 rounded-full object-cover flex-shrink-0" />}
                                <div>
                                  <p className="text-sm font-medium">{u?.name || order.shippingAddress.name}</p>
                                  <p className="text-xs text-muted-foreground">{u?.email || ''}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{order.items.length}</td>
                            <td className="px-4 py-3 text-sm font-bold">${order.total.toFixed(2)}</td>
                            <td className="px-4 py-3 text-xs text-muted-foreground line-clamp-1 max-w-28">{order.paymentMethod}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_COLORS[order.status] || ''}`}>
                                {order.status.replace(/_/g, ' ')}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* USERS */}
          {activeSection === 'users' && (
            <motion.div key="users" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        {['User', 'Email', 'Role', 'Orders', 'Joined'].map(h => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(u => {
                        const userOrders = orders.filter(o => o.userId === u.id);
                        return (
                          <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img src={u.avatar} alt={u.name} className="w-9 h-9 rounded-full object-cover flex-shrink-0 ring-2 ring-primary/20" />
                                <p className="text-sm font-semibold">{u.name}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{u.email}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${u.role === 'admin' ? 'text-primary bg-primary/10' : 'text-muted-foreground bg-muted'}`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-sm font-medium">{userOrders.length}</td>
                            <td className="px-4 py-3 text-sm text-muted-foreground">{new Date(u.createdAt).toLocaleDateString()}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Edit Product Modal */}
        <AnimatePresence>
          {editingProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingProduct(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={e => e.stopPropagation()}
                className="bg-card border border-border rounded-3xl p-6 w-full max-w-lg max-h-[85vh] overflow-y-auto shadow-2xl"
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-lg">{editingProduct.name ? 'Edit Product' : 'Add Product'}</h3>
                  <button onClick={() => setEditingProduct(null)} className="p-2 rounded-xl hover:bg-muted transition-colors">
                    <X size={18} />
                  </button>
                </div>
                <div className="space-y-4">
                  {[
                    { label: 'Product Name', key: 'name', type: 'text' },
                    { label: 'Brand', key: 'brand', type: 'text' },
                    { label: 'Price ($)', key: 'price', type: 'number' },
                    { label: 'Stock', key: 'stock', type: 'number' },
                    { label: 'Description', key: 'description', type: 'textarea' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">{field.label}</label>
                      {field.type === 'textarea' ? (
                        <textarea
                          value={String(editingProduct[field.key as keyof Product] || '')}
                          onChange={e => setEditingProduct(p => p ? ({ ...p, [field.key]: e.target.value }) : null)}
                          rows={3}
                          className="w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors resize-none"
                        />
                      ) : (
                        <input
                          type={field.type}
                          value={String(editingProduct[field.key as keyof Product] || '')}
                          onChange={e => setEditingProduct(p => p ? ({ ...p, [field.key]: field.type === 'number' ? Number(e.target.value) : e.target.value }) : null)}
                          className="w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors"
                        />
                      )}
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Category</label>
                    <select
                      value={editingProduct.category}
                      onChange={e => setEditingProduct(p => p ? ({ ...p, category: e.target.value }) : null)}
                      className="w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors"
                    >
                      {['Electronics', 'Fashion', 'Home & Kitchen', 'Sports & Fitness', 'Beauty', 'Books & Media'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {[
                      { key: 'isFeatured', label: 'Featured' },
                      { key: 'isTrending', label: 'Trending' },
                      { key: 'isBestSeller', label: 'Best Seller' },
                      { key: 'isNew', label: 'New' },
                    ].map(flag => (
                      <label key={flag.key} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(editingProduct[flag.key as keyof Product])}
                          onChange={e => setEditingProduct(p => p ? ({ ...p, [flag.key]: e.target.checked }) : null)}
                          className="accent-primary"
                        />
                        <span className="text-sm font-medium">{flag.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => handleSaveProduct(editingProduct)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 nova-gradient text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity"
                  >
                    <Save size={16} /> Save Product
                  </button>
                  <button onClick={() => setEditingProduct(null)} className="px-6 py-3 bg-muted rounded-xl font-semibold text-sm hover:bg-muted/70 transition-colors">
                    Cancel
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

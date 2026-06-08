import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import {
  type User, type Product, type Order, type Address,
  findUser, registerUser, getOrders, getUsers, addOrder, updateUserInStorage,
  seedLocalStorage, PROMO_CODES
} from '../data/mockData';

interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'promo' | 'system';
  read: boolean;
  createdAt: string;
}

interface AppContextType {
  // Auth
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  updateUser: (data: Partial<User>) => void;

  // Cart
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  promoDiscount: number;
  appliedPromo: string;
  applyPromo: (code: string) => boolean;
  removePromo: () => void;

  // Wishlist
  wishlistItems: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Recently Viewed
  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;

  // Orders
  orders: Order[];
  placeOrder: (address: Address, paymentMethod: string) => Order | null;
  refreshOrders: () => void;

  // Notifications
  notifications: Notification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Compare
  compareItems: string[];
  addToCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  seedLocalStorage();

  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('nc_session');
    return stored ? JSON.parse(stored) : null;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const stored = localStorage.getItem('nc_cart');
    return stored ? JSON.parse(stored) : [];
  });

  const [wishlistItems, setWishlistItems] = useState<string[]>(() => {
    const stored = localStorage.getItem('nc_wishlist');
    return stored ? JSON.parse(stored) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const stored = localStorage.getItem('nc_recently_viewed');
    return stored ? JSON.parse(stored) : [];
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 'n1', title: 'Welcome to NovaCart! 🎉', message: 'Use code WELCOME10 for 10% off your first order', type: 'promo', read: false, createdAt: new Date().toISOString() },
    { id: 'n2', title: 'Flash Sale Starting Soon', message: 'Up to 50% off on Electronics this weekend', type: 'promo', read: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
  ]);

  const [compareItems, setCompareItems] = useState<string[]>([]);

  useEffect(() => {
    localStorage.setItem('nc_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('nc_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  useEffect(() => {
    localStorage.setItem('nc_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    if (user) {
      const userOrders = getOrders(user.id);
      setOrders(userOrders);
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800));
    const found = findUser(email, password);
    if (found) {
      setUser(found);
      localStorage.setItem('nc_session', JSON.stringify(found));
      toast.success(`Welcome back, ${found.name.split(' ')[0]}! 👋`);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nc_session');
    toast.info('Logged out successfully');
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1000));
    const existing = getUsers().find(u => u.email === email);
    if (existing) return false;

    const newUser: User = {
      id: `u_${Date.now()}`,
      name, email, password,
      role: 'user',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff&size=60`,
      createdAt: new Date().toISOString(),
    };
    registerUser(newUser);
    setUser(newUser);
    localStorage.setItem('nc_session', JSON.stringify(newUser));
    toast.success(`Welcome to NovaCart, ${name.split(' ')[0]}! 🎉`);
    return true;
  };

  const updateUser = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem('nc_session', JSON.stringify(updated));
    updateUserInStorage(updated);
    toast.success('Profile updated successfully');
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartTotal = Math.max(0, cartSubtotal - (cartSubtotal * promoDiscount / 100));

  const addToCart = useCallback((product: Product, quantity = 1, color?: string, size?: string) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        toast.success(`Updated quantity in cart`);
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      toast.success(`${product.name.substring(0, 30)}... added to cart 🛒`);
      return [...prev, { product, quantity, selectedColor: color, selectedSize: size }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    toast.info('Item removed from cart');
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev => prev.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const applyPromo = (code: string): boolean => {
    const discount = PROMO_CODES[code.toUpperCase()];
    if (discount) {
      setAppliedPromo(code.toUpperCase());
      setPromoDiscount(discount);
      toast.success(`Promo code applied! ${discount}% off 🎉`);
      return true;
    }
    toast.error('Invalid promo code');
    return false;
  };

  const removePromo = () => {
    setAppliedPromo('');
    setPromoDiscount(0);
    toast.info('Promo code removed');
  };

  const addToWishlist = useCallback((productId: string) => {
    setWishlistItems(prev => {
      if (prev.includes(productId)) return prev;
      toast.success('Added to wishlist ❤️');
      return [...prev, productId];
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlistItems(prev => prev.filter(id => id !== productId));
    toast.info('Removed from wishlist');
  }, []);

  const isInWishlist = useCallback((productId: string) => {
    return wishlistItems.includes(productId);
  }, [wishlistItems]);

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 10);
    });
  }, []);

  const placeOrder = (address: Address, paymentMethod: string): Order | null => {
    if (!user || cartItems.length === 0) return null;

    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const shipping = subtotal >= 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const discount = subtotal * promoDiscount / 100;
    const total = subtotal + shipping + tax - discount;

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      userId: user.id,
      items: cartItems.map(item => ({
        productId: item.product.id,
        name: item.product.name,
        image: item.product.images[0],
        price: item.product.price,
        quantity: item.quantity,
      })),
      subtotal, shipping, tax, discount, total,
      status: 'placed',
      shippingAddress: address,
      paymentMethod,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      trackingNumber: `NV${Date.now().toString().slice(-10)}US`,
    };

    addOrder(newOrder);
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    removePromo();

    const newNotification: Notification = {
      id: `n_${Date.now()}`,
      title: `Order ${newOrder.id} placed! 📦`,
      message: `Your order of ${newOrder.items.length} item(s) has been confirmed`,
      type: 'order',
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [newNotification, ...prev]);

    return newOrder;
  };

  const refreshOrders = () => {
    if (user) setOrders(getOrders(user.id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addToCompare = (productId: string) => {
    setCompareItems(prev => {
      if (prev.includes(productId)) return prev;
      if (prev.length >= 3) { toast.error('You can compare up to 3 products'); return prev; }
      toast.success('Added to compare');
      return [...prev, productId];
    });
  };

  const removeFromCompare = (productId: string) => {
    setCompareItems(prev => prev.filter(id => id !== productId));
  };

  const clearCompare = () => setCompareItems([]);

  return (
    <AppContext.Provider value={{
      user, login, logout, register, updateUser,
      cartItems, cartCount, cartTotal, addToCart, removeFromCart, updateCartQuantity, clearCart,
      promoDiscount, appliedPromo, applyPromo, removePromo,
      wishlistItems, addToWishlist, removeFromWishlist, isInWishlist,
      recentlyViewed, addRecentlyViewed,
      orders, placeOrder, refreshOrders,
      notifications, unreadCount, markNotificationRead, markAllNotificationsRead,
      compareItems, addToCompare, removeFromCompare, clearCompare,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

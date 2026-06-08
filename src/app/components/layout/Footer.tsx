import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Twitter, Instagram, Youtube, Github, Send, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Subscribed! Check your inbox for a 10% discount code 🎉');
    setEmail('');
  };

  const footerLinks = {
    Shop: [
      { label: 'Electronics', href: '/products?category=Electronics' },
      { label: 'Fashion', href: '/products?category=Fashion' },
      { label: 'Home & Kitchen', href: '/products?category=Home' },
      { label: 'Sports & Fitness', href: '/products?category=Sports' },
      { label: 'New Arrivals', href: '/products?filter=new' },
      { label: 'Best Sellers', href: '/products?filter=bestseller' },
    ],
    Company: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/about#careers' },
      { label: 'Press', href: '/about#press' },
      { label: 'Blog', href: '/about#blog' },
      { label: 'Contact', href: '/contact' },
    ],
    Support: [
      { label: 'Help Center', href: '/contact' },
      { label: 'Order Tracking', href: '/orders' },
      { label: 'Returns & Exchanges', href: '/contact' },
      { label: 'Shipping Info', href: '/contact' },
      { label: 'Size Guide', href: '/products' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/' },
      { label: 'Terms of Service', href: '/' },
      { label: 'Cookie Policy', href: '/' },
      { label: 'Accessibility', href: '/' },
    ],
  };

  return (
    <footer className="bg-card border-t border-border mt-auto">
      {/* Newsletter */}
      <div className="nova-gradient py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-white font-black text-2xl mb-2">Stay in the loop 📬</h3>
              <p className="text-white/80 text-sm">Get exclusive deals, new arrivals, and style tips delivered to your inbox.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-3 bg-white/15 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder:text-white/60 outline-none focus:border-white/60 transition-colors text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-3 bg-white text-primary font-semibold rounded-xl hover:bg-white/90 hover:scale-105 transition-all text-sm whitespace-nowrap shadow-lg"
              >
                Subscribe <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-9 h-9 rounded-xl nova-gradient flex items-center justify-center shadow-lg shadow-primary/30">
                <span className="text-white font-black text-base">N</span>
              </div>
              <span className="font-black text-2xl tracking-tight">
                Nova<span className="gradient-text">Cart</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              Your premium destination for curated products. We believe shopping should be an exceptional experience from discovery to delivery.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, label: 'Twitter', color: 'hover:text-sky-400' },
                { icon: Instagram, label: 'Instagram', color: 'hover:text-pink-400' },
                { icon: Youtube, label: 'YouTube', color: 'hover:text-red-400' },
                { icon: Github, label: 'GitHub', color: 'hover:text-foreground' },
              ].map(({ icon: Icon, label, color }) => (
                <a key={label} href="#" aria-label={label} className={`p-2 rounded-lg bg-muted text-muted-foreground ${color} hover:bg-primary/10 transition-all hover:scale-110`}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <div className="mt-5 space-y-2">
              <a href="mailto:hello@novacart.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail size={14} /> hello@novacart.com
              </a>
              <a href="tel:+18005551234" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone size={14} /> +1 (800) 555-1234
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={14} /> 1 Nova Street, San Francisco, CA
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-bold text-sm mb-4 text-foreground">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link, i) => (
                  <li key={`${category}-${i}`}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 group"
                    >
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment Methods & Bottom */}
        <div className="mt-10 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2025 NovaCart, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {['Visa', 'Mastercard', 'Amex', 'PayPal', 'UPI', 'GPay'].map(method => (
              <span key={method} className="px-2.5 py-1 bg-muted rounded-md text-xs font-semibold text-muted-foreground border border-border">
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

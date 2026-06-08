import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Home, ShoppingBag, Search } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background pt-20 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="text-[160px] font-black leading-none" style={{
              background: 'linear-gradient(135deg, #6366F1, #8B5CF6, #06B6D4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              opacity: 0.15,
            }}>
              404
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-8xl">🔍</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="font-black text-4xl mb-3">Page Not Found</h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Oops! The page you're looking for seems to have wandered off. Maybe it went shopping?
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="flex items-center justify-center gap-2 px-6 py-3.5 nova-gradient text-white font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 hover:scale-105 transition-all">
              <Home size={16} /> Go Home
            </Link>
            <Link to="/products" className="flex items-center justify-center gap-2 px-6 py-3.5 bg-card border border-border font-semibold rounded-2xl hover:border-primary/40 hover:text-primary transition-all">
              <ShoppingBag size={16} /> Shop Products
            </Link>
            <Link to="/contact" className="flex items-center justify-center gap-2 px-6 py-3.5 bg-card border border-border font-semibold rounded-2xl hover:border-primary/40 hover:text-primary transition-all">
              <Search size={16} /> Get Help
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

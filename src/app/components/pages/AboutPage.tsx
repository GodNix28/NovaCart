import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Sparkles, Users, Package, Globe, Award, ArrowRight, Heart, Zap, Shield } from 'lucide-react';

const TEAM = [
  { name: 'Alex Nova', role: 'CEO & Co-Founder', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&auto=format', bio: 'Previously at Amazon. 10+ years in e-commerce.' },
  { name: 'Priya Sharma', role: 'CTO & Co-Founder', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=120&h=120&fit=crop&auto=format', bio: 'Former Stripe engineer. Built payments at scale.' },
  { name: 'Marcus Chen', role: 'Head of Product', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&auto=format', bio: 'Product veteran from Apple and Google Shopping.' },
  { name: 'Emma Williams', role: 'Head of Design', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&auto=format', bio: 'Award-winning designer. Obsessed with UX craft.' },
];

const VALUES = [
  { icon: Heart, title: 'Customer First', desc: 'Every decision we make starts with "how does this help our customer?"', color: 'text-red-500 bg-red-500/10' },
  { icon: Shield, title: 'Trust & Safety', desc: 'We authenticate every product and protect every transaction.', color: 'text-green-500 bg-green-500/10' },
  { icon: Zap, title: 'Move Fast', desc: 'We ship fast, iterate faster, and keep improving without apology.', color: 'text-amber-500 bg-amber-500/10' },
  { icon: Globe, title: 'Think Global', desc: 'We serve customers worldwide and celebrate diversity.', color: 'text-cyan-500 bg-cyan-500/10' },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-violet-600/20 rounded-full blur-[100px]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 glass border border-white/10 rounded-full text-white/80 text-sm font-medium mb-6">
              <Sparkles size={14} className="text-yellow-400" /> Our Story
            </div>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6 leading-tight">
              We're building the future of<br />
              <span style={{ background: 'linear-gradient(135deg, #818CF8, #A78BFA, #22D3EE)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                premium shopping
              </span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              NovaCart was founded in 2023 with a simple mission: make premium shopping accessible, trustworthy, and joyful for everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-y border-border">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: '2M+', label: 'Happy Customers', icon: '😊' },
              { value: '$120M+', label: 'GMV in 2024', icon: '💰' },
              { value: '50K+', label: 'Products Listed', icon: '📦' },
              { value: '98.7%', label: 'Satisfaction Rate', icon: '⭐' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-3xl mb-2">{stat.icon}</div>
                <p className="text-3xl font-black gradient-text">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Mission</span>
            </div>
            <h2 className="font-black text-3xl mb-4">Shopping should be a joy, not a chore</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We started NovaCart after years of frustrating online shopping experiences — fake products, unreliable sellers, and checkout processes that felt like they were designed to confuse you.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We built NovaCart as the antidote: a platform where every product is authentic, every interaction is delightful, and every purchase feels like it was made just for you.
            </p>
            <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 nova-gradient text-white font-semibold rounded-xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all">
              Shop Now <ArrowRight size={16} />
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="grid grid-cols-2 gap-4">
              {[
                'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=300&fit=crop&auto=format',
                'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=300&fit=crop&auto=format',
                'https://images.unsplash.com/photo-1525904097878-94fb15835963?w=300&h=300&fit=crop&auto=format',
                'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=300&h=300&fit=crop&auto=format',
              ].map((img, i) => (
                <div key={i} className={`rounded-2xl overflow-hidden ${i === 1 ? 'mt-6' : ''}`}>
                  <img src={img} alt="NovaCart" className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-black text-3xl mb-3">Our Values</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">The principles that guide every decision we make.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 card-hover"
              >
                <div className={`w-12 h-12 rounded-2xl ${value.color} flex items-center justify-center mb-4`}>
                  <value.icon size={22} />
                </div>
                <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Users size={16} className="text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">The Team</span>
          </div>
          <h2 className="font-black text-3xl mb-3">Meet the People Behind NovaCart</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">World-class talent united by a shared obsession with exceptional shopping experiences.</p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="absolute inset-0 nova-gradient rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="relative w-24 h-24 rounded-3xl object-cover ring-2 ring-primary/20 group-hover:ring-primary/50 transition-all shadow-lg"
                />
              </div>
              <h3 className="font-bold text-sm">{member.name}</h3>
              <p className="text-xs text-primary font-medium mt-0.5">{member.role}</p>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="nova-gradient rounded-3xl p-10 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `radial-gradient(circle at 30% 50%, rgba(255,255,255,0.4) 0%, transparent 50%)`
          }} />
          <div className="relative">
            <h2 className="text-4xl font-black text-white mb-4">Ready to experience NovaCart?</h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">Join over 2 million satisfied customers who trust NovaCart for their premium shopping needs.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-indigo-700 font-bold rounded-2xl hover:scale-105 transition-all shadow-lg">
                Create Account <Sparkles size={18} />
              </Link>
              <Link to="/products" className="flex items-center justify-center gap-2 px-8 py-4 glass border border-white/30 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all">
                Browse Products <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

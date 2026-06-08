import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const FAQ_ITEMS = [
  { q: 'How long does shipping take?', a: 'Standard shipping takes 3-7 business days. Express shipping is available for 1-2 business days. Free shipping on orders over $100.' },
  { q: 'What is your return policy?', a: 'We offer a 30-day hassle-free return policy. Items must be in original condition with tags attached. Return shipping is free for defective items.' },
  { q: 'How do I track my order?', a: 'Once your order ships, you\'ll receive an email with your tracking number. You can also track your order in the "My Orders" section of your account.' },
  { q: 'Are the products authentic?', a: 'Yes, 100%. We only source products directly from authorized distributors and official brand partners. Every product comes with original packaging and warranty.' },
  { q: 'Do you offer price matching?', a: 'Yes! If you find the same product cheaper at an authorized retailer within 14 days of purchase, we\'ll match or beat that price.' },
];

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    toast.success('Message sent! We\'ll respond within 24 hours 🎉');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  const CONTACT_CARDS = [
    { icon: Mail, title: 'Email Us', desc: 'For general inquiries and support', value: 'hello@novacart.com', color: 'text-primary bg-primary/10', action: 'Send email' },
    { icon: Phone, title: 'Call Us', desc: 'Mon–Fri, 9am–6pm EST', value: '+1 (800) 555-1234', color: 'text-green-500 bg-green-500/10', action: 'Call now' },
    { icon: MapPin, title: 'Visit Us', desc: 'Our headquarters', value: '1 Nova Street, San Francisco, CA 94105', color: 'text-amber-500 bg-amber-500/10', action: 'Get directions' },
    { icon: Clock, title: 'Live Chat', desc: 'Available 24/7', value: 'Average response: under 2 min', color: 'text-cyan-500 bg-cyan-500/10', action: 'Start chat' },
  ];

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Hero */}
      <section className="py-16 nova-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)`
        }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white/90 text-sm font-medium mb-4">
              <MessageCircle size={14} /> We're here to help
            </div>
            <h1 className="text-5xl font-black text-white mb-4">Get in Touch</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Have a question or need help? Our friendly support team is ready to assist you around the clock.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-8 relative z-10">
          {CONTACT_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-5 shadow-lg hover:shadow-xl transition-shadow card-hover"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${card.color}`}>
                <card.icon size={18} />
              </div>
              <h3 className="font-bold text-sm mb-1">{card.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{card.desc}</p>
              <p className="text-xs font-medium text-foreground">{card.value}</p>
              <button className="mt-3 text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                {card.action} <ArrowRight size={11} />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Form + FAQ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-black text-2xl mb-2">Send a Message</h2>
            <p className="text-muted-foreground text-sm mb-6">We typically respond within 2-4 hours during business hours.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Name *</label>
                  <input
                    value={formData.name}
                    onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Email *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Subject</label>
                <select
                  value={formData.subject}
                  onChange={e => setFormData(f => ({ ...f, subject: e.target.value }))}
                  className="w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors"
                >
                  <option value="">Select a topic</option>
                  <option value="order">Order Issue</option>
                  <option value="return">Return/Exchange</option>
                  <option value="product">Product Question</option>
                  <option value="shipping">Shipping</option>
                  <option value="account">Account Help</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Message *</label>
                <textarea
                  value={formData.message}
                  onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  className="w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors resize-none"
                  required
                />
              </div>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-4 nova-gradient text-white font-semibold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all disabled:opacity-70"
              >
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* FAQ */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-black text-2xl mb-2">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-sm mb-6">Quick answers to common questions.</p>
            <div className="space-y-3">
              {FAQ_ITEMS.map((item, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-semibold text-sm pr-4">{item.q}</span>
                    <span className={`text-muted-foreground flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      className="px-4 pb-4"
                    >
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

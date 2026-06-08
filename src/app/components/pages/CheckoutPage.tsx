import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { CreditCard, MapPin, Package, Check, ChevronRight, Lock, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';

type Step = 'shipping' | 'payment' | 'review';

const PAYMENT_METHODS = [
  { id: 'credit_card', label: 'Credit Card', icon: '💳' },
  { id: 'debit_card', label: 'Debit Card', icon: '🏧' },
  { id: 'upi', label: 'UPI', icon: '📱' },
  { id: 'net_banking', label: 'Net Banking', icon: '🏦' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
];

interface ShippingForm {
  name: string; email: string; phone: string;
  street: string; city: string; state: string; zip: string; country: string;
}

interface PaymentForm {
  cardNumber: string; cardName: string; expiry: string; cvv: string;
  upiId: string; bankName: string;
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, placeOrder, promoDiscount, user } = useApp();
  const [step, setStep] = useState<Step>('shipping');
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [shippingData, setShippingData] = useState<ShippingForm | null>(null);
  const [loading, setLoading] = useState(false);

  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 100 ? 0 : 9.99;
  const discount = subtotal * promoDiscount / 100;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping - discount + tax;

  const { register: regShipping, handleSubmit: handleShipping, formState: { errors: shErrors } } = useForm<ShippingForm>({
    defaultValues: {
      name: user?.address?.name || user?.name || '',
      email: user?.email || '',
      phone: user?.address?.phone || user?.phone || '',
      street: user?.address?.street || '',
      city: user?.address?.city || '',
      state: user?.address?.state || '',
      zip: user?.address?.zip || '',
      country: user?.address?.country || 'United States',
    }
  });

  const { register: regPayment, handleSubmit: handlePayment, formState: { errors: payErrors } } = useForm<PaymentForm>({
    defaultValues: { cardNumber: '', cardName: '', expiry: '', cvv: '', upiId: '', bankName: '' }
  });

  const onShippingSubmit = (data: ShippingForm) => {
    setShippingData(data);
    setStep('payment');
  };

  const onPaymentSubmit = () => {
    setStep('review');
  };

  const handlePlaceOrder = async () => {
    if (!shippingData) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));

    const order = placeOrder(
      {
        name: shippingData.name,
        street: shippingData.street,
        city: shippingData.city,
        state: shippingData.state,
        zip: shippingData.zip,
        country: shippingData.country,
        phone: shippingData.phone,
      },
      PAYMENT_METHODS.find(m => m.id === paymentMethod)?.label || paymentMethod
    );

    setLoading(false);
    if (order) navigate('/order-success', { state: { order } });
  };

  const STEPS = [
    { id: 'shipping', label: 'Shipping', icon: MapPin },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'review', label: 'Review', icon: Package },
  ];

  const stepIndex = STEPS.findIndex(s => s.id === step);

  const inputClass = "w-full px-4 py-3 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors";
  const labelClass = "block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5";
  const errorClass = "text-xs text-destructive mt-1";

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-black text-3xl mb-8">Checkout</h1>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                  i < stepIndex ? 'nova-gradient text-white shadow-lg shadow-primary/25' :
                  i === stepIndex ? 'nova-gradient text-white shadow-lg shadow-primary/25 ring-4 ring-primary/20' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {i < stepIndex ? <Check size={16} /> : <s.icon size={16} />}
                </div>
                <span className={`text-xs font-semibold mt-1.5 ${i <= stepIndex ? 'text-foreground' : 'text-muted-foreground'}`}>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-16 sm:w-24 h-0.5 mx-2 mb-4 transition-colors ${i < stepIndex ? 'bg-primary' : 'bg-border'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 'shipping' && (
                <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="bg-card border border-border rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 nova-gradient rounded-xl flex items-center justify-center"><MapPin size={16} className="text-white" /></div>
                      <h2 className="font-bold text-lg">Shipping Address</h2>
                    </div>
                    <form onSubmit={handleShipping(onShippingSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className={labelClass}>Full Name *</label>
                          <input {...regShipping('name', { required: 'Name is required' })} className={inputClass} placeholder="John Doe" />
                          {shErrors.name && <p className={errorClass}>{shErrors.name.message}</p>}
                        </div>
                        <div>
                          <label className={labelClass}>Email *</label>
                          <input type="email" {...regShipping('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Valid email required' } })} className={inputClass} placeholder="john@example.com" />
                          {shErrors.email && <p className={errorClass}>{shErrors.email.message}</p>}
                        </div>
                        <div>
                          <label className={labelClass}>Phone *</label>
                          <input type="tel" {...regShipping('phone', { required: 'Phone is required' })} className={inputClass} placeholder="+1 (555) 000-0000" />
                          {shErrors.phone && <p className={errorClass}>{shErrors.phone.message}</p>}
                        </div>
                        <div>
                          <label className={labelClass}>Country *</label>
                          <input {...regShipping('country', { required: 'Country is required' })} className={inputClass} placeholder="United States" />
                          {shErrors.country && <p className={errorClass}>{shErrors.country.message}</p>}
                        </div>
                        <div className="sm:col-span-2">
                          <label className={labelClass}>Street Address *</label>
                          <input {...regShipping('street', { required: 'Address is required' })} className={inputClass} placeholder="123 Main Street, Apt 4B" />
                          {shErrors.street && <p className={errorClass}>{shErrors.street.message}</p>}
                        </div>
                        <div>
                          <label className={labelClass}>City *</label>
                          <input {...regShipping('city', { required: 'City is required' })} className={inputClass} placeholder="San Francisco" />
                          {shErrors.city && <p className={errorClass}>{shErrors.city.message}</p>}
                        </div>
                        <div>
                          <label className={labelClass}>State *</label>
                          <input {...regShipping('state', { required: 'State is required' })} className={inputClass} placeholder="CA" />
                          {shErrors.state && <p className={errorClass}>{shErrors.state.message}</p>}
                        </div>
                        <div>
                          <label className={labelClass}>ZIP Code *</label>
                          <input {...regShipping('zip', { required: 'ZIP is required', pattern: { value: /^\d{5}(-\d{4})?$/, message: 'Valid ZIP required' } })} className={inputClass} placeholder="94102" />
                          {shErrors.zip && <p className={errorClass}>{shErrors.zip.message}</p>}
                        </div>
                      </div>
                      <button type="submit" className="w-full flex items-center justify-center gap-2 py-4 nova-gradient text-white font-bold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all mt-2">
                        Continue to Payment <ChevronRight size={18} />
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}

              {step === 'payment' && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="bg-card border border-border rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-8 h-8 nova-gradient rounded-xl flex items-center justify-center"><CreditCard size={16} className="text-white" /></div>
                      <h2 className="font-bold text-lg">Payment Method</h2>
                    </div>

                    {/* Payment method selector */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                      {PAYMENT_METHODS.map(method => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                            paymentMethod === method.id
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-border hover:border-primary/40 text-muted-foreground'
                          }`}
                        >
                          <span className="text-2xl">{method.icon}</span>
                          <span className="text-xs font-semibold">{method.label}</span>
                        </button>
                      ))}
                    </div>

                    <form onSubmit={handlePayment(onPaymentSubmit)}>
                      {(paymentMethod === 'credit_card' || paymentMethod === 'debit_card') && (
                        <div className="space-y-4">
                          <div>
                            <label className={labelClass}>Card Number *</label>
                            <input
                              {...regPayment('cardNumber', {
                                required: 'Card number required',
                                pattern: { value: /^[\d\s]{16,19}$/, message: 'Valid 16-digit card number required' }
                              })}
                              className={inputClass}
                              placeholder="1234 5678 9012 3456"
                              maxLength={19}
                              onChange={e => {
                                const v = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                                e.target.value = v;
                              }}
                            />
                            {payErrors.cardNumber && <p className={errorClass}>{payErrors.cardNumber.message}</p>}
                          </div>
                          <div>
                            <label className={labelClass}>Cardholder Name *</label>
                            <input {...regPayment('cardName', { required: 'Name required' })} className={inputClass} placeholder="John Doe" />
                            {payErrors.cardName && <p className={errorClass}>{payErrors.cardName.message}</p>}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className={labelClass}>Expiry (MM/YY) *</label>
                              <input {...regPayment('expiry', { required: 'Expiry required', pattern: { value: /^\d{2}\/\d{2}$/, message: 'Format: MM/YY' } })} className={inputClass} placeholder="12/27" maxLength={5} />
                              {payErrors.expiry && <p className={errorClass}>{payErrors.expiry.message}</p>}
                            </div>
                            <div>
                              <label className={labelClass}>CVV *</label>
                              <input type="password" {...regPayment('cvv', { required: 'CVV required', minLength: { value: 3, message: '3-4 digits' } })} className={inputClass} placeholder="•••" maxLength={4} />
                              {payErrors.cvv && <p className={errorClass}>{payErrors.cvv.message}</p>}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 p-3 bg-muted rounded-xl">
                            <Lock size={14} className="text-green-500" />
                            <span className="text-xs text-muted-foreground">Your card details are encrypted with 256-bit SSL</span>
                          </div>
                        </div>
                      )}

                      {paymentMethod === 'upi' && (
                        <div>
                          <label className={labelClass}>UPI ID *</label>
                          <input {...regPayment('upiId', { required: 'UPI ID required', pattern: { value: /^[\w.-]+@[\w]+$/, message: 'Valid UPI ID: user@bank' } })} className={inputClass} placeholder="yourname@upi" />
                          {payErrors.upiId && <p className={errorClass}>{payErrors.upiId.message}</p>}
                        </div>
                      )}

                      {paymentMethod === 'net_banking' && (
                        <div>
                          <label className={labelClass}>Select Bank *</label>
                          <select {...regPayment('bankName', { required: 'Select a bank' })} className={inputClass}>
                            <option value="">Choose your bank</option>
                            {['Chase', 'Bank of America', 'Wells Fargo', 'Citibank', 'Capital One', 'Other'].map(b => (
                              <option key={b} value={b}>{b}</option>
                            ))}
                          </select>
                          {payErrors.bankName && <p className={errorClass}>{payErrors.bankName.message}</p>}
                        </div>
                      )}

                      {paymentMethod === 'cod' && (
                        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
                          <p className="text-sm text-amber-700 dark:text-amber-400 font-medium">💵 Pay with cash when your order arrives. No upfront payment needed.</p>
                        </div>
                      )}

                      <div className="flex gap-3 mt-6">
                        <button type="button" onClick={() => setStep('shipping')} className="flex items-center gap-2 px-6 py-3 bg-muted rounded-xl font-semibold text-sm hover:bg-muted/70 transition-colors">
                          <ArrowLeft size={16} /> Back
                        </button>
                        <button type="submit" className="flex-1 flex items-center justify-center gap-2 py-3 nova-gradient text-white font-bold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all">
                          Review Order <ChevronRight size={18} />
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}

              {step === 'review' && (
                <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 nova-gradient rounded-xl flex items-center justify-center"><Package size={16} className="text-white" /></div>
                      <h2 className="font-bold text-lg">Order Review</h2>
                    </div>

                    {/* Shipping summary */}
                    <div className="p-4 bg-muted rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-muted-foreground">Shipping To</span>
                        <button onClick={() => setStep('shipping')} className="text-xs text-primary hover:underline">Edit</button>
                      </div>
                      <p className="font-semibold text-sm">{shippingData?.name}</p>
                      <p className="text-sm text-muted-foreground">{shippingData?.street}, {shippingData?.city}, {shippingData?.state} {shippingData?.zip}</p>
                      <p className="text-sm text-muted-foreground">{shippingData?.phone}</p>
                    </div>

                    {/* Payment summary */}
                    <div className="p-4 bg-muted rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-muted-foreground">Payment</span>
                        <button onClick={() => setStep('payment')} className="text-xs text-primary hover:underline">Edit</button>
                      </div>
                      <p className="font-semibold text-sm">{PAYMENT_METHODS.find(m => m.id === paymentMethod)?.label}</p>
                    </div>

                    {/* Items */}
                    <div>
                      <p className="text-xs font-bold uppercase text-muted-foreground mb-3">Items ({cartItems.length})</p>
                      <div className="space-y-3">
                        {cartItems.map(item => (
                          <div key={item.product.id} className="flex items-center gap-3">
                            <img src={item.product.images[0]} alt={item.product.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                              <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <span className="font-bold text-sm">${(item.product.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button onClick={() => setStep('payment')} className="flex items-center gap-2 px-6 py-3 bg-muted rounded-xl font-semibold text-sm hover:bg-muted/70 transition-colors">
                        <ArrowLeft size={16} /> Back
                      </button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        className="flex-1 flex items-center justify-center gap-2 py-3 nova-gradient text-white font-bold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all disabled:opacity-70"
                      >
                        {loading ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Lock size={16} />
                            Place Order — ${total.toFixed(2)}
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <div className="bg-card border border-border rounded-2xl p-5 sticky top-24">
              <h3 className="font-bold mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-52 overflow-y-auto">
                {cartItems.map(item => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">×{item.quantity}</p>
                    </div>
                    <span className="text-xs font-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span className={shipping === 0 ? 'text-green-600 dark:text-green-400' : ''}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
                {discount > 0 && <div className="flex justify-between text-sm"><span className="text-muted-foreground">Discount</span><span className="text-green-600 dark:text-green-400">-${discount.toFixed(2)}</span></div>}
                <div className="flex justify-between text-sm"><span className="text-muted-foreground">Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                <div className="flex justify-between font-black text-lg pt-2 border-t border-border">
                  <span>Total</span><span className="gradient-text">${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                <Lock size={11} className="text-green-500" />
                <span>Secured by 256-bit encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

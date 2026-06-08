import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Sparkles, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface LoginForm { email: string; password: string; }
interface RegisterForm { name: string; email: string; password: string; confirmPassword: string; }

export function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '';
  const { login } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    setError('');
    const success = await login(data.email, data.password);
    setLoading(false);
    if (success) navigate(redirect ? `/${redirect}` : '/');
    else setError('Invalid email or password. Try: admin@novacart.com / admin123');
  };

  const inputClass = "w-full pl-10 pr-4 py-3.5 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/50 transition-colors";

  return (
    <div className="min-h-screen bg-background pt-16 flex items-center justify-center">
      <div className="w-full max-w-4xl px-4 py-12 flex flex-col lg:flex-row gap-12 items-center">
        {/* Left — Brand */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden lg:block flex-1"
        >
          <div className="relative">
            <div className="absolute inset-0 nova-gradient rounded-3xl opacity-20 blur-2xl" />
            <div className="relative bg-gradient-to-br from-indigo-950 to-slate-950 rounded-3xl p-10 border border-white/10">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 nova-gradient rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-black text-xl">N</span>
                </div>
                <span className="text-white font-black text-3xl">NovaCart</span>
              </div>
              <h2 className="text-4xl font-black text-white mb-4">Welcome back to the future of shopping</h2>
              <p className="text-white/70 mb-8 leading-relaxed">Sign in to access your personalized shopping experience, track orders, and discover exclusive deals.</p>
              <div className="space-y-3">
                {['Personalized AI recommendations', 'Exclusive member-only deals', 'Fast checkout with saved addresses', 'Order tracking and history'].map(feat => (
                  <div key={feat} className="flex items-center gap-3 text-white/80 text-sm">
                    <div className="w-6 h-6 nova-gradient rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-white" />
                    </div>
                    {feat}
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-2">Test Credentials</p>
                <p className="text-white text-sm font-mono">admin@novacart.com / admin123</p>
                <p className="text-white/60 text-xs mt-1">or: sarah@example.com / sarah123</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="bg-card border border-border rounded-3xl p-8 shadow-2xl shadow-black/10">
            <h1 className="font-black text-3xl mb-1">Sign In</h1>
            <p className="text-muted-foreground text-sm mb-8">
              New to NovaCart?{' '}
              <Link to="/register" className="text-primary font-semibold hover:underline">Create account</Link>
            </p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-xl mb-6 text-sm text-destructive"
              >
                <span>⚠️</span>
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Valid email required' } })}
                    type="email"
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </div>
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'At least 6 characters' } })}
                    type={showPassword ? 'text' : 'password'}
                    className={`${inputClass} pr-10`}
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border accent-primary" />
                  <span className="text-sm text-muted-foreground">Remember me</span>
                </label>
                <button type="button" className="text-sm text-primary hover:underline font-medium">Forgot password?</button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 nova-gradient text-white font-bold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>Sign In <ArrowRight size={18} /></>
                )}
              </motion.button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center"><span className="bg-card px-3 text-xs text-muted-foreground">or continue with</span></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[{ icon: '🌐', label: 'Google' }, { icon: '🍎', label: 'Apple' }].map(provider => (
                <button
                  key={provider.label}
                  onClick={() => login('sarah@example.com', 'sarah123').then(() => navigate('/'))}
                  className="flex items-center justify-center gap-2 py-3 bg-muted rounded-xl font-medium text-sm hover:bg-muted/70 transition-colors border border-border hover:border-primary/30"
                >
                  <span className="text-lg">{provider.icon}</span> {provider.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterForm>();
  const password = watch('password');

  const onSubmit = async (data: RegisterForm) => {
    setLoading(true);
    setError('');
    const success = await registerUser(data.name, data.email, data.password);
    setLoading(false);
    if (success) navigate('/');
    else setError('An account with this email already exists.');
  };

  const inputClass = "w-full pl-10 pr-4 py-3.5 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/50 transition-colors";

  return (
    <div className="min-h-screen bg-background pt-16 flex items-center justify-center">
      <div className="w-full max-w-md px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-3xl p-8 shadow-2xl shadow-black/10"
        >
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 nova-gradient rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles size={14} className="text-white" />
            </div>
            <span className="font-black text-xl gradient-text">NovaCart</span>
          </div>
          <h1 className="font-black text-3xl mt-2 mb-1">Create account</h1>
          <p className="text-muted-foreground text-sm mb-8">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-xl mb-6 text-sm text-destructive"
            >
              <span>⚠️</span>
              <span>{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Full Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })} className={inputClass} placeholder="Your full name" />
              </div>
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input type="email" {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Valid email required' } })} className={inputClass} placeholder="you@example.com" />
              </div>
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  {...register('password', { required: 'Password required', minLength: { value: 6, message: 'At least 6 characters' } })}
                  type={showPassword ? 'text' : 'password'}
                  className={`${inputClass} pr-10`}
                  placeholder="At least 6 characters"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  {...register('confirmPassword', { required: 'Please confirm', validate: v => v === password || 'Passwords don\'t match' })}
                  type="password"
                  className={inputClass}
                  placeholder="Repeat your password"
                />
              </div>
              {errors.confirmPassword && <p className="text-xs text-destructive mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <p className="text-xs text-muted-foreground">
              By creating an account, you agree to our{' '}
              <button type="button" className="text-primary hover:underline">Terms of Service</button> and{' '}
              <button type="button" className="text-primary hover:underline">Privacy Policy</button>.
            </p>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-4 nova-gradient text-white font-bold rounded-2xl shadow-lg shadow-primary/25 hover:opacity-90 transition-all disabled:opacity-70"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Creating account...</>
              ) : (
                <>Create Account <Sparkles size={16} /></>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

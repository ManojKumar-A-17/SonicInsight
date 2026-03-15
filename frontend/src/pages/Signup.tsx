import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import bgPulse from '@/assets/bg-pulse.png';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { HiOutlineMicrophone, HiOutlineMail, HiOutlineLockClosed, HiOutlineUser } from 'react-icons/hi';
import { useAuth } from '../hooks/useAuth';

const schema = z.object({
  name: z.string().min(2, 'Min 2 characters'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Min 6 characters'),
  confirmPassword: z.string(),
}).refine(d => d.password === d.confirmPassword, { message: 'Passwords must match', path: ['confirmPassword'] });

type FormData = z.infer<typeof schema>;

const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await signup(data.name, data.email, data.password);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name' as const, type: 'text', placeholder: 'Full Name', icon: HiOutlineUser },
    { name: 'email' as const, type: 'email', placeholder: 'Email', icon: HiOutlineMail },
    { name: 'password' as const, type: 'password', placeholder: 'Password', icon: HiOutlineLockClosed },
    { name: 'confirmPassword' as const, type: 'password', placeholder: 'Confirm Password', icon: HiOutlineLockClosed },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 relative overflow-hidden">
      <img src={bgPulse} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.05] theme-bg-img pointer-events-none" />
      <div className="absolute inset-0 bg-background/80 pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-8 w-full max-w-md relative"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <HiOutlineMicrophone className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold gradient-text">SonicInsight AI</span>
        </div>

        <h2 className="text-2xl font-bold text-foreground text-center mb-2">Create account</h2>
        <p className="text-muted-foreground text-center text-sm mb-6">Start analyzing audio with AI</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {fields.map(f => (
            <div key={f.name}>
              <div className="relative">
                <f.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  {...register(f.name)}
                  type={f.type}
                  placeholder={f.placeholder}
                  className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-border/50 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors text-sm"
                />
              </div>
              {errors[f.name] && <p className="text-destructive text-xs mt-1">{errors[f.name]?.message}</p>}
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all disabled:opacity-50 text-sm"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;

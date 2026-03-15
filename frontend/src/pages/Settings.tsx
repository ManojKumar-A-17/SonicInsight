import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed, HiOutlineTrash, HiOutlineMoon, HiOutlineSun } from 'react-icons/hi';
import { toast } from 'sonner';
import lightBg from '@/assets/light-bg.png';
import darkLogo from '@/assets/dark-logo.png';

const Settings = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.classList.contains('light') ? 'light' : 'dark'
  );

  const setThemeMode = (mode: 'dark' | 'light') => {
    setTheme(mode);
    document.documentElement.classList.toggle('light', mode === 'light');
    localStorage.setItem('sonic_theme', mode);
    toast.success(`Switched to ${mode} mode`);
  };

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account preferences</p>
      </div>

      {/* Profile */}
      <div className="glass rounded-xl p-6 card-hover-glow">
        <h3 className="text-foreground font-semibold mb-4">Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Name</label>
            <div className="relative">
              <HiOutlineUser className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-muted/50 border border-border/50 rounded-xl text-foreground text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Email</label>
            <div className="relative">
              <HiOutlineMail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-muted/50 border border-border/50 rounded-xl text-foreground text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-1 block">Change Password</label>
            <div className="relative">
              <HiOutlineLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="password"
                placeholder="New password"
                className="w-full pl-10 pr-4 py-2.5 bg-muted/50 border border-border/50 rounded-xl text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
          <button onClick={handleSave} className="px-6 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all">
            Save Changes
          </button>
        </div>
      </div>

      {/* Theme */}
      <div className="glass rounded-xl p-6 card-hover-glow">
        <h3 className="text-foreground font-semibold mb-4">Appearance</h3>
        <p className="text-muted-foreground text-sm mb-4">Choose your preferred theme</p>
        <div className="grid grid-cols-2 gap-4">
          {/* Dark Theme Card */}
          <button
            onClick={() => setThemeMode('dark')}
            className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
              theme === 'dark' ? 'border-primary neon-glow' : 'border-border/50 hover:border-border'
            }`}
          >
            <div className="aspect-video bg-[#0d0d0d] flex items-center justify-center p-4 relative">
              <img src={darkLogo} alt="Dark theme" className="w-12 h-12 rounded-lg object-cover opacity-80" />
              <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-1">
                {[0, 1, 2, 3, 4].map(i => (
                  <div key={i} className="w-1 rounded-full bg-red-500" style={{ height: 6 + Math.random() * 12 }} />
                ))}
              </div>
            </div>
            <div className="p-3 bg-[#0d0d0d] border-t border-[#1a1a1a] flex items-center gap-2">
              <HiOutlineMoon className="w-4 h-4 text-red-500" />
              <span className="text-xs font-medium text-[#e5e5e5]">Dark Mode</span>
              {theme === 'dark' && (
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium">Active</span>
              )}
            </div>
          </button>

          {/* Light Theme Card */}
          <button
            onClick={() => setThemeMode('light')}
            className={`relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
              theme === 'light' ? 'border-primary neon-glow' : 'border-border/50 hover:border-border'
            }`}
          >
            <div className="aspect-video relative overflow-hidden">
              <img src={lightBg} alt="Light theme" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent" />
            </div>
            <div className="p-3 bg-[#f0f7f7] border-t border-[#d5e5e5] flex items-center gap-2">
              <HiOutlineSun className="w-4 h-4 text-teal-600" />
              <span className="text-xs font-medium text-[#1a3a3a]">Light Mode</span>
              {theme === 'light' && (
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-teal-500/20 text-teal-600 font-medium">Active</span>
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Danger */}
      <div className="glass rounded-xl p-6 border-destructive/30">
        <h3 className="text-destructive font-semibold mb-4">Danger Zone</h3>
        <p className="text-muted-foreground text-sm mb-4">Permanently delete your account and all data.</p>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-destructive/20 text-destructive text-sm font-medium hover:bg-destructive/30 transition-all">
          <HiOutlineTrash className="w-4 h-4" /> Delete Account
        </button>
      </div>
    </motion.div>
  );
};

export default Settings;

import { useAuth } from '../hooks/useAuth';
import { HiOutlineBell, HiOutlineSearch } from 'react-icons/hi';

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="h-14 glass-strong border-b border-border/50 flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <div className="relative">
          <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-1.5 bg-muted/50 border border-border/50 rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 w-64 transition-colors"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative text-muted-foreground hover:text-foreground transition-colors">
          <HiOutlineBell className="w-5 h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className="text-sm font-medium text-foreground hidden sm:block">{user?.name || 'User'}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

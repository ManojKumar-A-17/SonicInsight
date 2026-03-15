import { NavLink as RouterNavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IconType } from 'react-icons';
import { cn } from '@/lib/utils';

interface SidebarLinkProps {
  to: string;
  icon: IconType;
  label: string;
  collapsed?: boolean;
  onClick?: () => void;
}

const AppSidebarLink = ({ to, icon: Icon, label, collapsed, onClick }: SidebarLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <RouterNavLink to={to} onClick={onClick}>
      <motion.div
        whileHover={{ x: 4 }}
        className={cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
          isActive
            ? 'bg-primary/20 text-primary neon-glow'
            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
        )}
      >
        <Icon className="w-5 h-5 flex-shrink-0" />
        {!collapsed && <span className="text-sm font-medium">{label}</span>}
      </motion.div>
    </RouterNavLink>
  );
};

export default AppSidebarLink;

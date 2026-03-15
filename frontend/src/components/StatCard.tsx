import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  sub?: string;
  color?: 'purple' | 'green' | 'blue' | 'pink' | 'orange';
}

const colorMap = {
  purple: 'from-neon-purple/20 to-neon-purple/5 border-neon-purple/30',
  green: 'from-neon-green/20 to-neon-green/5 border-neon-green/30',
  blue: 'from-neon-blue/20 to-neon-blue/5 border-neon-blue/30',
  pink: 'from-neon-pink/20 to-neon-pink/5 border-neon-pink/30',
  orange: 'from-neon-orange/20 to-neon-orange/5 border-neon-orange/30',
};

const StatCard = ({ icon, label, value, sub, color = 'purple' }: StatCardProps) => (
  <motion.div
    whileHover={{ y: -2, scale: 1.01 }}
    className={`glass rounded-xl p-5 bg-gradient-to-br ${colorMap[color]} card-hover-glow`}
  >
    <div className="flex items-center justify-between mb-3">
      <span className="text-muted-foreground text-sm font-medium">{label}</span>
      <div className="text-primary">{icon}</div>
    </div>
    <div className="text-2xl font-bold text-foreground">{value}</div>
    {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
  </motion.div>
);

export default StatCard;

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

const GlassCard = ({ children, className = '', hover = true }: GlassCardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -8 } : {}}
      transition={{ duration: 0.3 }}
      className={`bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 ${hover ? 'hover:border-[#00D4FF]/30 hover:shadow-[0_0_40px_rgba(0,212,255,0.1)]' : ''} transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  onClick,
  glass = false,
}) => {
  const baseStyles = glass
    ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-gray-200 dark:border-gray-800'
    : 'bg-[var(--card-bg)] dark:bg-gray-900';
  const commonStyles = 'rounded-xl shadow-lg overflow-hidden';
  const hoverStyles = hoverable ? 'cursor-pointer transition-transform hover:scale-[1.02]' : '';

  return (
    <motion.div
      className={cn(baseStyles, commonStyles, hoverStyles, className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      whileHover={hoverable ? { y: -5 } : {}}
    >
      {children}
    </motion.div>
  );
};

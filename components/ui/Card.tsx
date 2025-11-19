import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverable = false,
  onClick,
}) => {
  const baseStyles = 'bg-[var(--card-bg)] rounded-xl shadow-lg overflow-hidden';
  const hoverStyles = hoverable ? 'cursor-pointer transition-transform hover:scale-[1.02]' : '';

  return (
    <motion.div
      className={`${baseStyles} ${hoverStyles} ${className}`}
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

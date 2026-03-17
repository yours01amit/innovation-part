// components/Button.jsx
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', size = 'medium', icon = false, onClick, className = '' }) => {
  const baseStyles = 'rounded-lg font-semibold transition-all inline-flex items-center justify-center';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-opacity-90 hover:shadow-lg hover:shadow-primary/50',
    secondary: 'bg-dark-bg text-white hover:bg-opacity-90',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-dark-bg',
    ghost: 'text-primary hover:bg-primary/10',
  };

  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3',
    large: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
    >
      {children}
      {icon && (
        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      )}
    </motion.button>
  );
};

export default Button;
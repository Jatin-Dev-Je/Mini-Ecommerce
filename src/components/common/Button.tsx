import React from 'react';

// Define available button variants for different use cases
type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

// Button component props extending native button attributes
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
}

/**
 * Reusable Button component with consistent styling
 * Supports different variants (primary, secondary, danger) and sizes
 */
const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  children,
  className = '',
  ...props
}) => {
  // Base button styling
  const baseClasses = 'button';
  
  // Apply variant-specific styling (primary is default, no extra class needed)
  const variantClass = variant !== 'primary' ? variant : '';
  
  // Size-specific classes
  const sizeClasses = {
    small: 'button-sm',
    medium: '', // Default size, no extra class
    large: 'button-lg'
  };
  
  // Combine all CSS classes
  const classes = [
    baseClasses,
    variantClass,
    sizeClasses[size],
    className
  ].filter(Boolean).join(' ');

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
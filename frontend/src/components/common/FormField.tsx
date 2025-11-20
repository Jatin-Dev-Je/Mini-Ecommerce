import React from 'react';

// FormField component props for consistent form styling
export interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  isValid?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  width?: string | number;
}

/**
 * Reusable form field component with consistent styling and validation
 * Handles label, input, and validation state display
 */
const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = 'text',
  value,
  placeholder,
  required = false,
  isValid = true,
  onChange,
  className = '',
  width
}) => {
  // Dynamic styling for flexible layout
  const labelStyle: React.CSSProperties = {
    display: 'grid',
    gap: 4,
    ...(width && { width, flex: width === '100%' ? 1 : 'none' })
  };

  // Apply validation styling when field is invalid
  const inputClassName = `${!isValid ? 'input-invalid' : ''} ${className}`.trim();

  return (
    <label style={labelStyle}>
      <span style={{ fontSize: '0.7rem' }}>{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={inputClassName}
        required={required}
      />
    </label>
  );
};

export default FormField;
import React from 'react';
import { Check } from 'lucide-react';
import './Checkbox.css';

const Checkbox = ({ checked, onChange, className = "" }) => {
  const handleClick = (e) => {
    e.stopPropagation(); // Prevent triggering parent click
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div 
      className={`checkbox ${checked ? 'checked' : ''} ${className}`}
      onClick={handleClick}
    >
      {checked && <Check size={14} color="white" strokeWidth={3} />}
    </div>
  );
};

export default Checkbox;
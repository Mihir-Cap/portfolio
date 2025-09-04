import React from 'react';

export function Button({ children, className = '', ...props }) {
  return (
    <button {...props} className={`inline-flex items-center gap-2 rounded-2xl border px-3 py-2 ${className}`}>
      {children}
    </button>
  );
}

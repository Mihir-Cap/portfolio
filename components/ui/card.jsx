import React from 'react';

export function Card({ children, className = '' }) {
  return (
    <div className={`bg-white/60 border px-3 py-2 rounded-2xl shadow ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = '' }) {
  return <div className={`p-3 ${className}`}>{children}</div>;
}


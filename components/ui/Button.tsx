'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glowColor?: string;
  loading?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  glowColor,
  loading,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const base = 'relative font-bold rounded-lg transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100';

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg',
  };

  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-lg',
    secondary: 'bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700',
    danger: 'bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white shadow-lg',
    ghost: 'bg-transparent hover:bg-white/5 text-gray-300',
  };

  const glow = glowColor
    ? `shadow-[0_0_15px_${glowColor},0_0_30px_${glowColor}40]`
    : variant === 'primary'
      ? 'shadow-[0_0_15px_rgba(99,102,241,0.3)]'
      : '';

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${glow} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Loading...
        </span>
      ) : children}
    </button>
  );
}

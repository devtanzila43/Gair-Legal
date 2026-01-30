import React from 'react';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  noPadding?: boolean;
}
export function Card({
  children,
  className = '',
  hoverable = false,
  noPadding = false
}: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-lg border border-slate-100 shadow-soft
        ${hoverable ? 'transition-all duration-300 hover:-translate-y-1 hover:shadow-lift' : ''}
        ${noPadding ? '' : 'p-6 md:p-8'}
        ${className}
      `}>

      {children}
    </div>);

}
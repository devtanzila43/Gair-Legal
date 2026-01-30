import React from 'react';
interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}
export function SectionHeading({
  title,
  subtitle,
  centered = false,
  light = false,
  className = ''
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
      <h2
        className={`text-3xl md:text-4xl font-bold mb-4 tracking-tight ${light ? 'text-white' : 'text-navy-deep'}`}>

        {title}
      </h2>
      {subtitle &&
      <div className={`w-full ${centered ? 'flex justify-center' : ''}`}>
          <div className="h-1 w-20 bg-gradient-brand rounded-full mb-6"></div>
          <p
          className={`text-lg md:text-xl max-w-3xl ${light ? 'text-slate-300' : 'text-steel'}`}>

            {subtitle}
          </p>
        </div>
      }
      {!subtitle &&
      <div
        className={`h-1 w-20 bg-gradient-brand rounded-full ${centered ? 'mx-auto' : ''}`}>
      </div>
      }
    </div>);

}
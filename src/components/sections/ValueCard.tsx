import React from 'react';
import { BoxIcon } from 'lucide-react';
interface ValueCardProps {
  title: string;
  description: string;
  icon: BoxIcon;
}
export function ValueCard({ title, description, icon: Icon }: ValueCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-lg bg-off-white hover:bg-white hover:shadow-soft transition-all duration-300 border border-transparent hover:border-slate-100">
      <div className="mb-4 p-4 bg-white rounded-full shadow-sm text-blue-royal">
        <Icon size={32} />
      </div>
      <h3 className="text-lg font-bold text-navy-deep mb-2">{title}</h3>
      <p className="text-steel text-sm leading-relaxed">{description}</p>
    </div>);

}
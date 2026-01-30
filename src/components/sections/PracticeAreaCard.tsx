import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BoxIcon } from 'lucide-react';
import { Card } from '../ui/Card';
interface PracticeAreaCardProps {
  title: string;
  description: string;
  icon: BoxIcon;
  link?: string;
}
export function PracticeAreaCard({
  title,
  description,
  icon: Icon,
  link = '/expertise'
}: PracticeAreaCardProps) {
  return (
    <Card
      hoverable
      className="h-full flex flex-col group relative overflow-hidden">

      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-navy-deep to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="mb-6 p-3 bg-off-white rounded-lg w-fit group-hover:bg-blue-royal/10 transition-colors duration-300">
        <Icon
          size={28}
          className="text-navy-deep group-hover:text-blue-royal transition-colors duration-300" />

      </div>

      <h3 className="text-xl font-bold text-navy-deep mb-3 group-hover:text-blue-royal transition-colors duration-300">
        {title}
      </h3>

      <p className="text-steel mb-6 flex-grow leading-relaxed">{description}</p>

      <Link
        to={link}
        className="inline-flex items-center text-sm font-semibold text-navy-mid group-hover:text-teal transition-colors mt-auto">

        Learn more{' '}
        <ArrowRight
          size={16}
          className="ml-2 group-hover:translate-x-1 transition-transform" />

      </Link>
    </Card>);

}
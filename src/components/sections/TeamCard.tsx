import React from 'react';
import { MapPin, Mail, Linkedin } from 'lucide-react';
interface TeamCardProps {
  name: string;
  role: string;
  location: string;
  specialisation: string;
  imageUrl: string;
  email?: string;
  linkedin?: string;
}
export function TeamCard({
  name,
  role,
  location,
  specialisation,
  imageUrl,
  email,
  linkedin
}: TeamCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-white shadow-soft hover:shadow-lift transition-all duration-300">
      <div className="aspect-[3/4] overflow-hidden bg-slate-200">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />


        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-navy-deep/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-6 text-center">
          <p className="text-teal font-medium mb-2 uppercase tracking-wider text-xs">
            Specialisation
          </p>
          <p className="text-white mb-6 text-sm">{specialisation}</p>

          <div className="flex space-x-4">
            {email &&
            <a
              href={`mailto:${email}`}
              className="p-2 bg-white/10 rounded-full text-white hover:bg-blue-royal transition-colors">

                <Mail size={20} />
              </a>
            }
            {linkedin &&
            <a
              href={linkedin}
              className="p-2 bg-white/10 rounded-full text-white hover:bg-blue-royal transition-colors">

                <Linkedin size={20} />
              </a>
            }
          </div>
        </div>
      </div>

      <div className="p-5 border-t border-slate-100">
        <h3 className="text-lg font-bold text-navy-deep">{name}</h3>
        <p className="text-blue-royal font-medium text-sm mb-2">{role}</p>
        <div className="flex items-center text-slate-500 text-xs">
          <MapPin size={12} className="mr-1" />
          {location}
        </div>
      </div>
    </div>);

}
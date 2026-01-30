import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Button } from '../ui/Button';
interface LocationCardProps {
  city: string;
  address: string;
  phone: string;
  email: string;
  imageUrl: string;
  isHQ?: boolean;
}
export function LocationCard({
  city,
  address,
  phone,
  email,
  imageUrl,
  isHQ
}: LocationCardProps) {
  return (
    <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-lg shadow-soft hover:shadow-lift transition-all duration-300 border border-slate-100 h-full">
      <div className="md:w-2/5 h-48 md:h-auto relative overflow-hidden">
        <img
          src={imageUrl}
          alt={`${city} office`}
          className="w-full h-full object-cover" />

        {isHQ &&
        <div className="absolute top-4 left-4 bg-blue-royal text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            HEAD OFFICE
          </div>
        }
      </div>
      <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
        <div>
          <h3 className="text-2xl font-bold text-navy-deep mb-4">{city}</h3>
          <div className="space-y-3 mb-6">
            <div className="flex items-start text-steel">
              <MapPin size={20} className="mr-3 mt-1 text-teal shrink-0" />
              <span>{address}</span>
            </div>
            <div className="flex items-center text-steel">
              <Phone size={20} className="mr-3 text-teal shrink-0" />
              <a
                href={`tel:${phone}`}
                className="hover:text-blue-royal transition-colors">

                {phone}
              </a>
            </div>
            <div className="flex items-center text-steel">
              <Mail size={20} className="mr-3 text-teal shrink-0" />
              <a
                href={`mailto:${email}`}
                className="hover:text-blue-royal transition-colors">

                {email}
              </a>
            </div>
          </div>
        </div>
        <Button variant="outline" size="sm" className="self-start">
          View Office Details
        </Button>
      </div>
    </div>);

}
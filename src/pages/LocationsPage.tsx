import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { LocationCard } from '../components/sections/LocationCard';
export function LocationsPage() {
  const locations = [
  {
    city: 'Northern Beaches',
    address: 'Level 2, 888 Pittwater Road, Dee Why NSW 2099',
    phone: '1300 000 000',
    email: 'nb@gairlegal.com.au',
    imageUrl:
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    isHQ: true
  },
  {
    city: 'Chatswood',
    address: 'Level 6, 10 Help Street, Chatswood NSW 2067',
    phone: '1300 000 000',
    email: 'chatswood@gairlegal.com.au',
    imageUrl:
    'https://images.unsplash.com/photo-1545065063-42999252084f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  },
  {
    city: 'Newcastle',
    address: 'Level 1, 169 King Street, Newcastle NSW 2300',
    phone: '1300 000 000',
    email: 'newcastle@gairlegal.com.au',
    imageUrl:
    'https://images.unsplash.com/photo-1589540282780-bb8dd47a1908?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  },
  {
    city: 'Melbourne',
    address: 'Level 27, 101 Collins Street, Melbourne VIC 3000',
    phone: '1300 000 000',
    email: 'melbourne@gairlegal.com.au',
    imageUrl:
    'https://images.unsplash.com/photo-1514395465013-2af57a191f2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
  }];

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-[400px] bg-navy-deep overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524293581917-878a6d017c71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Australian Landscape"
          className="w-full h-full object-cover opacity-40" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              National Reach
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Strategic locations to serve our clients across Australia.
            </p>
          </div>
        </div>
      </div>

      {/* Locations Grid */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {locations.map((location, index) =>
            <LocationCard key={index} {...location} />
            )}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] bg-slate-200 relative">
        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
          <div className="text-center">
            <p className="text-2xl font-bold mb-2">
              Interactive Map Placeholder
            </p>
            <p>Google Maps Embed API would go here</p>
          </div>
        </div>
        {/* Simulating map overlay */}
        <div className="absolute inset-0 bg-navy-deep/5 pointer-events-none"></div>
      </section>
    </div>);

}
import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ValueCard } from '../components/sections/ValueCard';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import {
  Award,
  Heart,
  ShieldCheck,
  Lightbulb,
  Users,
  Scale } from
'lucide-react';
export function AboutPage() {
  const values = [
  {
    title: 'Quality',
    description:
    'We deliver legal services of the highest technical standard, with meticulous attention to detail.',
    icon: Award
  },
  {
    title: 'Integrity',
    description:
    'We act with honesty and transparency in all our dealings, earning the trust of clients and courts alike.',
    icon: ShieldCheck
  },
  {
    title: 'Loyalty',
    description:
    "We build long-term relationships based on mutual respect and unwavering commitment to our clients' interests.",
    icon: Heart
  },
  {
    title: 'Accountability',
    description:
    'We take ownership of our advice and outcomes, delivering on our promises every time.',
    icon: Scale
  },
  {
    title: 'Innovation',
    description:
    'We embrace technology and new ways of working to deliver better value and efficiency.',
    icon: Lightbulb
  },
  {
    title: 'Client Focus',
    description:
    'We put our clients at the center of everything we do, tailoring our approach to their specific needs.',
    icon: Users
  }];

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <div className="relative h-[400px] bg-navy-deep overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Corporate Architecture"
          className="w-full h-full object-cover opacity-40" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              About Gair Legal
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              A progressive national law firm built on a foundation of
              excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading title="Our Story" centered />
          <div className="prose prose-lg mx-auto text-steel">
            <p className="mb-6">
              Established in 2011, Gair Legal was founded with a clear vision:
              to provide insurers, self-insurers, and corporations with a level
              of service that combines big-firm expertise with boutique
              responsiveness.
            </p>
            <p className="mb-6">
              Over the past decade, we have grown from a specialist Sydney-based
              practice into a national firm with offices in New South Wales and
              Victoria. Our growth has been organic, driven by the success of
              our clients and the reputation of our team.
            </p>
            <p>
              Today, we are recognised as a leading provider of dispute
              resolution and advisory services in the insurance and commercial
              sectors. We are proud of our history, but we are even more excited
              about our future as we continue to innovate and evolve to meet the
              changing needs of our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Core Values"
            subtitle="These principles guide every decision we make and every action we take."
            centered />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) =>
            <ValueCard
              key={index}
              title={value.title}
              description={value.description}
              icon={value.icon} />

            )}
          </div>
        </div>
      </section>

      {/* National Footprint */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading title="National Reach, Local Insight" />
              <p className="text-steel text-lg mb-6">
                With offices in Sydney's Northern Beaches, Chatswood, Newcastle,
                and Melbourne, we are positioned to assist clients across the
                eastern seaboard of Australia.
              </p>
              <p className="text-steel text-lg mb-8">
                Our integrated national team works seamlessly across borders,
                ensuring that you receive consistent, high-quality advice
                regardless of where your matter arises.
              </p>
              <Link to="/locations">
                <Button variant="primary">View Our Locations</Button>
              </Link>
            </div>
            <div className="bg-slate-100 rounded-2xl p-8 aspect-square flex items-center justify-center relative overflow-hidden">
              {/* Abstract Map Representation */}
              <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Australia_map_blank.svg/2000px-Australia_map_blank.svg.png')] bg-contain bg-center bg-no-repeat"></div>
              <div className="relative z-10 grid grid-cols-2 gap-8">
                <div className="bg-white p-4 rounded-lg shadow-md text-center">
                  <span className="block text-2xl font-bold text-blue-royal">
                    NSW
                  </span>
                  <span className="text-sm text-steel">3 Offices</span>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md text-center">
                  <span className="block text-2xl font-bold text-teal">
                    VIC
                  </span>
                  <span className="text-sm text-steel">1 Office</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-20 bg-navy-deep text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">
            Meet the people behind our success
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Our team is our greatest asset. We are a diverse group of
            experienced professionals dedicated to achieving the best possible
            outcomes for our clients.
          </p>
          <Link to="/team">
            <Button variant="white" size="lg">
              View Our Team
            </Button>
          </Link>
        </div>
      </section>
    </div>);

}
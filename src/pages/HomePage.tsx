import React from 'react';
import { Hero } from '../components/sections/Hero';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PracticeAreaCard } from '../components/sections/PracticeAreaCard';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Activity,
  AlertTriangle,
  Users,
  Shield,
  Car,
  ArrowRight } from
'lucide-react';
export function HomePage() {
  const practiceAreas = [
  {
    title: 'Workers Compensation',
    description:
    'Expert management of statutory claims and disputes with a focus on early resolution and cost minimization.',
    icon: Briefcase
  },
  {
    title: 'Work Injury Damages',
    description:
    'Specialised defence of common law claims, delivering strategic advice on liability and quantum.',
    icon: Activity
  },
  {
    title: 'Catastrophic Injuries',
    description:
    'Sensitive and sophisticated handling of complex claims involving severe and life-changing injuries.',
    icon: AlertTriangle
  },
  {
    title: 'Employment Law & WHS',
    description:
    'Comprehensive advice on workplace relations, safety compliance, and regulatory investigations.',
    icon: Users
  },
  {
    title: 'Public Liability',
    description:
    'Defending claims across a broad spectrum of industries, from retail to construction and infrastructure.',
    icon: Shield
  },
  {
    title: 'Motor Vehicle',
    description:
    'Efficient resolution of CTP claims and motor vehicle property damage disputes.',
    icon: Car
  }];

  const clients = [
  'Major Insurers',
  'Self-Insurers',
  'Scheme Agents',
  'Employers',
  'Corporations'];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      {/* About Teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                title="A Culture of Innovation and Excellence"
                subtitle="We are a modern, progressive law firm built on traditional values of integrity and dedication." />

              <p className="text-steel text-lg leading-relaxed mb-6">
                Gair Legal was established to provide a superior alternative to
                the traditional law firm model. We combine deep industry
                expertise with a proactive, commercial approach to dispute
                resolution.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                'National reach with local expertise',
                'Partner-led service delivery',
                'Data-driven insights and reporting',
                'Uncompromising ethical standards'].
                map((item, i) =>
                <li
                  key={i}
                  className="flex items-center text-navy-deep font-medium">

                    <div className="h-2 w-2 rounded-full bg-teal mr-3"></div>
                    {item}
                  </li>
                )}
              </ul>
              <Link to="/about">
                <Button variant="outline">More About Us</Button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-brand opacity-10 rounded-2xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                alt="Modern Office"
                className="relative rounded-lg shadow-xl w-full object-cover h-[500px]" />

            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Expertise"
            subtitle="Comprehensive legal solutions for the insurance and corporate sectors."
            centered />


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) =>
            <PracticeAreaCard
              key={index}
              title={area.title}
              description={area.description}
              icon={area.icon} />

            )}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-8">
            Trusted Partners To
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {clients.map((client, i) =>
            <div
              key={i}
              className="text-xl md:text-2xl font-bold text-navy-mid flex items-center">

                {/* Placeholder for logos - using text for now as requested */}
                <span className="border-2 border-slate-200 px-6 py-3 rounded-md">
                  {client}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-navy-deep">
          <div className="absolute inset-0 bg-gradient-brand opacity-90"></div>
          {/* Abstract pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}>
          </div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to discuss your matter?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Contact our team of specialists for a confidential consultation
            about your legal requirements.
          </p>
          <Link to="/contact">
            <Button
              size="lg"
              variant="white"
              className="text-blue-royal font-bold">

              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>);

}
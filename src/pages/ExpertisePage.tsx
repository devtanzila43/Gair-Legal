import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Activity,
  AlertTriangle,
  Users,
  Shield,
  Car,
  ChevronRight,
  CheckCircle2 } from
'lucide-react';
export function ExpertisePage() {
  const [activeTab, setActiveTab] = useState('workers-comp');
  const practiceAreas = [
  {
    id: 'workers-comp',
    title: 'Workers Compensation',
    icon: Briefcase,
    description:
    'We provide specialist advice and representation to insurers, scheme agents, and self-insurers in all aspects of workers compensation claims.',
    services: [
    'Statutory claims management and advice',
    'Dispute resolution in the Personal Injury Commission',
    'Work capacity decisions and disputes',
    'Section 151Z recoveries',
    'Psychological injury claims',
    'Complex liability disputes']

  },
  {
    id: 'work-injury',
    title: 'Work Injury Damages',
    icon: Activity,
    description:
    'Our team has extensive experience in defending work injury damages claims, focusing on early resolution and minimizing legal spend.',
    services: [
    'Liability investigations and advice',
    'Quantum assessment and reserve management',
    'Mediation and settlement conferences',
    'District and Supreme Court litigation',
    'Dual insurance disputes',
    'Strategic settlement negotiations']

  },
  {
    id: 'catastrophic',
    title: 'Catastrophic Injuries',
    icon: AlertTriangle,
    description:
    'We handle sensitive and high-value claims involving catastrophic injuries with the care, expertise, and attention to detail they require.',
    services: [
    'Traumatic brain injuries',
    'Spinal cord injuries',
    'Amputations and severe burns',
    'Lifetime Care and Support Scheme matters',
    'Complex medical causation issues',
    'Structured settlements']

  },
  {
    id: 'employment',
    title: 'Employment Law & WHS',
    icon: Users,
    description:
    'We assist employers in navigating the complex landscape of workplace relations and safety laws.',
    services: [
    'Unfair dismissal and general protections claims',
    'Employment contracts and policies',
    'Workplace investigations',
    'WHS compliance and incident response',
    'Discrimination and harassment matters',
    'Restraint of trade enforcement']

  },
  {
    id: 'public-liability',
    title: 'Public Liability',
    icon: Shield,
    description:
    'We defend public liability claims for insurers and corporations across a wide range of industries.',
    services: [
    'Slip and fall claims',
    'Property damage disputes',
    'Product liability',
    'Contractor and occupier liability',
    'Policy coverage advice',
    'Risk management strategies']

  },
  {
    id: 'motor-vehicle',
    title: 'Motor Vehicle',
    icon: Car,
    description:
    'Our motor vehicle practice covers CTP claims and property damage disputes with efficiency and commercial focus.',
    services: [
    'CTP claims management',
    'Credit hire and demurrage',
    'Fraud investigations',
    'Liability disputes',
    'Assessment of damages',
    'Litigation in all jurisdictions']

  }];

  const activeArea =
  practiceAreas.find((area) => area.id === activeTab) || practiceAreas[0];
  return (
    <div className="pt-20 min-h-screen bg-off-white">
      {/* Header */}
      <div className="bg-navy-deep text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Expertise</h1>
          <p className="text-xl text-slate-300 max-w-2xl">
            Specialist legal services tailored to the needs of the insurance and
            corporate sectors.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-soft overflow-hidden sticky top-28">
              {practiceAreas.map((area) =>
              <button
                key={area.id}
                onClick={() => setActiveTab(area.id)}
                className={`w-full text-left px-6 py-4 flex items-center justify-between transition-all duration-200 border-b border-slate-100 last:border-0 ${activeTab === area.id ? 'bg-navy-deep text-white' : 'hover:bg-slate-50 text-navy-deep'}`}>

                  <div className="flex items-center">
                    <area.icon
                    size={20}
                    className={`mr-3 ${activeTab === area.id ? 'text-teal' : 'text-slate-400'}`} />

                    <span className="font-medium">{area.title}</span>
                  </div>
                  {activeTab === area.id && <ChevronRight size={16} />}
                </button>
              )}
            </div>
          </div>

          {/* Content Panel */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-soft p-8 md:p-12 animate-fade-in key={activeTab}">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-blue-royal/10 rounded-lg mr-4">
                  <activeArea.icon size={32} className="text-blue-royal" />
                </div>
                <h2 className="text-3xl font-bold text-navy-deep">
                  {activeArea.title}
                </h2>
              </div>

              <p className="text-lg text-steel leading-relaxed mb-8">
                {activeArea.description}
              </p>

              <h3 className="text-xl font-bold text-navy-deep mb-6">
                Key Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {activeArea.services.map((service, idx) =>
                <div key={idx} className="flex items-start">
                    <CheckCircle2
                    size={20}
                    className="text-teal mr-3 mt-0.5 shrink-0" />

                    <span className="text-steel">{service}</span>
                  </div>
                )}
              </div>

              <div className="bg-off-white rounded-lg p-6 border border-slate-100">
                <h4 className="font-bold text-navy-deep mb-2">
                  Need advice in this area?
                </h4>
                <p className="text-sm text-steel mb-4">
                  Our team is ready to assist with your{' '}
                  {activeArea.title.toLowerCase()} matters.
                </p>
                <Link to="/contact">
                  <Button variant="primary" size="sm">
                    Contact Our Specialists
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}
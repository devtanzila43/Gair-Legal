import React, { useState } from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
export function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };
  const practiceAreaOptions = [
  {
    value: 'workers-comp',
    label: 'Workers Compensation'
  },
  {
    value: 'work-injury',
    label: 'Work Injury Damages'
  },
  {
    value: 'catastrophic',
    label: 'Catastrophic Injuries'
  },
  {
    value: 'employment',
    label: 'Employment Law & WHS'
  },
  {
    value: 'public-liability',
    label: 'Public Liability'
  },
  {
    value: 'motor-vehicle',
    label: 'Motor Vehicle'
  },
  {
    value: 'other',
    label: 'Other / General Enquiry'
  }];

  return (
    <div className="pt-20">
      <div className="bg-off-white min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <SectionHeading
                title="Get in Touch"
                subtitle="We are here to assist with your legal requirements. Please contact us to discuss how we can help." />


              <div className="bg-white rounded-lg shadow-soft p-8 mb-8">
                <h3 className="text-xl font-bold text-navy-deep mb-6">
                  Head Office
                </h3>
                <ul className="space-y-6">
                  <li className="flex items-start">
                    <div className="bg-blue-royal/10 p-3 rounded-full mr-4 shrink-0">
                      <MapPin size={24} className="text-blue-royal" />
                    </div>
                    <div>
                      <p className="font-bold text-navy-deep">Address</p>
                      <p className="text-steel">
                        Level 2, 888 Pittwater Road
                        <br />
                        Dee Why NSW 2099
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-blue-royal/10 p-3 rounded-full mr-4 shrink-0">
                      <Phone size={24} className="text-blue-royal" />
                    </div>
                    <div>
                      <p className="font-bold text-navy-deep">Phone</p>
                      <p className="text-steel">1300 000 000</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-blue-royal/10 p-3 rounded-full mr-4 shrink-0">
                      <Mail size={24} className="text-blue-royal" />
                    </div>
                    <div>
                      <p className="font-bold text-navy-deep">Email</p>
                      <p className="text-steel">info@gairlegal.com.au</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-blue-royal/10 p-3 rounded-full mr-4 shrink-0">
                      <Clock size={24} className="text-blue-royal" />
                    </div>
                    <div>
                      <p className="font-bold text-navy-deep">Office Hours</p>
                      <p className="text-steel">
                        Monday - Friday: 8:30am - 5:30pm
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-lg shadow-lg p-8 md:p-10">
                <h3 className="text-2xl font-bold text-navy-deep mb-2">
                  Send us a message
                </h3>
                <p className="text-steel mb-8 text-sm">
                  Your enquiry will be treated with strict confidentiality. We
                  aim to respond to all enquiries within one business day.
                </p>

                {isSuccess ?
                <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center animate-fade-in">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg
                      className="w-8 h-8 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24">

                        <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7" />

                      </svg>
                    </div>
                    <h4 className="text-xl font-bold text-navy-deep mb-2">
                      Message Sent
                    </h4>
                    <p className="text-steel mb-6">
                      Thank you for contacting Gair Legal. A member of our team
                      will be in touch shortly.
                    </p>
                    <Button
                    variant="outline"
                    onClick={() => setIsSuccess(false)}>

                      Send another message
                    </Button>
                  </div> :

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="First Name" placeholder="John" required />
                      <Input label="Last Name" placeholder="Doe" required />
                    </div>

                    <Input
                    label="Organisation"
                    placeholder="Company Name (Optional)" />


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input
                      label="Email"
                      type="email"
                      placeholder="john@company.com"
                      required />

                      <Input
                      label="Phone"
                      type="tel"
                      placeholder="0400 000 000" />

                    </div>

                    <Select
                    label="Practice Area"
                    options={practiceAreaOptions}
                    required />


                    <Textarea
                    label="Message"
                    placeholder="How can we assist you?"
                    required />


                    <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    size="lg"
                    isLoading={isSubmitting}>

                      Send Message
                    </Button>
                  </form>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}
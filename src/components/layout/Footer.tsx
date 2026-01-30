import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Linkedin, ArrowRight } from 'lucide-react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-navy-deep text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div>
            <div className="mb-6">
              <span className="text-2xl font-bold tracking-tight text-white">
                GAIR LEGAL
              </span>
              <span className="block text-[10px] tracking-[0.2em] uppercase text-slate-400 font-medium mt-1">
                National Lawyers
              </span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              A specialist national firm delivering proactive dispute resolution
              for insurers, employers, and corporations.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-blue-royal">

                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
              {
                name: 'Home',
                path: '/'
              },
              {
                name: 'About Us',
                path: '/about'
              },
              {
                name: 'Our Expertise',
                path: '/expertise'
              },
              {
                name: 'Our Team',
                path: '/team'
              },
              {
                name: 'Locations',
                path: '/locations'
              },
              {
                name: 'Contact',
                path: '/contact'
              }].
              map((link) =>
              <li key={link.name}>
                  <Link
                  to={link.path}
                  className="text-slate-400 hover:text-blue-royal transition-colors flex items-center group">

                    <ArrowRight
                    size={14}
                    className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity text-teal" />

                    {link.name}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Expertise</h3>
            <ul className="space-y-3">
              {[
              'Workers Compensation',
              'Work Injury Damages',
              'Catastrophic Injuries',
              'Employment Law & WHS',
              'Public Liability',
              'Motor Vehicle'].
              map((area) =>
              <li key={area}>
                  <Link
                  to="/expertise"
                  className="text-slate-400 hover:text-blue-royal transition-colors">

                    {area}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="mr-3 text-teal shrink-0 mt-1" />
                <span className="text-slate-400">
                  Head Office: Level 2, 888 Pittwater Road
                  <br />
                  Dee Why NSW 2099
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="mr-3 text-teal shrink-0" />
                <a
                  href="tel:1300000000"
                  className="text-slate-400 hover:text-white transition-colors">

                  1300 000 000
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="mr-3 text-teal shrink-0" />
                <a
                  href="mailto:info@gairlegal.com.au"
                  className="text-slate-400 hover:text-white transition-colors">

                  info@gairlegal.com.au
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {currentYear} Gair Legal. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Liability limited by a scheme approved under Professional
              Standards Legislation
            </a>
          </div>
        </div>
      </div>
    </footer>);

}
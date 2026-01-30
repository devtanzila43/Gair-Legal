import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);
  const navLinks = [
  {
    name: 'Home',
    path: '/'
  },
  {
    name: 'About',
    path: '/about'
  },
  {
    name: 'Expertise',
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
  }];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-white py-5'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight text-navy-deep group-hover:text-blue-royal transition-colors">
                GAIR LEGAL
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-steel font-medium">
                National Lawyers
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors relative py-1 group ${isActive(link.path) ? 'text-blue-royal' : 'text-navy-deep hover:text-blue-royal'}`}>

                {link.name}
                <span
                className={`absolute bottom-0 left-0 h-0.5 bg-gradient-brand transition-all duration-300 ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'}`}>
              </span>
              </Link>
            )}
            <Link to="/contact">
              <Button size="sm" variant="primary">
                Contact Us
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-navy-deep p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu">

            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-navy-deep/95 backdrop-blur-md transform transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{
          top: '70px'
        }}>

        <div className="flex flex-col p-8 space-y-6 h-full overflow-y-auto">
          {navLinks.map((link) =>
          <Link
            key={link.name}
            to={link.path}
            className={`text-2xl font-medium ${isActive(link.path) ? 'text-blue-royal' : 'text-white'}`}>

              {link.name}
            </Link>
          )}
          <div className="pt-8 border-t border-white/10">
            <p className="text-slate-400 mb-4 text-sm uppercase tracking-wider">
              Contact
            </p>
            <a
              href="tel:1300000000"
              className="flex items-center text-white text-lg mb-4">

              <Phone size={20} className="mr-3 text-teal" />
              1300 000 000
            </a>
            <Link to="/contact" className="block w-full">
              <Button fullWidth variant="primary">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>);

}
import React from 'react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
export function Hero() {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Sydney Skyline"
          className="w-full h-full object-cover" />

        {/* Gradient Overlay - Navy to Blue to Teal with opacity */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-mid/80 to-teal/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full">
        <div className="max-w-3xl animate-slide-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Superior Representation. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-teal-200">
              Law Firm of Choice.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl font-light">
            A specialist national firm delivering proactive dispute resolution
            for insurers, employers, and corporations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link to="/contact">
              <Button
                size="lg"
                className="w-full sm:w-auto shadow-lg shadow-blue-900/20">

                Speak to our team
              </Button>
            </Link>
            <Link to="/expertise">
              <Button variant="white" size="lg" className="w-full sm:w-auto">
                View our expertise
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block text-white/50">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24">

          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3" />

        </svg>
      </div>
    </div>);

}
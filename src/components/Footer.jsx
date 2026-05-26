import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, UtensilsCrossed, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-8 border-t border-stone-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <div className="p-2 rounded-xl bg-primary-500 text-white shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform duration-300">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-white leading-none">
                  Bites <span className="text-primary-500 font-sans font-light">&</span> Brews
                </span>
                <span className="text-[9px] tracking-[0.2em] font-semibold uppercase text-stone-500">
                  Gourmet Craft
                </span>
              </div>
            </Link>
            <p className="text-sm text-stone-400 mb-6 leading-relaxed">
              Indulge in a premium gastronomic journey where rustic flavors meet modern culinary artistry. Every dish is crafted to perfection with local, organic ingredients.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-full bg-stone-900 hover:bg-primary-500 hover:text-white transition-colors duration-300" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-stone-900 hover:bg-primary-500 hover:text-white transition-colors duration-300" aria-label="Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="p-2 rounded-full bg-stone-900 hover:bg-primary-500 hover:text-white transition-colors duration-300" aria-label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6 tracking-wide">
              Culinary Experience
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li>
                <Link to="/" className="hover:text-primary-500 transition-colors duration-200 flex items-center">
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-primary-500" /> Home Page
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-primary-500 transition-colors duration-200 flex items-center">
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-primary-500" /> Full Gourmet Menu
                </Link>
              </li>
              <li>
                <Link to="/menu?filter=veg" className="hover:text-primary-500 transition-colors duration-200 flex items-center">
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-primary-500" /> Veg Specials
                </Link>
              </li>
              <li>
                <Link to="/menu?filter=non-veg" className="hover:text-primary-500 transition-colors duration-200 flex items-center">
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-primary-500" /> Non-Veg Selections
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-500 transition-colors duration-200 flex items-center">
                  <ArrowRight className="w-3.5 h-3.5 mr-2 text-primary-500" /> About Our Kitchen
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6 tracking-wide">
              Kitchen Hours
            </h3>
            <ul className="space-y-4 text-sm text-stone-400">
              <li className="flex items-start">
                <Clock className="w-4 h-4 mr-3 mt-0.5 text-primary-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-stone-200">Monday - Friday</p>
                  <p className="text-xs mt-0.5">11:30 AM - 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-start">
                <Clock className="w-4 h-4 mr-3 mt-0.5 text-primary-500 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-stone-200">Saturday - Sunday</p>
                  <p className="text-xs mt-0.5">10:00 AM - 11:30 PM</p>
                </div>
              </li>
              <li className="flex items-start text-xs border-t border-stone-900 pt-3">
                <span className="text-primary-500 font-bold mr-1">Note:</span> Kitchen closes 30 minutes before closing.
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6 tracking-wide">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-3 mt-1 text-primary-500 flex-shrink-0" />
                <span className="text-stone-400">
                  452 Epicurean Avenue, Gourmet District, NY 10013
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-primary-500 flex-shrink-0" />
                <a href="tel:+15550198" className="text-stone-400 hover:text-white transition-colors">
                  +1 (555) 302-0198
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-primary-500 flex-shrink-0" />
                <a href="mailto:info@bitesandbrews.com" className="text-stone-400 hover:text-white transition-colors">
                  reservations@bitesandbrews.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="border-t border-stone-900 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500">
          <p>&copy; 2026 Bites & Brews. Built with React and Tailwind CSS. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

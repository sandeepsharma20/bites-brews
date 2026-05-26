import React, { useState } from 'react';
import { Sparkles, Calendar, MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    date: '',
    time: '19:00',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 space-y-16 animate-fade-in font-sans">
      
      {/* Page Title */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-1.5 text-primary-500 text-xs font-bold tracking-widest uppercase">
          <Sparkles className="w-4 h-4" />
          <span>Reservations</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-white tracking-wide">
          Join Us at Bites & Brews
        </h1>
        <p className="text-sm text-stone-400 font-light leading-relaxed">
          Book an exquisite gourmet experience or inquire about hosting custom catering events. We welcome reservations up to 30 days in advance.
        </p>
      </div>

      {/* Main Reservation & Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Booking Form Left */}
        <div className="lg:col-span-7 bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 p-6 sm:p-10 rounded-3xl shadow-sm glow-primary">
          {isSubmitted ? (
            /* Success confirmation screen */
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full inline-block animate-bounce-soft shadow-lg shadow-emerald-500/10">
                <CheckCircle className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                  Table Confirmed!
                </h2>
                <p className="text-sm text-stone-400 font-light leading-relaxed max-w-md mx-auto">
                  Thank you, <span className="font-bold text-stone-800 dark:text-stone-100">{formData.name}</span>. Your reservation for <span className="font-bold text-stone-850 dark:text-white">{formData.guests} guests</span> on <span className="font-bold text-stone-850 dark:text-white">{formData.date}</span> at <span className="font-bold text-stone-850 dark:text-white">{formData.time}</span> has been locked in.
                </p>
              </div>
              
              <div className="bg-stone-50 dark:bg-dark-850 p-6 rounded-2xl border border-stone-200/20 dark:border-stone-800/20 max-w-sm mx-auto text-left text-xs space-y-3">
                <p className="text-stone-500 font-bold uppercase tracking-wider text-[10px]">Booking Summary</p>
                <div className="flex justify-between"><span className="text-stone-400 font-medium">Guest Name</span><span className="font-bold text-stone-900 dark:text-white">{formData.name}</span></div>
                <div className="flex justify-between"><span className="text-stone-400 font-medium">Guests Count</span><span className="font-bold text-stone-900 dark:text-white">{formData.guests} Persons</span></div>
                <div className="flex justify-between"><span className="text-stone-400 font-medium">Date & Time</span><span className="font-bold text-stone-900 dark:text-white">{formData.date} @ {formData.time}</span></div>
                <div className="flex justify-between"><span className="text-stone-400 font-medium">Contact Phone</span><span className="font-bold text-stone-900 dark:text-white">{formData.phone}</span></div>
              </div>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: '', email: '', phone: '', guests: '2', date: '', time: '19:00', notes: '' });
                }}
                className="bg-primary-500 hover:bg-primary-600 text-white font-bold text-xs py-3.5 px-6 rounded-xl transition-colors"
              >
                Book Another Table
              </button>
            </div>
          ) : (
            /* Reservation Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white mb-6">
                Online Reservation
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                  />
                </div>

                {/* Number of Guests */}
                <div className="space-y-2">
                  <label htmlFor="guests" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                    Guests Count
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-semibold text-stone-850 dark:text-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons</option>
                    <option value="3">3 Persons</option>
                    <option value="4">4 Persons</option>
                    <option value="5">5 Persons</option>
                    <option value="6">6+ Persons</option>
                  </select>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <label htmlFor="date" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                    Reservation Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-semibold text-stone-850 dark:text-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <label htmlFor="time" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                    Preferred Time
                  </label>
                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-semibold text-stone-850 dark:text-stone-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                  >
                    <option value="12:00">12:00 PM (Lunch)</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="17:00">05:00 PM (Early Dinner)</option>
                    <option value="18:00">06:00 PM</option>
                    <option value="19:00">07:00 PM</option>
                    <option value="20:00">08:00 PM</option>
                    <option value="21:00">09:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-2">
                <label htmlFor="notes" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450">
                  Special Notes & Diet Prefs
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="E.g., birthday celebration, wheelchair accessibility, severe nut allergy, veg seating..."
                  className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-primary-500/10 hover:shadow-primary-500/20 transition-all disabled:opacity-50 hover:scale-[1.01] active:scale-[0.99]"
              >
                {isSubmitting ? (
                  <span className="text-sm">Securing table slots...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Confirm Booking Reservation</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Contact Info & Stylized Map Right */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Details Panel */}
          <div className="bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 p-8 rounded-3xl shadow-sm space-y-6">
            <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
              Restaurant Details
            </h2>

            <ul className="space-y-5 text-sm text-stone-500 dark:text-stone-450">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-4 mt-0.5 text-primary-500 flex-shrink-0" />
                <span>
                  452 Epicurean Avenue, Gourmet District, <br />
                  New York, NY 10013
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-4 text-primary-500 flex-shrink-0" />
                <a href="tel:+15550198" className="hover:text-stone-800 dark:hover:text-white transition-colors">
                  +1 (555) 302-0198
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-4 text-primary-500 flex-shrink-0" />
                <a href="mailto:reservations@bitesandbrews.com" className="hover:text-stone-800 dark:hover:text-white transition-colors">
                  reservations@bitesandbrews.com
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 mr-4 mt-0.5 text-primary-500 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="font-semibold text-stone-850 dark:text-stone-300">Dining Schedule</p>
                  <p className="text-xs">Mon - Fri: 11:30 AM - 10:00 PM</p>
                  <p className="text-xs">Sat - Sun: 10:00 AM - 11:30 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Premium Stylized Map Widget */}
          <div className="relative rounded-3xl overflow-hidden shadow-md border border-stone-250/20 dark:border-stone-800/40 bg-stone-950 p-8 h-72 flex flex-col justify-between text-white select-none">
            
            {/* Artistic dark blueprint/grid background to look like a gourmet digital map */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#4338ca_1px,transparent_1px),linear-gradient(to_bottom,#4338ca_1px,transparent_1px)] bg-[size:2rem_2rem] mix-blend-color-dodge" />
            
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-primary-500/20 rounded-full blur-[50px] -translate-x-1/2 -translate-y-1/2" />

            <div className="relative z-10">
              <span className="bg-primary-500 text-white text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full inline-block mb-3">
                Gourmet Hub Location
              </span>
              <h3 className="font-serif text-lg font-bold">Bites & Brews Fine Dining</h3>
              <p className="text-[11px] text-stone-400 mt-1 font-light leading-relaxed">
                Situated in the heart of the historic Gourmet District. Standard valet parking is available at the main foyer entryway.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between mt-auto">
              <div className="text-left">
                <p className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">Coordinates</p>
                <p className="font-mono text-xs font-bold text-stone-300">40.7204° N, 74.0021° W</p>
              </div>
              
              <div className="p-3 bg-stone-900/90 rounded-2xl border border-stone-800 flex items-center justify-center glow-gold text-primary-500">
                <MapPin className="w-5 h-5 fill-primary-500 text-primary-500" />
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;

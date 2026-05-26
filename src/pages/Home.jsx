import React from 'react';
import { useNavigate } from 'react-router-dom';
import { foodData } from '../data/foodData';
import FoodCard from '../components/FoodCard';
import { ArrowRight, Clock, ShieldCheck, Award, Sparkles, Star } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  
  // Extract featured items for the highlight grid
  const featuredDishes = foodData.filter(dish => dish.featured);

  const stats = [
    { icon: <Award className="w-6 h-6 text-primary-500" />, title: 'Michelin Star Level', desc: 'Crafted by award-winning chefs using premium culinary techniques.' },
    { icon: <ShieldCheck className="w-6 h-6 text-primary-500" />, title: '100% Organic & Local', desc: 'Sourced daily from sustainable, farm-to-table local growers.' },
    { icon: <Clock className="w-6 h-6 text-primary-500" />, title: 'Fresh & Swiftly Served', desc: 'Delivered at optimal eating temperature, straight to your doorstep.' },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Eleanor Vance',
      role: 'Fine Food Critic',
      review: 'Bites & Brews completely redefined my expectation of home dining. The Truffle Mushroom Risotto was exceptionally decadent, maintaining its restaurant-level quality in transit. Absolute perfection!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 2,
      name: 'Chef Marcus Sterling',
      role: 'Gastronomy Enthusiast',
      review: 'The Garlic Butter Prawns are cooked to absolute precision - tender, aromatic, and exploding with rich flavors. A stunning balance of rustic seasoning and high-end presentation!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    },
    {
      id: 3,
      name: 'Sofia Rodriguez',
      role: 'Regular Patron',
      review: 'I love their dedication to dietary options. Finding gourmet, authentic vegetarian food that matches this level of flavor complexity is rare. The Avocado Crostini is my ultimate absolute favorite!',
      rating: 4.8,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80',
    },
  ];

  return (
    <div className="space-y-24 pb-20 animate-fade-in font-sans">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-gradient-to-b from-stone-100/50 to-transparent dark:from-dark-900/40 dark:to-transparent">
        
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-10">
              
              <div className="inline-flex items-center space-x-2 bg-primary-100 dark:bg-primary-950/60 border border-primary-300/30 dark:border-primary-800/30 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Culinary Standard</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-stone-900 dark:text-white">
                Where Rustic Charm Meets <br />
                <span className="text-primary-500 relative inline-block">
                  Modern Luxury
                  <span className="absolute left-0 bottom-1.5 w-full h-[6px] bg-gold-500/30 rounded-full" />
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-500 dark:text-stone-400 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Indulge in a premium gastronomic experience. Savor meticulously designed Veg and Non-Veg selections prepared with organic ingredients, crafted for the ultimate epicure.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4 pt-4">
                <button
                  onClick={() => navigate('/menu')}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2.5 bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <span>Explore Gourmet Menu</span>
                  <ArrowRight className="w-4.5 h-4.5" />
                </button>
                <button
                  onClick={() => navigate('/contact')}
                  className="w-full sm:w-auto bg-white dark:bg-dark-900 border border-stone-300 dark:border-stone-850 hover:bg-stone-50 dark:hover:bg-dark-850 text-stone-800 dark:text-stone-100 font-bold py-4 px-8 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  Book a Table
                </button>
              </div>

            </div>

            {/* Hero Right Banner Image */}
            <div className="lg:col-span-6 relative flex justify-center items-center">
              
              <div className="relative w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full overflow-hidden border-[12px] border-white dark:border-dark-900 shadow-2xl animate-spin-slow glow-gold z-10 bg-stone-100 dark:bg-dark-850">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
                  alt="Gourmet Dish Showcase"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Float Tags */}
              <div className="absolute top-1/4 -left-4 bg-white dark:bg-dark-950 p-4 rounded-2xl shadow-xl border border-stone-250/20 dark:border-stone-800/40 z-20 hover:scale-105 transition-transform flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  V
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900 dark:text-white">Veg Delicacies</p>
                  <p className="text-[10px] text-stone-400 font-medium">100% Organic & Clean</p>
                </div>
              </div>

              <div className="absolute bottom-1/4 -right-4 bg-white dark:bg-dark-950 p-4 rounded-2xl shadow-xl border border-stone-250/20 dark:border-stone-800/40 z-20 hover:scale-105 transition-transform flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
                  NV
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-900 dark:text-white">Gourmet Non-Veg</p>
                  <p className="text-[10px] text-stone-400 font-medium">Chef's Signature Chops</p>
                </div>
              </div>

            </div>

          </div>
        </div>

      </section>

      {/* Trust Badges / Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8 sm:p-12 rounded-3xl bg-white dark:bg-dark-900 border border-stone-200/50 dark:border-stone-800/40 shadow-sm glow-primary">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left space-y-3 p-4">
              <div className="p-3.5 rounded-2xl bg-primary-50 dark:bg-primary-950/40 text-primary-500 shadow-md">
                {stat.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
                {stat.title}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed font-light">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured / Signature Creations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-1.5 text-primary-500 text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-4 h-4" />
            <span>Chef's Choice</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white tracking-wide">
            Signature Creations
          </h2>
          <p className="text-sm text-stone-400 font-light">
            Indulge in our highest-rated culinary achievements. A spectacular selection of local favorites designed to amaze your senses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredDishes.slice(0, 4).map((dish) => (
            <FoodCard key={dish.id} food={dish} />
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => navigate('/menu')}
            className="inline-flex items-center space-x-2 text-primary-500 hover:text-primary-600 font-bold tracking-wide transition-colors group text-sm"
          >
            <span>View All Culinary Selections</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </section>

      {/* Guest Reviews / Testimonials */}
      <section className="relative overflow-hidden bg-stone-100/50 dark:bg-dark-900/30 py-20 border-y border-stone-200/30 dark:border-stone-850/30">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white tracking-wide">
              Patrons & Critics Speak
            </h2>
            <p className="text-sm text-stone-400 font-light">
              We take pride in our culinary crafts. Hear the dining stories of our esteemed food critics and regular guests.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-white dark:bg-dark-900 p-8 rounded-2xl border border-stone-200/50 dark:border-stone-800/40 shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex space-x-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(test.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-stone-300 dark:text-stone-700'
                        }`}
                      />
                    ))}
                  </div>
                  {/* Quotation */}
                  <p className="text-sm italic text-stone-600 dark:text-stone-300 leading-relaxed font-light mb-6">
                    "{test.review}"
                  </p>
                </div>

                {/* Profile */}
                <div className="flex items-center space-x-3.5 border-t border-stone-100 dark:border-stone-850 pt-5 mt-4">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-11 h-11 rounded-full object-cover shadow-sm bg-stone-100 dark:bg-dark-800"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900 dark:text-white leading-none mb-1">
                      {test.name}
                    </h4>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-primary-500">
                      {test.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* Promos Banner CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden shadow-2xl p-10 sm:p-16 text-center text-white glow-primary bg-stone-950">
          
          {/* Background image overlay */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-25 mix-blend-luminosity" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/90 to-transparent" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide text-white leading-tight">
              An Exquisite Feast Awaits <br />
              At Your Doorstep
            </h2>
            <p className="text-sm sm:text-base text-stone-300 font-light leading-relaxed">
              Order now and enjoy complimentary gourmet shipping on your entire basket. Or book an unforgettable fine-dining evening reservation with us today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <button
                onClick={() => navigate('/menu')}
                className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg transition-transform hover:scale-105"
              >
                Order Gourmet Online
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto bg-stone-900 hover:bg-stone-850 text-white border border-stone-850 hover:border-stone-800 font-bold py-3.5 px-8 rounded-xl transition-transform hover:scale-105"
              >
                Reserve a Table
              </button>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
};

export default Home;

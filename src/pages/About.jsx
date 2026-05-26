import React from 'react';
import { Sparkles, Heart, Award, ChefHat, Sprout } from 'lucide-react';

const About = () => {
  const pillars = [
    { icon: <Sprout className="w-5 h-5 text-primary-500" />, title: 'Sustainable Sourcing', desc: 'We coordinate with 12 local organic farms to acquire pesticide-free herbs and sustainable grains daily.' },
    { icon: <ChefHat className="w-5 h-5 text-primary-500" />, title: 'Artisan Craftsmanship', desc: 'Our breads are double-fermented sourdoughs, and our pasta is hand-rolled by authentic Italian artisans.' },
    { icon: <Award className="w-5 h-5 text-primary-500" />, title: 'Epicurean Innovation', desc: 'We merge traditional, time-tested recipes with modern chemical-gastronomy presentations to amaze our guests.' },
  ];

  const chefs = [
    {
      name: 'Chef Jean-Luc Vance',
      role: 'Executive Culinary Director',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=400&q=80',
      bio: 'Trained in Paris under multiple Michelin-starred maestros, Jean-Luc believes in honoring simple ingredients by elevating them through precise temperature cooking and balanced seasoning.',
    },
    {
      name: 'Elena Rostova',
      role: 'Head Pastry Alchemist',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=400&q=80',
      bio: 'Elena views desserts as a sensory laboratory. By combining herbal infusions (like lavender and passion fruit) with organic dairy, she crafts masterpieces that are as light as they are decadent.',
    },
    {
      name: 'Sofia Moretti',
      role: 'Artisan Sommelier & Brewmaster',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      bio: 'Sofia orchestrates our drink pairing system, connecting our gourmet dishes with custom mocktails, single-origin cold brews, and premium botanic tonic infusions.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 space-y-24 animate-fade-in font-sans">
      
      {/* Intro Narrative */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Narrative Left */}
        <div className="lg:col-span-6 space-y-6 z-10">
          <div className="inline-flex items-center space-x-1.5 text-primary-500 text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-4 h-4" />
            <span>Our Heritage</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-white leading-tight">
            Crafting Culinary Stories <br />
            Since 2012
          </h1>
          <p className="text-sm sm:text-base text-stone-500 dark:text-stone-400 font-light leading-relaxed">
            At Bites & Brews, we believe every meal should be a narrative. Founded by a cohort of passionate culinarians, our mission has been to combine the rustic warmth of organic ingredients with the visual aesthetic of high-end fine dining.
          </p>
          <p className="text-sm text-stone-400 font-light leading-relaxed">
            What started as a boutique cafe has blossomed into a destination for gastronomers. We invite you to explore our carefully constructed dishes, each representing a meticulous balance of acidity, sweetness, and rich umami.
          </p>

          <div className="flex items-center space-x-6 border-t border-stone-200/50 dark:border-stone-800/40 pt-6 mt-6">
            <div>
              <p className="text-3xl font-serif font-bold text-primary-500">14+</p>
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Years of Passion</p>
            </div>
            <div className="w-[1px] h-10 bg-stone-200 dark:bg-stone-800" />
            <div>
              <p className="text-3xl font-serif font-bold text-primary-500">12k+</p>
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Happy Gastronomers</p>
            </div>
            <div className="w-[1px] h-10 bg-stone-200 dark:bg-stone-800" />
            <div>
              <p className="text-3xl font-serif font-bold text-primary-500">100%</p>
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Organic Sourcing</p>
            </div>
          </div>
        </div>

        {/* Narrative Right (Visual Block) */}
        <div className="lg:col-span-6 relative flex justify-center">
          <div className="absolute inset-0 bg-gold-500/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="relative w-full max-w-[480px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-stone-200/20 dark:border-stone-800/40">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
              alt="Kitchen Prep Close-up"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

      </section>

      {/* Pillars Section */}
      <section className="bg-white dark:bg-dark-900 border border-stone-200/50 dark:border-stone-800/40 rounded-3xl p-8 sm:p-12 shadow-sm glow-primary">
        <div className="text-center max-w-xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center space-x-1 text-primary-500 text-[10px] font-bold tracking-widest uppercase">
            <Heart className="w-3.5 h-3.5" />
            <span>Our Foundation</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-stone-900 dark:text-white">
            Our Kitchen Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pil, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-stone-50 dark:bg-dark-955 border border-stone-200/20 dark:border-stone-800/20 space-y-3.5">
              <div className="p-2.5 rounded-xl bg-primary-100 dark:bg-primary-950/60 text-primary-500 inline-block">
                {pil.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
                {pil.title}
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed font-light">
                {pil.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team / Chef Profiles */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-4">
          <h2 className="font-serif text-3xl font-bold text-stone-900 dark:text-white tracking-wide">
            Meet the Masters
          </h2>
          <p className="text-sm text-stone-400 font-light">
            Our kitchen is operated by award-winning artisans dedicated to maintaining precision flavor, aesthetic plating, and premium quality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chefs.map((chef, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-dark-900 rounded-3xl border border-stone-200/50 dark:border-stone-800/40 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-dark-800">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white group-hover:text-primary-500 transition-colors">
                      {chef.name}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-primary-500">
                      {chef.role}
                    </span>
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed font-light">
                    {chef.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;

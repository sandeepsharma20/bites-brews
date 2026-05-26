import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { foodData } from '../data/foodData';
import FoodCard from '../components/FoodCard';
import { Search, SlidersHorizontal, Sparkles, XCircle } from 'lucide-react';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filterParam = searchParams.get('filter'); // 'veg', 'non-veg' or null

  // Local state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeType, setActiveType] = useState('all'); // 'all', 'veg', 'non-veg'
  const [activeCategory, setActiveCategory] = useState('all'); // 'all', 'starters', 'mains', 'desserts', 'beverages'

  // Update type filter when URL query parameters change
  useEffect(() => {
    if (filterParam === 'veg') {
      setActiveType('veg');
    } else if (filterParam === 'non-veg') {
      setActiveType('non-veg');
    } else {
      setActiveType('all');
    }
  }, [filterParam]);

  // Handle Tab Switch (All, Veg, Non-Veg)
  const handleTypeTabChange = (type) => {
    setActiveType(type);
    // Sync parameter to URL for consistency
    if (type === 'all') {
      searchParams.delete('filter');
    } else {
      searchParams.set('filter', type);
    }
    setSearchParams(searchParams);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    handleTypeTabChange('all');
  };

  // Filter items based on search and selected categories
  const filteredDishes = foodData.filter((dish) => {
    // 1. Search Query Match
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Veg / Non-Veg Type Match
    const matchesType = activeType === 'all' || dish.type === activeType;

    // 3. Category Course Match
    const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  const courseCategories = [
    { id: 'all', name: 'All Courses' },
    { id: 'starters', name: 'Appetizers' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 space-y-12 animate-fade-in font-sans">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-1.5 text-primary-500 text-xs font-bold tracking-widest uppercase">
          <Sparkles className="w-4 h-4" />
          <span>Gourmet Selections</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-stone-900 dark:text-white tracking-wide">
          Our Culinary Menu
        </h1>
        <p className="text-sm text-stone-400 font-light leading-relaxed">
          Embark on an epicurean trip with our finely balanced food categories. Filter by dietary preference or courses to discover your perfect dining selection.
        </p>
      </div>

      {/* Filter and Search Bar Controller */}
      <div className="space-y-6 bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 p-6 rounded-3xl shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Main Category Tabs (Veg/Non-Veg) */}
          <div className="lg:col-span-5 flex p-1.5 bg-stone-100 dark:bg-dark-850 rounded-2xl">
            <button
              onClick={() => handleTypeTabChange('all')}
              className={`flex-1 text-center py-3 px-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                activeType === 'all'
                  ? 'bg-white dark:bg-dark-900 text-stone-900 dark:text-white shadow-md'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-300'
              }`}
            >
              All Selections
            </button>
            <button
              onClick={() => handleTypeTabChange('veg')}
              className={`flex-1 text-center py-3 px-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                activeType === 'veg'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10'
                  : 'text-stone-500 dark:text-stone-400 hover:text-emerald-500'
              }`}
            >
              Veg Specials
            </button>
            <button
              onClick={() => handleTypeTabChange('non-veg')}
              className={`flex-1 text-center py-3 px-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                activeType === 'non-veg'
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/10'
                  : 'text-stone-500 dark:text-stone-400 hover:text-rose-500'
              }`}
            >
              Non-Veg Options
            </button>
          </div>

          {/* Search Box Input */}
          <div className="lg:col-span-7 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-stone-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for dishes, dressings, ingredients..."
              className="w-full pl-12 pr-4 py-3.5 bg-stone-150/40 dark:bg-dark-850 border border-stone-250/20 dark:border-stone-800/40 rounded-2xl text-sm font-medium text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
            />
          </div>

        </div>

        {/* Secondary Sub-Category Course Chips */}
        <div className="border-t border-stone-100 dark:border-stone-850/50 pt-5 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-stone-400 tracking-wider uppercase mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-primary-500" />
            <span>Filter Course:</span>
          </div>

          <div className="flex items-center space-x-2.5 overflow-x-auto no-scrollbar py-1 w-full sm:w-auto">
            {courseCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`py-2 px-4.5 rounded-full text-xs font-bold tracking-wider whitespace-nowrap transition-colors duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-stone-900 dark:bg-stone-850 text-white dark:text-white'
                    : 'bg-stone-100 dark:bg-dark-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-dark-750'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grid Menu Content */}
      {filteredDishes.length === 0 ? (
        /* Empty Filter State */
        <div className="bg-white dark:bg-dark-900 p-12 rounded-3xl border border-stone-200/50 dark:border-stone-800/40 text-center max-w-md mx-auto space-y-5">
          <div className="p-4 bg-stone-50 dark:bg-dark-850 text-stone-400 rounded-full inline-block">
            <XCircle className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold text-stone-900 dark:text-white">
              No Gourmet Dishes Found
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              We couldn't find any dishes matching your query or active filters. Try adjusting your search term or click reset.
            </p>
          </div>
          <button
            onClick={handleResetFilters}
            className="bg-primary-500 hover:bg-primary-600 text-white font-bold text-xs py-3 px-6 rounded-xl shadow-md transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        /* Dish Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredDishes.map((dish) => (
            <FoodCard key={dish.id} food={dish} />
          ))}
        </div>
      )}

    </div>
  );
};

export default Menu;

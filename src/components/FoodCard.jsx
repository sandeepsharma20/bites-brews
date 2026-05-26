import React from 'react';
import { useCart } from '../context/CartContext';
import { Star, Clock, Plus, ShoppingBag } from 'lucide-react';

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const { id, name, description, price, category, type, image, rating, reviews, prepTime } = food;

  const isVeg = type === 'veg';

  return (
    <div className="group bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-primary-950/10 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      
      {/* Food Image Container */}
      <div className="relative pt-[65%] overflow-hidden bg-stone-100 dark:bg-dark-800">
        <img
          src={image}
          alt={name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Type Badge (Veg/Non-Veg) in upper left */}
        <div className="absolute top-4 left-4 bg-white/95 dark:bg-dark-900/95 backdrop-blur-sm p-1.5 rounded-lg shadow-md flex items-center justify-center">
          <span className={isVeg ? 'veg-border' : 'nonveg-border'}>
            <span className={isVeg ? 'veg-dot' : 'nonveg-dot'} />
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider ml-1.5 text-stone-700 dark:text-stone-300">
            {type}
          </span>
        </div>

        {/* Rating Badge in upper right */}
        <div className="absolute top-4 right-4 bg-stone-900/85 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-md flex items-center space-x-1 text-white">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-bold">{rating.toFixed(1)}</span>
        </div>

        {/* Category Overlay tag in bottom-left */}
        <div className="absolute bottom-3 left-4">
          <span className="bg-primary-500/90 dark:bg-primary-600/90 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md shadow-sm">
            {category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title and Prep Time */}
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white group-hover:text-primary-500 transition-colors duration-200 line-clamp-1">
              {name}
            </h3>
            <span className="flex items-center text-stone-400 text-xs font-semibold whitespace-nowrap mt-1">
              <Clock className="w-3.5 h-3.5 mr-1" />
              {prepTime}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed mb-4 line-clamp-2">
            {description}
          </p>
        </div>

        {/* Purchase Area */}
        <div className="flex justify-between items-center mt-auto pt-3 border-t border-stone-100 dark:border-stone-850/50">
          <div>
            <span className="text-xs text-stone-400 dark:text-stone-500 block uppercase font-semibold tracking-wider">
              Price
            </span>
            <span className="text-xl font-bold font-sans text-stone-900 dark:text-white">
              ${price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => addToCart(food)}
            className="flex items-center justify-center space-x-1.5 bg-stone-900 dark:bg-stone-800 hover:bg-primary-500 dark:hover:bg-primary-500 text-white hover:text-white py-2.5 px-4 rounded-xl shadow-sm hover:shadow-md hover:shadow-primary-500/25 transition-all duration-300 focus:outline-none hover:scale-105 active:scale-95"
            aria-label={`Add ${name} to cart`}
          >
            <Plus className="w-4 h-4" />
            <span className="text-xs font-bold tracking-wide">Add to Cart</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default FoodCard;

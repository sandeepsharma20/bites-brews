import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();

  // If sidebar is closed, don't render it (or use CSS transitions for smooth sliding)
  // To keep animations smooth, we render it but toggle its translation classes
  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      {/* Dark Overlay Backdrop */}
      <div
        className={`fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Cart Panel Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[440px] z-50 bg-stone-50 dark:bg-dark-900 border-l border-stone-200/50 dark:border-stone-800/40 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-stone-200/50 dark:border-stone-800/40 flex justify-between items-center bg-white dark:bg-dark-950">
          <div className="flex items-center space-x-2.5">
            <ShoppingBag className="w-5.5 h-5.5 text-primary-500" />
            <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-white">
              Your Basket
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-dark-800 text-stone-600 dark:text-stone-300 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Contents */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            /* Empty Cart View */
            <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-12">
              <div className="p-5 rounded-full bg-stone-100 dark:bg-dark-800 text-stone-400">
                <ShoppingBag className="w-12 h-12" />
              </div>
              <div className="max-w-[260px]">
                <p className="font-serif text-lg font-semibold text-stone-700 dark:text-stone-200">
                  Your basket is empty
                </p>
                <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                  Looks like you haven't added anything delicious yet. Head over to our menu!
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/menu');
                }}
                className="bg-primary-500 hover:bg-primary-600 text-white font-bold text-sm py-3 px-6 rounded-xl shadow-md shadow-primary-500/20 hover:shadow-lg transition-all"
              >
                Explore Gourmet Menu
              </button>
            </div>
          ) : (
            /* Items List */
            cart.map((item) => {
              const isVeg = item.type === 'veg';
              return (
                <div
                  key={item.id}
                  className="flex items-center space-x-4 p-3 bg-white dark:bg-dark-950/70 border border-stone-200/50 dark:border-stone-800/40 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  {/* Thumbnail Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg bg-stone-100 dark:bg-dark-800 flex-shrink-0"
                  />

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-1.5 mb-0.5">
                      <span className={isVeg ? 'veg-border scale-75' : 'nonveg-border scale-75'}>
                        <span className={isVeg ? 'veg-dot' : 'nonveg-dot'} />
                      </span>
                      <h4 className="font-serif text-sm font-bold text-stone-900 dark:text-white truncate">
                        {item.name}
                      </h4>
                    </div>
                    <span className="text-xs font-semibold text-stone-400 block mb-2">
                      ${item.price.toFixed(2)} each
                    </span>

                    {/* Quantity Selector & Trash */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center bg-stone-100 dark:bg-dark-850 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, 'decrement')}
                          className="p-1 rounded-md hover:bg-white dark:hover:bg-dark-800 text-stone-600 dark:text-stone-300 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold px-3 text-stone-900 dark:text-white select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 'increment')}
                          className="p-1 rounded-md hover:bg-white dark:hover:bg-dark-800 text-stone-600 dark:text-stone-300 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-stone-400 hover:text-rose-500 rounded-lg hover:bg-stone-100 dark:hover:bg-dark-850 transition-colors duration-200"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Checkout Sticky Bottom Bar */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-stone-200/50 dark:border-stone-800/40 bg-white dark:bg-dark-950 space-y-4">
            
            {/* Price Calculations */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-stone-500">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-700 dark:text-stone-300">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-stone-500">
                <span>Delivery (Standard)</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-500 uppercase text-xs tracking-wider">
                  Free
                </span>
              </div>
              <div className="flex justify-between text-base font-bold border-t border-stone-100 dark:border-stone-900 pt-3 text-stone-900 dark:text-white">
                <span className="font-serif">Total</span>
                <span className="font-sans">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-1">
              <button
                onClick={handleCheckoutClick}
                className="w-full flex items-center justify-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-primary-500/10 hover:shadow-primary-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={clearCart}
                className="w-full text-center text-xs font-semibold text-stone-400 hover:text-rose-500 transition-colors py-2 rounded-lg"
              >
                Clear Entire Basket
              </button>
            </div>
          </div>
        )}

      </div>
    </>
  );
};

export default CartSidebar;

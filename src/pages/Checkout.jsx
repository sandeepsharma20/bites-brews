import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Sparkles, ShoppingBag, User, Phone, MapPin, CreditCard, Coins, CheckCircle, ArrowLeft, Lock, ShieldCheck, Loader2, Printer, Check, Info, AlertCircle, HelpCircle } from 'lucide-react';

// Custom inline SVG rendering component for card brands to guarantee visual excellence
const CardBrandLogo = ({ brand }) => {
  if (brand === 'visa') {
    return (
      <svg className="w-10 h-6 filter drop-shadow-sm transition-all" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="15" rx="3.5" fill="#0E2F94"/>
        <path d="M4.2 11.2L3.0 4.8H4.6L5.3 8.8C5.4 9.3 5.5 9.6 5.6 10.0L6.4 4.8H7.9L6.7 11.2H4.2ZM10.4 6.6C10.0 6.2 9.4 6.0 8.7 6.0C7.5 6.0 6.8 6.7 6.8 7.6C6.8 8.8 8.0 8.9 8.5 9.3C8.9 9.5 9.1 9.7 9.1 10.0C9.1 10.4 8.6 10.7 7.9 10.7C7.2 10.7 6.7 10.5 6.4 10.3L6.1 11.5C6.6 11.7 7.2 11.8 7.9 11.8C9.2 11.8 10.0 11.2 10.0 10.2C10.0 8.8 8.8 8.7 8.3 8.3C7.9 8.1 7.7 7.9 7.7 7.6C7.7 7.2 8.2 7.0 8.8 7.0C9.4 7.0 9.9 7.2 10.2 7.4L10.4 6.6ZM15.1 4.8L13.7 11.2H12.3L11.3 5.9C11.1 5.3 10.9 5.0 10.4 4.8H12.8L13.1 8.7L13.8 4.8H15.1ZM17.9 8.5L18.6 4.8H20.1L18.8 11.2H17.5L15.9 6.1C15.7 5.5 15.4 4.8 14.6 4.8H16.7L17.2 8.2C17.2 8.3 17.6 8.5 17.9 8.5Z" fill="white"/>
      </svg>
    );
  }
  if (brand === 'mastercard') {
    return (
      <svg className="w-10 h-6 filter drop-shadow-sm transition-all" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="15" rx="3.5" fill="#151313"/>
        <circle cx="9.5" cy="7.5" r="4.2" fill="#EB001B"/>
        <circle cx="14.5" cy="7.5" r="4.2" fill="#F79E1B" fillOpacity="0.85"/>
      </svg>
    );
  }
  if (brand === 'amex') {
    return (
      <svg className="w-10 h-6 filter drop-shadow-sm transition-all" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="15" rx="3.5" fill="#016FD0"/>
        <text x="3.5" y="9.5" fill="white" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.2">AMEX</text>
      </svg>
    );
  }
  if (brand === 'discover') {
    return (
      <svg className="w-10 h-6 filter drop-shadow-sm transition-all" viewBox="0 0 24 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="24" height="15" rx="3.5" fill="#E85E00"/>
        <circle cx="14" cy="7.5" r="2.8" fill="white" opacity="0.5"/>
        <text x="2" y="9.5" fill="white" fontSize="4.2" fontWeight="bold" fontFamily="sans-serif">DISCOVER</text>
      </svg>
    );
  }
  return <CreditCard className="w-5 h-5 text-stone-400" />;
};

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'card', // 'card', 'cash', 'wallet'
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });

  // Processing & Success State
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [receiptData, setReceiptData] = useState(null);

  // PayPal Mock Simulation State
  const [isPaypalOpen, setIsPaypalOpen] = useState(false);
  const [isPaypalLoggedIn, setIsPaypalLoggedIn] = useState(false);
  const [isPaypalLoggingIn, setIsPaypalLoggingIn] = useState(false);
  const [isPaypalAuthorizing, setIsPaypalAuthorizing] = useState(false);
  const [isPaypalAuthorized, setIsPaypalAuthorized] = useState(false);

  // Receipt Order Timeline State
  const [timelineStep, setTimelineStep] = useState(0);

  // Format Helper Functions
  const getCardBrand = (number) => {
    const cleanNumber = number.replace(/\D/g, '');
    if (cleanNumber.startsWith('4')) return 'visa';
    if (/^(5[1-5]|2[2-7])/.test(cleanNumber)) return 'mastercard';
    if (/^(34|37)/.test(cleanNumber)) return 'amex';
    if (/^6/.test(cleanNumber)) return 'discover';
    return 'unknown';
  };

  const formatCardNumber = (value) => {
    const clean = value.replace(/\D/g, '').slice(0, 16);
    return clean.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatCardExpiry = (value) => {
    const clean = value.replace(/\D/g, '').slice(0, 4);
    if (clean.length >= 3) {
      return `${clean.slice(0, 2)}/${clean.slice(2)}`;
    }
    return clean;
  };

  const formatCardCvv = (value, brand) => {
    const maxLen = brand === 'amex' ? 4 : 3;
    return value.replace(/\D/g, '').slice(0, maxLen);
  };

  // Form Change Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData((prev) => ({ ...prev, cardNumber: formatted }));
  };

  const handleCardExpiryChange = (e) => {
    const formatted = formatCardExpiry(e.target.value);
    setFormData((prev) => ({ ...prev, cardExpiry: formatted }));
  };

  const handleCardCvvChange = (e) => {
    const brand = getCardBrand(formData.cardNumber);
    const formatted = formatCardCvv(e.target.value, brand);
    setFormData((prev) => ({ ...prev, cardCvv: formatted }));
  };

  const handlePaymentSelect = (method) => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
  };

  // Order Placement Submit
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Enforce billing checks depending on payment selection
    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber || !formData.cardExpiry || !formData.cardCvv) {
        alert('Please fill out all credit card credentials.');
        return;
      }
      const cleanNum = formData.cardNumber.replace(/\D/g, '');
      if (cleanNum.length < 15) {
        alert('Please enter a valid Credit Card number.');
        return;
      }
      if (formData.cardExpiry.length < 5) {
        alert('Please enter card expiry date (MM/YY).');
        return;
      }
      if (formData.cardCvv.length < 3) {
        alert('Please enter a valid card CVV.');
        return;
      }
    }

    if (formData.paymentMethod === 'wallet' && !isPaypalAuthorized) {
      alert('Please click the PayPal button above and pre-authorize your wallet first.');
      return;
    }

    // Launch multi-step checkout processing overlay
    setIsProcessing(true);
    setProcessingStep(0);

    const prepTimes = cart.map((item) => {
      const minutes = parseInt(item.prepTime);
      return isNaN(minutes) ? 15 : minutes;
    });
    const maxPrepTime = Math.max(...prepTimes, 15);
    const eta = maxPrepTime + 15;

    // Sequential step advancement simulation
    setTimeout(() => setProcessingStep(1), 1100);
    setTimeout(() => setProcessingStep(2), 2200);
    setTimeout(() => setProcessingStep(3), 3300);
    setTimeout(() => {
      const generatedOrderId = `BB-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedOrderId);
      
      setReceiptData({
        orderId: generatedOrderId,
        customerName: formData.name,
        phone: formData.phone,
        address: formData.address,
        paymentMethod: formData.paymentMethod,
        items: [...cart],
        total: cartTotal,
        eta: eta,
      });

      setIsProcessing(false);
      setIsOrdered(true);
      clearCart();
    }, 4500);
  };

  // Auto-advancing timeline simulation on receipt
  useEffect(() => {
    let interval;
    if (isOrdered) {
      interval = setInterval(() => {
        setTimelineStep((prev) => {
          if (prev >= 4) {
            clearInterval(interval);
            return 4;
          }
          return prev + 1;
        });
      }, 15000);
    }
    return () => clearInterval(interval);
  }, [isOrdered]);

  if (isOrdered && receiptData) {
    /* REDESIGNED PREMIUM RECEIPT VIEW */
    const paymentLabels = {
      card: 'Stripe Credit Card',
      cash: 'Cash on Delivery',
      wallet: 'PayPal Verified Balance',
    };

    return (
      <div className="max-w-2xl mx-auto px-4 pt-32 pb-24 animate-fade-in font-sans print:pt-6 print:pb-6 print:px-0">
        
        {/* Receipt Card Container */}
        <div className="bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 rounded-3xl p-6 sm:p-10 shadow-2xl text-center space-y-8 relative overflow-hidden print:border-none print:shadow-none">
          
          {/* Confetti aesthetic ribbon */}
          <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-primary-500 via-gold-500 to-primary-500 print:hidden" />
          
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full inline-block animate-bounce-soft shadow-lg shadow-emerald-500/10 print:hidden">
            <CheckCircle className="w-14 h-14" />
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl font-bold text-stone-900 dark:text-white print:text-stone-900">
              Gourmet Order Confirmed
            </h1>
            <p className="text-sm text-stone-400 dark:text-stone-450 font-light leading-relaxed max-w-md mx-auto print:text-stone-600">
              Your epicurean experience has begun! Our master chefs have commenced preparation of your gourmet dishes.
            </p>
          </div>

          {/* Delivery ETA Board */}
          <div className="p-5 bg-stone-50 dark:bg-dark-850 rounded-2xl border border-stone-200/20 dark:border-stone-800/20 max-w-md mx-auto print:bg-stone-50 print:border-stone-200">
            <p className="text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1 print:text-stone-500">
              Estimated Delivery ETA
            </p>
            <p className="text-3xl font-bold text-primary-500">
              {receiptData.eta} Minutes
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-450 mt-1.5 font-light print:text-stone-600">
              Order ID: <span className="font-mono font-bold text-stone-700 dark:text-stone-200">{receiptData.orderId}</span>
            </p>
          </div>

          {/* High-End Tear-off Dashed Line Divider */}
          <div className="relative h-px border-t border-dashed border-stone-250 dark:border-stone-800 my-8">
            <div className="absolute top-1/2 -left-10 -translate-y-1/2 w-6 h-6 bg-stone-50 dark:bg-dark-950 rounded-full border-r border-stone-200/60 dark:border-stone-800/40 print:hidden" />
            <div className="absolute top-1/2 -right-10 -translate-y-1/2 w-6 h-6 bg-stone-50 dark:bg-dark-950 rounded-full border-l border-stone-200/60 dark:border-stone-800/40 print:hidden" />
          </div>

          {/* Customer & Delivery Invoice Data */}
          <div className="text-left max-w-md mx-auto space-y-4">
            <h3 className="font-serif text-base font-bold text-stone-850 dark:text-stone-200 border-b border-stone-100 dark:border-stone-850 pb-2">
              Delivery Invoice Details
            </h3>

            <div className="text-xs space-y-2 text-stone-500 dark:text-stone-400 font-medium">
              <div className="flex justify-between">
                <span className="text-stone-400 font-normal">Customer Name</span>
                <span className="text-stone-900 dark:text-stone-200 font-bold">{receiptData.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400 font-normal">Contact Phone</span>
                <span className="text-stone-900 dark:text-stone-200 font-bold">{receiptData.phone}</span>
              </div>
              <div className="flex justify-between items-start gap-4">
                <span className="text-stone-400 font-normal">Delivery Address</span>
                <span className="text-stone-900 dark:text-stone-200 font-bold text-right max-w-[220px] truncate">{receiptData.address}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400 font-normal">Method of Payment</span>
                <span className="text-stone-900 dark:text-stone-200 font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  {paymentLabels[receiptData.paymentMethod]}
                </span>
              </div>
            </div>

            <h3 className="font-serif text-base font-bold text-stone-850 dark:text-stone-200 pt-6 border-t border-stone-100 dark:border-stone-850 pb-2">
              Items Purchased
            </h3>

            <div className="space-y-3.5">
              {receiptData.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-xs text-stone-500 dark:text-stone-400">
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 flex items-center justify-center font-bold bg-stone-100 dark:bg-dark-800 text-stone-600 dark:text-stone-300 rounded text-[10px]">
                      {item.quantity}x
                    </span>
                    <span className="font-bold text-stone-800 dark:text-stone-250 truncate max-w-[180px]">{item.name}</span>
                  </div>
                  <span className="font-bold text-stone-900 dark:text-stone-100">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Total Block */}
            <div className="flex justify-between items-center font-bold text-base border-t border-dashed border-stone-250 dark:border-stone-800 pt-4 text-stone-950 dark:text-white">
              <span>Grand Total</span>
              <span className="text-primary-500 text-xl font-extrabold">${receiptData.total.toFixed(2)}</span>
            </div>
          </div>

          {/* High-End Tear-off Dashed Line Divider */}
          <div className="relative h-px border-t border-dashed border-stone-250 dark:border-stone-800 my-8 print:hidden">
            <div className="absolute top-1/2 -left-10 -translate-y-1/2 w-6 h-6 bg-stone-50 dark:bg-dark-950 rounded-full border-r border-stone-200/60 dark:border-stone-800/40" />
            <div className="absolute top-1/2 -right-10 -translate-y-1/2 w-6 h-6 bg-stone-50 dark:bg-dark-950 rounded-full border-l border-stone-200/60 dark:border-stone-800/40" />
          </div>

          {/* Live Interactive Delivery Timeline */}
          <div className="border-t border-stone-100 dark:border-stone-850 pt-6 text-left max-w-md mx-auto space-y-5 print:hidden">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-base font-bold text-stone-850 dark:text-stone-200">
                Gourmet Live Tracker
              </h3>
              <span className="px-2.5 py-0.5 bg-primary-50 dark:bg-primary-950/40 text-primary-500 border border-primary-200/40 text-[9px] font-bold rounded-full animate-pulse uppercase tracking-wider">
                Live Status
              </span>
            </div>

            {/* Timeline track nodes */}
            <div className="space-y-4 pl-1 relative border-l-2 border-stone-150 dark:border-stone-850 ml-2.5 py-1">
              {[
                {
                  title: 'Order Received',
                  desc: 'Bites & Brews kitchen received your selection',
                },
                {
                  title: 'Chef Preparation',
                  desc: 'Master chefs are crafting your gourmet dishes',
                },
                {
                  title: 'Gourmet Quality Check',
                  desc: 'Assuring temperature, aroma, and aesthetics',
                },
                {
                  title: 'Swiftest Courier Dispatch',
                  desc: 'Gourmet box loaded in insulated transport',
                },
                {
                  title: 'Delivered & Served',
                  desc: 'Gourmet meal arrived at your doorstep. Bon Appétit!',
                },
              ].map((step, idx) => {
                const isCompleted = timelineStep >= idx;
                const isActive = timelineStep === idx;
                
                return (
                  <div key={idx} className="relative pl-6 select-none group">
                    {/* Node Bullet Circle */}
                    <span className={`absolute left-0 top-1.5 -translate-x-[50%] w-4.5 h-4.5 rounded-full flex items-center justify-center text-[8px] font-bold transition-all duration-500 border-2 ${
                      isCompleted
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/20'
                        : isActive
                        ? 'bg-primary-500 border-primary-500 text-white animate-pulse shadow-md shadow-primary-500/20'
                        : 'bg-white dark:bg-dark-900 border-stone-200 dark:border-stone-800 text-stone-400'
                    }`}>
                      {isCompleted ? <Check className="w-2.5 h-2.5" /> : idx + 1}
                    </span>
                    
                    <div className="space-y-0.5">
                      <h4 className={`text-xs font-bold transition-colors ${
                        isActive ? 'text-primary-500' : isCompleted ? 'text-stone-850 dark:text-stone-250' : 'text-stone-400 dark:text-stone-600'
                      }`}>
                        {step.title}
                      </h4>
                      <p className={`text-[10px] leading-relaxed transition-colors ${
                        isActive ? 'text-stone-600 dark:text-stone-350 font-medium' : isCompleted ? 'text-stone-500 dark:text-stone-450' : 'text-stone-400/70 dark:text-stone-600/70'
                      }`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Timeline Control Info panel */}
            <div className="pt-2.5 flex justify-between items-center text-[10px] text-stone-400">
              <span className="flex items-center gap-1 font-medium text-stone-450">
                <Info className="w-3.5 h-3.5 text-stone-400" />
                Updates automatically or simulate below
              </span>
              {timelineStep < 4 && (
                <button
                  type="button"
                  onClick={() => setTimelineStep((prev) => Math.min(prev + 1, 4))}
                  className="px-2.5 py-1 bg-stone-50 hover:bg-stone-100 dark:bg-dark-850 dark:hover:bg-dark-800 text-stone-700 dark:text-stone-300 rounded font-bold border border-stone-200/50 dark:border-stone-800/40 transition-colors cursor-pointer"
                >
                  Advance Stage →
                </button>
              )}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4 print:hidden">
            <Link
              to="/"
              className="bg-primary-500 hover:bg-primary-600 text-white font-bold text-xs py-3.5 px-6 rounded-xl shadow-md transition-all inline-block hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              Return to Homepage
            </Link>
            <button
              onClick={() => window.print()}
              className="bg-stone-100 hover:bg-stone-200 dark:bg-dark-800 dark:hover:bg-dark-750 text-stone-700 dark:text-stone-300 border border-stone-250/20 dark:border-stone-800/45 font-bold text-xs py-3.5 px-6 rounded-xl transition-all inline-flex items-center justify-center space-x-2 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Invoice</span>
            </button>
            <Link
              to="/menu"
              className="bg-stone-900 hover:bg-stone-850 text-white border border-stone-800 font-bold text-xs py-3.5 px-6 rounded-xl transition-all inline-block hover:scale-[1.02] active:scale-[0.98]"
            >
              Order Something Else
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 space-y-12 animate-fade-in font-sans">
      
      {/* Back Button */}
      <div>
        <Link
          to="/menu"
          className="inline-flex items-center space-x-2 text-stone-500 hover:text-primary-500 font-bold transition-colors text-xs tracking-wider uppercase"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menu</span>
        </Link>
      </div>

      {cart.length === 0 ? (
        /* Empty Checkout state */
        <div className="bg-white dark:bg-dark-900 p-12 rounded-3xl border border-stone-200/50 dark:border-stone-800/40 text-center max-w-md mx-auto space-y-6 glow-primary">
          <div className="p-4 bg-stone-50 dark:bg-dark-850 text-stone-400 rounded-full inline-block">
            <ShoppingBag className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-stone-900 dark:text-white">
              No Dishes to Checkout
            </h2>
            <p className="text-xs text-stone-400 leading-relaxed font-light font-sans">
              Your gourmet basket is empty. Please visit our kitchen selections to choose your dishes first.
            </p>
          </div>
          <Link
            to="/menu"
            className="bg-primary-500 hover:bg-primary-600 text-white font-bold text-xs py-3.5 px-6 rounded-xl shadow-md transition-colors inline-block"
          >
            Explore Gourmet Menu
          </Link>
        </div>
      ) : (
        /* Active Checkout Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Checkout Form (Left 7-columns) */}
          <div className="lg:col-span-7 bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 p-6 sm:p-10 rounded-3xl shadow-sm glow-primary">
            
            <form onSubmit={handlePlaceOrder} className="space-y-8">
              
              <div>
                <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white mb-1">
                  Delivery Details
                </h2>
                <p className="text-xs text-stone-400 font-light font-sans">
                  Please enter your delivery credentials. Delivery is guaranteed within 45 minutes.
                </p>
              </div>

              {/* Input Fields */}
              <div className="space-y-5">
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450 flex items-center">
                    <User className="w-3.5 h-3.5 mr-1.5 text-primary-500" />
                    <span>Customer Name</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter recipient full name"
                    className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  
                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450 flex items-center">
                      <Phone className="w-3.5 h-3.5 mr-1.5 text-primary-500" />
                      <span>Phone Number</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all font-sans"
                    />
                  </div>

                  {/* Delivery Location Address */}
                  <div className="space-y-2 sm:col-span-1">
                    <label htmlFor="address" className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-450 flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1.5 text-primary-500" />
                      <span>Delivery Address</span>
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Street address, Suite, Apt, Floor"
                      className="w-full px-4 py-3 bg-stone-50 dark:bg-dark-850 border border-stone-200/50 dark:border-stone-800/40 rounded-xl text-sm font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all font-sans"
                    />
                  </div>

                </div>

              </div>

              {/* Payment Methods Selector */}
              <div className="space-y-4">
                <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
                  Payment Method
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Credit Card Tile */}
                  <button
                    type="button"
                    onClick={() => handlePaymentSelect('card')}
                    className={`flex flex-col items-center justify-center p-4.5 rounded-2xl border text-center transition-all cursor-pointer ${
                      formData.paymentMethod === 'card'
                        ? 'border-primary-500 bg-primary-50/20 dark:bg-primary-950/20 text-primary-500'
                        : 'border-stone-200/60 dark:border-stone-800/40 bg-stone-50 dark:bg-dark-850 text-stone-500 dark:text-stone-400 hover:border-stone-300 dark:hover:border-stone-750'
                    }`}
                  >
                    <CreditCard className="w-6 h-6 mb-2.5" />
                    <span className="text-xs font-bold tracking-wide">Credit Card</span>
                  </button>

                  {/* Cash Tile */}
                  <button
                    type="button"
                    onClick={() => handlePaymentSelect('cash')}
                    className={`flex flex-col items-center justify-center p-4.5 rounded-2xl border text-center transition-all cursor-pointer ${
                      formData.paymentMethod === 'cash'
                        ? 'border-primary-500 bg-primary-50/20 dark:bg-primary-950/20 text-primary-500'
                        : 'border-stone-200/60 dark:border-stone-800/40 bg-stone-50 dark:bg-dark-850 text-stone-500 dark:text-stone-400 hover:border-stone-300 dark:hover:border-stone-750'
                    }`}
                  >
                    <Coins className="w-6 h-6 mb-2.5" />
                    <span className="text-xs font-bold tracking-wide">Cash on Delivery</span>
                  </button>

                  {/* Digital Wallet Tile */}
                  <button
                    type="button"
                    onClick={() => handlePaymentSelect('wallet')}
                    className={`flex flex-col items-center justify-center p-4.5 rounded-2xl border text-center transition-all cursor-pointer ${
                      formData.paymentMethod === 'wallet'
                        ? 'border-primary-500 bg-primary-50/20 dark:bg-primary-950/20 text-primary-500'
                        : 'border-stone-200/60 dark:border-stone-800/40 bg-stone-50 dark:bg-dark-850 text-stone-500 dark:text-stone-400 hover:border-stone-300 dark:hover:border-stone-750'
                    }`}
                  >
                    <Sparkles className="w-6 h-6 mb-2.5" />
                    <span className="text-xs font-bold tracking-wide font-serif italic text-lg tracking-wider select-none leading-none">PayPal</span>
                  </button>
                </div>

                {/* Sub Card inputs if 'card' selected */}
                {formData.paymentMethod === 'card' && (
                  <div className="p-5 bg-stone-50 dark:bg-dark-850 rounded-2xl border border-stone-200/50 dark:border-stone-800/40 space-y-4 animate-slide-up">
                    
                    <div className="space-y-2">
                      <label htmlFor="cardNumber" className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          required={formData.paymentMethod === 'card'}
                          value={formData.cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="4000 1234 5678 9010"
                          className="w-full pl-3.5 pr-14 py-2.5 bg-white dark:bg-dark-900 border border-stone-250/20 dark:border-stone-800/40 rounded-xl text-xs font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary-500 font-sans"
                        />
                        <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                          <CardBrandLogo brand={getCardBrand(formData.cardNumber)} />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="cardExpiry" className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400">Expiry Date</label>
                        <input
                          type="text"
                          id="cardExpiry"
                          name="cardExpiry"
                          required={formData.paymentMethod === 'card'}
                          value={formData.cardExpiry}
                          onChange={handleCardExpiryChange}
                          placeholder="MM/YY"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-900 border border-stone-250/20 dark:border-stone-800/40 rounded-xl text-xs font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary-500 font-sans"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="cardCvv" className="text-[10px] uppercase font-bold text-stone-500 dark:text-stone-400">CVV</label>
                        <input
                          type="text"
                          id="cardCvv"
                          name="cardCvv"
                          required={formData.paymentMethod === 'card'}
                          value={formData.cardCvv}
                          onChange={handleCardCvvChange}
                          placeholder="123"
                          className="w-full px-3.5 py-2.5 bg-white dark:bg-dark-900 border border-stone-250/20 dark:border-stone-800/40 rounded-xl text-xs font-medium text-stone-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary-500 font-sans"
                        />
                      </div>
                    </div>

                    <p className="text-[9px] text-stone-400 flex items-center gap-1 leading-none pt-1">
                      <Lock className="w-3 h-3 text-stone-400" />
                      Secured by standard Stripe AES-256 client tokenization.
                    </p>
                  </div>
                )}

                {/* Sub PayPal instructions if 'wallet' selected */}
                {formData.paymentMethod === 'wallet' && (
                  <div className="p-5 bg-gold-50/10 dark:bg-gold-950/10 rounded-2xl border border-gold-300/30 text-center space-y-4 animate-slide-up">
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setIsPaypalOpen(true)}
                        className="px-6 py-2.5 bg-[#FFC439] hover:bg-[#F2B522] active:scale-[0.98] rounded-xl flex items-center justify-center space-x-2 font-bold cursor-pointer transition-all shadow shadow-gold-500/10 text-stone-900 border border-amber-300/80 hover:shadow-lg"
                      >
                        <span className="font-serif italic text-lg tracking-wider text-blue-900 leading-none">Pay</span>
                        <span className="font-serif italic text-lg tracking-wider text-sky-500 -ml-1 leading-none">Pal</span>
                      </button>
                    </div>
                    <p className="text-[10px] text-stone-400 font-semibold leading-relaxed">
                      {isPaypalAuthorized ? (
                        <span className="text-emerald-600 dark:text-emerald-500 flex items-center justify-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> PayPal Verified: sandeep.culinary@gourmet.com
                        </span>
                      ) : (
                        "Click the button above to secure and authorize your PayPal Gourmet Balance."
                      )}
                    </p>
                  </div>
                )}

                {/* Cash on Delivery Details */}
                {formData.paymentMethod === 'cash' && (
                  <div className="p-5 bg-stone-50 dark:bg-dark-850 rounded-2xl border border-stone-200/50 dark:border-stone-800/40 space-y-2 animate-slide-up font-sans">
                    <p className="text-xs font-bold text-stone-700 dark:text-stone-300">
                      Standard Cash on Delivery
                    </p>
                    <p className="text-[10px] text-stone-400 leading-relaxed font-light">
                      Please ensure someone is available at your delivery location with exact cash or mobile barcode payment upon courier arrival. Swift preparation is underway!
                    </p>
                  </div>
                )}
              </div>

              {/* Place Order CTA Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full flex items-center justify-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-primary-500/10 hover:shadow-primary-500/20 transition-all disabled:opacity-50 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                {isProcessing ? (
                  <span className="text-sm">Processing Gourmet Transaction...</span>
                ) : (
                  <span>Place Your Gourmet Order (${cartTotal.toFixed(2)})</span>
                )}
              </button>

            </form>
          </div>

          {/* Sticky Order Summary Card (Right 5-columns) */}
          <div className="lg:col-span-5 bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 lg:sticky lg:top-24">
            <div className="flex items-center space-x-2 border-b border-stone-100 dark:border-stone-850 pb-4">
              <ShoppingBag className="w-5 h-5 text-primary-500" />
              <h3 className="font-serif text-lg font-bold text-stone-900 dark:text-white">
                Order Summary
              </h3>
            </div>

            {/* List of checkout items */}
            <div className="max-h-[300px] overflow-y-auto space-y-4 pr-1">
              {cart.map((item) => {
                const isVeg = item.type === 'veg';
                return (
                  <div key={item.id} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded-md flex-shrink-0 bg-stone-100 dark:bg-dark-800"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center space-x-1">
                          <span className={isVeg ? 'veg-border scale-50' : 'nonveg-border scale-50'}>
                            <span className={isVeg ? 'veg-dot' : 'nonveg-dot'} />
                          </span>
                          <h4 className="font-serif font-bold text-stone-900 dark:text-white truncate max-w-[140px]">
                            {item.name}
                          </h4>
                        </div>
                        <span className="text-[10px] text-stone-400 font-semibold block mt-0.5 font-sans">
                          {item.quantity}x @ ${item.price.toFixed(2)} each
                        </span>
                      </div>
                    </div>
                    <span className="font-bold text-stone-900 dark:text-stone-100 pl-3">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Price Calculations */}
            <div className="border-t border-stone-100 dark:border-stone-850 pt-5 space-y-3 font-sans">
              <div className="flex justify-between text-xs text-stone-500">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-700 dark:text-stone-300">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-stone-500">
                <span>Gourmet Delivery Fee</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wide">
                  Free
                </span>
              </div>
              <div className="flex justify-between text-xs text-stone-500">
                <span>Taxes & Service fees</span>
                <span className="font-bold text-stone-700 dark:text-stone-300">
                  $0.00
                </span>
              </div>

              <div className="flex justify-between items-center font-bold text-sm border-t border-stone-100 dark:border-stone-900 pt-4 text-stone-950 dark:text-white">
                <span className="font-serif">Total Payable</span>
                <span className="text-primary-500 text-base">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* FULL-SCREEN MOCK STRIPE PAYMENT PROGRESS OVERLAY */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 backdrop-blur-md animate-fade-in font-sans">
          <div className="bg-white dark:bg-dark-900 border border-stone-200/60 dark:border-stone-800/40 rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl space-y-6 text-center animate-scale-in relative overflow-hidden">
            
            {/* Elegant top color band */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-500 via-gold-500 to-primary-500" />
            
            <div className="relative inline-flex items-center justify-center p-6 bg-primary-50 dark:bg-primary-950/30 text-primary-500 rounded-full animate-pulse">
              <Lock className="w-10 h-10 absolute animate-ping opacity-25" />
              <Lock className="w-10 h-10 relative" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                Secure Payment Channel
              </h3>
              <p className="text-xs text-stone-400 dark:text-stone-450 font-light max-w-xs mx-auto leading-relaxed">
                Your transaction details are encrypted using tokenized protocols and cleared securely.
              </p>
            </div>

            {/* Sub-steps checklist */}
            <div className="space-y-3 pt-2 text-left max-w-xs mx-auto text-xs font-semibold">
              {[
                'Establishing SSL secure handshake...',
                'Authenticating billing credentials...',
                'Clearing gourmet charge with credit network...',
                'Registering order in chef kitchen database...'
              ].map((stepText, idx) => {
                const isActive = processingStep === idx;
                const isDone = processingStep > idx;
                return (
                  <div key={idx} className={`flex items-center space-x-3 transition-colors duration-300 ${
                    isActive ? 'text-primary-500 font-bold' : isDone ? 'text-emerald-500' : 'text-stone-400 dark:text-stone-600'
                  }`}>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold border transition-colors ${
                      isActive ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 animate-pulse text-primary-500' : isDone ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-500' : 'border-stone-200 dark:border-stone-800 text-stone-400 dark:text-stone-600'
                    }`}>
                      {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                    </span>
                    <span>{stepText}</span>
                  </div>
                );
              })}
            </div>

            {/* Spinner indicator */}
            <div className="pt-4 flex justify-center">
              <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
            </div>
          </div>
        </div>
      )}

      {/* SECURE MOCK PAYPAL MODAL DIALOG */}
      {isPaypalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-sm animate-fade-in font-sans">
          <div className="bg-[#fcfcfa] text-[#2c2c2c] border border-stone-200/80 rounded-2xl w-full max-w-md mx-4 shadow-2xl flex flex-col overflow-hidden animate-scale-in">
            
            {/* PayPal Header */}
            <div className="bg-[#003087] px-6 py-4 flex justify-between items-center border-b border-[#00246b]">
              <div className="flex items-center space-x-1.5 select-none">
                <span className="font-serif italic text-xl font-extrabold tracking-wider text-white">Pay</span>
                <span className="font-serif italic text-xl font-extrabold tracking-wider text-[#0079C1] -ml-1">Pal</span>
              </div>
              <span className="text-[10px] font-bold tracking-wider text-[#98b6ea] uppercase flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#0079C1]" /> Secure Gateway
              </span>
            </div>

            {!isPaypalLoggedIn ? (
              /* Step A: Login Page */
              <div className="p-6 sm:p-8 space-y-6">
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-stone-900">Pay with PayPal</h3>
                  <p className="text-xs text-stone-500 font-medium font-sans">Log in to your PayPal account to pre-authorize the transaction.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Email Address</label>
                    <input
                      type="email"
                      defaultValue="sandeep.culinary@gourmet.com"
                      disabled
                      className="w-full px-3.5 py-2.5 bg-stone-100/50 border border-stone-250 rounded-xl text-xs font-bold text-stone-700 focus:outline-none font-sans"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Password</label>
                    <input
                      type="password"
                      defaultValue="••••••••••••"
                      disabled
                      className="w-full px-3.5 py-2.5 bg-stone-100/50 border border-stone-250 rounded-xl text-xs font-bold text-stone-700 focus:outline-none font-sans"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsPaypalLoggingIn(true);
                    setTimeout(() => {
                      setIsPaypalLoggedIn(true);
                      setIsPaypalLoggingIn(false);
                    }, 1200);
                  }}
                  disabled={isPaypalLoggingIn}
                  className="w-full bg-[#0079C1] hover:bg-[#005ea6] text-white font-bold py-3 rounded-xl transition-colors text-xs shadow-md shadow-blue-500/10 flex items-center justify-center space-x-2 cursor-pointer font-sans"
                >
                  {isPaypalLoggingIn ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Authenticating Profile...</span>
                    </>
                  ) : (
                    <span>Log In to PayPal</span>
                  )}
                </button>
                
                <button
                  type="button"
                  onClick={() => setIsPaypalOpen(false)}
                  className="w-full text-center text-xs font-bold text-stone-500 hover:text-stone-700 transition-colors cursor-pointer font-sans"
                >
                  Cancel and Return
                </button>
              </div>
            ) : (
              /* Step B: Balance Authorization */
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex justify-between items-start border-b border-stone-100 pb-4 font-sans">
                  <div>
                    <p className="text-xs text-stone-400 font-bold">Billing Account</p>
                    <p className="text-sm font-bold text-stone-850">Sandeep Culinary</p>
                    <p className="text-[10px] text-stone-500">sandeep.culinary@gourmet.com</p>
                  </div>
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-700 text-[9px] font-bold tracking-wider rounded border border-emerald-200 uppercase">
                    Verified
                  </span>
                </div>

                {/* Balance summary panel */}
                <div className="p-4 bg-stone-50 border border-stone-150 rounded-xl space-y-2 font-sans">
                  <div className="flex justify-between text-xs font-semibold text-stone-500">
                    <span>Merchant</span>
                    <span className="text-stone-800 font-bold">Bites & Brews Gourmet</span>
                  </div>
                  <div className="flex justify-between text-xs font-semibold text-stone-500">
                    <span>Wallet Source</span>
                    <span className="text-emerald-600 font-bold">$2,450.00 Available</span>
                  </div>
                  <div className="border-t border-stone-200/60 pt-2 flex justify-between text-xs font-bold text-stone-900">
                    <span>Authorized total</span>
                    <span className="text-lg text-primary-500">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaypalAuthorizing(true);
                      setTimeout(() => {
                        setIsPaypalAuthorized(true);
                        setIsPaypalAuthorizing(false);
                        setIsPaypalOpen(false);
                      }, 1500);
                    }}
                    disabled={isPaypalAuthorizing}
                    className="w-full bg-[#FFC439] hover:bg-[#F2B522] text-stone-900 font-bold py-3.5 rounded-xl transition-all text-xs flex items-center justify-center space-x-2 border border-amber-300 shadow-md cursor-pointer font-sans"
                  >
                    {isPaypalAuthorizing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-stone-950" />
                        <span>Authorizing Wallet Account...</span>
                      </>
                    ) : (
                      <span>Authorize Balance & Pay</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPaypalLoggedIn(false);
                    }}
                    className="w-full text-center text-xs font-bold text-[#0079C1] hover:text-[#005ea6] transition-colors cursor-pointer font-sans"
                  >
                    Switch Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default Checkout;

import React from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const Notification = () => {
  const { notification } = useCart();
  const { show, message, type } = notification;

  if (!show) return null;

  const bgStyles = {
    success: 'bg-emerald-50 dark:bg-emerald-950/90 border-emerald-500 text-emerald-800 dark:text-emerald-200',
    info: 'bg-amber-50 dark:bg-amber-950/90 border-amber-500 text-amber-800 dark:text-amber-200',
    error: 'bg-rose-50 dark:bg-rose-950/90 border-rose-500 text-rose-800 dark:text-rose-200',
  };

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    info: <Info className="w-5 h-5 text-amber-500" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500" />,
  };

  return (
    <div className="fixed top-24 right-4 z-50 max-w-sm w-full bg-white dark:bg-dark-900 shadow-2xl rounded-xl border-l-4 p-4 animate-slide-up glass overflow-hidden">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {icons[type] || icons.success}
        </div>
        <div className="flex-1 pt-0.5">
          <p className="text-sm font-semibold tracking-wide">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default Notification;

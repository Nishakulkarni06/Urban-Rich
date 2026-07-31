import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        
        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-400">Privilege Club</span>
        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-3">
          Join The Dominal Circle
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto font-light leading-relaxed mb-8">
          Subscribe to receive private invitations to new linen & khadi drop launches, VIP preview sales, and seasonal lookbooks.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-2 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-6 py-4 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Thank you for subscribing! Welcome to Dominal Circle.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-white border border-slate-300 text-slate-900 text-xs pl-11 pr-4 py-3.5 focus:outline-none focus:border-slate-900 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-4">
          By subscribing, you agree to our privacy terms. Unsubscribe at any time.
        </p>

      </div>
    </section>
  );
};

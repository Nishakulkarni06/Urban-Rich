import React from 'react';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Vikramaditya Sharma",
    role: "Verified Buyer",
    location: "Mumbai",
    rating: 5,
    text: "The architectural linen shirt is unmatched in quality. The weight of the flax and precision stitching feel like bespoke tailoring from Milan.",
    product: "Architectural Oversized Linen Shirt"
  },
  {
    id: 2,
    name: "Ananya Deshmukh",
    role: "Verified Buyer",
    location: "Bengaluru",
    rating: 5,
    text: "Bought the pure cotton dress for my daughter. Breathable, hypoallergenic, and looks incredibly charming. Will definitely buy more from the kids range!",
    product: "Girls Pure Cotton Embroidered Dress"
  },
  {
    id: 3,
    name: "Rohan Kapoor",
    role: "Verified Buyer",
    location: "Delhi",
    rating: 5,
    text: "Authentic handwoven Khadi that doesn’t lose shape after washing. Super breathable and feels premium for both casual workdays and traditional functions.",
    product: "Handwoven Khadi Casual Kurta"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">Patron Feedback</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold mt-2">What Our Clients Say</h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div 
              key={rev.id} 
              className="bg-slate-950 p-8 border border-slate-800 flex flex-col justify-between relative group hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex text-amber-400 gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm font-light leading-relaxed text-slate-300 italic mb-6">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <p className="text-xs font-bold uppercase tracking-wider text-white">{rev.name}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                  <span>{rev.role} • {rev.location}</span>
                  <span className="text-slate-400 font-semibold">{rev.product}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

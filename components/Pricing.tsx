
import React from 'react';
import { PRICING_PLANS } from '../constants';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Transparent Pricing</h2>
          <p className="text-slate-500 font-medium">Simple, scalable pricing that grows with your business.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, i) => (
            <div 
              key={plan.name}
              className={`relative p-12 rounded-[32px] border transition-all duration-500 hover:-translate-y-2 flex flex-col group ${
                plan.isPopular 
                  ? 'bg-white border-indigo-200 shadow-2xl shadow-indigo-100 ring-2 ring-indigo-50' 
                  : 'bg-white border-slate-100 shadow-xl shadow-slate-100/50'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg shadow-indigo-200">
                  Most Popular
                </div>
              )}

              <div className="mb-10">
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-slate-900">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-sm text-slate-400 font-bold">/month</span>}
                </div>
              </div>

              <div className="flex-1 space-y-5 mb-12">
                {plan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className={`mt-1.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.isPopular ? 'bg-indigo-100' : 'bg-slate-50'}`}>
                      <Check className={`w-3 h-3 ${plan.isPopular ? 'text-indigo-600' : 'text-slate-400'}`} />
                    </div>
                    <span className="text-sm font-bold text-slate-600">{feat}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all active:scale-95 ${
                plan.isPopular 
                  ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-200 hover:bg-emerald-700' 
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[11px] text-slate-400 font-black tracking-widest uppercase">14-day free trial • No credit card required</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;

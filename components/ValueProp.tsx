
import React from 'react';
import { AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';

const ValueProp: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">From Scattered to Systematic</h2>
        <p className="text-slate-500 max-w-2xl mx-auto mb-16 font-medium">
          Scaling a business is hard enough. Don't let manual tasks and missed leads be the bottleneck that stops your growth.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Before */}
          <div className="p-10 rounded-[32px] bg-slate-50 border border-slate-100 text-left opacity-80 hover:opacity-100 transition-all group">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 border border-slate-200 shadow-sm">
              <AlertCircle className="w-7 h-7 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-6">Before Affinior</h3>
            <ul className="space-y-5">
              {['Manual lead tracking', 'Missed follow-ups', 'Repetitive daily tasks', 'Disjointed data sources'].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-slate-500 text-sm font-medium">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* With - High Energy Emerald */}
          <div className="p-10 rounded-[32px] bg-indigo-600 text-left border border-indigo-700 shadow-2xl shadow-indigo-100 relative overflow-hidden group text-white">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-[80px]" />
            <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/30">
              <CheckCircle2 className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-6">With Affinior</h3>
            <ul className="space-y-5">
              {['Automated lead capture', 'AI-powered calling', 'Seamless workflows', 'Unified CRM hub'].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-white text-sm font-medium">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 shadow-[0_0_10px_rgba(52,211,153,1)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Results - Energetic Metrics */}
          <div className="p-10 rounded-[32px] bg-white border border-slate-100 text-left hover:border-emerald-200 transition-all shadow-lg shadow-slate-100/50">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 border border-emerald-100">
              <TrendingUp className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-6">The Results</h3>
            <div className="space-y-8">
              <div className="group">
                <p className="text-3xl font-black text-indigo-600 group-hover:translate-x-1 transition-transform origin-left">10x Faster</p>
                <p className="text-sm text-slate-500 mt-1 font-semibold">Lead response time</p>
              </div>
              <div className="pt-6 border-t border-slate-50 group">
                <p className="text-3xl font-black text-emerald-600 group-hover:translate-x-1 transition-transform origin-left">3x More</p>
                <p className="text-sm text-slate-500 mt-1 font-semibold">Booked appointments</p>
              </div>
              <div className="pt-6 border-t border-slate-50 group">
                <p className="text-3xl font-black text-amber-500 group-hover:translate-x-1 transition-transform origin-left">90% Saved</p>
                <p className="text-sm text-slate-500 mt-1 font-semibold">Operational time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;

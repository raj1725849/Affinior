
import React from 'react';
import { Play, Calendar, Zap, Mic, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden gradient-mesh min-h-screen flex items-center">
      {/* Subtle Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-100/30 rounded-full blur-[80px] -z-10" />

      <div className="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-center lg:text-left space-y-8 animate-fadeInUp">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
            <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-widest">Affinior v2.4 Now Live</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-slate-900">
            Transform Chaos Into <br />
            <span className="bg-gradient-to-r from-indigo-600 to-emerald-500 bg-clip-text text-transparent">
              Automated Growth
            </span>
          </h1>

          <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
            Affinior builds intelligent business systems that capture leads, close deals with AI voice agents, and automate workflows—so you can focus on scaling, not scrambling.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button className="group relative px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all active:scale-95 flex items-center gap-2">
              Book a Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border-2 border-slate-100 bg-white text-slate-700 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center gap-2">
              <Play className="w-5 h-5 text-indigo-600 fill-indigo-600" />
              Watch it work
            </button>
          </div>

          <div className="pt-8 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 mb-4 tracking-widest uppercase">Trusted by 500+ Growing Businesses</p>
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-10 gap-y-4 opacity-40">
              <img src="https://picsum.photos/id/101/120/40" alt="logo1" className="h-6 w-auto grayscale" />
              <img src="https://picsum.photos/id/102/120/40" alt="logo2" className="h-6 w-auto grayscale" />
              <img src="https://picsum.photos/id/103/120/40" alt="logo3" className="h-6 w-auto grayscale" />
              <img src="https://picsum.photos/id/104/120/40" alt="logo4" className="h-6 w-auto grayscale" />
            </div>
          </div>
        </div>

        <div className="flex-1 relative group animate-fadeIn">
          <div className="relative z-10 w-full aspect-[4/3] max-w-[600px] mx-auto bg-white rounded-[32px] shadow-2xl overflow-hidden border border-slate-100 p-8 flex flex-col">
             {/* Clean UI Mockup */}
             <div className="flex items-center justify-between mb-8">
               <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-slate-200" />
                 <div className="w-3 h-3 rounded-full bg-slate-200" />
                 <div className="w-3 h-3 rounded-full bg-slate-200" />
               </div>
               <div className="h-6 w-32 bg-slate-50 rounded-lg" />
             </div>
             
             <div className="flex-1 grid grid-cols-2 gap-6">
               <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-50">
                 <div className="text-[11px] font-bold text-indigo-600 mb-2 uppercase tracking-widest">Active Leads</div>
                 <div className="text-4xl font-black text-slate-900">1,284</div>
                 <div className="mt-4 flex items-end gap-1 h-16">
                    {[0.5, 0.8, 0.4, 0.9, 0.6, 0.7].map((h, i) => (
                      <div key={i} className="flex-1 bg-indigo-200 rounded-t-md" style={{height: `${h*100}%`}} />
                    ))}
                 </div>
               </div>
               <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-50">
                 <div className="text-[11px] font-bold text-emerald-600 mb-2 uppercase tracking-widest">Conv. Rate</div>
                 <div className="text-4xl font-black text-slate-900">12.4%</div>
                 <div className="mt-4 h-16 flex flex-col justify-end gap-2">
                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[70%]" />
                    </div>
                    <div className="h-2 w-2/3 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[40%]" />
                    </div>
                 </div>
               </div>
             </div>

             <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-4">
               <div className="w-12 h-12 bg-white shadow-sm rounded-xl flex items-center justify-center text-indigo-600">
                 <Mic className="w-6 h-6" />
               </div>
               <div className="flex-1">
                 <div className="h-2 w-1/2 bg-slate-200 rounded-full mb-3" />
                 <div className="flex gap-1 items-center">
                    {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="h-4 w-1 bg-indigo-300 rounded-full" style={{height: `${Math.random()*16 + 8}px`}} />)}
                 </div>
               </div>
             </div>
          </div>

          {/* Floating UI */}
          <div className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl shadow-xl animate-float z-20 border-emerald-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-emerald-600 uppercase">Confirmed</p>
                <p className="text-xs font-bold text-slate-800">Demo Scheduled</p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl shadow-xl animate-float delay-1000 z-20 border-indigo-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-indigo-600 uppercase">Automated</p>
                <p className="text-xs font-bold text-slate-800">Flow Connected</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

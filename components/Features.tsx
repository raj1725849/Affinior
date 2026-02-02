
import React, { useState } from 'react';
import { FEATURES_DATA } from '../constants';
import { Check, Mic, Layout } from 'lucide-react';

const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="platform" className="py-24 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Three Pillars of Business Growth</h2>
          <p className="text-slate-500 font-medium">Integrated solutions designed to fuel your expansion.</p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {FEATURES_DATA.map((feature, idx) => (
            <button
              key={feature.id}
              onClick={() => setActiveTab(idx)}
              className={`px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center gap-4 border group/btn relative overflow-hidden ${
                activeTab === idx 
                  ? 'bg-white text-indigo-600 border-indigo-100 shadow-xl shadow-indigo-100/50 scale-[1.05]' 
                  : 'bg-transparent text-slate-500 border-slate-200 hover:bg-white hover:border-indigo-100 hover:shadow-lg hover:shadow-indigo-100/20 hover:scale-[1.02] hover:text-indigo-600'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} text-white flex items-center justify-center transition-all duration-300 shadow-md ${activeTab === idx ? 'scale-110 rotate-3' : 'group-hover/btn:scale-110 group-hover/btn:rotate-6 group-hover/btn:shadow-indigo-200'}`}>
                {feature.icon}
              </div>
              <span className="relative z-10">{feature.title}</span>
              
              {/* Subtle background glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/0 via-indigo-50/30 to-indigo-50/0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-[40px] overflow-hidden border border-slate-100 shadow-2xl shadow-slate-200/50">
          <div className="flex flex-col lg:flex-row min-h-[550px]">
            {/* Text Side */}
            <div key={`text-${activeTab}`} className="flex-1 p-12 lg:p-20 space-y-10 animate-fadeInUp">
              <div>
                <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">{FEATURES_DATA[activeTab].headline}</h3>
                <p className="text-lg text-slate-500 leading-relaxed max-w-lg font-medium">{FEATURES_DATA[activeTab].description}</p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {FEATURES_DATA[activeTab].items.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-slate-700">
                    <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${FEATURES_DATA[activeTab].color} flex items-center justify-center text-white shadow-sm`}>
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <button className={`px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:scale-105 transition-all active:scale-95`}>
                  Learn more
                </button>
              </div>
            </div>

            {/* Visual Side */}
            <div key={`visual-${activeTab}`} className="flex-1 bg-slate-50/50 p-12 lg:p-20 flex items-center justify-center relative overflow-hidden animate-fadeIn">
               {/* Clean Visualization */}
               <div className="relative z-10 w-full max-w-sm aspect-square bg-white rounded-[32px] shadow-xl p-10 border border-slate-100 group transition-transform duration-700 hover:rotate-1">
                  
                  {activeTab === 0 && (
                    <div className="space-y-8 h-full flex flex-col justify-center">
                      <div className="flex items-center justify-between">
                         <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                           <Layout className="w-5 h-5" />
                         </div>
                         <div className="h-2 w-24 bg-slate-100 rounded-full" />
                      </div>
                      <div className="w-full h-36 border-2 border-dashed border-indigo-100 rounded-3xl flex items-center justify-center bg-indigo-50/30">
                        <div className="text-indigo-400 text-[10px] font-black tracking-widest uppercase">Pipeline Analyzer</div>
                      </div>
                      <div className="space-y-4">
                        {[0.8, 0.4].map((w, idx) => (
                           <div key={idx} className="h-4 w-full bg-slate-50 rounded-full overflow-hidden">
                             <div className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out" style={{ width: `${w * 100}%` }} />
                           </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {activeTab === 1 && (
                    <div className="flex flex-col items-center justify-center h-full space-y-10">
                      <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center border border-emerald-200 relative">
                        <Mic className="w-12 h-12 text-emerald-600" />
                        <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-20" />
                      </div>
                      <div className="w-full space-y-6">
                        <div className="h-2 w-2/3 bg-slate-100 rounded-full mx-auto" />
                        <div className="flex gap-2 justify-center items-center h-12">
                          {[1,2,3,4,5,6,7].map(i => (
                            <div key={i} className="w-2 bg-emerald-400 rounded-full" style={{ height: `${30 + Math.sin(i * 0.8) * 20}px` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  {activeTab === 2 && (
                    <div className="space-y-6 h-full flex flex-col justify-center">
                      {[
                        {color: 'indigo', w: '100%'},
                        {color: 'emerald', w: '80%'},
                        {color: 'amber', w: '60%'}
                      ].map((node, i) => (
                        <div key={i} className="flex items-center gap-5">
                          <div className={`w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100`}>
                            <div className={`w-3 h-3 rounded-full bg-${node.color}-500 shadow-md`} />
                          </div>
                          <div className="flex-1 h-3 bg-slate-50 rounded-full overflow-hidden">
                             <div className={`h-full bg-${node.color}-500 rounded-full`} style={{ width: node.w }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
               </div>

               {/* Subtle Background Overlay */}
               <div className={`absolute inset-0 opacity-5 bg-gradient-to-br ${FEATURES_DATA[activeTab].color} transition-all duration-700`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;


import React from 'react';
import { Home, Layout, Briefcase, Zap, DollarSign, Users } from 'lucide-react';
import { NavBar } from './components/ui/tubelight-navbar';
import { Logo, AffiniorWordmark } from './components/Logo';
import Hero from './components/Hero';
import ValueProp from './components/ValueProp';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import { HOW_IT_WORKS, USE_CASES, FAQS } from './constants';
import { ChevronDown, Plus, Minus, TrendingUp, MessageSquare, Star } from 'lucide-react';

const App: React.FC = () => {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const navItems = [
    { name: 'Home', url: '#', icon: Home },
    { name: 'Platform', url: '#platform', icon: Layout },
    { name: 'Solutions', url: '#solutions', icon: Briefcase },
    { name: 'Pricing', url: '#pricing', icon: DollarSign },
    { name: 'Demo', url: '#demo', icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-white selection:bg-indigo-600 selection:text-white">
      {/* Centered Floating Animated Navbar */}
      <NavBar items={navItems} />
      
      {/* Brand Watermark for Top Left */}
      <div className="fixed top-6 left-8 z-50 hidden lg:flex items-center gap-3 pointer-events-none group">
        <Logo size={36} className="drop-shadow-sm group-hover:scale-110 transition-transform duration-300" />
        <AffiniorWordmark className="text-2xl text-slate-900" />
      </div>

      <main>
        <Hero />
        
        <ValueProp />

        <Features />

        {/* How It Works */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">From Setup to Scale in 3 Steps</h2>
              <p className="text-slate-500 font-medium">A streamlined process to get your business humming.</p>
            </div>

            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-50 -translate-y-1/2 hidden md:block" />
              
              <div className="grid md:grid-cols-3 gap-10 relative z-10">
                {HOW_IT_WORKS.map((item, idx) => (
                  <div key={idx} className="group glass-card p-12 rounded-[32px] hover:-translate-y-2 transition-all duration-500 shadow-lg shadow-slate-100/50">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-10 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-md">
                      {React.cloneElement(item.icon as React.ReactElement, { className: "w-8 h-8" })}
                    </div>
                    <div className="text-6xl font-black text-slate-50 mb-6 transition-colors group-hover:text-indigo-50">{item.step}</div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section id="solutions" className="py-24 bg-slate-50">
          <div className="max-w-[1200px] mx-auto px-6">
             <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
               <div className="text-left">
                 <h2 className="text-4xl font-bold text-slate-900 mb-4">Built for Your Industry</h2>
                 <p className="text-slate-500 max-w-xl font-medium">Tailored systems that understand the specific language of your niche.</p>
               </div>
               <button className="text-indigo-600 text-sm font-bold flex items-center gap-2 hover:translate-x-1 transition-transform tracking-widest uppercase">
                 All Solutions <ChevronDown className="w-4 h-4 -rotate-90" />
               </button>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {USE_CASES.map((useCase, idx) => (
                 <div key={idx} className="bg-white p-10 rounded-[32px] border border-slate-100 shadow-xl shadow-slate-100/30 hover:shadow-2xl transition-all flex flex-col justify-between group cursor-default">
                    <div>
                      <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-900 mb-8 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                        {React.cloneElement(useCase.icon as React.ReactElement, { className: "w-6 h-6" })}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{useCase.title}</h3>
                      <p className="text-sm text-slate-500 mb-8 leading-relaxed font-medium">{useCase.desc}</p>
                    </div>
                    <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                       <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">{useCase.metric}</span>
                       <div className="flex items-center gap-1.5">
                         <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                         <span className="text-[10px] font-bold text-slate-400 uppercase">4.9/5 Rating</span>
                       </div>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-indigo-600 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-700 to-indigo-600 -z-10" />
          <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
             <div className="animate-fadeInUp" style={{animationDelay: '0ms'}}>
               <div className="text-5xl font-black mb-3 tracking-tighter">127%</div>
               <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest">Avg Conversion Boost</p>
             </div>
             <div className="animate-fadeInUp" style={{animationDelay: '100ms'}}>
               <div className="text-5xl font-black mb-3 tracking-tighter">4.2hrs</div>
               <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest">Saved Daily / Employee</p>
             </div>
             <div className="animate-fadeInUp" style={{animationDelay: '200ms'}}>
               <div className="text-5xl font-black mb-3 tracking-tighter">98.7%</div>
               <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest">CSAT Score</p>
             </div>
             <div className="animate-fadeInUp" style={{animationDelay: '300ms'}}>
               <div className="text-5xl font-black mb-3 tracking-tighter">$2.3M</div>
               <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest">Revenue Generated</p>
             </div>
          </div>
        </section>

        <Pricing />

        {/* FAQ Section */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Common Questions</h2>
              <p className="text-slate-500 font-medium">Everything you need to know about scaling with Affinior.</p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all duration-300 shadow-sm">
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                  >
                    <span className="font-bold text-slate-700">{faq.question}</span>
                    <div className="text-slate-400">
                      {openFaq === idx ? <Minus className="w-5 h-5 text-indigo-600" /> : <Plus className="w-5 h-5" />}
                    </div>
                  </button>
                  {openFaq === idx && (
                    <div className="px-8 pb-8 text-slate-500 leading-relaxed text-sm font-medium animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="demo" className="py-32 bg-slate-900 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500 rounded-full blur-[100px]" />
          </div>
          
          <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
            <div className="text-white space-y-10 animate-fadeInUp">
              <h2 className="text-6xl font-bold leading-tight tracking-tight">Ready to <br />Transform Your <br />Business?</h2>
              <p className="text-xl text-slate-400 leading-relaxed max-w-md font-medium">Join 500+ operators who have stopped scrambling and started scaling with automated intelligence.</p>
              
              <ul className="space-y-6">
                {[
                  {text: 'No coding required', color: '#6366F1'},
                  {text: '500+ tool integrations', color: '#10B981'},
                  {text: '24/7 AI-powered support', color: '#F59E0B'}
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-slate-300 font-bold">
                    <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                      <TrendingUp className="w-4 h-4" style={{ color: item.color }} />
                    </div>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-12 rounded-[40px] shadow-2xl animate-fadeIn">
              <h3 className="text-3xl font-bold text-slate-900 mb-10">Get Your Free System Demo</h3>
              <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">First Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-bold" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Last Name</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-bold" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Work Email</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-bold" placeholder="john@company.com" />
                </div>
                <button className="w-full py-5 mt-4 bg-emerald-600 text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95">
                  Confirm Booking
                </button>
                <p className="text-center text-[10px] text-slate-400 mt-6 font-bold uppercase tracking-tight">14-DAY FREE TRIAL • NO CREDIT CARD REQUIRED</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-[60]">
        <button className="w-16 h-16 bg-indigo-600 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group relative">
          <MessageSquare className="w-7 h-7" />
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white flex items-center justify-center">
             <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default App;

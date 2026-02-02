
import React from 'react';
import { Twitter, Linkedin, Github, Youtube, ArrowRight } from 'lucide-react';
import { Logo, AffiniorWordmark } from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-16 mb-24">
          <div className="col-span-2 space-y-10">
            <div className="flex items-center gap-3">
              <Logo size={48} className="drop-shadow-lg" />
              <AffiniorWordmark className="text-3xl text-white" />
            </div>
            <p className="text-slate-400 max-w-xs leading-relaxed font-semibold">
              The modern business system builder for high-growth operations. Automate everything, focus on scaling.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Youtube, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:border-indigo-500 transition-all text-slate-400 hover:text-white">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-slate-600">Product</h4>
            <ul className="space-y-5 text-slate-400 text-sm font-bold">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">API Docs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-slate-600">Company</h4>
            <ul className="space-y-5 text-slate-400 text-sm font-bold">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Security</a></li>
            </ul>
          </div>

          <div className="col-span-2">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-8 text-slate-600">Stay Updated</h4>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-semibold">Get our monthly digest on business automation.</p>
            <form className="flex gap-3">
              <input 
                type="email" 
                placeholder="Work email" 
                className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-bold text-white"
              />
              <button className="w-12 h-12 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-500 transition-all flex items-center justify-center shadow-lg shadow-indigo-900/40">
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-600 text-[10px] font-black uppercase tracking-widest">
          <p>© 2024 AFFINIOR INC. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-indigo-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

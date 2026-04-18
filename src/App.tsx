import React from 'react';
import HeroSection from './components/HeroSection';
import { Code2, Layout, Rocket, CheckCircle2 } from 'lucide-react';

const services = [
  {
    title: 'Web Development',
    description: 'High-performance, scalable web applications built with modern frameworks.',
    icon: <Code2 className="w-8 h-8 text-brand-500" />
  },
  {
    title: 'UI/UX Design',
    description: 'User-centric designs that convert visitors into loyal customers.',
    icon: <Layout className="w-8 h-8 text-brand-500" />
  },
  {
    title: 'Digital Strategy',
    description: 'Data-driven approaches to scale your online presence and reach.',
    icon: <Rocket className="w-8 h-8 text-brand-500" />
  }
];

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-extrabold text-brand-700 tracking-tight">DevAgency</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-slate-600 hover:text-brand-600 transition-colors">Services</a>
              <a href="#portfolio" className="text-slate-600 hover:text-brand-600 transition-colors">Portfolio</a>
              <a href="#about" className="text-slate-600 hover:text-brand-600 transition-colors">About</a>
              <a href="#contact" className="bg-brand-600 text-white px-5 py-2 rounded-full hover:bg-brand-700 transition-all">Contact Us</a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <HeroSection />

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Expertise</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">We combine technical excellence with creative design to build digital products that stand out.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-brand-900 rounded-3xl p-8 md:p-16 text-white overflow-hidden relative">
              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to transform your digital presence?</h2>
                  <p className="text-brand-100 text-lg mb-8">Join 50+ companies that have scaled their business with our custom solutions.</p>
                  <ul className="space-y-4 mb-8">
                    {['Customized Solutions', 'Fast Turnaround', 'Dedicated Support'].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <CheckCircle2 className="text-brand-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="bg-white text-brand-900 px-8 py-3 rounded-full font-bold hover:bg-brand-50 transition-colors">
                    Get a Free Quote
                  </button>
                </div>
                <div className="hidden md:block">
                  <div className="aspect-square bg-brand-700/30 rounded-full flex items-center justify-center">
                    <Rocket className="w-32 h-32 text-brand-500 opacity-50" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} DevAgency. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
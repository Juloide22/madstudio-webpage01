
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    interest: 'Architectural Visualization',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! Our team will get back to you shortly.');
  };

  return (
    <div className="bg-background-dark min-h-screen pt-40 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left: Contact Info & Map */}
          <div className="space-y-12">
            <div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight mb-6">
                Let's visualize <br/> <span className="text-primary">your vision.</span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed font-light">
                Start a project or just say hello. We are ready to bring your architectural concepts to life with photorealistic precision.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white">Visit our Studio</h3>
              <div className="group relative h-80 w-full overflow-hidden rounded-3xl border border-white/5 shadow-2xl">
                {/* Mock Map Image */}
                <img 
                  alt="Map of Madrid design district area" 
                  className="h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdkmdzt81FK-VfwGN5xlLkXOTEcgUOvwv5gdSiF8MPd2GD6ldat4vwrD7YZ17x0CRgPLU7A8TOaGkIw5ytMoiUPi6IR7lVbgerTLI1SeyVwjhpgZ2HcLmrWws8jVuB6sDhrN4alfJ2NqCUf_sSXyIT--wf-Z1VQgxvHP_8Vd9DPI8qU14sWpyPASBV-4oJ7VaqEkoZpXhQxcNbVkidfKv2c8JE14rqyB7c54opmoXB-p_U2hW--KvR0Yik2yHeLf9sTdMSnnCwouA" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-8 left-8 flex items-start gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-2xl">
                    <span className="material-symbols-outlined text-3xl">location_on</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-white">MAD Headquarters</span>
                    <span className="text-gray-300">123 Architecture Ave, Design District</span>
                    <span className="text-gray-400">Madrid, Spain</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a href="mailto:hello@mad-studio.com" className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/5 bg-surface-dark p-8 transition-all hover:border-primary/50 hover:-translate-y-1">
                  <span className="material-symbols-outlined text-primary text-4xl">mail</span>
                  <span className="text-lg font-bold text-white">Email Us</span>
                  <span className="text-sm text-gray-400">hello@mad-studio.com</span>
                </a>
                <a href="tel:+34910000000" className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/5 bg-surface-dark p-8 transition-all hover:border-primary/50 hover:-translate-y-1">
                  <span className="material-symbols-outlined text-primary text-4xl">call</span>
                  <span className="text-lg font-bold text-white">Call Us</span>
                  <span className="text-sm text-gray-400">+34 91 000 00 00</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-surface-dark/40 backdrop-blur-xl border border-white/5 p-10 md:p-14 rounded-[2.5rem] shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-white uppercase tracking-widest ml-1">Name</label>
                  <div className="relative">
                    <input 
                      required
                      type="text" 
                      className="w-full rounded-2xl border border-white/10 bg-background-dark/50 p-5 text-lg font-medium text-white placeholder-gray-600 focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={e => setFormState({...formState, name: e.target.value})}
                    />
                    <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-gray-600">person</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-white uppercase tracking-widest ml-1">Email</label>
                  <div className="relative">
                    <input 
                      required
                      type="email" 
                      className="w-full rounded-2xl border border-white/10 bg-background-dark/50 p-5 text-lg font-medium text-white placeholder-gray-600 focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                      placeholder="your.email@company.com"
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                    />
                    <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-gray-600">mail</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-white uppercase tracking-widest ml-1">Interest</label>
                  <div className="relative">
                    <select 
                      className="w-full appearance-none rounded-2xl border border-white/10 bg-background-dark/50 p-5 text-lg font-medium text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      value={formState.interest}
                      onChange={e => setFormState({...formState, interest: e.target.value})}
                    >
                      <option>Architectural Visualization</option>
                      <option>Interior Rendering</option>
                      <option>Animation / Walkthrough</option>
                      <option>VR Experience</option>
                      <option>Other</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-6 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none">expand_more</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-white uppercase tracking-widest ml-1">Project Brief</label>
                  <textarea 
                    required
                    className="w-full h-40 resize-none rounded-2xl border border-white/10 bg-background-dark/50 p-5 text-lg font-medium text-white placeholder-gray-600 focus:border-primary focus:ring-1 focus:ring-primary transition-all" 
                    placeholder="Tell us about your timeline, scale, and vision..."
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-primary px-8 text-xl font-bold text-white transition-all hover:bg-primary/90 hover:scale-[1.02] active:scale-95 shadow-xl shadow-primary/30"
              >
                <span>Send Message</span>
                <span className="material-symbols-outlined text-2xl">send</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

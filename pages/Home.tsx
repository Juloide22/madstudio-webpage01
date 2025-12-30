
import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import ProjectCard from '../components/ProjectCard';

const Home: React.FC = () => {
  const featuredWorks = PROJECTS.slice(0, 3);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* BG Layer */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC52vxzcB2JsnEZDdUv_uxx3iFmsmM3ptGxgIJvPmAuGRf9xxHcNU_dV3iItxwBTCEUkEykQRgeSFKMAc41EjN3NURJMImrR-e7NlrJIh1_zQAqpxYeHk3nOHKZfJtVWdk8_JbYoSg9S69zCHvfNV5Bc3JLiRd1fK0oV5RF81E4Nk58Okt0kv5b_HXGe2PWAsbE5SwX6yBAgC7MCwBQRuRKbHKcJWbqnLbQrNdy5Kc9u3ibJSVt7VopqNzoU2Zzx6gp_8a3TDPeeP4")' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background-dark" />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-background-dark via-background-dark/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pb-20 pt-32">
          <div className="max-w-xl space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 w-fit">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs font-bold text-primary tracking-wide uppercase">New Portfolio 2024</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
                Crafting <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Atmosphere</span>
              </h1>
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-md font-medium">
                High-end architectural visualization for the world's visionaries. We turn blueprints into emotions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/portfolio" 
                className="flex items-center justify-center rounded-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white text-base font-bold tracking-wide transition-all shadow-lg shadow-primary/25"
              >
                Explore Projects
              </Link>
              <Link 
                to="/contact" 
                className="flex items-center justify-center rounded-lg h-14 px-8 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white text-base font-bold tracking-wide transition-all"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-24 px-6 bg-background-dark relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-2">Portfolio</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white">Featured Works</h3>
            </div>
            <div className="flex gap-4">
               <button className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/40 hover:text-white hover:border-white transition-all">
                  <span className="material-symbols-outlined">arrow_back</span>
               </button>
               <button className="flex size-10 items-center justify-center rounded-full bg-white text-black hover:bg-primary hover:text-white transition-all">
                  <span className="material-symbols-outlined">arrow_forward</span>
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {featuredWorks.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-16 flex justify-center">
            <Link to="/portfolio" className="group flex items-center gap-2 text-white/60 hover:text-white font-bold transition-all">
               <span>VIEW ALL PROJECTS</span>
               <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 px-6 bg-surface-dark/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
               <h2 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
               <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">Visualizing the<br/>unbuilt world.</h3>
               <p className="text-gray-400 text-lg leading-relaxed mb-10">
                  We specialize in photorealistic 3D rendering, cinematic animation, and immersive VR experiences. Our process blends technical precision with artistic storytelling.
               </p>
               <Link to="/services" className="bg-white text-black px-8 py-4 rounded-xl font-bold text-sm tracking-wide uppercase hover:bg-primary hover:text-white transition-all shadow-xl">
                  Explore Services
               </Link>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
               <img 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvDWbaCPEnQ-_HatyFoI-vjAE-wGk9EO_TqHyKSRNc7OVEP3VmVU70VbU5P02WR-cbCdwdmZbe3_k4ei-CTSM8BN1oyqZmhrVNpv0if-dWfQaRazJhxgSMsTmyv1iZdMzVhJHfhTrJGztfFccWGfuFBMV04TMBZimN_2Oiy9qsz7p4THjlWhyjIvzZxf8qomZPT7qXQPaBEHp2AdgMyUMneNW64S43JqDwpWPJqK-NOD6cZbat1p6TFdkOcL6zdJsbMYn-rl6GGFI" 
                 alt="Process" 
                 className="absolute inset-0 w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

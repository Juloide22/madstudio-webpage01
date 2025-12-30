
import React from 'react';
import { TEAM } from '../constants';
// Added missing Link import from react-router-dom
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="bg-background-dark min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex flex-col justify-end overflow-hidden pb-20">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDdb-KgkpoAxjyT76SmtxuAX147tPIEJHU5iGapC5MyCLcDK_zHmDfJgSymSoQUEe5aUw8296Xs6k07gBNTo5s2syMKJTb96FdkGw5-J9GyK0XUZBDYfg9NotAr3Hn4jsD-SmZBoXxhAt2HG9DXV2EWhpXokGMK6o84C5nRerea4J8QL7a8ec6xqPN1HKuB8o8PZ177pKhBbhHKpHX_oQqyhuabVZJcy6IpkNiMZekbULA7uq2UzioF5d069QwRoDxYzpvRJWRMIJM')" }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent" />
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <div className="mb-4 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Est. 2014</span>
          </div>
          <div className="flex flex-col gap-2 mb-6">
            <img 
              src="https://content.instruct-editing.com/images/334208e9-d419-480f-90ce-d98c2ca86d26.png" 
              alt="MAD Logo" 
              className="w-32 md:w-48 h-auto rounded-lg shadow-2xl mb-2"
            />
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white leading-[0.9]">
              STUDIO
            </h1>
          </div>
          <p className="max-w-md text-xl md:text-2xl font-light leading-relaxed text-gray-300 mb-10">
            More than renders, we create atmospheres that tell stories.
          </p>
          <button className="flex h-14 items-center gap-3 rounded-xl bg-primary px-8 text-base font-bold tracking-wide text-white transition-all hover:bg-blue-600 shadow-xl shadow-primary/30">
            <span className="material-symbols-outlined text-[24px]">play_circle</span>
            VER SHOWREEL 2024
          </button>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="relative z-20 -mt-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-0.5 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
          <div className="flex flex-col items-center justify-center py-10 gap-1 bg-surface-dark/40">
            <span className="text-3xl md:text-5xl font-black text-white">10+</span>
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-400 font-bold">Años</span>
          </div>
          <div className="flex flex-col items-center justify-center py-10 gap-1 bg-surface-dark/40">
            <span className="text-3xl md:text-5xl font-black text-white">500+</span>
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-400 font-bold">Proyectos</span>
          </div>
          <div className="flex flex-col items-center justify-center py-10 gap-1 bg-surface-dark/40">
            <span className="text-3xl md:text-5xl font-black text-white">Global</span>
            <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-gray-400 font-bold">Alcance</span>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 flex items-end justify-between">
            <h2 className="text-4xl font-bold tracking-tight text-white">Nuestra Filosofía</h2>
            <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-white/20 to-transparent ml-12 mb-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative overflow-hidden rounded-3xl bg-surface-dark border border-white/5 shadow-2xl">
              <div 
                className="h-[500px] w-full bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA1rRjgugRhRLbb5a33K5P7XW8kzYs7ajmxBoiExk536EUpFSD98dn_sgjZQ5ohjj2uJwYKDaeGeOKtzG_nWD9YhSzacvRq3TCRTfBMbz5O_pFbR9AHcBSw7NZ9tnVBA5m3gsYF5KorKRSwBS59mtU14GYso6Ay106FZsdpsWNlLwqpGzUpcP4DV8lPvWju7zdt2ZAz5V1PM8dhRZaippUDmh4Cm1aUNo295AtD-b2zMfNQDpKV7qxeFfxAvll3w5FhYcUu-hZJr2U')" }}
              >
                <div className="absolute inset-0 bg-black/30" />
              </div>
            </div>
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-white">Visión Artística</h3>
              <p className="text-xl font-light leading-relaxed text-gray-300 italic border-l-4 border-primary pl-8">
                "No solo modelamos geometría. Combinamos precisión técnica con narrativa cinematográfica para dar vida a espacios no construidos. Cada imagen es un cuadro, cada animación una película."
              </p>
              <p className="text-gray-400 leading-relaxed">
                Nuestra pasión por la arquitectura y el arte digital nos impulsa a buscar siempre la excelencia en cada píxel. Entendemos que nuestro trabajo es la primera impresión que sus clientes tendrán de sus proyectos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-32 bg-surface-dark/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl font-bold tracking-tight text-white mb-4">El Equipo</h2>
            <p className="text-xl text-gray-400">Mentes creativas detrás de la magia.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.map(member => (
              <div key={member.id} className="group relative h-[500px] overflow-hidden rounded-3xl bg-gray-800 shadow-2xl transition-transform duration-500 hover:-translate-y-2">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${member.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-10 w-full">
                  <p className="text-2xl font-bold text-white mb-1">{member.name}</p>
                  <p className="text-sm font-bold uppercase tracking-widest text-primary">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 bg-primary relative overflow-hidden text-center">
        <div className="absolute -right-20 -top-20 size-[600px] bg-white/10 rounded-full blur-[120px]" />
        <div className="absolute -left-20 bottom-0 size-[400px] bg-black/10 rounded-full blur-[100px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 flex flex-col items-center gap-10">
          <h2 className="text-5xl md:text-7xl font-black leading-tight text-white">
            ¿Listo para visualizar tu próximo proyecto?
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 font-medium max-w-2xl">
            Transformemos tus planos en una experiencia visual inolvidable.
          </p>
          <Link 
            to="/contact" 
            className="group flex h-16 px-12 items-center justify-center gap-4 rounded-2xl bg-white text-lg font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95"
          >
            <span>Iniciar Proyecto</span>
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;

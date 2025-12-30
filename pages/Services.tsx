
import React from 'react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="bg-background-dark min-h-screen">
      {/* Header Banner */}
      <section className="relative min-h-[70vh] w-full pt-40 pb-24 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBZi4FGPFlI091vHi9nDq9TzWqkOqBkAp9YLKwuoHdTtFlj5d9W6r48ATbgDW9iHc8x6-gh6Jt5iBWEedyUYflNlUkkeJWdCXL7HK3WLyWdEuXnAstrLPp5D6F4rWnV1Ll1UIQOlrV6rbrZJ1og_N0SBWYN1yPjbMh_D9SKSl642dhCgUxLoEXFHI3LicFKEMh_YY4rj7EYy75Soig4h0Nxp4SjJDlWCS3FizErg-P5unpCW3IlnqDeyRjW1FJdZHCdXwgTyn3rVfA")' }}
        />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-background-dark via-background-dark/60 to-black/40" />
        
        <div className="relative z-20 max-w-7xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="px-4 py-1.5 bg-primary/90 text-white text-xs font-bold uppercase tracking-widest rounded-full backdrop-blur-md shadow-xl">Estudio de Visualización</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-8 max-w-4xl tracking-tight">
            Visualizando lo <br/> No Construido
          </h1>
          <p className="text-gray-300 text-xl md:text-2xl font-light max-w-2xl leading-relaxed">
            Transformamos planos arquitectónicos en experiencias visuales inmersivas que venden ideas.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div>
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.3em] mb-3">Expertise</h2>
              <h3 className="text-4xl font-bold text-white tracking-tight">Nuestros Servicios</h3>
            </div>
            <Link to="/portfolio" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all group">
              Ver Portafolio <span className="material-symbols-outlined transition-all">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SERVICES.map(service => (
              <div 
                key={service.id} 
                className="group relative h-[500px] w-full overflow-hidden rounded-3xl shadow-2xl cursor-pointer transition-transform duration-500 hover:-translate-y-2"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="size-14 rounded-2xl bg-primary/20 backdrop-blur-xl border border-primary/30 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                    </div>
                    <span className="material-symbols-outlined text-white/50 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all">arrow_outward</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white tracking-tight">{service.title}</h3>
                  <p className="text-gray-300 font-medium leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why MAD */}
      <section className="py-32 bg-surface-dark/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white tracking-tight mb-16">Por qué elegir MAD</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: 'photo_camera', title: 'Fotorrealismo', desc: 'Calidad indistinguible de la realidad.' },
              { icon: 'bolt', title: 'Rapidez', desc: 'Entregas ágiles sin sacrificar calidad.' },
              { icon: 'palette', title: 'Arte', desc: 'Composición y color con enfoque artístico.' },
              { icon: 'forum', title: 'Comunicación', desc: 'Proceso transparente y colaborativo.' }
            ].map(item => (
              <div key={item.title} className="bg-background-dark p-8 rounded-3xl border border-white/5 flex flex-col gap-6 hover:border-primary/50 transition-colors group">
                <span className="material-symbols-outlined text-primary text-5xl group-hover:scale-110 transition-transform">{item.icon}</span>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-32 px-6 pb-48">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white tracking-tight mb-16">Nuestro Proceso</h2>
          <div className="relative pl-10 space-y-16 before:absolute before:inset-y-0 before:left-[19px] before:w-1 before:bg-white/5">
            {[
              { title: 'Concepto & Modelado', desc: 'Analizamos los planos y levantamos la geometría base del proyecto para definir volúmenes.' },
              { title: 'Texturizado & Iluminación', desc: 'Aplicamos materiales realistas y configuramos la iluminación natural o artificial.' },
              { title: 'Post-producción', desc: 'Ajustes finales de color, contraste y ambientación para lograr el look característico.' },
              { title: 'Entrega Final', desc: 'Archivos de alta resolución listos para impresión o plataformas web.' }
            ].map((step, idx) => (
              <div key={step.title} className="relative group">
                <div className={`absolute -left-[51px] mt-1 size-10 rounded-full border-4 border-background-dark z-10 flex items-center justify-center transition-all ${idx === 3 ? 'bg-primary' : 'bg-surface-dark group-hover:bg-primary'}`}>
                  {idx === 3 ? <span className="material-symbols-outlined text-white text-[20px]">check</span> : <span className="text-white text-sm font-bold">{idx + 1}</span>}
                </div>
                <div className="pl-6">
                  <h4 className="text-2xl font-bold text-white mb-3">{step.title}</h4>
                  <p className="text-gray-400 text-lg leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent z-50">
        <div className="max-w-7xl mx-auto">
          <Link 
            to="/contact" 
            className="w-full md:w-fit mx-auto h-16 px-10 bg-primary hover:bg-primary/90 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-2xl shadow-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Cotizar Proyecto</span>
            <span className="material-symbols-outlined text-2xl">send</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;

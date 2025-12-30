
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PROJECTS } from '../constants';

const ProjectDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-24">
        <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
        <Link to="/portfolio" className="text-primary hover:underline">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="bg-background-dark min-h-screen pb-24">
      {/* Hero */}
      <section className="relative h-[70vh] w-full">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background-dark" />
        
        {/* Actions Overlay */}
        <div className="absolute top-32 left-0 w-full z-10 px-6 flex items-center justify-between max-w-7xl mx-auto left-1/2 -translate-x-1/2">
          <button 
            onClick={() => navigate(-1)}
            className="flex size-12 items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex gap-3">
            <button className="flex size-12 items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors">
              <span className="material-symbols-outlined">favorite_border</span>
            </button>
            <button className="flex size-12 items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white hover:bg-black/40 transition-colors">
              <span className="material-symbols-outlined">share</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full px-6 pb-12 max-w-7xl mx-auto left-1/2 -translate-x-1/2">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-1.5 text-primary text-xs font-bold tracking-widest uppercase mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
              {project.category} • {project.year}
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-3xl">
              {project.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-300 text-lg mt-2">
              <span className="material-symbols-outlined text-primary">location_on</span>
              <span>{project.location}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats & Info */}
      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info Column */}
          <div className="lg:col-span-2 space-y-12 bg-background-dark/80 backdrop-blur-md p-8 rounded-2xl border border-white/5">
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">About the Project</h2>
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                {project.description || "A cutting-edge visualization project exploring the boundaries of digital architecture and emotional lighting."}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Technologies Used</h2>
              <div className="flex gap-3 flex-wrap">
                {(project.tech || ['3D Rendering', 'Lighting Study', 'Post-Production']).map(t => (
                  <div key={t} className="px-4 py-2 rounded-lg bg-surface-dark border border-white/5 text-gray-300 text-sm font-medium">
                    {t}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-8">Gallery</h2>
              <div className="grid grid-cols-1 gap-6">
                 {/* Reusing main image for gallery if no gallery provided */}
                 {(project.gallery || [project.image]).map((img, i) => (
                   <div key={i} className="aspect-video w-full rounded-2xl overflow-hidden group cursor-pointer border border-white/10">
                     <img src={img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={`View ${i+1}`} />
                   </div>
                 ))}
                 {/* Placeholder for more context */}
                 <div className="grid grid-cols-2 gap-6">
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-dark border border-white/10">
                       <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZi4FGPFlI091vHi9nDq9TzWqkOqBkAp9YLKwuoHdTtFlj5d9W6r48ATbgDW9iHc8x6-gh6Jt5iBWEedyUYflNlUkkeJWdCXL7HK3WLyWdEuXnAstrLPp5D6F4rWnV1Ll1UIQOlrV6rbrZJ1og_N0SBWYN1yPjbMh_D9SKSl642dhCgUxLoEXFHI3LicFKEMh_YY4rj7EYy75Soig4h0Nxp4SjJDlWCS3FizErg-P5unpCW3IlnqDeyRjW1FJdZHCdXwgTyn3rVfA" className="w-full h-full object-cover" alt="Detail 1" />
                    </div>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-dark border border-white/10">
                       <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvDWbaCPEnQ-_HatyFoI-vjAE-wGk9EO_TqHyKSRNc7OVEP3VmVU70VbU5P02WR-cbCdwdmZbe3_k4ei-CTSM8BN1oyqZmhrVNpv0if-dWfQaRazJhxgSMsTmyv1iZdMzVhJHfhTrJGztfFccWGfuFBMV04TMBZimN_2Oiy9qsz7p4THjlWhyjIvzZxf8qomZPT7qXQPaBEHp2AdgMyUMneNW64S43JqDwpWPJqK-NOD6cZbat1p6TFdkOcL6zdJsbMYn-rl6GGFI" className="w-full h-full object-cover" alt="Detail 2" />
                    </div>
                 </div>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <div className="space-y-6">
            <div className="bg-surface-dark p-8 rounded-2xl border border-white/5 sticky top-32 space-y-8">
              <div className="flex flex-col gap-1 border-b border-white/5 pb-4">
                <span className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Client</span>
                <span className="text-white text-lg font-bold">{project.client || 'Confidential Client'}</span>
              </div>
              <div className="flex flex-col gap-1 border-b border-white/5 pb-4">
                <span className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Year</span>
                <span className="text-white text-lg font-bold">{project.year}</span>
              </div>
              <div className="flex flex-col gap-1 border-b border-white/5 pb-4">
                <span className="text-xs uppercase tracking-widest text-primary font-bold mb-1">Type</span>
                <span className="text-white text-lg font-bold">{project.category}</span>
              </div>

              <Link 
                to="/contact" 
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
              >
                <span>Solicitar Proyecto Similar</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;

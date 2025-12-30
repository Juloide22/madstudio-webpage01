
import React, { useState } from 'react';
import { Category } from '../types';
import { PROJECTS } from '../constants';
import ProjectCard from '../components/ProjectCard';

const CATEGORIES: Category[] = ['All', 'Residential', 'Commercial', 'Cultural', 'Interior', 'Urban Planning', 'Competition'];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-8">Portafolio</h1>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-3 overflow-x-auto hide-scrollbar pb-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'bg-surface-dark border border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => (
            <div 
              key={project.id} 
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <ProjectCard 
                project={project} 
                aspect={idx % 4 === 0 ? 'video' : 'portrait'} 
              />
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="py-32 text-center">
            <p className="text-gray-500 text-lg">No projects found in this category.</p>
          </div>
        )}

        <div className="flex justify-center mt-20">
          <button className="flex items-center gap-2 px-8 py-4 rounded-xl bg-surface-dark border border-white/10 text-white text-sm font-bold tracking-wide hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-[20px]">add</span>
            LOAD MORE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

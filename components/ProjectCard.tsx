
import React from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  aspect?: 'square' | 'video' | 'portrait' | 'wide';
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, aspect = 'portrait' }) => {
  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    portrait: 'aspect-[4/5]',
    wide: 'aspect-[16/10]'
  };

  return (
    <Link 
      to={`/portfolio/${project.id}`}
      className="group block relative w-full overflow-hidden rounded-xl bg-surface-dark shadow-lg cursor-pointer transition-transform duration-300 active:scale-[0.98]"
    >
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 ${aspectClasses[aspect]}`}
        style={{ backgroundImage: `url(${project.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
      
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <div className="mb-2">
          <span className="px-2 py-1 rounded bg-white/20 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
            {project.category}
          </span>
        </div>
        <h3 className="text-white text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-300 text-sm font-medium mt-0.5">
          {project.location} {project.year && `• ${project.year}`}
        </p>
      </div>
    </Link>
  );
};

export default ProjectCard;

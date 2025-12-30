
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-dark border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-10">
        <Link to="/">
          <img 
            src="https://content.instruct-editing.com/images/334208e9-d419-480f-90ce-d98c2ca86d26.png" 
            alt="MAD Logo" 
            className="size-16 rounded-md shadow-lg"
          />
        </Link>
        
        <nav className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm font-medium text-white/50">
          <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
          <Link to="/portfolio" className="hover:text-white transition-colors">Portafolio</Link>
          <Link to="/services" className="hover:text-white transition-colors">Servicios</Link>
          <Link to="/about" className="hover:text-white transition-colors">Acerca de</Link>
          <Link to="/contact" className="hover:text-white transition-colors">Contacto</Link>
        </nav>

        <div className="flex gap-8">
          <a href="#" className="text-white/40 hover:text-primary transition-colors">
            <svg className="size-6 fill-current" viewBox="0 0 24 24">
              <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.48 2h.165zm-2.348 7.343a3.53 3.53 0 100 7.06 3.53 3.53 0 000-7.06zm.278-1.503a5.035 5.035 0 110 10.07 5.035 5.035 0 010-10.07zm6.523-1.042a.96.96 0 100 1.92.96.96 0 000-1.92z" />
            </svg>
          </a>
          <a href="#" className="text-white/40 hover:text-primary transition-colors">
            <svg className="size-6 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
        </div>

        <div className="text-center">
          <p className="text-xs font-medium text-white/30 uppercase tracking-[0.2em] mb-4">Trusted by visionaries</p>
          <div className="flex gap-8 opacity-20 grayscale grayscale-100">
            <span className="material-symbols-outlined text-3xl">token</span>
            <span className="material-symbols-outlined text-3xl">change_history</span>
            <span className="material-symbols-outlined text-3xl">diamond</span>
            <span className="material-symbols-outlined text-3xl">pentagon</span>
          </div>
        </div>

        <p className="text-xs text-white/20 font-medium text-center border-t border-white/5 pt-10 w-full max-w-sm">
          © 2024 MAD Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

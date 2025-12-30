
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

// Defined NavLink outside with explicit types to resolve children detection issues
interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children, isActive, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`text-sm font-medium transition-colors hover:text-white ${
      isActive ? 'text-white border-b border-white pb-0.5' : 'text-white/60'
    }`}
  >
    {children}
  </Link>
);

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background-dark/80 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="https://content.instruct-editing.com/images/334208e9-d419-480f-90ce-d98c2ca86d26.png" 
            alt="MAD Logo" 
            className="size-10 rounded-sm object-cover"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" isActive={isActive('/')} onClick={() => setMobileMenuOpen(false)}>Inicio</NavLink>
          <NavLink to="/portfolio" isActive={isActive('/portfolio')} onClick={() => setMobileMenuOpen(false)}>Portafolio</NavLink>
          <NavLink to="/services" isActive={isActive('/services')} onClick={() => setMobileMenuOpen(false)}>Servicios</NavLink>
          <NavLink to="/about" isActive={isActive('/about')} onClick={() => setMobileMenuOpen(false)}>Acerca de</NavLink>
          <NavLink to="/contact" isActive={isActive('/contact')} onClick={() => setMobileMenuOpen(false)}>Contacto</NavLink>
          <Link 
            to="/contact" 
            className="bg-primary hover:bg-primary/90 text-white text-xs font-bold tracking-wide uppercase px-5 py-2.5 rounded-full shadow-lg shadow-primary/25 transition-all"
          >
            Solicitar Presupuesto
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-[32px]">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-background-dark z-40 p-6 flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-300">
          <NavLink to="/" isActive={isActive('/')} onClick={() => setMobileMenuOpen(false)}>Inicio</NavLink>
          <NavLink to="/portfolio" isActive={isActive('/portfolio')} onClick={() => setMobileMenuOpen(false)}>Portafolio</NavLink>
          <NavLink to="/services" isActive={isActive('/services')} onClick={() => setMobileMenuOpen(false)}>Servicios</NavLink>
          <NavLink to="/about" isActive={isActive('/about')} onClick={() => setMobileMenuOpen(false)}>Acerca de</NavLink>
          <NavLink to="/contact" isActive={isActive('/contact')} onClick={() => setMobileMenuOpen(false)}>Contacto</NavLink>
          <Link 
            to="/contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="w-full bg-primary hover:bg-primary/90 text-white text-center text-sm font-bold tracking-wide uppercase py-4 rounded-xl shadow-lg shadow-primary/25"
          >
            Solicitar Presupuesto
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;

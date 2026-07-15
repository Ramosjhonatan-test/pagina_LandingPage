import { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-2' : 'py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-3 flex items-center justify-between shadow-xl`}>
          <div className="flex items-center space-x-2">
            <Rocket className="w-8 h-8 text-blue-400" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              CreativeVision
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white/80 hover:text-white transition-colors">Inicio</a>
            <a href="#services" className="text-white/80 hover:text-white transition-colors">Servicios</a>
            <a href="#portfolio" className="text-white/80 hover:text-white transition-colors">Portfolio</a>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 rounded-xl font-medium hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/20">
              Contáctanos
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4">
          <div className="backdrop-blur-xl bg-slate-900/90 border border-white/10 rounded-2xl p-4 flex flex-col space-y-4 shadow-2xl">
            <a href="#home" className="text-white/80 hover:text-white py-2" onClick={() => setMobileMenuOpen(false)}>Inicio</a>
            <a href="#services" className="text-white/80 hover:text-white py-2" onClick={() => setMobileMenuOpen(false)}>Servicios</a>
            <a href="#portfolio" className="text-white/80 hover:text-white py-2" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 rounded-xl font-medium w-full shadow-lg">
              Contáctanos
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

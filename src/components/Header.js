import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Start', href: '#home' },
    { label: 'O mnie', href: '#about' },
    { label: 'O soczewkach', href: '#lens-comparison' },
    { label: 'O zaćmie', href: '#CataractTest' },
    { label: 'Testy', href: '#overview' },
    { label: 'Kontakt', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      // Special handling for testimonials-booking to scroll to center
      if (href === '#testimonials-booking') {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-400 ${
      isScrolled 
        ? 'bg-white/98 backdrop-blur-md shadow-lg border-b border-slate-200/50' 
        : 'bg-white/95 backdrop-blur-sm shadow-sm'
    }`}>
      <div className="container mx-auto px-4 xs:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 xs:h-18 sm:h-20">
          {/* Elegant Professional Logo */}
          <div className="flex items-center space-x-2 xs:space-x-3 sm:space-x-4">
            <div className="relative">
              <div className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg xs:rounded-xl flex items-center justify-center shadow-lg border border-blue-200">
                <div className="text-white font-light text-sm xs:text-base sm:text-lg tracking-wider">
                  <span className="font-extralight">J</span><span className="font-medium">S</span>
                </div>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 xs:w-2.5 xs:h-2.5 sm:w-3 sm:h-3 bg-blue-800 rounded-full border-2 border-white"></div>
            </div>
            <div className="hidden xs:block">
              <div className="text-slate-900 font-bold text-sm xs:text-base sm:text-lg md:text-xl tracking-tight leading-tight">Dr. Janusz Skrzypecki</div>
              <div className="text-slate-600 text-xs xs:text-xs sm:text-sm font-medium uppercase tracking-wide">Specjalista Okulistyki</div>
            </div>
            <div className="xs:hidden">
              <div className="text-slate-900 font-bold text-xs leading-tight">Dr. J. Skrzypecki</div>
              <div className="text-slate-600 text-xs font-medium">Okulista</div>
            </div>
          </div>

          {/* Elegant Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-slate-700 font-medium hover:text-blue-600 transition-all duration-300 relative group py-2"
              >
                {item.label}
                <span className="absolute -bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-800 group-hover:w-full group-hover:left-0 transition-all duration-400"></span>
              </button>
            ))}
          </div>

          {/* Premium CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-5">
            <button
              onClick={() => scrollToSection('#testimonials-booking')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 md:px-6 md:py-2.5 lg:px-8 lg:py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center gap-1.5 lg:gap-2 shadow-lg hover:shadow-xl transform hover:scale-[1.02] text-sm lg:text-base"
            >
              <Calendar className="w-3 h-3 md:w-4 md:h-4" />
              <span className="hidden md:inline">Umów wizytę</span>
              <span className="md:hidden">Umów</span>
            </button>
          </div>

          {/* Elegant Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 xs:p-2.5 sm:p-3 text-slate-700 hover:text-blue-600 transition-all duration-300 border border-slate-200 rounded-lg hover:border-blue-300 hover:bg-blue-50/30"
          >
            {isMenuOpen ? <X className="w-4 h-4 xs:w-5 xs:h-5" /> : <Menu className="w-4 h-4 xs:w-5 xs:h-5" />}
          </button>
        </nav>

        {/* Premium Mobile Menu */}
        <div className={`md:hidden transition-all duration-400 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="py-4 xs:py-5 sm:py-6 bg-white/98 backdrop-blur-md border-t border-slate-200/50 shadow-lg">
            <div className="space-y-1 xs:space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left px-4 xs:px-5 sm:px-6 py-2.5 xs:py-3 text-slate-700 font-medium hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300 rounded-lg mx-2 text-sm xs:text-base"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-4 xs:mt-5 sm:mt-6 pt-3 xs:pt-4 border-t border-slate-200/50 space-y-3 px-2">
              <button
                onClick={() => {
                  scrollToSection('#testimonials-booking');
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 xs:px-5 sm:px-6 py-2.5 xs:py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg text-sm xs:text-base"
              >
                <Calendar className="w-3 h-3 xs:w-4 xs:h-4" />
                Umów wizytę
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
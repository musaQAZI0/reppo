import React, { useState, useEffect } from 'react';
import { Eye, Award, Users } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center relative overflow-hidden pt-16 xs:pt-18 sm:pt-20 md:pt-24">

      <div className="container mx-auto px-4 xs:px-6 py-8 xs:py-10 sm:py-12 relative z-10 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 xs:gap-10 sm:gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="space-y-4 xs:space-y-6 sm:space-y-8 text-center lg:text-left">
            <div
              className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
            >
              <div className="inline-flex items-center gap-2 xs:gap-3 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-600 px-3 xs:px-4 sm:px-6 py-2 xs:py-2.5 sm:py-3 rounded-full text-xs xs:text-sm font-medium hover:from-blue-200 hover:to-blue-100 transition-all duration-300 shadow-sm hover:shadow-md border border-blue-200/50 backdrop-blur-sm mb-4 xs:mb-5 sm:mb-6">
                <Users className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4" />
                <span>Dołącz do moich pacjentów</span>
              </div>
            </div>

            <div
              className={`transform transition-all duration-1200 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
            >
              <h1 className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black leading-tight text-black mb-6 xs:mb-8">
                Operacja zaćmy trwa minuty. Efekt zmienia resztę życia.
              </h1>
            </div>

            <div
              className={`transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
            >
              <h2 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl text-blue-600 font-bold mb-3 xs:mb-4 hover:text-blue-700 transition-colors duration-300">
                dr hab. n. med. Janusz Skrzypecki
              </h2>

              <div className="flex items-center justify-center lg:justify-start gap-2 mb-4 xs:mb-5 sm:mb-6">
                <Award className="w-4 h-4 xs:w-5 xs:h-5 text-blue-600" />
                <span className="text-blue-600 font-medium text-sm xs:text-base">Specjalista Chirurg Okulisty</span>
              </div>
            </div>

            <p
              className={`text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 transform transition-all duration-1200 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
            >
              <span className="text-gray-600">Dołącz do ponad 1000 moich pacjentów, którzy cieszą się lepszym widzeniem po operacji usunięcia zaćmy</span>
            </p>

            <div
              className={`flex flex-col xs:flex-row gap-3 xs:gap-4 justify-center lg:justify-start transform transition-all duration-1000 delay-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
            >
              <button
                onClick={() => scrollToSection('#testimonials-booking')}
                className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 xs:px-7 sm:px-8 py-3 xs:py-3.5 sm:py-4 rounded-lg xs:rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden text-sm xs:text-base"
              >
                <span className="relative z-10">Umów konsultację</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>

              <button
                onClick={() => scrollToSection('#about')}
                className="group border-2 border-gray-300 text-gray-700 px-6 xs:px-7 sm:px-8 py-3 xs:py-3.5 sm:py-4 rounded-lg xs:rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:shadow-lg relative overflow-hidden text-sm xs:text-base"
              >
                <span className="relative z-10">Dowiedz się więcej</span>
                <div className="absolute inset-0 bg-blue-50 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
            </div>

            <button
              onClick={() => scrollToSection('#CataractTest')}
              className={`group text-blue-600 hover:text-blue-700 transition-all duration-300 flex items-center justify-center lg:justify-start gap-2 font-medium text-sm xs:text-base sm:text-lg transform transition-all duration-1200 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
            >
              <Eye className="w-4 h-4 xs:w-5 xs:h-5 group-hover:scale-110 transition-transform duration-300" />
              Zrób test na zaćmę
            </button>
          </div>

          {/* Right content - Doctor photo */}
          <div
            className={`flex justify-center lg:justify-end order-first lg:order-last transform transition-all duration-1200 delay-400 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
              }`}
          >
            <div className="relative group">

              <div className="relative w-64 h-80 xs:w-72 xs:h-96 sm:w-80 sm:h-[420px] md:w-96 md:h-[500px] bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl xs:rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-700 border border-blue-200/30 group-hover:border-blue-300/50 transform hover:scale-[1.02]">

                <img
                  src="/doc.png"
                  alt="Dr. Janusz Skrzypecki"
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-1000 relative z-10 group-hover:brightness-110"
                  onError={(e) => {
                    e.target.src = "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=500&h=700&fit=crop";
                  }}
                />
              </div>

            </div>
          </div>
        </div>
      </div>


    </section>
  );
};

export default Hero;
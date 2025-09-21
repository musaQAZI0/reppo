import React, { useState, useEffect, useRef } from 'react';
import { Shield, Eye, Award, Zap, Users } from 'lucide-react';

const Overview = () => {
  const [isVisible, setIsVisible] = useState(false);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentSection = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  const achievements = [
    {
      icon: Shield,
      title: "Ponad 1000 operacji zakończonych sukcesem",
      description: "Wieloletnie doświadczenie w chirurgii zaćmy z najwyższym wskaźnikiem powodzenia",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Eye,
      title: "Najnowsze soczewki wewnątrzgałkowe",
      description: "Stosowanie najnowocześniejszych technologii i soczewek premium",
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: Award,
      title: "Operacja w ramach NFZ lub prywatnie",
      description: "Elastyczne opcje finansowania dostosowane do potrzeb pacjenta",
      color: "from-blue-600 to-blue-700"
    },
    {
      icon: Users,
      title: "Maksymalna dbałość o wynik i komfort pacjenta",
      description: "Indywidualne podejście i kompleksowa opieka na każdym etapie",
      color: "from-teal-600 to-teal-700"
    },
    {
      icon: Zap,
      title: "Najnowszy sprzęt i technologia",
      description: "Nowoczesny blok operacyjny z najnowszym wyposażeniem medycznym",
      color: "from-blue-500 to-teal-500"
    }
  ];

  // const handleVideoToggle = () => {
  //   if (videoRef.current) {
  //     if (isPlaying) {
  //       videoRef.current.pause();
  //     } else {
  //       videoRef.current.play();
  //     }
  //     setIsPlaying(!isPlaying);
  //   }
  // };

  // const handleMuteToggle = () => {
  //   if (videoRef.current) {
  //     videoRef.current.muted = !isMuted;
  //     setIsMuted(!isMuted);
  //   }
  // };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      if (href === '#testimonials-booking') {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section ref={sectionRef} className="py-12 xs:py-16 sm:py-20 md:py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">


      <div className="container mx-auto px-4 xs:px-6 sm:px-8 relative z-10">
        {/* Header Section */}
        <div className={`text-center mb-12 xs:mb-16 sm:mb-20 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>
          <div className="inline-flex items-center gap-2 xs:gap-3 bg-gradient-to-r from-blue-100 to-teal-100 text-blue-600 px-4 xs:px-6 py-2 xs:py-3 rounded-full text-xs xs:text-sm font-medium mb-6 xs:mb-8 shadow-sm hover:shadow-md transition-all duration-300 border border-blue-200/50">
            <Award className="w-5 h-5" />
            Dlaczego ja?
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 xs:mb-6 leading-tight">
            dr hab. n. med.{' '}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-teal-600 bg-clip-text text-transparent animate-gradient-x bg-size-200">
              Janusz Skrzypecki
            </span>
          </h2>

          <p className="text-lg xs:text-xl sm:text-2xl text-gray-600 mb-3 xs:mb-4 font-light">
            Dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
          </p>
          
          <div className="relative inline-block">
            <p className="text-base xs:text-lg sm:text-xl text-gray-500 italic font-light tracking-wide">
              „Precyzja nie jest celem, jest punktem wyjścia"
            </p>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-gradient-to-r from-blue-400 to-teal-400"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xs:gap-12 sm:gap-16 items-start">
            {/* Left side - Enhanced Video Player */}
            <div className={`transform transition-all duration-1200 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}>
              <div className="relative group">
                {/* Multiple background layers for depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-teal-200 rounded-3xl transform rotate-2 group-hover:rotate-3 transition-transform duration-500 opacity-30"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-teal-200 to-blue-200 rounded-3xl transform -rotate-1 group-hover:-rotate-2 transition-transform duration-700 opacity-20"></div>
                
                <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-blue-300/30">
                  <div className="relative overflow-hidden" style={{aspectRatio: window.innerWidth < 480 ? '16/20' : '16/18'}}>
                    {/* Instagram Reel Embed */}
                    <iframe
                      ref={videoRef}
                      src="https://www.instagram.com/reel/DNvNqpO0DIt/embed"
                      className="w-full h-full absolute inset-0"
                      frameBorder="0"
                      scrolling="no"
                      allowtransparency="true"
                      allow="encrypted-media"
                      title="Instagram reel"
                    />
                    
                    {/* Overlay controls */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border-2 border-white overflow-hidden">
                            <img 
                              src="/doc.png"
                              alt="Dr. Janusz Skrzypecki"
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.src = "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=50";
                              }}
                            />
                          </div>
                          <span className="text-white text-sm font-medium drop-shadow-lg">
                            @dr.skrzypecki.okulista
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  </div>

                </div>

              </div>
            </div>

            {/* Right side - Enhanced Achievements */}
            <div className={`space-y-4 xs:space-y-6 transform transition-all duration-1200 delay-500 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
            }`}>
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`group flex items-start gap-3 xs:gap-4 sm:gap-6 p-4 xs:p-5 sm:p-6 bg-white/80 backdrop-blur-sm rounded-xl xs:rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-500 border border-gray-100/50 hover:border-blue-200/50 cursor-pointer transform hover:scale-[1.02] ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                  style={{transitionDelay: `${600 + index * 100}ms`}}
                >
                  <div className={`flex-shrink-0 w-10 xs:w-12 sm:w-14 h-10 xs:h-12 sm:h-14 bg-gradient-to-br ${achievement.color} rounded-lg xs:rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                    <achievement.icon className="w-5 xs:w-6 sm:w-7 h-5 xs:h-6 sm:h-7 text-white" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg xs:text-xl font-bold text-gray-900 mb-2 xs:mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {achievement.title}
                    </h3>
                    <p className="text-sm xs:text-base text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {achievement.description}
                    </p>
                    
                    {/* Hover indicator */}
                    <div className="mt-3 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-teal-500 group-hover:w-full transition-all duration-500"></div>
                  </div>

                  {/* Floating number indicator */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-500 text-white text-sm font-bold rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                    {index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Bottom CTA */}
        <div className={`text-center mt-12 xs:mt-16 sm:mt-20 transform transition-all duration-1000 delay-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 via-white to-teal-50 rounded-2xl xs:rounded-3xl p-6 xs:p-8 sm:p-10 border border-blue-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-100 to-teal-100 rounded-3xl"></div>
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-3 xs:px-4 py-1.5 xs:py-2 rounded-full text-xs xs:text-sm font-medium mb-4 xs:mb-6">
                <Eye className="w-4 h-4" />
                Rozpocznij swoją podróż do lepszego widzenia
              </div>

              <h3 className="text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 xs:mb-6">
                Gotowy na zmianę swojego widzenia?
              </h3>

              <p className="text-base xs:text-lg sm:text-xl text-gray-600 mb-6 xs:mb-8 max-w-2xl mx-auto leading-relaxed">
                Skontaktuj się ze mną, aby omówić najlepsze rozwiązanie dla Twojego przypadku
              </p>

              <div className="flex flex-col sm:flex-row gap-4 xs:gap-6 justify-center">
                <button
                  onClick={() => scrollToSection('#testimonials-booking')}
                  className="group bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 xs:px-8 sm:px-10 py-3 xs:py-4 rounded-xl xs:rounded-2xl font-bold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl relative overflow-hidden"
                >
                  <span className="relative z-10">Umów konsultację</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>

                <button
                  onClick={() => scrollToSection('#CataractTest')}
                  className="group border-2 border-blue-600 text-blue-600 px-6 xs:px-8 sm:px-10 py-3 xs:py-4 rounded-xl xs:rounded-2xl font-bold hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    Zrób test na zaćmę
                  </span>
                  <div className="absolute inset-0 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-size: 200% 200%; background-position: left center; }
          50% { background-size: 200% 200%; background-position: right center; }
        }
        .animate-gradient-x { animation: gradient-x 4s ease infinite; }
        .bg-size-200 { background-size: 200% 200%; }
      `}</style>
    </section>
  );
};

export default Overview;
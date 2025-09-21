import React, { useState, useEffect, useRef } from 'react';
import { User, GraduationCap, Award, Tv, ChevronRight } from 'lucide-react';

const About = () => {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const currentSection = sectionRef.current;
    const currentItemRefs = itemRefs.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === currentSection && entry.isIntersecting) {
            setIsHeaderVisible(true);
          } else if (entry.isIntersecting) {
            const index = currentItemRefs.indexOf(entry.target);
            if (index !== -1) {
              setVisibleItems((prev) => new Set([...prev, index]));
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    currentItemRefs.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
      currentItemRefs.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const timelineItems = [
    {
      number: "1",
      title: "O mnie",
      icon: User,
      content:
        "W Polsce potrafimy chirurgicznie usunąć zaćmę ale chirurgia zaćmy słowacnego rodowodu zacmy to dziś znacznie więcej niż sam robieg usunięcia zmętniałej soczewki - to złożony proces który wymaga wiedzy z zakresu optyki oka, pełnej preparatyki dostępnych soczewek wewnątrzgałkowych oraz doświadczenia w Poliwołowaj regionalne do odpowiednego rozważenia.",
      images: ["/doc1.png", "/doc2.png"],
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      number: "2",
      title: "Edukacja",
      icon: GraduationCap,
      content:
        "Na każdym etapie mojej edukacji i rozwoju zawodowego kierowałem się zasadą że w medycynie - zwłaszcza w chirurgii - nie ma miejsca na kompromisy. Swoją wiedzę i umiejętności rozwijałem nie tylko w Polsce, ale także w USA (Columbia University), w Wielkiej Brytanii (Manchester Royal Eye Hospital) a także w Niemczech.",
      images: ["/doc3.png", "/doc4.png"],
      color: "from-teal-500 to-teal-600",
      bgColor: "from-teal-50 to-teal-100",
    },
    {
      number: "3",
      title: "Nauka",
      icon: Award,
      content:
        "W swojej pracy nie tylko kieruję się najnowszymi standardami - aktywnie uczestniczę w ich kształtowaniu. Prowadzę badania dla lekarzy okulistów z zakresu planowania przedoperacyjnego chirurgii zaćmy, ze szczególnym uwzględnieniem osobom Współpracuje również z zespołami badawczymi z USA, koncentrując się na zwiększaniu prestiżu w ocenie i doborze mocy soczewek przed operacją",
      images: ["/doc5.png", "/doc6.png"],
      color: "from-blue-600 to-blue-700",
      bgColor: "from-blue-50 to-blue-100",
    },
    {
      number: "4",
      title: "Popularyzacja wiedzy",
      icon: Tv,
      content:
        "Jestem regularnie zapraszany do Programów telewizyjnych oraz audycji internetowych, gdzie dzielę się wiedzą z zakresu okulistyki.",
      images: ["/doc7.png", "/doc8.png"],
      color: "from-teal-600 to-teal-700",
      bgColor: "from-teal-50 to-teal-100",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden"
    >

      <div className="container mx-auto px-4 xs:px-6 relative z-10 py-0">
        {/* Header Section */}
        <div
          className={`text-center mb-6 xs:mb-8 sm:mb-10 transform transition-all duration-1200 ${
            isHeaderVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-12 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 xs:gap-3 bg-gradient-to-r from-blue-100 to-teal-100 text-blue-600 px-4 xs:px-5 sm:px-6 py-2 xs:py-2.5 sm:py-3 rounded-full text-xs xs:text-sm font-medium mb-4 xs:mb-5 sm:mb-6 shadow-sm hover:shadow-md transition-all duration-300 border border-blue-200/50">
            <User className="w-4 h-4 xs:w-5 xs:h-5" />
            <span className="hidden xs:inline">Poznaj moją historię</span>
            <span className="xs:hidden">Moja historia</span>
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-3 xs:mb-4 leading-tight px-2">
            <span className="block xs:inline">dr hab. n. med.</span>{" "}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-teal-600 bg-clip-text text-transparent animate-gradient-x bg-size-200 block xs:inline">
              Janusz Skrzypecki
            </span>
          </h2>

          <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-gray-600 mb-2 xs:mb-3 font-light px-4">
            Dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
          </p>

          <div className="relative inline-block">
            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-gray-500 italic font-light tracking-wide px-4">
              „Precyzja nie jest celem, jest punktem wyjścia"
            </p>
            <div className="absolute -bottom-1 xs:-bottom-2 left-1/2 transform -translate-x-1/2 w-16 xs:w-20 sm:w-24 h-0.5 bg-gradient-to-r from-blue-400 to-teal-400 animate-pulse"></div>
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-7xl mx-auto">
          {timelineItems.map((item, index) => (
            <div
              key={index}
              ref={(el) => (itemRefs.current[index] = el)}
              className={`relative mb-8 xs:mb-10 sm:mb-12 last:mb-0 transform transition-all duration-1000 ${
                visibleItems.has(index)
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div
                className={`flex flex-col lg:flex-row items-start gap-6 xs:gap-8 sm:gap-10 lg:gap-12 ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Marker */}
                <div className="flex-shrink-0 relative group mx-auto lg:mx-0">
                  <div
                    className={`w-16 h-16 xs:w-18 xs:h-18 sm:w-20 sm:h-20 bg-gradient-to-br ${item.color} text-white rounded-xl xs:rounded-2xl flex items-center justify-center font-bold text-lg xs:text-xl sm:text-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 group-hover:scale-110 border-3 xs:border-4 border-white relative overflow-hidden`}
                  >
                    <span className="relative z-10">{item.number}</span>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {index !== timelineItems.length - 1 && (
                    <div className="hidden lg:block absolute top-16 xs:top-18 sm:top-20 left-8 xs:left-9 sm:left-10 w-0.5 h-20 xs:h-22 sm:h-24 bg-gradient-to-b from-blue-300 to-teal-300 opacity-50">
                      <div
                        className="absolute top-0 left-0 w-0.5 h-full bg-gradient-to-b from-blue-500 to-teal-500 transform scale-y-0 animate-scale-y"
                        style={{
                          animationDelay: `${index * 500 + 1000}ms`,
                        }}
                      ></div>
                    </div>
                  )}

                  <div className="absolute -top-1 xs:-top-2 -right-1 xs:-right-2 w-8 h-8 xs:w-9 xs:h-9 sm:w-10 sm:h-10 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-blue-100 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="w-4 h-4 xs:w-4.5 xs:h-4.5 sm:w-5 sm:h-5 text-blue-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div
                    className={`bg-gradient-to-br ${item.bgColor} rounded-2xl xs:rounded-3xl p-4 xs:p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 backdrop-blur-sm group hover:scale-[1.02] relative overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 xs:w-24 xs:h-24 sm:w-32 sm:h-32 opacity-10">
                      <item.icon className="w-full h-full text-blue-600" />
                    </div>

                    <div className="flex items-center gap-2 xs:gap-3 sm:gap-4 mb-4 xs:mb-5 sm:mb-6 relative z-10 flex-wrap">
                      <div
                        className={`w-10 h-10 xs:w-11 xs:h-11 sm:w-12 sm:h-12 bg-gradient-to-br ${item.color} rounded-lg xs:rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <item.icon className="w-5 h-5 xs:w-5.5 xs:h-5.5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <h3 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 flex-1">
                        {item.title}
                      </h3>
                      <ChevronRight className="w-5 h-5 xs:w-6 xs:h-6 text-blue-400 group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0" />
                    </div>

                    <p className="text-sm xs:text-base sm:text-lg text-gray-700 mb-6 xs:mb-7 sm:mb-8 leading-relaxed relative z-10 group-hover:text-gray-800 transition-colors duration-300">
                      {item.content}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 xs:gap-5 sm:gap-6 relative z-10">
  {item.images.map((image, imgIndex) => (
    <div key={imgIndex} className="relative group/img">
  {/* Multiple background layers for depth */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-teal-200 rounded-xl xs:rounded-2xl transform rotate-1 group-hover/img:rotate-2 transition-transform duration-500 opacity-30"></div>
  <div className="absolute inset-0 bg-gradient-to-br from-teal-200 to-blue-200 rounded-xl xs:rounded-2xl transform -rotate-1 group-hover/img:-rotate-2 transition-transform duration-700 opacity-20"></div>

  {/* Main image container with light pastel background */}
  <div className="relative overflow-hidden rounded-xl xs:rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 group/img border border-white/50 backdrop-blur-sm h-32 xs:h-40 sm:h-48 bg-gradient-to-br from-blue-50 via-white to-teal-50">
    <img
      src={image}
      alt={`${item.title} ${imgIndex + 1}`}
      className="w-full h-full object-contain group-hover/img:scale-105 transition-transform duration-700"
      onError={(e) => {
        const fallbacks = [
          "https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=300",
          "https://images.pexels.com/photos/8376293/pexels-photo-8376293.jpeg?auto=compress&cs=tinysrgb&w=300",
          "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=300",
          "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300",
          "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=300",
          "https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=300",
          "https://images.pexels.com/photos/7078622/pexels-photo-7078622.jpeg?auto=compress&cs=tinysrgb&w=300",
          "https://images.pexels.com/photos/7964483/pexels-photo-7964483.jpeg?auto=compress&cs=tinysrgb&w=300"
        ];
        const fallbackIndex = index * 2 + imgIndex;
        e.target.src = fallbacks[fallbackIndex] || fallbacks[0];
      }}
    />

    {/* Light overlay tint for subtle vibe */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-white/40 pointer-events-none"></div>

    {/* Shimmer effect */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform translate-x-[-100%] group-hover/img:translate-x-[100%] transition-transform duration-1000"></div>

    {/* Corner accents */}
    <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-white rounded-tl-lg opacity-0 group-hover/img:opacity-100 transition-opacity duration-500"></div>
    <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-white rounded-br-lg opacity-0 group-hover/img:opacity-100 transition-opacity duration-500"></div>
  </div>

  



      {/* Number indicator */}
      <div className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-blue-500 to-teal-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover/img:opacity-100 transition-all duration-300 border-2 border-white">
        {imgIndex + 1}
      </div>
    </div>
  ))}
</div>


                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-teal-500 group-hover:w-full transition-all duration-1000 rounded-b-3xl"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

       
      </div>

      <style>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        @keyframes scale-y {
          from {
            transform: scaleY(0);
          }
          to {
            transform: scaleY(1);
          }
        }
        .animate-gradient-x {
          animation: gradient-x 4s ease infinite;
        }
        .animate-scale-y {
          animation: scale-y 2s ease forwards;
        }
        .bg-size-200 {
          background-size: 200% 200%;
        }
      `}</style>
    </section>
  );
};

export default About;

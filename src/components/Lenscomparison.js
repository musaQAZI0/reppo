import React, { useState, useEffect, useRef } from 'react';
import { Eye, ArrowRight, CheckCircle, Shield, Heart, Star, Sparkles, Camera } from 'lucide-react';

const LensComparison = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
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
              setVisibleItems(prev => new Set([...prev, index]));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    currentItemRefs.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
      currentItemRefs.forEach(ref => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const lensTypes = [
    {
      title: "Soczewka monofokalna",
      subtitle: "Klasyczne rozwiązanie",
      description: "Ta soczewka charakteryzuje się jedną ogniskową, pozwala na wyraźne widzenie obiektów w jednej, wybranej odległości. Najczęściej stosowana jest w oku, aby zapewnić wyraźne widzenie na dal.",
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      accentColor: "from-blue-400 to-blue-500",
      icon: Eye,
      rating: 4,
      features: ["Podstawowa ostrość", "Jeden punkt ogniskowy", "Sprawdzone rozwiązanie"],
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200",
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    },
    {
      title: "Soczewka monofokalna plus",
      subtitle: "Enhanced",
      description: "Wysokiej jakości soczewka umożliwiająca jednoczesne oglądanie zbliżonych i odległych przedmiotów. Dzięki temu oferuje większą głębię ostrości, dając komfortowe widzenie na odległość ramion (ok. 60-100 cm).",
      color: "from-teal-500 to-teal-600",
      bgColor: "from-teal-50 to-teal-100",
      accentColor: "from-teal-400 to-teal-500",
      icon: Camera,
      rating: 4,
      features: ["Większa głębia ostrości", "Komfort widzenia", "Zaawansowana technologia"],
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200",
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    },
    {
      title: "Soczewka EDOF",
      subtitle: "Extended Depth-of-Field",
      description: "Dzięki jednej wysokiej jakości soczewce zapewnia ciągłe widzenie od dali do odległości pośrednich, bez wyraźnych skoków. W praktyce większość pacjentów widzi wyraźnie również podczas prowadzenia samochodu, korzystania z czytnika i pracy komputerowej bez okularów.",
      color: "from-blue-600 to-blue-700",
      bgColor: "from-blue-50 to-blue-100",
      accentColor: "from-blue-500 to-blue-600",
      icon: Star,
      rating: 5,
      features: ["Ciągłe widzenie", "Bez skoków ostrości", "Technologia przyszłości"],
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200",
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    },
    {
      title: "Soczewka wielogniskowa",
      subtitle: "Pełna głębia ostrości",
      description: "Soczewka zapewnia najlepszą jakość widzenia z dali i na odległość pośrednią. Często jest najwyższym standardem dla pacjentów oczekujących komfortowego widzenia we wszystkich odległościach.",
      color: "from-teal-600 to-teal-700",
      bgColor: "from-teal-50 to-teal-100",
      accentColor: "from-teal-500 to-teal-600",
      icon: Sparkles,
      rating: 5,
      features: ["Najwyższy standard", "Wszystkie odległości", "Premium comfort"],
      images: {
        distance: "https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=200",
        intermediate: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=200",
        near: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=200"
      }
    }
  ];

  const handleTestSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section ref={sectionRef} className="bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">

      <div className="container mx-auto px-4 xs:px-6 sm:px-8 relative z-10 py-4 xs:py-6">
        {/* Enhanced Header Section */}
        <div className={`text-center mb-10 xs:mb-12 sm:mb-16 transform transition-all duration-1200 ${
          isHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 xs:mb-6 leading-tight">
            Soczewka, która{' '}
            <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-teal-600 bg-clip-text text-transparent animate-gradient-x bg-size-200">
              zmienia wszystko
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-4 font-light max-w-4xl mx-auto leading-relaxed">
            Wybór soczewki wewnątrzgałkowej to kluczowy moment przed operacją zaćmy. To decyzja, która będzie miała wpływ na jakość Twojego życia po zabiegu.
          </p>
          
          <div className="relative inline-block">
            <p className="text-lg text-gray-500 italic font-light tracking-wide">
              „Każda soczewka to nowe możliwości widzenia"
            </p>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-blue-400 to-teal-400 animate-pulse"></div>
          </div>
        </div>

        {/* Enhanced Lens Cards Grid */}
        <div className="max-w-7xl mx-auto mb-12 xs:mb-16 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xs:gap-8">
            {lensTypes.map((lens, index) => (
              <div 
                key={index}
                ref={el => itemRefs.current[index] = el}
                className={`relative transform transition-all duration-1000 ${
                  visibleItems.has(index) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                } ${activeCard === index ? 'scale-105' : ''}`}
                style={{transitionDelay: `${index * 200}ms`}}
                onMouseEnter={() => setActiveCard(index)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className={`bg-gradient-to-br ${lens.bgColor} rounded-2xl xs:rounded-3xl p-6 xs:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 backdrop-blur-sm group relative overflow-hidden`}>
                  
                  {/* Background pattern */}
                  <div className="absolute top-0 right-0 w-32 h-32 opacity-10 transform rotate-12">
                    <lens.icon className="w-full h-full text-blue-600" />
                  </div>

                  {/* Header with icon and rating */}
                  <div className="flex items-start justify-between mb-6 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 xs:w-14 h-12 xs:h-14 bg-gradient-to-br ${lens.color} rounded-lg xs:rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <lens.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                          {lens.title}
                        </h3>
                        <p className="text-sm text-blue-600 font-medium">{lens.subtitle}</p>
                      </div>
                    </div>
                    
                    {/* Rating stars */}
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < lens.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="mb-6 relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {lens.features.map((feature, idx) => (
                        <span key={idx} className={`px-3 py-1 bg-gradient-to-r ${lens.accentColor} text-white text-xs font-medium rounded-full shadow-sm`}>
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-gray-700 mb-8 leading-relaxed relative z-10 group-hover:text-gray-800 transition-colors duration-300">
                    {lens.description}
                  </p>
                  
                  {/* Vision examples with enhanced styling */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <h4 className="text-sm font-semibold text-gray-800">Przykłady widzenia:</h4>
                      <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>

                    <div className="grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4">
                      {Object.entries(lens.images).map(([type, image], imgIndex) => {
                        const labels = { distance: 'Dal', intermediate: 'Odległość pośrednia', near: 'Blisko' };
                        return (
                          <div key={type} className="relative group/img">
                            {/* Multiple background layers for depth */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-teal-200 rounded-xl transform rotate-1 group-hover/img:rotate-2 transition-transform duration-500 opacity-30"></div>
                            
                            <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 aspect-square">
                              <img 
                                src={image}
                                alt={labels[type]}
                                className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700"
                              />
                              
                              {/* Shimmer effect */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform translate-x-[-100%] group-hover/img:translate-x-[100%] transition-transform duration-1000"></div>
                              
                              {/* Label overlay */}
                              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                                <span className="text-white text-xs font-medium">{labels[type]}</span>
                              </div>
                            </div>

                            {/* Corner indicator */}
                            <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-blue-500 to-teal-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover/img:opacity-100 transition-all duration-300 border-2 border-white">
                              {imgIndex + 1}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Progress indicator */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-teal-500 group-hover:w-full transition-all duration-1000 rounded-b-3xl"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Pagination */}
        <div className={`flex justify-center mb-16 transform transition-all duration-1000 delay-500 ${
          isHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-lg border border-white/50">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl flex items-center justify-center text-sm font-bold shadow-lg transform hover:scale-110 transition-all duration-300">2</div>
            {[3, 4, 5, 6, 7, 8].map((num) => (
              <div key={num} className="w-8 h-8 bg-white text-gray-600 rounded-lg flex items-center justify-center text-sm font-semibold hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md">
                {num}
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Cataract Test Section */}
        <div className={`max-w-4xl mx-auto mb-16 transform transition-all duration-1000 delay-700 ${
          isHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="bg-gradient-to-br from-blue-50 via-white to-teal-50 rounded-3xl p-8 lg:p-12 text-center shadow-xl border border-blue-200/50 relative overflow-hidden">
            
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-40 h-40 opacity-5">
              <Eye className="w-full h-full text-blue-600" />
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-200 to-teal-200 text-blue-600 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-sm border border-blue-300/50">
                <Eye className="w-5 h-5 animate-pulse" />
                Test na zaćmę
                <Sparkles className="w-4 h-4" />
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Zrób test na zaćmę!
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
              </p>

              {!submitted ? (
                <form onSubmit={handleTestSubmit} className="max-w-md mx-auto">
                  <div className="mb-6">
                    <label htmlFor="email-test" className="block text-left text-sm font-medium text-gray-700 mb-2">
                      Twój e-mail
                    </label>
                    <input
                      type="email"
                      id="email-test"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="np. jan@example.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm hover:shadow-md bg-white/80 backdrop-blur-sm"
                      required
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mx-auto group"
                  >
                    Rozpocznij test
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              ) : (
                <div className="max-w-md mx-auto bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-green-200">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-100 to-green-200 rounded-full mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Dziękujemy!</h3>
                  <p className="text-gray-600 mb-4">
                    Test został wysłany na Twój adres e-mail.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                  >
                    Wyślij ponownie
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Enhanced NFZ vs Private Comparison - New Layout */}
        <div className={`max-w-6xl mx-auto transform transition-all duration-1000 delay-900 ${
          isHeaderVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-100 to-teal-100 text-blue-600 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-sm border border-blue-200/50 hover:shadow-md transition-all duration-300">
              <Shield className="w-5 h-5" />
              Idź do konsultacji
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 xs:mb-6 leading-tight">
              NFZ lub prywatnie?
            </h2>
            
            <p className="text-xl text-gray-600 mb-8 font-light max-w-4xl mx-auto leading-relaxed">
              Wszystkie zabiegi wykonuję według tych samych standardów bezpieczeństwa i
              precyzji, niezależnie od formy finansowania.
            </p>
          </div>

          {/* New Side-by-Side Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xs:gap-8 mb-10 xs:mb-12 sm:mb-16">
            
            {/* Left Side - Large Image */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-teal-200 rounded-3xl transform rotate-1 group-hover:rotate-2 transition-transform duration-500 opacity-20"></div>
                <div className="relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700">
                  <img 
                    src="/use1.png"
                    alt="Medical consultation"
                    className="w-full h-96 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                  
                  {/* Corner accents */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-white rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-white rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            </div>

            {/* Right Side - Options */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Private Option */}
              <div className="bg-gradient-to-r from-blue-50 via-white to-blue-100 rounded-2xl p-6 border border-blue-200/50 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                  <Heart className="w-full h-full text-blue-600" />
                </div>
                
                <div className="flex items-start gap-4 relative z-10">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                        Ścieżka prywatna
                      </h3>
                      <div className="text-sm text-blue-600 font-semibold bg-blue-100 px-3 py-1 rounded-full">
                        Premium comfort
                      </div>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Ścieżka prywatna daje możliwość wyboru soczewki wewnątrzgałkowej – monofokalnej plus, 
                      EDOF lub wielogniskowej – i jej personalizacji dla pacjentów o najwyższych oczekiwaniach.
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-gray-700">Opcje premium</span>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Progress indicator */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 group-hover:w-full transition-all duration-1000 rounded-b-2xl"></div>
              </div>

              {/* NFZ Option */}
              <div className="bg-gradient-to-r from-gray-50 via-white to-gray-100 rounded-2xl p-6 border border-gray-200/50 hover:shadow-xl transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 opacity-5">
                  <Shield className="w-full h-full text-gray-600" />
                </div>
                
                <div className="flex items-start gap-4 relative z-10">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-r from-gray-600 to-gray-700 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-gray-700 transition-colors duration-300">
                        NFZ
                      </h3>
                      <div className="text-sm text-gray-600 font-semibold bg-gray-100 px-3 py-1 rounded-full">
                        Refundowane leczenie
                      </div>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Zabieg w ramach NFZ pozwala w pełni bezpiecznie i skutecznie usunąć zaćmę, lecz obejmuje 
                      standardową soczewkę jednoogniskową. Efekt operacji jest taki sam jak prywatnie, jednak 
                      pacjent nie ma możliwości wyboru soczewki i zwykle musi nosić okulary do czytania lub do dali.
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-gray-700">Standard refundowany</span>
                      <div className="flex gap-1">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                        <Star className="w-4 h-4 text-gray-300" />
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Progress indicator */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-gray-500 to-gray-600 group-hover:w-full transition-all duration-1000 rounded-b-2xl"></div>
              </div>
            </div>
          </div>

         
        </div>
      </div>

      {/* Custom animations */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% { background-size: 200% 200%; background-position: left center; }
          50% { background-size: 200% 200%; background-position: right center; }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes scale-up {
          0% { transform: scale(0.8); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        
        .animate-gradient-x { animation: gradient-x 4s ease infinite; }
        .animate-shimmer { animation: shimmer 2s ease-in-out infinite; }
        .animate-scale-up { animation: scale-up 0.5s ease-out; }
        .bg-size-200 { background-size: 200% 200%; }
        
        /* Enhanced hover effects */
        .group:hover .animate-shimmer {
          animation-duration: 1.5s;
        }
        
        /* Glassmorphism effect */
        .backdrop-blur-sm {
          backdrop-filter: blur(8px);
        }
        
        /* Custom scrollbar for better UX */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #06b6d4);
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #0891b2);
        }
      `}</style>
    </section>
  );
};

export default LensComparison;
import React from 'react';
import { Instagram, Facebook, Youtube, Phone, Clock, Users, Heart, MessageCircle, Share, Bookmark, MoreHorizontal, Eye } from 'lucide-react';

const SocialMediaShowcase = () => {

  return (
    <section id="social-media" className="py-6 xs:py-8 bg-gradient-to-br from-blue-50 via-white to-indigo-50 min-h-screen flex flex-col relative overflow-hidden">
      

      <div className="container mx-auto px-4 xs:px-6 sm:px-8 flex-1 relative z-10">

        {/* Header */}
        <div className="text-center mb-6 xs:mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <h1 className="text-xl xs:text-2xl sm:text-3xl font-bold text-gray-900 mb-2 xs:mb-3">
            Sprawdź moje media społecznościowe!
          </h1>
          <p className="text-sm xs:text-base text-gray-600 max-w-xl mx-auto">
            Śledź najnowsze informacje, porady medyczne i historie pacjentów
          </p>
        </div>

        {/* Social Media Posts Grid */}
        <div className="max-w-6xl mx-auto mb-6 xs:mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 xs:gap-6">

            {/* Instagram Reel */}
            <div className="bg-white/85 backdrop-blur-sm rounded-lg xs:rounded-xl shadow-lg overflow-hidden border border-white/20 social-card glass-effect hover:bg-white/90 transition-all duration-500">
              {/* Instagram Header */}
              <div className="flex items-center justify-between p-2 xs:p-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">JS</span>
                  </div>
                  <div>
                    <div className="font-semibold text-xs text-gray-900">dr.skrzypecki.chirurg</div>
                    <div className="text-xs text-gray-500">Chirurg</div>
                  </div>
                </div>
                <button className="bg-blue-500 text-white px-3 py-1 rounded text-xs font-medium hover:bg-blue-600 transition-colors">
                  Obserwuj
                </button>
              </div>

              {/* Instagram Video Content - Embedded */}
              <div className="relative bg-black aspect-[9/16] max-h-64 xs:max-h-80 overflow-hidden">
                <div className="relative w-full h-full">
                  {/* Embedded Instagram Video */}
                  <iframe
                    src="https://www.instagram.com/reel/DJBYCb1MPLq/embed/"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency="true"
                    allow="encrypted-media"
                    className="w-full h-full"
                    title="Instagram reel"
                  />
                </div>
              </div>

              {/* Instagram Actions */}
              <div className="p-2 xs:p-3">
                <div className="flex items-center justify-between mb-1 xs:mb-2">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-gray-700 hover:text-red-500 cursor-pointer" />
                    <MessageCircle className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer" />
                    <Share className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer" />
                  </div>
                  <Bookmark className="w-5 h-5 text-gray-700 hover:text-gray-900 cursor-pointer" />
                </div>
                
                <div className="text-xs">
                  <div className="font-semibold text-gray-900 mb-1">147 polubień</div>
                  <div className="text-gray-900">
                    <span className="font-semibold">dr.skrzypecki.chirurg</span>{' '}
                    <span>Kiedy po operacji zaćmy można wrócić do normalnych czynności?</span>
                  </div>
                  <div className="text-gray-500 text-xs mt-1">Zobacz wszystkie komentarze</div>
                  <div className="text-gray-400 text-xs mt-1">2 DNI TEMU</div>
                </div>
              </div>
            </div>

            {/* Facebook Post */}
            <div className="bg-white/85 backdrop-blur-sm rounded-lg xs:rounded-xl shadow-lg overflow-hidden border border-white/20 social-card glass-effect hover:bg-white/90 transition-all duration-500">
              {/* Facebook Header */}
              <div className="p-2 xs:p-3">
                <div className="flex items-center justify-between mb-1 xs:mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">JS</span>
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-gray-900">Dr Janusz Skrzypecki</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        3 dni temu
                      </div>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-gray-500" />
                </div>

                <p className="text-gray-800 text-xs leading-relaxed mb-3">
                  Nowoczesna chirurgia zaćmy to bezpieczne rozwiązanie problemów ze wzrokiem. 
                  Dzięki zaawansowanym technologiom zabieg trwa około 15 minut i jest całkowicie bezbolesny. 
                  📍 Warszawa
                </p>
              </div>

              {/* Facebook Image */}
              <div className="relative bg-gradient-to-br from-green-400 to-blue-500 h-40 xs:h-48 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-semibold mb-1">Nowoczesne technologie</h3>
                  <p className="text-xs opacity-90">w chirurgii zaćmy</p>
                </div>
              </div>

              {/* Facebook Actions */}
              <div className="p-2 xs:p-3">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">👍</span>
                      </div>
                      <div className="w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">❤️</span>
                      </div>
                    </div>
                    <span>123</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>8 komentarzy</span>
                    <span>12 udostępnień</span>
                  </div>
                </div>

                <div className="border-t pt-2 flex items-center justify-around text-gray-600">
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-xs font-medium">Lubię to</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs font-medium">Komentuj</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Share className="w-4 h-4" />
                    <span className="text-xs font-medium">Udostępnij</span>
                  </button>
                </div>
              </div>
            </div>

            {/* LinkedIn Post */}
            <div className="bg-white/85 backdrop-blur-sm rounded-lg xs:rounded-xl shadow-lg overflow-hidden border border-white/20 social-card glass-effect hover:bg-white/90 transition-all duration-500">
              {/* LinkedIn Header */}
              <div className="p-2 xs:p-3">
                <div className="flex items-center justify-between mb-1 xs:mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">JS</span>
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-gray-900">Dr hab. Janusz Skrzypecki</div>
                      <div className="text-xs text-gray-500">Chirurg okulistyczny</div>
                      <div className="text-xs text-gray-500">3 dni temu</div>
                    </div>
                  </div>
                  <MoreHorizontal className="w-4 h-4 text-gray-500" />
                </div>

                <p className="text-gray-800 text-xs leading-relaxed mb-3">
                  🔬 AI i Mistrzowie Polski w leczeniu zaćmy
                  <br />
                  Wykorzystanie sztucznej inteligencji w diagnostyce znacznie poprawia precyzję operacji.
                  <br /><br />
                  📱 Nowa technologia IOL 
                  <br />
                  📞 Umów wizytę już dziś
                </p>
              </div>

              {/* LinkedIn Image */}
              <div className="relative bg-gradient-to-br from-orange-400 to-red-500 h-40 xs:h-48 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/80 to-red-600/80"></div>
                <div className="relative text-center text-white">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <div className="text-xl">🤖</div>
                  </div>
                  <h3 className="text-sm font-bold mb-1">AI Mistrzowie</h3>
                  <p className="text-xs opacity-90">Polski zespół ekspertów</p>
                  <div className="mt-3 flex items-center justify-center gap-1 text-xs">
                    <Phone className="w-3 h-3" />
                    <span>Umów wizytę już dziś</span>
                  </div>
                </div>
              </div>

              {/* LinkedIn Actions */}
              <div className="p-2 xs:p-3">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <div className="flex items-center gap-1">
                    <div className="flex -space-x-1">
                      <div className="w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">👍</span>
                      </div>
                      <div className="w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">💡</span>
                      </div>
                    </div>
                    <span>89 reakcji</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>5 komentarzy</span>
                    <span>3 udostępnienia</span>
                  </div>
                </div>

                <div className="border-t pt-2 flex items-center justify-around text-gray-600">
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-xs font-medium">Lubię</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-xs font-medium">Komentuj</span>
                  </button>
                  <button className="flex items-center gap-1 hover:bg-gray-50 px-2 py-1 rounded transition-colors">
                    <Share className="w-4 h-4" />
                    <span className="text-xs font-medium">Udostępnij</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Contact Section */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-xl xs:rounded-2xl shadow-xl overflow-hidden">
            <div className="p-4 xs:p-6 lg:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xs:gap-8">
                
                {/* Brand Section */}
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <span className="text-blue-900 font-bold text-lg">JS</span>
                    </div>
                    <div className="text-left">
                      <div className="text-white font-bold text-lg">Dr. Janusz Skrzypecki</div>
                      <div className="text-white/80 text-sm">Specjalista Okulistyki</div>
                    </div>
                  </div>
                  <div className="flex gap-3 justify-center lg:justify-start mb-4">
                    <a href="https://www.instagram.com/reel/DJBYCb1MPLq/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors group">
                      <Instagram className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors group">
                      <Facebook className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center hover:bg-white/25 transition-colors group">
                      <Youtube className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-white font-bold text-base xs:text-lg mb-3 xs:mb-4">Kontakt</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="text-white/80 text-sm mb-1">Gabinet okulistyczny:</div>
                      <a href="tel:788913014" className="text-white font-semibold hover:text-blue-200 transition-colors">788 913 014</a>
                    </div>
                    <div>
                      <div className="text-white/80 text-sm mb-1">Rejestracja Mediq (Legionowo):</div>
                      <a href="tel:227742640" className="text-white font-semibold hover:text-blue-200 transition-colors">22 774 26 40</a>
                    </div>
                    <div>
                      <div className="text-white/80 text-sm mb-1">Rejestracja Klinika Sensor (Warszawa):</div>
                      <a href="tel:227103355" className="text-white font-semibold hover:text-blue-200 transition-colors">22 710 33 55</a>
                    </div>
                    <div className="pt-2">
                      <button 
                        onClick={() => {
                          const element = document.querySelector('#lens-comparison');
                          if (element) element.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-white/80 text-sm hover:text-white transition-colors cursor-pointer block mb-1"
                      >
                        O soczewkach
                      </button>
                      <button 
                        onClick={() => {
                          const element = document.querySelector('#overview');
                          if (element) element.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-white/80 text-sm hover:text-white transition-colors cursor-pointer block"
                      >
                        Testy
                      </button>
                    </div>
                  </div>
                </div>

                {/* Navigation Menu */}
                <div>
                  <h3 className="text-white font-bold text-base xs:text-lg mb-3 xs:mb-4">Menu</h3>
                  <div className="space-y-2">
                    <button 
                      onClick={() => {
                        const element = document.querySelector('#home');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-white hover:text-blue-200 transition-colors font-medium w-full text-left"
                    >
                      Home
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.querySelector('#home');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-white/80 hover:text-white transition-colors w-full text-left text-sm xs:text-base"
                    >
                      Start
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.querySelector('#about');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-white/80 hover:text-white transition-colors w-full text-left text-sm xs:text-base"
                    >
                      O mnie
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.querySelector('#overview');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-white/80 hover:text-white transition-colors w-full text-left text-sm xs:text-base"
                    >
                      FAQs
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.querySelector('#contact');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-white/80 hover:text-white transition-colors w-full text-left text-sm xs:text-base"
                    >
                      Kontakt
                    </button>
                    <button 
                      onClick={() => {
                        const element = document.querySelector('#lens-comparison');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="block text-white/80 hover:text-white transition-colors w-full text-left text-sm xs:text-base"
                    >
                      O soczewkach
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Enhanced CSS Animations */}
      <style>{`
        /* Additional hover effects for social cards */
        .social-card {
          transition: all 0.4s ease;
          backdrop-filter: blur(10px);
        }

        .social-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          backdrop-filter: blur(15px);
        }

        /* Glassmorphism effect */
        .glass-effect {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </section>
  );
};

export default SocialMediaShowcase;
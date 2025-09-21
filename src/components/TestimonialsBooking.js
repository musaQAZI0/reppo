import React, { useEffect, useRef, useState } from "react";
import {
  Star,
  User,
  Plus,
  Minus,
  ChevronRight,
  Users,
  Eye,
  Sparkles,
} from "lucide-react";

const TestimonialsBooking = () => {
  const [expandedFaq, setExpandedFaq] = useState(null);

  // ==== Scroll reveal refs ====
  const revealRefs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("inview")),
      { threshold: 0.2 }
    );
    revealRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // ==== Inject ZnanyLekarz script ====
  useEffect(() => {
    // Temporarily disabled to fix 403 error
    // Widget requires proper domain authorization from DocPlanner
    // if (!document.getElementById("zl-widget-s")) {
    //   const js = document.createElement("script");
    //   js.id = "zl-widget-s";
    //   js.src = "//platform.docplanner.com/js/widget.js";
    //   document.body.appendChild(js);
    // }
  }, []);

  const testimonials = [
    {
      text:
        "Lekarz od razu wzbudza zaufanie, skrupulatnie wszystko wyjaśnia, bardzo komunikatywny i uczciwy. Po wizycie bez obaw na kolejną. Bardzo polecam!",
      author: "Maria D.",
      initial: "M",
    },
    {
      text: "Profesjonalizm, miła atmosfera, wyczerpujące informacje.",
      author: "Katarzyna",
      initial: "K",
    },
    {
      text: "Dawno nie spotkałam tak zaangażowanych lekarzy — polecam!",
      author: "Ewa",
      initial: "E",
    },
    {
      text: "Zaangażowany, sprawny i inteligentny lekarz. Bardzo polecam.",
      author: "JK",
      initial: "J",
    },
  ];

  const faqData = [
    {
      question: "Na czym polega operacja zaćmy i dlaczego jest najskuteczniejszym leczeniem?",
      answer: "Operacja zaćmy (fakoemulsyfikacja z wszczepieniem soczewki wewnątrzgałkowej) usuwa przyczynę choroby — zmętniałą naturalną soczewkę. Zabieg trwa zwykle 10–15 minut, wykonywany jest w znieczuleniu kroplowym i w trybie ambulatoryjnym. Skuteczność u doświadczonych operatorów sięga 97–98%, a poprawę widzenia pacjenci często zauważają już następnego dnia.",
    },
    {
      question: "Jakie objawy wskazują, że powinniśmy rozważyć zabieg usunięcia zaćmy?",
      answer: "Najczęstsze objawy to pogorszenie ostrości widzenia oraz trudności z widzeniem nocnym (szczególnie podczas prowadzenia samochodu). Pacjenci zgłaszają także olśnienia i zwiększoną wrażliwość na światło, podwójne widzenie jednym okiem oraz żółknięcie lub brązowienie obrazu. Częste zmiany w korekcji okularowej również mogą wskazywać na rozwój zaćmy.",
    },
    {
      question: "Czy operacja zaćmy boli i jak wygląda znieczulenie podczas zabiegu?",
      answer: "Operacja zaćmy jest wykonywana w znieczuleniu kroplowym (miejscowym), które jest całkowicie bezbolesne. Pacjent pozostaje przytomny przez cały czas zabiegu i może normalnie oddychać. Niektórzy pacjenci odczuwają jedynie delikatny nacisk, ale nie ma to charakteru bólu.",
    },
    {
      question: "Jak przygotować się do operacji zaćmy – badania, leki, dieta?",
      answer: "Przed zabiegiem konieczne są badania okulistyczne (biometria, OCT, topografia rogówki) oraz podstawowe badania internistyczne (morfologia, elektrokardiogram, ciśnienie tętnicze). Należy kontynuować stałe leki zgodnie z zaleceniami lekarza. W dniu zabiegu można normalnie jeść i pić.",
    },
    {
      question: "Ile trwa sama operacja oraz pobyt w klinice w dniu zabiegu?",
      answer: "Sam zabieg trwa około 10-15 minut. Cały pobyt w klinice (od przyjęcia do wypisu) wynosi zwykle 2-3 godziny. Obejmuje to przygotowanie do zabiegu, sam zabieg oraz krótką obserwację pooperacyjną.",
    },
    {
      question: "Jakie soczewki wewnątrzgałkowe mogą zostać wszczepione (monofokalną, multifokalną, toryczną) i czym się różnią?",
      answer: "Soczewki monofokalną zapewniają ostre widzenie na jedną odległość (zwykle dal). Soczewki multifokalną umożliwiają widzenie na różne odległości bez okularów. Soczewki toryczną korygują astygmatyzm. Wybór zależy od stylu życia pacjenta i jego oczekiwań pooperacyjnych.",
    },
    {
      question: "Jak przebiega rekonwalescencja po usunięciu zaćmy i kiedy wracę do normalnych aktywności?",
      answer: "Większość pacjentów odzyskuje widzenie już następnego dnia. Pełna rekonwalescencja trwa 4-6 tygodni. Do pracy biurowej można wrócić po 2-3 dniach, do prowadzenia samochodu po tygodniu (po kontroli u lekarza), a do intensywnych ćwiczeń po 4 tygodniach.",
    },
    {
      question: "Jakie są możliwe powikłania po operacji zaćmy i jak często występują?",
      answer: "Operacja zaćmy jest jedną z najbezpieczniejszych operacji. Poważne powikłania występują u mniej niż 1% pacjentów. Najczęstsze drobne powikłania to przejściowy wzrost ciśnienia śródgałkowego lub niewielki obrzęk rogówki, które zwykle ustępują samoistnie.",
    },
    {
      question: "Czy za operację zaćmy można zapłacić z NFZ, prywatnie lub w systemie pakietów – jakie są koszty?",
      answer: "Operacja może być finansowana z NFZ (po skierowaniu i czasie oczekiwania), prywatnie (koszt 3000-8000 zł w zależności od rodzaju soczewki) lub w ramach pakietów medycznych. Prywatnie można wybrać termin i rodzaj soczewki według własnych preferencji.",
    },
    {
      question: "Jak poprawić ostrość wzroku po zabiegu: zalecenia dotyczące kropli okularów i kontroli pooperacyjnych?",
      answer: "Po zabiegu stosuje się krople przeciwzapalne i antybiotykowe przez 3-4 tygodnie. Kontrole odbywają się następnego dnia, po tygodniu i po miesiącu. Ostateczna korekcja okularowa ustalana jest po 4-6 tygodniach, gdy oko całkowicie się zagoi.",
    },
  ];

  const toggleFaq = (idx) => setExpandedFaq((p) => (p === idx ? null : idx));

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 xs:py-16">
      

      <div className="container relative z-10 mx-auto px-4 xs:px-6 sm:px-8">
        {/* =================== Intro Header =================== */}
        <div
          ref={(el) => (revealRefs.current[0] = el)}
          className="reveal text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 xs:gap-3 bg-gradient-to-r from-blue-100/80 to-indigo-100/80 backdrop-blur-sm text-blue-600 px-4 xs:px-6 py-2 xs:py-3 rounded-full text-xs xs:text-sm font-medium mb-6 xs:mb-8 shadow-lg border border-blue-300/50">
            <Users className="w-5 h-5 animate-pulse" />
            Opinie pacjentów
            <Star className="w-4 h-4 animate-twinkle" />
          </div>

          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 xs:mb-6 leading-tight">
            Co mówią o mnie{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">
              pacjenci?
            </span>
          </h2>

          <p className="text-base xs:text-lg sm:text-xl text-gray-600 font-light leading-relaxed">
            Zaufanie to bardzo ważny czynnik w wyborze chirurga zaćmy! Sprawdź
            opinie innych.
          </p>
        </div>

        {/* =================== Testimonials =================== */}
        <div
          ref={(el) => (revealRefs.current[1] = el)}
          className="reveal max-w-6xl mx-auto mt-14 mb-20"
        >
          <div className="grid grid-cols-1 gap-6 xs:gap-8 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <article
                key={i}
                className="group rounded-2xl xs:rounded-3xl bg-white/80 backdrop-blur-sm p-6 xs:p-8 shadow-xl ring-1 ring-white/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:bg-white/90"
                style={{
                  animationDelay: `${i * 150}ms`,
                }}
              >
                <div className="flex items-start gap-4 xs:gap-6">
                  <div className="flex h-16 xs:h-20 w-16 xs:w-20 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-xl xs:text-2xl font-bold text-white shadow-lg animate-pulse-glow">
                    {t.initial}
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 text-5xl leading-none text-blue-300/60">"</div>
                    <p className="mb-6 leading-relaxed text-gray-700 font-medium">{t.text}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-bold text-blue-800">{t.author}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="mb-4 flex items-center justify-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  className="h-8 w-8 fill-yellow-400 text-yellow-400 animate-twinkle" 
                  style={{ animationDelay: `${s * 0.2}s` }}
                />
              ))}
            </div>
            <button className="btn-ghost group">
              więcej opinii
              <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* =================== Appointment (ZnanyLekarz Widget) =================== */}
        <div
          ref={(el) => (revealRefs.current[2] = el)}
          className="reveal mx-auto mb-20 max-w-6xl"
        >
          <div className="mb-8 xs:mb-10 sm:mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-100/80 to-emerald-100/80 backdrop-blur-sm px-6 py-3 text-sm font-medium text-green-700 mb-6 shadow-lg">
              <Sparkles className="w-5 h-5 animate-spin-slow" />
              Rezerwacja online
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-bold text-gray-900 md:text-5xl mb-3 xs:mb-4">
              Umów wizytę online
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-base xs:text-lg sm:text-xl text-gray-600">
              Skorzystaj z bezpiecznego systemu rezerwacji ZnanyLekarz.pl
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-4xl rounded-3xl bg-white/70 backdrop-blur-sm p-8 shadow-2xl ring-1 ring-white/20 text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Umów wizytę online</h3>
                <p className="text-gray-600 mb-6">Bezpieczny system rezerwacji ZnanyLekarz.pl</p>
              </div>

              <a
                href="https://www.znanylekarz.pl/janusz-skrzypecki/okulista-okulista-dzieciecy/legionowo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Users className="w-6 h-6" />
                Zarezerwuj wizytę
                <ChevronRight className="w-5 h-5" />
              </a>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                <div>📅 Dostępne terminy</div>
                <div>💳 Płatność online</div>
                <div>📱 Potwierdzenie SMS</div>
              </div>
            </div>
          </div>
        </div>

        {/* =================== FAQ =================== */}
        <div
          ref={(el) => (revealRefs.current[3] = el)}
          className="reveal mx-auto max-w-5xl"
        >
          <div className="mb-8 xs:mb-10 sm:mb-12 text-center">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-100/80 to-pink-100/80 backdrop-blur-sm px-6 py-3 text-sm font-medium text-purple-700 shadow-lg">
              <Eye className="w-5 h-5 animate-pulse" />
              FAQ
              <Sparkles className="w-4 h-4 animate-twinkle" />
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-bold text-gray-900 md:text-5xl mb-3 xs:mb-4">
              Najczęstsze pytania
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-base xs:text-lg sm:text-xl text-gray-600">
              Znajdź odpowiedzi na swoje wątpliwości
            </p>
          </div>

          <div className="space-y-4 xs:space-y-6">
            {faqData.map((faq, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-2xl xs:rounded-3xl bg-white/80 backdrop-blur-sm shadow-xl ring-1 ring-white/20 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] hover:bg-white/90"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  transform: 'translateY(20px)',
                  opacity: 0,
                  animation: `fadeInUp 0.8s ease-out forwards ${index * 0.1}s`
                }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex w-full items-center justify-between p-6 xs:p-8 text-left transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50"
                >
                  <span className="pr-4 xs:pr-6 font-bold text-gray-900 text-base xs:text-lg leading-relaxed group-hover:text-blue-900 transition-colors duration-300">
                    {faq.question}
                  </span>
                  <div className={`flex-shrink-0 transition-all duration-500 ${expandedFaq === index ? 'rotate-180 scale-110' : 'rotate-0 scale-100'}`}>
                    {expandedFaq === index ? (
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg animate-pulse-glow">
                        <Minus className="h-5 w-5 text-white" />
                      </div>
                    ) : (
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
                        <Plus className="h-5 w-5 text-white" />
                      </div>
                    )}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-out ${
                    expandedFaq === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-8 pb-8">
                      <div className="border-t border-gradient-to-r from-blue-200/50 to-indigo-200/50 pt-6 relative">
                        <div className="absolute -top-3 left-6 h-6 w-6 rounded-full bg-gradient-to-br from-blue-500/30 to-indigo-500/30 animate-pulse"></div>
                        <p className="leading-relaxed text-gray-700 text-base font-medium">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Styles */}
      <style>{`
        .reveal { 
          opacity: 0; 
          transform: translateY(20px); 
          transition: opacity 800ms ease, transform 800ms ease; 
        }
        .reveal.inview { 
          opacity: 1; 
          transform: translateY(0); 
        }
        
        
        @keyframes fadeInUp {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        @keyframes pulseGlow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 40px rgba(59, 130, 246, 0.6);
            transform: scale(1.05);
          }
        }
        
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .animate-pulse-glow { animation: pulseGlow 3s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 2s ease-in-out infinite; }
        .animate-gradient { 
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }
        
        .btn-ghost {
          display: inline-flex; 
          align-items: center; 
          justify-content: center;
          border: 2px solid transparent; 
          padding: 0.875rem 2rem;
          font-weight: 700; 
          color: #1d4ed8; 
          border-radius: 9999px;
          transition: all 0.4s ease; 
          position: relative; 
          overflow: hidden;
          background: linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(99, 102, 241, 0.1));
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 15px rgba(59, 130, 246, 0.2);
        }
        .btn-ghost:hover { 
          background: linear-gradient(45deg, rgba(59, 130, 246, 0.2), rgba(99, 102, 241, 0.2));
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 8px 30px rgba(59, 130, 246, 0.4);
          color: #1e40af;
        }
        .btn-ghost::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
          transition: left 0.8s ease;
        }
        .btn-ghost:hover::before {
          left: 100%;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsBooking;
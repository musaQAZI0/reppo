import React, { useState, useEffect, useRef } from "react";
import {
  Shield,
  CheckCircle,
  Sparkles,
} from "lucide-react";

const Clinicpartnership = () => {
  const [, setVisibleItems] = useState(new Set());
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
      { threshold: 0.2 }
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

  // ---- DATA ----
  // const partnerships = [
  //   {
  //     icon: Shield,
  //     title: "wieloletnie doświadczenie w operacjach zaćmy",
  //     color: "blue",
  //   },
  //   {
  //     icon: Award,
  //     title: "najnowocześniejsze urządzenia i technologie",
  //     color: "blue",
  //   },
  //   {
  //     icon: Users,
  //     title:
  //       "doświadczony zespół anestezjologów, instrumentariuszek oraz pielęgniarek",
  //     color: "blue",
  //   },
  //   {
  //     icon: CheckCircle,
  //     title: "możliwość operacji na NFZ lub prywatnie",
  //     color: "blue",
  //   },
  // ];

  const pricingFeatures = [
    "od 5000zł - soczewka jednoogniskowa premium",
    "od 6000zł soczewka jednoogniskowa plus premium",
    "od 9000zł soczewka EDOF premium",
    "od 10000zł soczewka full vision premium",
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-br from-blue-50 via-white to-blue-100 relative overflow-hidden"
    >
      {/* Subtle network-style dots (lightweight, keeps look close to screenshot) */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none">
          <g opacity="0.5">
            {[...Array(35)].map((_, i) => (
              <circle
                key={i}
                cx={(i * 137) % 1200}
                cy={((i * 271) % 800)}
                r="3"
                fill="#93C5FD"
              />
            ))}
          </g>
          <g opacity="0.12" stroke="#60A5FA">
            {[...Array(12)].map((_, i) => {
              const x = (i * 95) % 1200;
              const y = (i * 153) % 800;
              return (
                <path
                  key={i}
                  d={`M${x},${y} C${x + 80},${y + 40} ${x + 160},${y - 40} ${
                    x + 240
                  },${y}`}
                  strokeWidth="1"
                />
              );
            })}
          </g>
        </svg>
      </div>

      <div className="container mx-auto px-4 xs:px-6 sm:px-8 relative z-10 py-4 xs:py-6">
     
<section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100 py-12">
  {/* Right-side network background */}
  <div className="pointer-events-none absolute inset-0">
    <svg
      viewBox="0 0 1200 700"
      className="absolute right-[-180px] top-[-40px] h-[760px] w-[760px] opacity-60"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="bgfade" r="75%">
          <stop offset="0%" stopColor="#E8F1FF" />
          <stop offset="100%" stopColor="white" />
        </radialGradient>
      </defs>
      <circle cx="350" cy="350" r="350" fill="url(#bgfade)" />
      <g stroke="#BBD7FF" strokeWidth="2">
        <circle cx="350" cy="350" r="300" fill="none" />
        <circle cx="350" cy="350" r="220" fill="none" />
        <circle cx="350" cy="350" r="140" fill="none" />
        <path d="M50 350 L650 350" />
        <path d="M350 50 L350 650" />
        <path d="M120 170 L580 530" />
        <path d="M120 530 L580 170" />
      </g>
      <g fill="#C9E0FF">
        <circle cx="350" cy="50" r="8" />
        <circle cx="350" cy="650" r="8" />
        <circle cx="50" cy="350" r="8" />
        <circle cx="650" cy="350" r="8" />
        <circle cx="120" cy="170" r="6" />
        <circle cx="580" cy="530" r="6" />
        <circle cx="120" cy="530" r="6" />
        <circle cx="580" cy="170" r="6" />
      </g>
    </svg>
  </div>

  <div className="mx-auto w-full max-w-6xl px-6 relative z-10">
    {/* Logos row */}
    <div className="flex items-center gap-6 mb-6">
      <img
        src="/use2.png" // replace with your Mediq logo path
        alt="SZPITAL Mediq"
        className="h-14 w-auto rounded-md bg-white shadow ring-1 ring-gray-200"
      />
      <img
        src="/use3.png" // replace with your Ibis logo path
        alt="SZPITAL IBIS SENSOR CLINIC"
        className="h-14 w-auto rounded-md bg-white shadow ring-1 ring-gray-200"
      />
    </div>

    {/* Heading */}
    <h2 className="text-3xl md:text-4xl font-extrabold text-black mb-4">
      Kliniki z którymi współpracuję
    </h2>

    {/* Description */}
    <p className="text-base md:text-lg text-gray-800 max-w-3xl leading-relaxed mb-8">
      Operuję w dwóch renomowanych ośrodkach: Klinice Mediq w Legionowie oraz
      Klinice Sensor w Warszawie. Obie placówki mają wieloletnie doświadczenie
      we współpracy z chirurgami zaćmy, doświadczone zespoły anestezjologiczne
      oraz nowoczesny sprzęt mikrochirurgiczny, co zapewnia bezpieczeństwo i
      przewidywalny efekt pooperacyjny.
    </p>

    {/* Bullet list */}
    <div className="flex flex-col gap-3 max-w-3xl">
      {[
        "wieloletnie doświadczenie w operacjach zaćmy",
        "najnowocześniejsze urządzenia i technologie",
        "doświadczony zespół anestezjologów, instrumentariuszek oraz pielęgniarek",
        "możliwość operacji na NFZ lub prywatnie",
      ].map((item, idx) => (
        <div
          key={idx}
          className="flex items-center gap-3 rounded-full border border-gray-400 bg-white px-4 py-2 text-sm md:text-base text-gray-900"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          {item}
        </div>
      ))}
    </div>
  </div>
</section>

     
        <div
          className={`max-w-7xl mx-auto mb-20 transform transition-all duration-1000 delay-300 ${
            isHeaderVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Header */}
          <div className="text-center mb-16">

            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                Zadowolenie pacjentów
              </span>
              <br />
              jest najważniejsze!
            </h2>

            <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
              Dobrze przeprowadzona kwalifikacja oraz zabieg chirurgiczny to
              ogromna satysfakcja dla chirurga.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Happy couple image */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-blue-300 rounded-3xl transform rotate-2 group-hover:rotate-3 transition-transform duration-500 opacity-20"></div>
                <div className="relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-700">
                  <img
                    src="/use4.png"
                    alt="Happy couple after surgery"
                    className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  {/* Corner accents */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-white rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-white rounded-br-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="lg:col-span-7 space-y-12">
              {/* First Statistic */}
              <div className="flex items-center gap-4 xs:gap-6 sm:gap-8 group">
                <div className="relative w-24 xs:w-28 sm:w-32 h-24 xs:h-28 sm:h-32 flex-shrink-0">
                  <svg
                    className="w-24 xs:w-28 sm:w-32 h-24 xs:h-28 sm:h-32 transform -rotate-90">
                    viewBox="0 0 36 36"
                  >
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="url(#gradient1)"
                      strokeWidth="3"
                      strokeDasharray="98, 100"
                      strokeLinecap="round"
                      className="animate-pulse"
                    />
                    <defs>
                      <linearGradient
                        id="gradient1"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#1D4ED8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl xs:text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                      98%
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    98% pacjentów uzyskuje poprawę widzenia po operacji
                  </h3>
                </div>
              </div>

              {/* Second Statistic */}
              <div className="flex items-center gap-4 xs:gap-6 sm:gap-8 group">
                <div className="relative w-24 xs:w-28 sm:w-32 h-24 xs:h-28 sm:h-32 flex-shrink-0">
                  <svg
                    className="w-24 xs:w-28 sm:w-32 h-24 xs:h-28 sm:h-32 transform -rotate-90">
                    viewBox="0 0 36 36"
                  >
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="url(#gradient2)"
                      strokeWidth="3"
                      strokeDasharray="98, 100"
                      strokeLinecap="round"
                      className="animate-pulse"
                      style={{ animationDelay: "1s" }}
                    />
                    <defs>
                      <linearGradient
                        id="gradient2"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#1D4ED8" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl xs:text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                      98%
                    </span>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-lg xs:text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    98% pacjentów jest zadowolona z efektu zabiegu
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================== Pricing Section (unchanged content, syntax fixed) ===================== */}
        <div
          className={`max-w-7xl mx-auto mb-16 transform transition-all duration-1000 delay-500 ${
            isHeaderVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-600 px-6 py-3 rounded-full text-sm font-medium mb-8 shadow-sm border border-blue-300/50 hover:shadow-md transition-all duration-300">
              <Shield className="w-5 h-5 animate-pulse" />
              Cennik
              <Sparkles className="w-4 h-4" />
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Ile kosztuje{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                transformacja widzenia?
              </span>
            </h2>

            <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto">
              Koszt operacji wynosi z ceny soczewki, która powinna być szyta na
              miarę!
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
            {/* NFZ Option */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                <Shield className="w-full h-full text-gray-600" />
              </div>

              <div className="text-center mb-8 relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Cennik
                </h3>
                <div className="text-5xl font-bold text-gray-900 mb-6">
                  0zł/NFZ
                </div>
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 group">
                  Wybierz NFZ
                </button>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">
                    soczewka jednoogniskowa standard
                  </span>
                </div>
              </div>
            </div>

            {/* Premium Option */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-3xl p-8 shadow-2xl text-white relative overflow-hidden group">
              {/* Recommended Badge */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold border border-white/30">
                REKOMENDOWANE
              </div>

              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full transform translate-x-20 -translate-y-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white rounded-full transform -translate-x-16 translate-y-16"></div>
              </div>

              <div className="text-center mb-8 relative z-10">
                <h3 className="text-2xl font-bold mb-4">Cennik</h3>
                <div className="text-5xl font-bold mb-6">od 5000zł/Premium</div>
                <button className="w-full bg-white text-blue-600 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Wybierz Premium
                </button>
              </div>

              <div className="space-y-4 relative z-10">
                {pricingFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
                  >
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===================== Patient Testimonials Heading (unchanged content, syntax fixed) ===================== */}
       
      </div>

      {/* Custom animations & helpers */}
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
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-gradient-x {
          animation: gradient-x 4s ease infinite;
        }
        .animate-shimmer {
          animation: shimmer 2s ease-in-out infinite;
        }
        .backdrop-blur-sm {
          backdrop-filter: blur(8px);
        }
      `}</style>
    </section>
  );
};

export default Clinicpartnership;

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Na czym polega operacja zaćmy i dlaczego jest najskuteczniejszym leczeniem?",
      answer: "Operacja zaćmy (fakoemulsyfikacja) z wszczepieniem soczewki wewnątrzgałkowej, IoL polega na usunięciu własnej soczewki oka – zmętniałe ciałko szklistej powierzchni. Skuteczność przywracania osińców wzroku po leczeniu 97-98%, a jedynym standardem leczenia. Zabiegi to najpowszechniej w zmniejszeniu niepożądanym jak okulogływom."
    },
    {
      question: "Jakie objawy wskazują, że powinniśmy rozważyć zabieg usunięcia zaćmy?",
      answer: "Główne objawy to: pogorszenie ostrości wzroku, zwiększona wrażliwość na światło, trudności z widzeniem nocnym, podwójne widzenie, częste zmiany w przepisie na okulary, oraz aureole wokół źródeł światła."
    },
    {
      question: "Ile trwa operacja zaćmy i jaka jest rekonwalescencja?",
      answer: "Operacja trwa około 10-15 minut i wykonywana jest w trybie jednodniowym, w znieczuleniu miejscowym (kroplowym lub okulogowym). W Europie śle 98-99% operacji przeprowadza się ambulatoryjnie, co minimalizuje stres i przyspiesza rekonwalescencję."
    },
    {
      question: "Najnowsze europejskie wytyczne SOCIIS 2024 oraz zaćmienie NICE 2017 - jakie są kryteria kwalifikacji do zabiegu?",
      answer: "Nowym standardem leczenia jest pacjent większy ryzyka wizja nieporzuczonej zabiegu do NICE."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Najczęstsze <span className="text-blue-600">pytania</span>
          </h2>
          <p className="text-xl text-gray-600">
            Znajdź odpowiedzi na swoje wątpliwości!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp className="w-6 h-6 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                </button>
                
                <div className={`transition-all duration-300 ease-in-out ${
                  openIndex === index 
                    ? 'max-h-96 opacity-100' 
                    : 'max-h-0 opacity-0 overflow-hidden'
                }`}>
                  <div className="px-8 pb-6 pt-0">
                    <div className="h-px bg-gray-200 mb-4"></div>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Nie znalazłeś odpowiedzi na swoje pytanie?
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
            Skontaktuj się z nami
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
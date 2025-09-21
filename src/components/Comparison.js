import React from 'react';
import { Check, X, Shield, Heart } from 'lucide-react';

const Comparison = () => {
  const features = [
    { nfz: true, private: true, label: "Soczewka jednoogniskowa standardowa" },
    { nfz: false, private: true, label: "od 5000zł soczewka jednoogniskowa premium" },
    { nfz: false, private: true, label: "od 6000zł soczewka jednoogniskowa plus premium" },
    { nfz: false, private: true, label: "od 9000zł soczewka EDOF premium" },
    { nfz: false, private: true, label: "od 10000zł soczewka full vision premium" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Shield className="w-4 h-4" />
            Co to kosztuje
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ile kosztuje transformacja <span className="text-blue-600">widzenia?</span>
          </h2>
          <p className="text-xl text-gray-600">
            Porównaj opcje i wybierz to, co najlepiej pasuje do Twojego budżetu i potrzeb.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* NFZ Option */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-shadow duration-500">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <Shield className="w-4 h-4" />
                  Cennik
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">0zł/NFZ</h3>
                <div className="w-full bg-gray-300 rounded-full p-2">
                  <div className="bg-gray-600 text-white py-2 px-4 rounded-full text-center font-semibold">
                    Wybierz NFZ
                  </div>
                </div>
              </div>
              
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    {feature.nfz ? (
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    )}
                    <span className={feature.nfz ? "text-gray-700" : "text-gray-400"}>
                      {feature.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium Option */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 border-2 border-blue-200 hover:shadow-2xl transition-shadow duration-500 relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                REKOMENDOWANE
              </div>
              
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-blue-200 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <Heart className="w-4 h-4" />
                  Cennik
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">od 5000zł/Premium</h3>
                <div className="w-full bg-blue-200 rounded-full p-2">
                  <div className="bg-blue-600 text-white py-2 px-4 rounded-full text-center font-semibold hover:bg-blue-700 transition-colors cursor-pointer">
                    Wybierz Premium
                  </div>
                </div>
              </div>
              
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <span className="text-gray-700">{feature.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
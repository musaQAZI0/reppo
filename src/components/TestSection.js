import React, { useState } from "react";
import { Eye, ArrowRight, CheckCircle } from "lucide-react";

const TestSection = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Label */}
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Eye className="w-4 h-4" />
            Test na zaćmę
          </div>

          {/* Heading */}
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Zrób test na <span className="text-blue-600">zaćmę!</span>
          </h2>

          <p className="text-xl text-gray-600 mb-8">
            dr hab. n. med. Janusz Skrzypecki – chirurg zaćmy
          </p>

          {/* Form */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="mb-6 text-left">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Twój e-mail
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="np. jan@example.com"
                  className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 text-lg"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
              >
                Rozpocznij test
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          ) : (
            // Success message
            <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 border border-green-200">
              <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Dziękujemy!</h3>
              <p className="text-gray-600 mb-6">
                Test został wysłany na Twój adres e-mail. Sprawdź skrzynkę odbiorczą.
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
    </section>
  );
};

export default TestSection;

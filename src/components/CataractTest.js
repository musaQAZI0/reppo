import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';

const CataractTest = () => {
  const [currentStep, setCurrentStep] = useState(2);
  const [message, setMessage] = useState('');
  const totalSteps = 8;

  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleStepClick = (step) => {
    setCurrentStep(step);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-indigo-100 py-8 xs:py-12">
      <div className="container mx-auto px-4 xs:px-6 max-w-2xl">

        {/* Step Navigation */}
        <div className="flex items-center justify-center gap-2 xs:gap-3 mb-6 xs:mb-8">
          {steps.map((step) => (
            <button
              key={step}
              onClick={() => handleStepClick(step)}
              className={`w-7 xs:w-8 h-7 xs:h-8 rounded-full flex items-center justify-center text-xs xs:text-sm font-semibold transition-all duration-300 ${
                step === currentStep
                  ? 'bg-blue-600 text-white shadow-lg scale-110'
                  : step < currentStep
                  ? 'bg-green-500 text-white shadow-md'
                  : 'bg-white text-gray-400 border border-gray-200 hover:border-gray-300'
              }`}
            >
              {step}
            </button>
          ))}
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-xl xs:rounded-2xl shadow-xl overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 xs:px-6 py-3 xs:py-4">
            <div className="flex items-center gap-2 xs:gap-3">
              <div className="w-7 xs:w-8 h-7 xs:h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Eye className="w-4 xs:w-5 h-4 xs:h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-xs xs:text-sm">Test na zaćmę</h3>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 xs:p-6">
            <h1 className="text-lg xs:text-xl font-bold text-gray-900 mb-2">
              Zrób test na zaćmę!
            </h1>
            <p className="text-xs xs:text-sm text-gray-600 mb-4 xs:mb-6">
              dr hab. n. med. Janusz Skrzypecki - chirurg zaćmy
            </p>

            {/* Test Content */}
            <div className="bg-gray-50 rounded-lg xs:rounded-xl p-4 xs:p-6 mb-4 xs:mb-6 min-h-[150px] xs:min-h-[200px] flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 xs:w-14 sm:w-16 h-12 xs:h-14 sm:h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3 xs:mb-4 shadow-lg">
                  <span className="text-lg xs:text-xl font-bold text-white">{currentStep}</span>
                </div>
                <h2 className="text-base xs:text-lg font-semibold text-gray-900 mb-2 xs:mb-3">
                  Krok {currentStep}
                </h2>
                <p className="text-gray-600 text-xs xs:text-sm max-w-xs mx-auto leading-relaxed">
                  {currentStep === 1 && "Witamy w teście na zaćmę. Przygotuj się do rozpoczęcia badania wzroku."}
                  {currentStep === 2 && "Sprawdzimy teraz ostrość Twojego widzenia. Patrz na ekran i odpowiadaj na pytania."}
                  {currentStep === 3 && "Oceń jakość widzenia w różnych warunkach oświetleniowych."}
                  {currentStep === 4 && "Sprawdzimy wrażliwość na światło i kontrast."}
                  {currentStep === 5 && "Ocena widzenia kolorów i percepcji głębi."}
                  {currentStep === 6 && "Test widzenia nocnego i w słabym oświetleniu."}
                  {currentStep === 7 && "Sprawdzenie pola widzenia i widzenia obwodowego."}
                  {currentStep === 8 && "Podsumowanie wyników i rekomendacje."}
                </p>
              </div>
            </div>

            {/* Message Input */}
            <div className="mb-4 xs:mb-6">
              <label className="block text-xs xs:text-sm font-medium text-gray-700 mb-2">
                Masz pytania? Napisz do nas!
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Wpisz swoją wiadomość..."
                  className="flex-1 px-3 py-2 text-xs xs:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Wyślij
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentStep === 1
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Poprzedni
              </button>

              <div className="text-xs text-gray-500">
                {currentStep} z {totalSteps}
              </div>

              <button
                onClick={handleNext}
                disabled={currentStep === totalSteps}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentStep === totalSteps
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                }`}
              >
                Następny
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-4 xs:mt-6 bg-white rounded-lg xs:rounded-xl p-3 xs:p-4 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs xs:text-sm font-medium text-gray-700">Postęp testu</span>
            <span className="text-xs xs:text-sm font-semibold text-blue-600">
              {Math.round((currentStep / totalSteps) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 xs:h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-1.5 xs:h-2 rounded-full transition-all duration-500 ease-out shadow-sm"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
          <div className="mt-2 text-xs text-gray-500 text-center">
            Ukończono {currentStep} z {totalSteps} kroków
          </div>
        </div>

        {/* Additional Info Card */}
        <div className="mt-4 xs:mt-6 bg-blue-50 border border-blue-100 rounded-lg xs:rounded-xl p-3 xs:p-4">
          <div className="flex items-start gap-2 xs:gap-3">
            <div className="w-7 xs:w-8 h-7 xs:h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <Eye className="w-3 xs:w-4 h-3 xs:h-4 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-blue-900 text-xs xs:text-sm mb-1">
                Informacja o teście
              </h4>
              <p className="text-blue-700 text-xs leading-relaxed">
                Test ma charakter orientacyjny i nie zastępuje profesjonalnej konsultacji okulistycznej. 
                W przypadku jakichkolwiek problemów ze wzrokiem skontaktuj się z lekarzem.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CataractTest;
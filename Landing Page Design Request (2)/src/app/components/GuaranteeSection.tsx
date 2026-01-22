import { Shield, RotateCcw, MessageSquare } from 'lucide-react';

export function GuaranteeSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-primary/5 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border-2 border-primary/20">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Гарантия качества
            </h2>
            <p className="text-lg text-gray-600">
              Ваша уверенность — наш приоритет
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-xl p-6 border border-accent/20">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                  <RotateCcw className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Остались недовольны?
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Мы вернёмся и переделаем работу <span className="font-semibold text-accent">бесплатно в течение 24 часов</span>. 
                    Никаких дополнительных расходов с вашей стороны.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-6 border border-primary/20">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Не пишите плохой отзыв!
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Свяжитесь напрямую с нашим менеджером — <span className="font-semibold text-primary">мы всё исправим</span>. 
                    Ваше удовлетворение результатом важнее для нас всего.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <h4 className="font-bold text-gray-900 text-lg mb-1">
                  Оплата после результата
                </h4>
                <p className="text-gray-600">
                  Если пятно осталось (и оно выводимое) — переделаем бесплатно
                </p>
              </div>
              <a
                href="tel:+79187779772"
                className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all whitespace-nowrap"
              >
                Позвонить нам
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

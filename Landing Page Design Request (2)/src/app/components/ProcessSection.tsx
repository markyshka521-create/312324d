import { Phone, Home, Sparkles, CreditCard } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    title: 'Заявка',
    description: 'Позвоните нам или оставьте заявку на сайте. Мы ответим в течение 5 минут.'
  },
  {
    icon: Home,
    title: 'Выезд мастера',
    description: 'Специалист приезжает к вам в удобное время с профессиональным оборудованием.'
  },
  {
    icon: Sparkles,
    title: 'Чистка',
    description: 'Проводим глубокую чистку с использованием безопасных средств. Время 1-2 часа.'
  },
  {
    icon: CreditCard,
    title: 'Приёмка и оплата',
    description: 'Вы проверяете результат и оплачиваете только если довольны.'
  }
];

export function ProcessSection() {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Как мы работаем
          </h2>
          <p className="text-xl text-gray-600">
            Простой и прозрачный процесс от заявки до результата
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connection Line (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary to-primary/30 z-0" />
                )}
                
                <div className="relative bg-white rounded-xl p-6 text-center z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-accent text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4">
                    <Icon className="w-10 h-10 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary to-blue-600 rounded-2xl shadow-xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Готовы сделать вашу мебель идеально чистой?
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Закажите выезд специалиста прямо сейчас!
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('hero-form');
              if (element) {
                const offset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
              }
            }}
            className="bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg inline-flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Заказать чистку
          </button>
        </div>
      </div>
    </section>
  );
}

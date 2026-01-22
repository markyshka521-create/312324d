import { Leaf, Sparkles, CheckCircle, MapPin } from 'lucide-react';

const benefits = [
  {
    icon: Leaf,
    title: 'Эко-средства',
    description: 'Безопасная немецкая химия, гипоаллергенная и без запаха'
  },
  {
    icon: Sparkles,
    title: 'Оборудование Kärcher',
    description: 'Профессиональная техника из Германии для идеального результата'
  },
  {
    icon: CheckCircle,
    title: 'Оплата после результата',
    description: 'Вы платите только после проверки качества работы'
  },
  {
    icon: MapPin,
    title: 'Бесплатный выезд',
    description: 'Выезжаем по всему Ставрополю и пригороду без доплат'
  }
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-20 bg-gradient-to-br from-primary/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-xl text-gray-600">
            Гарантируем качество и безопасность на каждом этапе
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5+</div>
              <div className="text-gray-600">лет на рынке</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">2000+</div>
              <div className="text-gray-600">довольных клиентов</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-gray-600">положительных отзывов</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

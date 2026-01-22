import { Check, Clock, Sparkles, Plus } from 'lucide-react';

const standardServices = [
  { name: 'Диван 2-местный', price: 'от 2 500₽', time: '1,5–2 ч' },
  { name: 'Диван 3-местный', price: 'от 3 500₽', time: '2–2,5 ч' },
  { name: 'Диван угловой', price: 'от 5 000₽', time: '2,5–3 ч' },
  { name: 'Кресло', price: 'от 1 500₽', time: '1 ч' },
  { name: 'Стул', price: 'от 800₽', time: '30 мин' },
  { name: 'Матрас односпальный', price: 'от 1 800₽', time: '1,5 ч' },
  { name: 'Матрас двуспальный', price: 'от 2 500₽', time: '2 ч' },
  { name: 'Ковёр (за 1 м²)', price: 'от 500₽', time: '1,5 ч' }
];

const premiumServices = [
  { name: 'Чистка кожаной мебели', description: 'С кондиционированием и защитой', price: 'от 3 500₽' },
  { name: 'Бархат и велюр', description: 'Деликатная чистка без повреждений', price: 'от 4 000₽' },
  { name: 'Шёлк и деликатные ткани', description: 'Профессиональный уход', price: 'от 4 500₽' },
  { name: 'Антикварная мебель', description: 'Особо бережный подход', price: 'договорная' }
];

const addons = [
  { name: 'Удаление запахов', description: 'Профессиональные нейтрализаторы', price: 'от 500₽' },
  { name: 'Антибактериальная обработка', description: 'Устранение бактерий и микробов', price: 'от 800₽' },
  { name: 'Гидрофобное покрытие', description: 'Защита от жидкостей и пятен', price: 'от 1 000₽' },
  { name: 'Экспресс-сушка', description: 'Ускоренное высыхание за 1 час', price: 'от 500₽' }
];

export function PricingTable() {
  const openWhatsApp = () => {
    const phone = '79187779772';
    const message = encodeURIComponent('Здравствуйте! Хочу узнать точную стоимость химчистки.');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Прозрачные цены
          </h2>
          <p className="text-xl text-gray-600 mb-2">
            Фиксированная стоимость по фото в WhatsApp — без скрытых платежей
          </p>
          <button
            onClick={openWhatsApp}
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#22c55e] transition-all mt-4"
          >
            Узнать точную цену в WhatsApp
          </button>
        </div>

        {/* Standard Services */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Check className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              Стандартная чистка мебели
            </h3>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Услуга</th>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Цена</th>
                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Время</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {standardServices.map((service, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-gray-900">{service.name}</td>
                      <td className="px-6 py-4 font-semibold text-primary">{service.price}</td>
                      <td className="px-6 py-4 text-gray-600 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {service.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Premium Services */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              Премиальный уход за деликатными тканями
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {premiumServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md border border-accent/20 hover:shadow-lg transition-all"
              >
                <h4 className="font-bold text-gray-900 text-lg mb-2">{service.name}</h4>
                <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent">{service.price}</span>
                  <button
                    onClick={openWhatsApp}
                    className="text-primary hover:text-accent transition-colors font-medium"
                  >
                    Заказать →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              Дополнительные услуги
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all border border-gray-100"
              >
                <h4 className="font-bold text-gray-900 mb-2">{addon.name}</h4>
                <p className="text-gray-600 text-sm mb-3">{addon.description}</p>
                <div className="text-xl font-bold text-primary">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Elements */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6 text-accent" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Оплата после результата</h4>
            <p className="text-gray-600 text-sm">
              Если пятно осталось и оно выводимое — переделаем бесплатно
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Безопасная химия</h4>
            <p className="text-gray-600 text-sm">
              Гипоаллергенные средства Pramol, Pro-Brite, Chemspec
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md text-center">
            <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6 text-[#25D366]" />
            </div>
            <h4 className="font-bold text-gray-900 mb-2">Фиксированная цена</h4>
            <p className="text-gray-600 text-sm">
              Рассчитываем по фото в WhatsApp — никаких скрытых доплат
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

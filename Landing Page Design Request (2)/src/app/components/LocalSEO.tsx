import { MapPin, Car } from 'lucide-react';

export function LocalSEO() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-primary/5 to-blue-50 rounded-2xl p-8 md:p-12 border border-primary/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-6 h-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Работаем по всему Ставрополю
                </h2>
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Профессиональная химчистка мебели с выездом на дом в любой район города. 
                Используем немецкое оборудование Kärcher и экологичную химию.
              </p>
              
              <div className="bg-white rounded-xl p-6 shadow-md border border-primary/10">
                <div className="flex items-start gap-3 mb-4">
                  <Car className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      Также предлагаем мобильную химчистку салонов автомобилей
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Выезжаем в частный сектор и закрытые районы Ставрополя:
                    </p>
                    <ul className="text-gray-700 text-sm space-y-1">
                      <li>• Северо-Запад</li>
                      <li>• Ташла</li>
                      <li>• Район за цирком</li>
                      <li>• И другие районы города</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="font-bold text-gray-900 text-xl mb-6 text-center">
                Быстрый выезд в любой район
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Центр Ставрополя</span>
                  <span className="font-semibold text-primary">15-20 мин</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Северо-Запад</span>
                  <span className="font-semibold text-primary">20-30 мин</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Ташла</span>
                  <span className="font-semibold text-primary">25-35 мин</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="text-gray-700">Район за цирком</span>
                  <span className="font-semibold text-primary">20-30 мин</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20">
                <p className="text-center text-gray-700 text-sm">
                  <span className="font-semibold text-accent">Бесплатный выезд</span> по всему Ставрополю при заказе от 2 000₽
                </p>
              </div>

              <div className="mt-6 text-center">
                <a
                  href="tel:+79187779772"
                  className="inline-block bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
                >
                  Вызвать мастера
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

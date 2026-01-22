import { useState } from 'react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function HeroSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    furnitureType: 'sofa'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    alert(`Спасибо, ${formData.name}! Мы свяжемся с вами по телефону ${formData.phone}`);
    setFormData({ name: '', phone: '', furnitureType: 'sofa' });
  };

  return (
    <section 
      id="hero"
      className="relative pt-32 pb-20 bg-gradient-to-br from-blue-50 to-white overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-20">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1725042893312-5ec0dea9e369?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGVhbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzY4MzA2NDkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Clean living room"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Профессиональная химчистка мебели у вас дома
            </h1>
            <p className="text-xl text-gray-700">
              Верните вашему дивану первоначальную свежесть всего за 1,5–2 часа!
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Экспресс-сушка</div>
                  <div className="text-sm text-gray-600">Всего 1,5–2 часа</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Безопасно</div>
                  <div className="text-sm text-gray-600">Для детей и питомцев</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Быстро</div>
                  <div className="text-sm text-gray-600">Выезд в день заказа</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Lead Form */}
          <div id="hero-form" className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Получите точную цену по фото
            </h3>
            <p className="text-gray-600 mb-6">Отправьте фото в WhatsApp — рассчитаем за 30 секунд</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Ваше имя
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Иван"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Номер телефона
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="+7 (900) 123-45-67"
                />
              </div>

              <div>
                <label htmlFor="furnitureType" className="block text-sm font-medium text-gray-700 mb-2">
                  Тип мебели
                </label>
                <select
                  id="furnitureType"
                  value={formData.furnitureType}
                  onChange={(e) => setFormData({ ...formData, furnitureType: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                >
                  <option value="sofa">Диван</option>
                  <option value="mattress">Матрас</option>
                  <option value="carpet">Ковёр</option>
                  <option value="chair">Кресло/Стул</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-accent text-white py-4 rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Рассчитать стоимость
              </button>

              <p className="text-xs text-gray-500 text-center">
                Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
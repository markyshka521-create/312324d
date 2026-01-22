import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppCTA() {
  const [phone, setPhone] = useState('');

  const handleWhatsAppClick = () => {
    const whatsappPhone = '79187779772';
    const message = phone 
      ? `Здравствуйте! Хочу получить расчет для чистки мебели. Мой телефон: ${phone}`
      : 'Здравствуйте! Хочу получить расчет для чистки мебели.';
    
    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section className="py-16 bg-gradient-to-r from-green-500 to-green-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left Side - Text */}
          <div className="text-white flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <MessageCircle className="w-12 h-12" />
              <h2 className="text-3xl md:text-4xl font-bold">
                Быстрая оценка в WhatsApp
              </h2>
            </div>
            <p className="text-xl text-white/90 mb-2">
              Отправьте фото вашего дивана и получите точную стоимость за 5 минут
            </p>
            <p className="text-white/80">
              Работаем с 8:00 до 22:00 без выходных
            </p>
          </div>

          {/* Right Side - Form */}
          <div className="flex-1 w-full md:max-w-md">
            <div className="bg-white rounded-xl p-6 shadow-2xl">
              <h3 className="font-bold text-gray-900 mb-4">
                Введите ваш номер телефона (необязательно)
              </h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (900) 123-45-67"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button
                  onClick={handleWhatsAppClick}
                  className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" />
                  Написать в WhatsApp
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Или просто нажмите кнопку, чтобы начать диалог
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
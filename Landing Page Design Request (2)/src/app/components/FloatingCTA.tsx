import { MessageCircle, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const openWhatsApp = () => {
    const phone = '79187779772';
    const message = encodeURIComponent('Здравствуйте! Хочу узнать стоимость химчистки мебели.');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const scrollToForm = () => {
    const element = document.getElementById('hero-form');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Mobile: Bottom floating buttons */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 shadow-lg">
        <div className="flex gap-2 p-3">
          <button
            onClick={openWhatsApp}
            className="flex-1 bg-[#25D366] text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#22c55e] transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </button>
          <button
            onClick={scrollToForm}
            className="flex-1 bg-accent text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Заявка
          </button>
        </div>
      </div>

      {/* Desktop: Right side floating buttons */}
      <div
        className={`hidden md:block fixed right-6 bottom-6 z-40 transition-all duration-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-3">
          <button
            onClick={openWhatsApp}
            className="bg-[#25D366] text-white py-4 px-6 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#22c55e] transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            Написать в WhatsApp
          </button>
          <button
            onClick={scrollToForm}
            className="bg-accent text-white py-4 px-6 rounded-lg font-semibold flex items-center gap-2 hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Оставить заявку
          </button>
        </div>
      </div>
    </>
  );
}

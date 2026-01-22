import { Phone } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" />
                  <path d="M3 9l2-6h14l2 6" />
                  <path d="M12 16v2" />
                </svg>
              </div>
              <div>
                <div className="font-semibold text-lg text-gray-900">ЧистоДом</div>
                <div className="text-xs text-gray-500">Химчистка мебели</div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-primary transition-colors">
              Услуги
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-700 hover:text-primary transition-colors">
              Цены
            </button>
            <button onClick={() => scrollToSection('process')} className="text-gray-700 hover:text-primary transition-colors">
              Как работаем
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-primary transition-colors">
              FAQ
            </button>
            <button onClick={() => scrollToSection('reviews')} className="text-gray-700 hover:text-primary transition-colors">
              Отзывы
            </button>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+79187779772" className="flex items-center gap-2 text-gray-900 hover:text-primary transition-colors">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">+7 (918) 777-97-72</span>
            </a>
            <button 
              onClick={() => scrollToSection('hero-form')}
              className="bg-accent text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all"
            >
              Заказать звонок
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('services')} className="text-gray-700 text-left py-2">
                Услуги
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-700 text-left py-2">
                Цены
              </button>
              <button onClick={() => scrollToSection('process')} className="text-gray-700 text-left py-2">
                Как работаем
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-700 text-left py-2">
                FAQ
              </button>
              <button onClick={() => scrollToSection('reviews')} className="text-gray-700 text-left py-2">
                Отзывы
              </button>
              <a href="tel:+79187779772" className="flex items-center gap-2 text-gray-900 py-2">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">+7 (918) 777-97-72</span>
              </a>
              <button 
                onClick={() => scrollToSection('hero-form')}
                className="bg-accent text-white px-6 py-3 rounded-lg hover:bg-opacity-90 transition-all"
              >
                Заказать звонок
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
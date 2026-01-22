import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" />
                  <path d="M3 9l2-6h14l2 6" />
                  <path d="M12 16v2" />
                </svg>
              </div>
              <div>
                <div className="font-bold text-white text-lg">ЧистоДом</div>
                <div className="text-xs text-gray-400">Химчистка мебели</div>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Профессиональная химчистка мягкой мебели в Ставрополе. Безопасно, быстро, качественно.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Наши услуги</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Химчистка диванов
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Химчистка матрасов
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Химчистка ковров
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-primary transition-colors">
                  Химчистка кресел
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <div>
                  <a href="tel:+79187779772" className="hover:text-primary transition-colors">
                    +7 (918) 777-97-72
                  </a>
                  <div className="text-xs text-gray-500">Ежедневно 8:00 - 22:00</div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <a href="mailto:info@chistodom-stavropol.ru" className="hover:text-primary transition-colors">
                  info@chistodom-stavropol.ru
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span>г. Ставрополь, выезд по всему городу</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4">Мы в соцсетях</h3>
            <div className="flex gap-3 mb-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400">
              Следите за акциями и скидками в наших социальных сетях
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="text-gray-400">
              © {currentYear} ЧистоДом. Все права защищены.
            </div>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-primary transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Договор оферты
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
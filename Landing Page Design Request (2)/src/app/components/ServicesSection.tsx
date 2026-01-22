import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

const services = [
  {
    title: 'Химчистка диванов',
    price: 'от 1500₽',
    image: 'https://images.unsplash.com/photo-1694721025063-08eff99ba558?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMHdoaXRlJTIwc29mYXxlbnwxfHx8fDE3NjgzMjE5NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Глубокая чистка любых типов обивки'
  },
  {
    title: 'Химчистка матрасов',
    price: 'от 1200₽',
    image: 'https://images.unsplash.com/photo-1686178827149-6d55c72d81df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXR0cmVzcyUyMGNsZWFuaW5nfGVufDF8fHx8MTc2ODIxNTYyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Удаление пятен, пылевых клещей и запахов'
  },
  {
    title: 'Химчистка ковров',
    price: 'от 500₽',
    image: 'https://images.unsplash.com/photo-1580256081112-e49377338b7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJwZXQlMjBjbGVhbmluZyUyMHNlcnZpY2V8ZW58MXx8fHwxNzY4MjUzNDM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Восстановление цвета и свежести ковровых покрытий'
  },
  {
    title: 'Химчистка кресел и стульев',
    price: 'от 800₽',
    image: 'https://images.unsplash.com/photo-1601366533287-5ee4c763ae4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcm1jaGFpciUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NjgyMjY5NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Профессиональный уход за мягкой мебелью'
  }
];

export function ServicesSection() {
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
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Что мы чистим
          </h2>
          <p className="text-xl text-gray-600">
            Профессиональная чистка любой мягкой мебели и текстиля
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
                  <span className="text-primary font-bold">{service.price}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>
                <button
                  onClick={scrollToForm}
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all"
                >
                  Заказать
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    name: 'Елена Смирнова',
    rating: 5,
    text: 'Отличная работа! Диван выглядит как новый. Мастер приехал вовремя, работал аккуратно. Особенно понравилось, что не осталось неприятного запаха от химии.',
    date: '2 дня назад'
  },
  {
    name: 'Дмитрий Петров',
    rating: 5,
    text: 'Очень доволен результатом! Почистили белый кожаный диван, все пятна исчезли. Цена адекватная, работают быстро и профессионально.',
    date: '1 неделю назад'
  },
  {
    name: 'Мария Иванова',
    rating: 5,
    text: 'Спасибо большое! У нас два кота, и диван был весь в шерсти и пятнах. После чистки выглядит идеально, запаха животных нет. Рекомендую!',
    date: '2 недели назад'
  },
  {
    name: 'Александр Козлов',
    rating: 5,
    text: 'Заказывал чистку матраса и двух кресел. Работу выполнили на отлично, всё высохло действительно за 2 часа. Буду обращаться ещё.',
    date: '3 недели назад'
  },
  {
    name: 'Ольга Николаева',
    rating: 5,
    text: 'Профессионалы своего дела! Вычистили старый бежевый диван от сложных пятен. Результат превзошёл ожидания. Спасибо за качественную работу!',
    date: '1 месяц назад'
  }
];

export function ReviewsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isAutoPlaying]);

  const handleManualNavigation = (callback: () => void) => {
    setIsAutoPlaying(false);
    callback();
    // Resume autoplay after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Отзывы наших клиентов
          </h2>
          <p className="text-xl text-gray-600">
            Более 2000 довольных клиентов доверяют нам свою мебель
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Reviews Carousel */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {reviews.map((review, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <div className="bg-gray-50 rounded-2xl p-8 shadow-md">
                      {/* Stars */}
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>

                      {/* Review Text */}
                      <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                        "{review.text}"
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-gray-900">{review.name}</div>
                          <div className="text-sm text-gray-500">{review.date}</div>
                        </div>
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center font-bold text-primary">
                          {review.name.charAt(0)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={() => handleManualNavigation(prevSlide)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={() => handleManualNavigation(nextSlide)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrentIndex(index);
                    setTimeout(() => setIsAutoPlaying(true), 10000);
                  }}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Average Rating Display */}
          <div className="mt-12 text-center bg-gradient-to-r from-primary/10 to-blue-50 rounded-2xl p-8">
            <div className="flex items-center justify-center gap-4 mb-2">
              <div className="text-5xl font-bold text-primary">4.9</div>
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="text-gray-600 text-sm">Средняя оценка</div>
              </div>
            </div>
            <p className="text-gray-600">На основе 2000+ отзывов клиентов</p>
          </div>
        </div>
      </div>
    </section>
  );
}

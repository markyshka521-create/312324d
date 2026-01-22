import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Нужно ли мне быть дома во время чистки?',
    answer: 'Да, наши специалисты работают у вас дома, поэтому желательно ваше присутствие. Это позволит нам согласовать все детали работы и показать результат сразу по завершении.'
  },
  {
    question: 'Вы привозите свою химию и оборудование?',
    answer: 'Да, мы приезжаем со всем необходимым: профессиональное оборудование Kärcher, экологичная химия (Pramol, Pro-Brite, Chemspec) и расходные материалы. Вам ничего не нужно готовить.'
  },
  {
    question: 'Сколько времени мебель будет сохнуть?',
    answer: 'Благодаря профессиональному оборудованию и экспресс-сушке, мебель высыхает за 1,5–2 часа. В некоторых случаях (плотные ткани, высокая влажность) может потребоваться до 3–4 часов.'
  },
  {
    question: 'Безопасна ли ваша химия для детей и животных?',
    answer: 'Абсолютно! Мы используем только гипоаллергенные и экологически чистые средства (Pramol, Pro-Brite, Chemspec), безопасные для детей, животных и людей с аллергией.'
  },
  {
    question: 'Какие пятна вы можете вывести?',
    answer: 'Мы выводим большинство пятен: от еды и напитков, следы от животных, чернила, косметику, жир и многое другое. Некоторые застарелые пятна могут потребовать дополнительной обработки.'
  },
  {
    question: 'Как формируется цена услуги?',
    answer: 'Цена зависит от типа мебели, размера, степени загрязнения и типа ткани. Отправьте фото в WhatsApp — мы рассчитаем фиксированную стоимость за 30 секунд. Без скрытых платежей!'
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Частые вопросы
          </h2>
          <p className="text-xl text-gray-600">
            Ответы на популярные вопросы наших клиентов
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`flex-shrink-0 w-5 h-5 text-primary transition-transform duration-200 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-br from-primary/5 to-blue-50 rounded-xl p-8 border border-primary/20">
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            Не нашли ответ на свой вопрос?
          </h3>
          <p className="text-gray-600 mb-4">
            Свяжитесь с нами любым удобным способом — мы с радостью ответим!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+79187779772"
              className="inline-flex items-center justify-center bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
            >
              Позвонить: +7 (918) 777-97-72
            </a>
            <button
              onClick={() => {
                const phone = '79187779772';
                const message = encodeURIComponent('Здравствуйте! У меня есть вопрос по химчистке.');
                window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
              }}
              className="inline-flex items-center justify-center bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#22c55e] transition-all"
            >
              Написать в WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

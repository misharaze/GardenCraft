import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from "lucide-react";
import './Services.scss';

const SERVICES = [
  {
    id: 'design',
    title: 'Ландшафтный дизайн',
    desc: 'Проект участка, подбор растений, 2D/3D макет и план работ.',
    bullets: ['Замер участка', 'Концепт и визуализация', 'Смета и график работ']
  },
  {
    id: 'planting',
    title: 'Посадка и озеленение',
    desc: 'Посадка деревьев, кустарников, цветников и газонов.',
    bullets: ['Подбор растений', 'Посадка', 'Послепосадочный уход']
  },
  {
    id: 'maintenance',
    title: 'Уход за участком',
    desc: 'Тримминг, стрижка газонов, чистка, сезонный уход.',
    bullets: ['Стрижка газона', 'Обрезка деревьев', 'Обработка от вредителей']
  },
  {
    id: 'irrigation',
    title: 'Автополив',
    desc: 'Проектирование и установка автоматических систем полива.',
    bullets: ['Проектировка', 'Монтаж оборудования', 'Настройка и сервис']
  }
];

function Services() {
  return (
    <section className="services-page container mx-auto py-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-4xl font-bold mb-4">Услуги</h2>
        <p className="text-lg opacity-80">Полный спектр работ по созданию и обслуживанию садов — от идеи до ухода.</p>
      </div>

   
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 ">
        <input type="text" placeholder="Поиск услуги..." className="w-full md:w-1/3 p-3 rounded-xl border" />
        <select className="p-3 rounded-xl border w-full md:w-1/4">
          <option>Все услуги</option>
          <option>Дизайн</option>
          <option>Озеленение</option>
          <option>Уход</option>
          <option>Автополив</option>
        </select>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((s) => (
          <motion.article
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="service-card p-6 bg-white/70 backdrop-blur rounded-2xl shadow-xl hover:shadow-2xl transition mt-5"
          >
            <h3 className="text-2xl font-semibold mb-4">{s.title}</h3>
            <p className="desc opacity-80 mb-4">{s.desc}</p>
            <ul className="space-y-1 mb-4">
              {s.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-green-600 text-lg">•</span>
                  {b}
                </li>
              ))}
            </ul>
            <a
              className="btn inline-flex items-center gap-2 bg-green-700 text-white px-4 py-2 rounded-xl hover:bg-green-800 transition"
              href="/contact"
            >
              Запросить <ArrowRight size={18} />
            </a>
          </motion.article>
        ))}
      </div>

      {/* Extra section: CTA banner */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mt-20 bg-green-800 text-white p-10 rounded-3xl text-center shadow-xl"
      >
        <h3 className="text-3xl font-semibold mb-3">Нужна консультация?</h3>
        <p className="mb-6 opacity-90 max-w-xl mx-auto">
          Поможем выбрать сервис, подобрать растения, сделать проект или просто ответим на вопросы.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-green-900 font-semibold px-6 py-3 rounded-xl hover:bg-gray-200 transition"
        >
          Связаться с нами
        </a>
      </motion.div>
    </section>
  );
}
export default Services
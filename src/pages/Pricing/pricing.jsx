import React from "react";
import { Check, Star } from "lucide-react";
import "./Pricing.scss";

export default function Pricing() {
  const plans = [
    {
      title: "Базовый",
      price: "€80",
      desc: "Подходит для небольших участков и легких работ.",
      items: ["Оценка участка", "Подбор растений", "Схема высадки"],
    },
    {
      title: "Стандарт",
      price: "€160",
      desc: "Лучший выбор для большинства клиентов.",
      items: [
        "3D-план участка",
        "Подбор материалов",
        "План ухода",
        "Рекомендации по автополиву",
      ],
      popular: true,
    },
    {
      title: "Премиум",
      price: "€320",
      desc: "Полное сопровождение от проекта до реализации.",
      items: [
        "3D-макет",
        "Полный дизайн-проект",
        "Выбор растений",
        "Контроль работ",
        "Личный садовник 1 месяц",
      ],
    },
  ];

  return (
    <section className="pricing-page">
      <div className="header">
        <h1>Цены</h1>
        <p className="subtitle">Прозрачная стоимость услуг. Выберите подходящий пакет.</p>
      </div>

      <div className="pricing-grid">
        {plans.map((p, i) => (
          <div key={i} className={`pricing-card ${p.popular ? "popular" : ""}`}>            
            {p.popular && (
              <div className="label"><Star size={16} /> Популярный выбор</div>
            )}

            <h3>{p.title}</h3>
            <div className="price">{p.price}</div>
            <p className="desc">{p.desc}</p>

            <ul>
              {p.items.map((item, idx) => (
                <li key={idx}><Check size={16} /> {item}</li>
              ))}
            </ul>

            <button className="btn">Заказать</button>
          </div>
        ))}
      </div>
    </section>
  );
}
import React from 'react';
import './About.scss';
import { Link } from 'react-router-dom';

 function About() {
  return (
    <section className="about-page container">
      <div className="about-grid">
        <div className="about-text">
          <h2>Обо мне </h2>
          <p>
            Меня зовут Алексей, я ландшафтный дизайнер и садовник с более чем 15-летним опытом.
            Создаю гармоничные и долговечные сады, которые радуют круглый год.
          </p>

          <p>
            В своей работе я использую натуральные материалы, проверенные растения и современные решения:
            автополив, подсветка, 3D-проектирование и грамотная посадка.
          </p>

          <Link to="/portfolio" className="primary-btn3">Портфолио работ</Link>
        </div>

        <div className="about-photo">
          <img src="https://media.istockphoto.com/id/690299268/fr/photo/travailler-cette-salet%C3%A9-sauver-la-terre.jpg?s=612x612&w=0&k=20&c=kdjcVxxGlp1Nv9p3Vhbe1QCV--1Z-U4bgpzUDNOeHqw=" alt="gardener" />
        </div>
      </div>

      <section className="skills">
        <h3>Мои компетенции</h3>
        <ul>
          <li>Ландшафтный дизайн и планировка участка</li>
          <li>Посадка деревьев, кустарников и цветов</li>
          <li>Создание газонов</li>
          <li>Установка систем автополива</li>
          <li>Уход за садами и зелеными зонами</li>
        </ul>
      </section>
    </section>
  );
}
export default About;
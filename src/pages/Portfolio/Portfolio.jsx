import React from "react";
import "./Portfolio.scss";

 function Portfolio() {
  const works = [
    {
      id: 1,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPM2Tasxe_WBe2gwWv_8cbYjtQq8q57a9A0g&s",
      title: "Ландшафтный дизайн частного сада",
      desc: "Полное озеленение, монтаж автополива, мощение дорожек.",
    },
    {
      id: 2,
      img: "https://totalarch.com/files/business/free/garden_saf_1.jpg",
      title: "Благоустройство приусадебного участка",
      desc: "Газон, декоративные кустарники, освещение.",
    },
    {
      id: 3,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhdifZHjOJ88h2NBuSdCTvm-jE6m2Lo5QmGQ&s",
      title: "Сад в современном стиле",
      desc: "Минималистичный подход, хвойные растения, гравийные дорожки.",
    },
    {
      id: 4,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThoCDw5akTk3ypHlDXprWcedCK1ZjggqQWYA&s",
      title: "Озеленение террасы",
      desc: "Контейнерные растения, цветники, подсветка.",
    },
  ];

  return (
    <section className="portfolio-page container">
      <h1>Наши работы</h1>
      <p className="subtitle">
        Посмотрите примеры выполненных проектов по ландшафтному дизайну.
      </p>

      <div className="portfolio-grid">
        {works.map((w) => (
          <div className="portfolio-card" key={w.id}>
            <img src={w.img} alt={w.title} />
            <div className="info">
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Portfolio;

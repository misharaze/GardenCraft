import TypingText from "../../components/TypingText/TypingText";
import "./Home.scss";

 function Home() {
  return (
    <section className="home container">
      <div className="hero-container">
     
        <div className="hero-text">
          <h1 >
           
          Создаём красивые сады
              
         
          </h1>

          <p>
            Профессиональный садовник и дизайнер с многолетним опытом. Создаю
            современные, аккуратные и функциональные ландшафтные проекты под
            любой стиль участка.
          </p>

          <div className="buttons">
            <button className="primary-btn">Посмотреть услуги</button>
            <button className="outline-btn">связаться</button>
          </div>
        </div>

    
        <div className="hero-image">
          <img src={`https://landcraft.co.uk/wp-content/uploads/2025/05/8a-Contemporary-Garden-Design.jpg`} alt="Ландшафтный дизайн" />
        </div>
      </div>

    
      <div className="features">
        <div className="feature-card">
          <h3>Индивидуальные проекты</h3>
          <p>
            Каждый проект создаётся с учётом особенностей участка и пожеланий
            клиента.
          </p>
        </div>

        <div className="feature-card">
          <h3>Профессиональный уход</h3>
          <p>Полный набор услуг по поддержанию сада в идеальном состоянии.</p>
        </div>

        <div className="feature-card">
          <h3>Современные решения</h3>
          <p>Используем проверенные технологии и качественные материалы.</p>
        </div>
      </div>
    
      <div className="about">
        <h2 className="Me">Почему выбирают меня</h2>
        <p className="description">
          Я создаю проекты, которые не только красиво выглядят, но и остаются
          удобными, долговечными и гармоничными долгие годы. Индивидуальный подход
          и внимательность к деталям — основа моей работы.
        </p>
        
        <div className="primary-btn2">Связаться </div>
      </div>
    </section>
  );
}
export default Home;
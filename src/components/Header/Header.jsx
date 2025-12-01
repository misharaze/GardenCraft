import { Link } from "react-router-dom";
import "./Header.scss";

 function Header() {
  return (
    <header className="header">
      <div className="container nav">
        <h1 className="logo">LandscapePro</h1>

        <nav>
          <Link to="/">главная</Link>
          <Link to="/services">Услуги</Link>
          <Link to="/portfolio">Работы</Link>
          <Link to="/pricing">Цены</Link>
          <Link to="/About">Обо мне</Link>
          <Link to="/contact">Контакты</Link>
        </nav>
      </div>
    </header>
  );
}
export default Header;

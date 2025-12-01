import './Footer.scss';


export default function Footer() {
return (
<footer className="footer">
<div className="footer-inner">
<div className="footer-brand">
<h3 className="footer-logo">GreenLand</h3>
<p className="footer-tag">Благоустройство садов и ландшафтный дизайн — 2025</p>
</div>


<nav className="footer-links">
<a href="/services">Услуги</a>
<a href="/portfolio">Работы</a>
<a href="/contact">Контакты</a>
</nav>


<div className="footer-socials">
<a href="#" aria-label="Instagram"><span>IG</span></a>
<a href="#" aria-label="Facebook"><span>FB</span></a>
<a href="#" aria-label="Pinterest"><span>P</span></a>
</div>
</div>


<div className="footer-bottom">
<p>© 2025 GreenLand. Все права защищены.</p>
</div>
</footer>
);
}
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="footer-logo">СHOP-СHOP</div>
          <p>Дружелюбное описание услуг</p>
        </div>
        <div className="footer-col">
          <h3>КОНТАКТЫ</h3>
          <p>ул. Садовая, 15, Москва</p>
          <p>+7 (495) 123-45-67</p>
        </div>
        <div className="footer-col">
          <h3>РЕЖИМ РАБОТЫ</h3>
          <p>Пн-Пт: 9:00 – 21:00</p>
          <p>Сб-Вс: 10:00 – 19:00</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Все права защищены</p>
        <a href="#">Политика конфиденциальности</a>
      </div>
    </footer>
  );
};

export default Footer;
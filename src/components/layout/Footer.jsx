import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>Cherly, онлайн-магазин, 2026</p>
        <div className={styles.links}>
          <Link to="/">Главная</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/about">О проекте</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

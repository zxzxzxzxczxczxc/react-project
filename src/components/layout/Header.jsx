import { NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import styles from "./Header.module.css";

function Header() {
  const { totalItems } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand}>
          <span className={styles.brandTop}>онлайн-магазин</span>
          <span className={styles.brandName}>Cherly</span>
        </NavLink>

        <nav className={styles.nav}>
          <NavLink
            to="/catalog"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.linkActive : ""}`
            }
          >
            Каталог
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.linkActive : ""}`
            }
          >
            О проекте
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.linkActive : ""}`
            }
          >
            Вход
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `${styles.link} ${styles.cartLink} ${isActive ? styles.linkActive : ""}`
            }
          >
            Корзина
            <span className={styles.cartBadge}>{totalItems}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;

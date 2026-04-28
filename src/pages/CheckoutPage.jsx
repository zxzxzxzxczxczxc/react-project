import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Message from "../components/ui/Message";
import { useCart } from "../context/CartContext";
import styles from "./CheckoutPage.module.css";

function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [done, setDone] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setDone(true);
    clearCart();
  }

  if (cartItems.length === 0 && !done) {
    return (
      <Message type="info">
        Корзина пуста. <Link to="/catalog">Сначала добавьте товары</Link>
      </Message>
    );
  }

  return (
    <section className={styles.wrap}>
      <h1 className="page-title">Оформление заказа</h1>
      {!done && (
        <>
          <p className="page-lead">Сумма к оплате: ${totalPrice.toFixed(2)}</p>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label>
              ФИО
              <input required placeholder="Иван Иванов" />
            </label>
            <label>
              Адрес доставки
              <input required placeholder="Город, улица, дом" />
            </label>
            <label>
              Телефон
              <input required type="tel" placeholder="+7..." />
            </label>
            <Button type="submit">Подтвердить заказ</Button>
          </form>
        </>
      )}
      {done && (
        <Message type="info">
          Заказ принят. Это демонстрация интерфейса, без реальной оплаты.
        </Message>
      )}
    </section>
  );
}

export default CheckoutPage;

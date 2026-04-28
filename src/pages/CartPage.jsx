import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Message from "../components/ui/Message";
import { useCart } from "../context/CartContext";
import styles from "./CartPage.module.css";

function CartPage() {
  const { cartItems, removeFromCart, changeQuantity, totalPrice } = useCart();

  return (
    <section>
      <h1 className="page-title">Корзина</h1>
      {cartItems.length === 0 && (
        <Message type="info">
          Пока пусто. <Link to="/catalog">Перейти в каталог</Link>
        </Message>
      )}

      {cartItems.length > 0 && (
        <div className={styles.wrap}>
          <div className={styles.items}>
            {cartItems.map((item) => (
              <article key={item.id} className={styles.item}>
                <img src={item.image} alt={item.title} />
                <div>
                  <h3>{item.title}</h3>
                  <p>${item.price.toFixed(2)}</p>
                </div>
                <label className={styles.qty}>
                  Кол-во
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(event) =>
                      changeQuantity(item.id, Number(event.target.value))
                    }
                  />
                </label>
                <Button variant="ghost" onClick={() => removeFromCart(item.id)}>
                  Удалить
                </Button>
              </article>
            ))}
          </div>
          <aside className={styles.summary}>
            <h2>Сводка заказа</h2>
            <p>Итого: ${totalPrice.toFixed(2)}</p>
            <Button to="/checkout">К оформлению</Button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartPage;

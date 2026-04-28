import { Link } from "react-router-dom";
import Button from "../ui/Button";
import { useCart } from "../../context/CartContext";
import styles from "./ProductCard.module.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className={styles.card}>
      <Link to={`/catalog/${product.id}`} className={styles.imageWrap}>
        <img src={product.image} alt={product.title} className={styles.image} />
      </Link>
      <div className={styles.content}>
        <p className={styles.category}>{product.category}</p>
        <h3 className={styles.title}>
          <Link to={`/catalog/${product.id}`}>{product.title}</Link>
        </h3>
        <p className={styles.rating}>Рейтинг: {product.rating?.rate ?? "-"} / 5</p>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <Button onClick={() => addToCart(product)}>В корзину</Button>
      </div>
    </article>
  );
}

export default ProductCard;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import Loader from "../components/ui/Loader";
import Message from "../components/ui/Message";
import Button from "../components/ui/Button";
import { useCart } from "../context/CartContext";
import styles from "./ProductPage.module.css";

function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProduct() {
      setLoading(true);
      setError("");
      try {
        const data = await getProductById(id);
        if (isMounted) {
          setProduct(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Не удалось загрузить товар");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProduct();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <Loader text="Загружаем карточку товара..." />;
  }

  if (error) {
    return <Message type="error">{error}</Message>;
  }

  if (!product) {
    return <Message type="error">Товар не найден.</Message>;
  }

  return (
    <article className={styles.card}>
      <img src={product.image} alt={product.title} className={styles.image} />
      <div className={styles.content}>
        <p className={styles.category}>{product.category}</p>
        <h1 className={styles.title}>{product.title}</h1>
        <p className={styles.description}>{product.description}</p>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <div className={styles.actions}>
          <Button onClick={() => addToCart(product)}>Добавить в корзину</Button>
          <Button to="/catalog" variant="ghost">
            Назад к каталогу
          </Button>
        </div>
      </div>
    </article>
  );
}

export default ProductPage;

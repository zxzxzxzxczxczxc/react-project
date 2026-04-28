import styles from "./AboutPage.module.css";

function AboutPage() {
  return (
    <section className={styles.page}>
      <h1 className="page-title">О магазине</h1>
      <p className="page-lead">
        Фронтенд интернет-магазина на React с чистой структурой, адаптивом и удобной
        навигацией между разделами.
      </p>

      <div className={styles.grid}>
        <article className={styles.card}>
          <h2>Что внутри</h2>
          <ul>
            <li>Маршрутизация между страницами</li>
            <li>Каталог, карточка товара, корзина, оформление заказа</li>
            <li>Состояние корзины с сохранением в localStorage</li>
            <li>Загрузка данных из публичного API</li>
          </ul>
        </article>
        <article className={styles.card}>
          <h2>Технический стек</h2>
          <ul>
            <li>React (functional components)</li>
            <li>React Router</li>
            <li>CSS Modules</li>
            <li>Fetch API</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

export default AboutPage;

import Button from "../components/ui/Button";
import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <section className={styles.page}>
      <article className={styles.hero}>
        <div>
          <p className={styles.kicker}>интернет-магазин</p>
          <h1 className={styles.title}>Интернет-магазин</h1>
          <p className={styles.text}>
            Главная страница собрана как отдельный лендинг: с акцентом на контентные
            блоки, разный визуальный вес карточек и понятные переходы в основные разделы.
          </p>
          <div className={styles.actions}>
            <Button to="/catalog">Перейти к товарам</Button>
            <Button to="/about" variant="ghost">
              Архитектура магазина
            </Button>
          </div>
        </div>
        <aside className={styles.heroSide}>
          <p>Сейчас в демо-каталоге:</p>
          <strong>20+ позиций</strong>
          <span>Фильтры, сортировка, карточка товара и корзина</span>
        </aside>
      </article>

      <article className={styles.banner}>
        <h2>Подборка недели</h2>
        <p>Набор лаконичных вещей для рабочего стола и домашнего пространства.</p>
        <Button to="/catalog">Открыть подборку</Button>
      </article>

      <article className={styles.note}>
        <h2>Ключевые задачи</h2>
        <ul>
          <li>Асинхронная загрузка и обработка ошибок</li>
          <li>Переиспользуемые UI-компоненты</li>
          <li>Адаптив для desktop, tablet и mobile</li>
          <li>Состояние корзины через Context API</li>
        </ul>
      </article>
    </section>
  );
}

export default HomePage;

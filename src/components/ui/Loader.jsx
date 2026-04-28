import styles from "./Loader.module.css";

function Loader({ text = "Загрузка..." }) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <span className={styles.spinner} />
      <span>{text}</span>
    </div>
  );
}

export default Loader;

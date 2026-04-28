import { useState } from "react";
import Button from "../components/ui/Button";
import Message from "../components/ui/Message";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className={styles.wrap}>
      <h1 className="page-title">Вход в аккаунт</h1>
      <p className="page-lead">
        Демонстрационная форма авторизации для интерфейса без серверной логики.
      </p>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>
          Электронная почта
          <input type="email" required placeholder="ivan@example.com" />
        </label>
        <label>
          Пароль
          <input type="password" required minLength={6} placeholder="******" />
        </label>
        <Button type="submit">Войти</Button>
      </form>
      {submitted && <Message type="info">Успешно: это демонстрационный вход.</Message>}
    </section>
  );
}

export default LoginPage;

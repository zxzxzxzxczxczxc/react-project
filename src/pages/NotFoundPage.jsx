import { Link } from "react-router-dom";
import Message from "../components/ui/Message";

function NotFoundPage() {
  return (
    <section>
      <h1 className="page-title">Страница не найдена</h1>
      <Message type="error">
        Такой страницы нет. Вернитесь на <Link to="/">главную</Link> или откройте{" "}
        <Link to="/catalog">каталог</Link>.
      </Message>
    </section>
  );
}

export default NotFoundPage;

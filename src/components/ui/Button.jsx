import { Link } from "react-router-dom";
import styles from "./Button.module.css";

function Button({ children, type = "button", variant = "primary", to, ...props }) {
  const className =
    variant === "ghost" ? `${styles.button} ${styles.ghost}` : styles.button;

  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} {...props}>
      {children}
    </button>
  );
}

export default Button;

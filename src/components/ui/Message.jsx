import styles from "./Message.module.css";

function Message({ type = "info", children }) {
  const className =
    type === "error"
      ? `${styles.message} ${styles.error}`
      : `${styles.message} ${styles.info}`;

  return <p className={className}>{children}</p>;
}

export default Message;

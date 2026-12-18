import styles from "./Input.module.css";

function Input({ type, name, placeholder, register, error }) {
  return (
    <div className={styles.inputGroup}>
      <input type={type} placeholder={placeholder} {...register(name)} />

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}

export default Input;

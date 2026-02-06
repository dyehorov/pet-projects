import styles from "./styles.module.css"

export default function Button({ text }) {
  return (
    <div className={styles.buttonContainer}>
      <button className={styles.button}>{text}</button>
    </div>
  )
}

import styles from "./styles.module.css"

export default function NavListItem({ item }) {
  return (
    <li className={styles.navListItem}>
      <a href="#">{item}</a>
    </li>
  )
}

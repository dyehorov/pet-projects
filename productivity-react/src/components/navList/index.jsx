import styles from "./styles.module.css"
import NavListItem from "./navListItem"

const navListItems = ["Home", "Blog", "Features", "Pricing", "Documentation"]

export default function NavList() {
  return (
    <nav>
      <ul className={styles.navList}>
        {navListItems.map(item => (
          <NavListItem key={Math.random()} item={item} />
        ))}
      </ul>
    </nav>
  )
}

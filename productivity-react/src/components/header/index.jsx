import styles from "./styles.module.css"
import Logo from "../logo"
import NavList from "../navList"
import SocialsList from "../socialsList"
import Button from "../mainButton"

export default function Header() {
  return (
    <header className={`container ${styles.header}`}>
      <Logo />
      <NavList />
      <SocialsList />
      <Button text={"Get started"} />
    </header>
  )
}

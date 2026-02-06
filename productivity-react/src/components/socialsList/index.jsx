import styles from "./styles.module.css"
import SocialsListItem from "./socialsListItem"
import facebook from "../../assets/images/socials/facebook.svg"
import telegram from "../../assets/images/socials/telegram.svg"
import twitter from "../../assets/images/socials/twitter.svg"
import medium from "../../assets/images/socials/medium.svg"

const socialsListItems = [
  {
    name: "facebook",
    icon: facebook,
  },
  {
    name: "telegram",
    icon: telegram,
  },
  {
    name: "twitter",
    icon: twitter,
  },
  {
    name: "medium",
    icon: medium,
  },
]

export default function SocialsList() {
  return (
    <ul className={styles.socialList}>
      {socialsListItems.map(item => (
        <SocialsListItem key={Math.random()} {...item} />
      ))}
    </ul>
  )
}

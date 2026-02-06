import styles from "./styles.module.css"
import SocialsListItem from "./SocialListItem"
import facebook from "../../assets/images/socials/facebook.svg"
import telegram from "../../assets/images/socials/telegram.svg"
import twitter from "../../assets/images/socials/twitter.svg"
import medium from "../../assets/images/socials/medium.svg"

const socialsListItems = [
  {
    name: "facebook",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    name: "telegram",
    icon: telegram,
    link: "https://telegram.org/",
  },
  {
    name: "twitter",
    icon: twitter,
    link: "https://x.com/",
  },
  {
    name: "medium",
    icon: medium,
    link: "https://medium.com/",
  },
]

export default function SocialsList() {
  return (
    <ul className={styles.socialList}>
      {socialsListItems.map(item => (
        <SocialsListItem key={item.name} {...item} />
      ))}
    </ul>
  )
}

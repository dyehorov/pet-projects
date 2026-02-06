export default function SocialsListItem({ name, icon, link }) {
  return (
    <li>
      <a href={link} target="_blanc">
        <img src={icon} alt={`${name} icon`} />
      </a>
    </li>
  )
}

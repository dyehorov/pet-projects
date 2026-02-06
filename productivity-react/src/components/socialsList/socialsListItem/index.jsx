export default function SocialsListItem({ name, icon }) {
  return (
    <li>
      <img src={icon} alt={`${name} icon`} />
    </li>
  )
}

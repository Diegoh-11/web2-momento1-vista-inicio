function NavLink({ icon, label, active }) {
  return (
    <a className={`nav-link ${active ? "nav-link--active" : ""}`} href="#" aria-current={active ? "page" : undefined}>
      <span className="material-symbols-outlined">{icon}</span>
      <span>{label}</span>
    </a>
  )
}

export default NavLink

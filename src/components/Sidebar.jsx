import { navLinks, user } from "../database/mock"
import NavLink from "./NavLink"

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <img
          className="sidebar__logo"
          alt="App Logo"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDta-FgTtZ7HcdQM4RH50cNgpp0EB0qPXpzPlDVGLbL5ZwhssBQrlxv_2A9v9FD8QIhE_s1_qP6ZHIdq8ZxnWfdwymVcdbfPch_9ppFUaaFl0piSEGlgaJnU1OFvb4ICO-DbvA52_floRm8nGRbzTB-86UKKJMDhq5uXiEKiHlzdbc4_YjtJjboYACnuf-rEF-3npefMsg8NwZ1APxs_4WJkLjmMRre_Mn28BWZGEL7xu8AmF165Dh8"
        />
        <span className="sidebar__title">CorpPortal</span>
      </div>

      <nav className="sidebar__nav">
        {navLinks.map((link) => (
          <NavLink key={link.id} icon={link.icon} label={link.label} active={link.active} />
        ))}
      </nav>

      <div className="sidebar__user">
        <div className="sidebar__avatar">
          <span className="material-symbols-outlined">person</span>
        </div>
        <div className="sidebar__user-info">
          <span className="sidebar__user-name">{user.name}</span>
          <span className="sidebar__user-plan">{user.plan}</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar

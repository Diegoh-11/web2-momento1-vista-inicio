function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar__left">
        <span className="material-symbols-outlined topbar__menu-icon">menu</span>
        <div className="topbar__divider"></div>
        <div className="topbar__search">
          <span className="material-symbols-outlined">search</span>
          <input type="text" placeholder="Buscar..." />
        </div>
      </div>

      <div className="topbar__right">
        <button className="icon-btn" type="button" aria-label="Notificaciones">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="icon-btn" type="button" aria-label="Configuración">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </div>
    </header>
  )
}

export default Topbar

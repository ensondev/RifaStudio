export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <img
          src="../../public/RifaStudioIcon.webp"
          alt="RifaStudio"
          className="header-logo"
        />
      </div>

      <div className="header-right">
        <button type="button" className="logout-btn">
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}

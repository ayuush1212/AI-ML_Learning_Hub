import { NavLink } from "react-router-dom";

function Navbar({ theme, onToggleTheme, favouriteCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo">AI / ML Learning Hub</h2>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/datasets">Datasets</NavLink>
        <NavLink to="/favourites">
          Favourites
          {favouriteCount > 0 && <span className="count">{favouriteCount}</span>}
        </NavLink>
        <NavLink to="/about">About</NavLink>
        <button className="theme-btn" onClick={onToggleTheme}>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
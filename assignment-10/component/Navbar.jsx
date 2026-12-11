function Navbar({ favoritesCount, showFavorites, setShowFavorites }) {
  return (
    <nav className="navbar">
      <h2>🎬 Movie Explorer</h2>
      <button onClick={() => setShowFavorites(!showFavorites)}>
        ❤️ Favorites ({favoritesCount})
      </button>
    </nav>
  );
}

export default Navbar;

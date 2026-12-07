function FavouriteButton({ active, onClick }) {
  return (
    <button
      className={active ? "heart active" : "heart"}
      onClick={onClick}
      aria-label={active ? "Remove from favourites" : "Add to favourites"}
      title={active ? "Remove from favourites" : "Add to favourites"}
    >
      {active ? "♥" : "♡"}
    </button>
  );
}

export default FavouriteButton;
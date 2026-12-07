import { Link } from "react-router-dom";
import FavouriteButton from "./FavouriteButton";

function ItemCard({ item, isFavourite, onToggleFavourite }) {
  const { id, name, type, category, difficulty, summary } = item;

  const handleFavourite = () => {
    onToggleFavourite({
      key: `item-${id}`,
      kind: "item",
      title: name,
      sub: `${type} · ${category}`,
      to: `/item/${id}`,
    });
  };

  return (
    <div className="card">
      <div className="card-top">
        <span className={`badge ${type}`}>{type}</span>
        <FavouriteButton active={isFavourite} onClick={handleFavourite} />
      </div>
      <h3>{name}</h3>
      <p>{summary}</p>
      <p className="meta">
        {category} · {difficulty}
      </p>
      <Link to={`/item/${id}`}>View details</Link>
    </div>
  );
}

export default ItemCard;  
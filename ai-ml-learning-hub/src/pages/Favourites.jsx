import { useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import FavouriteButton from "../components/FavouriteButton";

function Favourites({ favourites, onToggleFavourite, onClear }) {
  const [tab, setTab] = useState("all");

  const shown = favourites.filter((f) => tab === "all" || f.kind === tab);

  return (
    <div>
      <h1>My Favourites</h1>

      <div className="tabs">
        <button className={tab === "all" ? "tab active" : "tab"} onClick={() => setTab("all")}>
          All ({favourites.length})
        </button>
        <button className={tab === "item" ? "tab active" : "tab"} onClick={() => setTab("item")}>
          Topics
        </button>
        <button className={tab === "dataset" ? "tab active" : "tab"} onClick={() => setTab("dataset")}>
          Live datasets
        </button>
        {favourites.length > 0 && (
          <button className="btn btn-secondary" onClick={onClear}>
            Clear all
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <EmptyState text="Nothing saved here yet. Tap the heart on any card." />
      ) : (
        <div className="fav-list">
          {shown.map((f) => (
            <div key={f.key} className="fav-row">
              <div>
                <strong className="break">{f.title}</strong>
                <p className="meta">{f.sub}</p>
                {f.to ? (
                  <Link to={f.to}>Open</Link>
                ) : (
                  <a href={f.url} target="_blank" rel="noreferrer">
                    Open on Hugging Face
                  </a>
                )}
              </div>
              <FavouriteButton active={true} onClick={() => onToggleFavourite(f)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favourites;
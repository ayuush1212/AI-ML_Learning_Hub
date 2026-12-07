import { useState, useEffect } from "react";
import { getItems } from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import FilterBar from "../components/FilterBar";
import ItemCard from "../components/ItemCard";

const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  difficulty: "all",
  sortBy: "default",
};

const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };

function Home({ favourites, onToggleFavourite }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState(defaultFilters);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getItems();
        setItems(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reloadKey]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const visible = items
    .filter(
      (item) =>
        item.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        (filters.type === "all" || item.type === filters.type) &&
        (filters.category === "all" || item.category === filters.category) &&
        (filters.difficulty === "all" || item.difficulty === filters.difficulty)
    )
    .sort((a, b) => {
      if (filters.sortBy === "name") return a.name.localeCompare(b.name);
      if (filters.sortBy === "difficulty")
        return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
      return 0;
    });

  if (loading) return <Loader />;
  if (error)
    return <ErrorMessage message={error} onRetry={() => setReloadKey(reloadKey + 1)} />;

  return (
    <div>
      <h1>Explore ML algorithms and datasets</h1>
      <p className="subtitle">
        Search, filter and save the ones you want to revise.
      </p>

      <FilterBar
        filters={filters}
        onChange={handleChange}
        onReset={() => setFilters(defaultFilters)}
      />

      <p className="result-count">
        Showing {visible.length} of {items.length}
      </p>

      {visible.length === 0 ? (
        <EmptyState text="No results match your search." />
      ) : (
        <div className="grid">
          {visible.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              isFavourite={favourites.some((f) => f.key === `item-${item.id}`)}
              onToggleFavourite={onToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
import { useState, useEffect } from "react";
import { getLiveDatasets } from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import DatasetCard from "../components/DatasetCard";

function Datasets({ favourites, onToggleFavourite }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);
  const [sortBy, setSortBy] = useState("downloads");
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Wait until the user stops typing for 500ms, then search
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(input);
      setLimit(12);
    }, 500);
    return () => clearTimeout(timer);
  }, [input]);

  // Fetch whenever the search word or the limit changes
  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const data = await getLiveDatasets(query, limit);
        if (!ignore) setDatasets(data);
      } catch (err) {
        if (!ignore) setError(err.message || "Unknown error");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [query, limit]);

  const sorted = [...datasets].sort(
    (a, b) => (b[sortBy] || 0) - (a[sortBy] || 0)
  );

  return (
    <div>
      <h1>Live Datasets</h1>
      <p className="subtitle">
        Real datasets from the Hugging Face Hub, fetched live from its public API.
      </p>

      <div className="filters">
        <input
          type="text"
          placeholder="Search datasets (try: image, text, iris)..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="downloads">Most downloaded</option>
          <option value="likes">Most liked</option>
        </select>
      </div>

      {error && (
        <ErrorMessage message={error} onRetry={() => setLimit(limit)} />
      )}
      {loading && <Loader />}

      {!loading && !error && sorted.length === 0 && (
        <EmptyState text="No datasets found. Try another search." />
      )}

      <div className="grid">
        {sorted.map((d) => (
          <DatasetCard
            key={d.id}
            dataset={d}
            isFavourite={favourites.some((f) => f.key === `ds-${d.id}`)}
            onToggleFavourite={onToggleFavourite}
          />
        ))}
      </div>

      {!error && sorted.length > 0 && (
        <button
          className="btn load-more"
          onClick={() => setLimit(limit + 12)}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}

export default Datasets;

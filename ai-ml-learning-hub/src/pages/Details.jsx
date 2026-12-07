import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getItems } from "../services/api";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import FavouriteButton from "../components/FavouriteButton";

function Details({ favourites, onToggleFavourite }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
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
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <EmptyState text="Item not found." />
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const related = items
    .filter((i) => i.category === item.category && i.id !== item.id)
    .slice(0, 4);

  const isFavourite = favourites.some((f) => f.key === `item-${item.id}`);

  const handleFavourite = () => {
    onToggleFavourite({
      key: `item-${item.id}`,
      kind: "item",
      title: item.name,
      sub: `${item.type} · ${item.category}`,
      to: `/item/${item.id}`,
    });
  };

  const hasSteps = item.howItWorks && item.howItWorks.length > 0;
  const hasPros = item.pros && item.pros.length > 0;
  const hasCons = item.cons && item.cons.length > 0;

  return (
    <div className="details">
      <button className="btn btn-secondary" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-head">
        <div>
          <span className={`badge ${item.type}`}>{item.type}</span>
          <h1>{item.name}</h1>
          <p className="subtitle">{item.summary}</p>
        </div>
        <FavouriteButton active={isFavourite} onClick={handleFavourite} />
      </div>

      <div className="stats">
        <div className="stat">
          <span className="stat-label">Type</span>
          <strong>{item.type}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Category</span>
          <strong>{item.category}</strong>
        </div>
        <div className="stat">
          <span className="stat-label">Difficulty</span>
          <strong>{item.difficulty}</strong>
        </div>
      </div>

      <h3>About</h3>
      <p>{item.description}</p>

      {item.example && (
        <>
          <h3>Example</h3>
          <p className="example">{item.example}</p>
        </>
      )}

      {hasSteps && (
        <>
          <h3>{item.type === "dataset" ? "How to use it" : "How it works"}</h3>
          <ol className="steps">
            {item.howItWorks.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </>
      )}

      {(hasPros || hasCons) && (
        <div className="two-col">
          {hasPros && (
            <div className="panel">
              <h3>Strengths</h3>
              <ul>
                {item.pros.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}
          {hasCons && (
            <div className="panel">
              <h3>Limitations</h3>
              <ul>
                {item.cons.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <h3>Use cases</h3>
      <ul>
        {item.useCases.map((useCase) => (
          <li key={useCase}>{useCase}</li>
        ))}
      </ul>

      {related.length > 0 && (
        <>
          <h3>More {item.category} topics</h3>
          <div className="related">
            {related.map((r) => (
              <Link key={r.id} to={`/item/${r.id}`} className="related-link">
                {r.name}
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Details;
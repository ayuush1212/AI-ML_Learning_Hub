import FavouriteButton from "./FavouriteButton";

function DatasetCard({ dataset, isFavourite, onToggleFavourite }) {
  const { id, author, downloads = 0, likes = 0, tags = [] } = dataset;
  const url = `https://huggingface.co/datasets/${id}`;

  const handleFavourite = () => {
    onToggleFavourite({
      key: `ds-${id}`,
      kind: "dataset",
      title: id,
      sub: `${downloads.toLocaleString()} downloads`,
      url,
    });
  };

 
  const simpleTags = tags.filter((t) => !t.includes(":")).slice(0, 3);

  return (
    <div className="card">
      <div className="card-top">
        <span className="badge dataset">live</span>
        <FavouriteButton active={isFavourite} onClick={handleFavourite} />
      </div>
      <h3 className="break">{id}</h3>
      {author && <p className="meta">by {author}</p>}
      <p className="meta">
        {downloads.toLocaleString()} downloads · {likes.toLocaleString()} likes
      </p>
      <div className="tags">
        {simpleTags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
      <a href={url} target="_blank" rel="noreferrer">
        View on Hugging Face
      </a>
    </div>
  );
}

export default DatasetCard;
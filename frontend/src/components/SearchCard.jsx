import "../styles/SearchCard.css";

function SearchCard({ fileName, match }) {
  return (
    <div className="search-card">
      <h3>📄 {fileName}</h3>

      <p>{match}% Match</p>

      <div className="card-buttons">
        <button>Preview</button>
        <button>Open</button>
      </div>
    </div>
  );
}

export default SearchCard;
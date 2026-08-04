import "../styles/SearchFilters.css";

function SearchFilters() {
  return (
    <div className="filters">
      <h3>Filter Documents</h3>

      <label><input type="checkbox" /> PDF</label>

      <label><input type="checkbox" /> DOCX</label>

      <label><input type="checkbox" /> TXT</label>

      <label><input type="checkbox" /> Images</label>
    </div>
  );
}

export default SearchFilters;
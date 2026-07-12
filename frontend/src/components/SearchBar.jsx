function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Documents..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "100%",
        padding: "10px",
        marginBottom: "20px",
      }}
    />
  );
}

export default SearchBar;
function HighlightedText() {
  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        marginBottom: "20px",
      }}
    >
      <h3>Highlighted Keywords</h3>

      <p>
        The keyword <mark>Artificial Intelligence</mark> was found in this
        document.
      </p>
    </div>
  );
}

export default HighlightedText;
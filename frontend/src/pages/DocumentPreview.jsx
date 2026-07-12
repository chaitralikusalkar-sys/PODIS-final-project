function DocumentPreview() {
  return (
    <div className="container">
      <h1>Document Preview</h1>

      <iframe
        src="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
        width="100%"
        height="700"
        title="PDF Preview"
      />
    </div>
  );
}

export default DocumentPreview;
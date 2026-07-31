import { useNavigate } from "react-router-dom";

function DocumentCard({ doc }) {

 const navigate = useNavigate();

 return (
   <div className="card">
    {
  doc.type === "PDF" ? (
    <FaFilePdf size={35} />
  ) : doc.type === "DOCX" ? (
    <FaFileWord size={35} />
  ) : (
    <FaFileAlt size={35} />
  );
}

      <h3>{doc.name}</h3>

      <button
        className="btn btn-view"
        onClick={() =>
          navigate("/preview")
        }
      >
        View
      </button>

      <button
 className="btn btn-download"
 onClick={() => alert("Download Started")}
>
 Download
</button>

<button
 className="btn btn-delete"
 onClick={() => alert("Document Deleted")}
>
 Delete
</button>

   </div>
 );
}

export default DocumentCard;
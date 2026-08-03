import "./FileCard.css";
import { FiFileText, FiTrash2 } from "react-icons/fi";

function FileCard({ file }) {
  return (
    <div className="file-card">

      <div className="file-info">

        <FiFileText className="pdf-icon" />

        <div>

          <h3>{file.name}</h3>

          <p>{file.size}</p>

        </div>

      </div>

      <div className="file-status">

        <span>{file.status}</span>

        <FiTrash2 className="delete-icon" />

      </div>

    </div>
  );
}

export default FileCard;
import Button from "../ui/Button/Button";
import "./HistoryCard.css";

function HistoryCard({
  document,
  question,
  date,
  onOpen,
  onDelete,
}) {
  return (
    <div className="history-card">

      <div className="history-info">
        <h3>{document}</h3>

        <p>
          <strong>Question:</strong> {question}
        </p>

        <span className="history-date">{date}</span>
      </div>

      <div className="history-actions">

        <Button
          variant="primary"
          onClick={onOpen}
        >
          Open
        </Button>

        <Button
          variant="danger"
          onClick={onDelete}
        >
          Delete
        </Button>

      </div>

    </div>
  );
}

export default HistoryCard;
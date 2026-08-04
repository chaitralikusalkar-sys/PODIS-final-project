import Button from "../Button/Button";
import "./ConfirmationDialog.css";

function ConfirmationDialog({
  isOpen,
  title = "Confirm Action",
  message,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="dialog-overlay">
      <div className="dialog-box">
        <h2>{title}</h2>

        <p>{message}</p>

        <div className="dialog-buttons">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>

          <Button variant="danger" onClick={onConfirm}>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationDialog;
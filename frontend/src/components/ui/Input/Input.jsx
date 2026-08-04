import "./Input.css";

function Input({
  type = "text",
  placeholder = "",
  value,
  onChange,
  disabled = false,
  ...props
}) {
  return (
    <input
      className="custom-input"
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      {...props}
    />
  );
}

export default Input;
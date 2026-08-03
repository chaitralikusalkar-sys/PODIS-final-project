import "./UserAvatar.css";

function UserAvatar({ name }) {
  return (
    <div className="avatar">
      {name ? name.charAt(0).toUpperCase() : "U"}
    </div>
  );
}

export default UserAvatar;
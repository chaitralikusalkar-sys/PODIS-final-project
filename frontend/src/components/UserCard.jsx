import "./UserCard.css";
import UserAvatar from "./UserAvatar";

function UserCard() {
  return (
    <div className="user-card">

      <UserAvatar name="Panch" />

      <h2>Panch</h2>

      <p>Frontend Developer</p>

      <button>Edit Profile</button>

    </div>
  );
}

export default UserCard;
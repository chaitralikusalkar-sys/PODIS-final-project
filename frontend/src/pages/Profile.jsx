import "./Profile.css";
import { useState, useEffect } from "react";

function Profile() {

  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    role: "",
    college: "",
  });

  // Load profile from localStorage
  useEffect(() => {

    const savedProfile = localStorage.getItem("profile");

    if (savedProfile) {

      setProfile(JSON.parse(savedProfile));

    } else {

      setProfile({
        name: "Asmita Panchal",
        email: "asmita@example.com",
        role: "Student",
        college: "Your College",
      });

    }

  }, []);

  const handleChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });

  };

  const handleSave = () => {

    localStorage.setItem(
      "profile",
      JSON.stringify(profile)
    );

    alert("✅ Profile Updated Successfully!");

    setEditing(false);

  };

  const handleCancel = () => {

    const saved = localStorage.getItem("profile");

    if (saved) {
      setProfile(JSON.parse(saved));
    }

    setEditing(false);

  };

  return (

    <div className="profile-page">

      <div className="profile-header">

        <h1>👤 My Profile</h1>

        <p>
          Manage your PODIS AI account and monitor your activity.
        </p>

      </div>

      <div className="profile-card">

        <div className="profile-avatar">

          👤

        </div>

        <div className="profile-info">

          {/* Name */}

          <div className="info-row">

            <span>Name</span>

            {

              editing ?

              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
              />

              :

              <h3>{profile.name}</h3>

            }

          </div>

          {/* Email */}

          <div className="info-row">

            <span>Email</span>

            {

              editing ?

              <input
                name="email"
                value={profile.email}
                onChange={handleChange}
              />

              :

              <h3>{profile.email}</h3>

            }

          </div>

          {/* Role */}

          <div className="info-row">

            <span>Role</span>

            {

              editing ?

              <input
                name="role"
                value={profile.role}
                onChange={handleChange}
              />

              :

              <h3>{profile.role}</h3>

            }

          </div>

          {/* College */}

          <div className="info-row">

            <span>College</span>

            {

              editing ?

              <input
                name="college"
                value={profile.college}
                onChange={handleChange}
              />

              :

              <h3>{profile.college}</h3>

            }

          </div>

          {

            editing ?

            <div className="button-group">

              <button
                className="save-btn"
                onClick={handleSave}
              >
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

            </div>

            :

            <button
              className="edit-btn"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>

          }

        </div>

      </div>

      <div className="stats-container">

        <div className="stat-card">

          <h2>15</h2>

          <p>PDFs Uploaded</p>

        </div>

        <div className="stat-card">

          <h2>42</h2>

          <p>AI Chats</p>

        </div>

        <div className="stat-card">

          <h2>128 MB</h2>

          <p>Storage Used</p>

        </div>

      </div>

      <div className="activity-card">

        <h2>Recent Activity</h2>

        <ul>

          <li>📄 Uploaded <strong>Research Paper.pdf</strong></li>

          <li>💬 Asked 42 questions to PODIS AI</li>

          <li>📝 Generated AI Summary</li>

          <li>⭐ Bookmarked important notes</li>

        </ul>

      </div>

    </div>

  );

}

export default Profile;
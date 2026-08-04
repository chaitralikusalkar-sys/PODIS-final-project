import "./ChatSidebar.css";
import {
  FaPlus,
  FaSearch,
  FaFilePdf,
  FaCog,
  FaUserCircle,
  FaRobot
} from "react-icons/fa";

function ChatSidebar() {

  const pdfs = [
    "Java_Basics.pdf",
    "Python_Notes.pdf",
    "React_Guide.pdf",
    "AI_Research.pdf",
  ];

  return (

    <aside className="chat-sidebar">

      {/* Logo */}

      <div className="sidebar-logo">

        <div className="logo-circle">
          <FaRobot />
        </div>

        <div>
          <h2>PODIS AI</h2>
          <span>Offline Assistant</span>
        </div>

      </div>

      {/* Search */}

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search conversations..."
        />

      </div>

      {/* Button */}

      <button className="new-chat-btn">

        <FaPlus />

        New Chat

      </button>

      {/* Recent PDFs */}

      <div className="sidebar-title">

        Recent Documents

      </div>

      <div className="pdf-list">

        {pdfs.map((pdf,index)=>(

          <div
            className="pdf-item"
            key={index}
          >

            <FaFilePdf className="pdf-icon"/>

            <span>{pdf}</span>

          </div>

        ))}

      </div>

      {/* Storage */}

      <div className="storage-card">

        <div className="storage-top">

          <span>Storage</span>

          <span>65%</span>

        </div>

        <div className="progress">

          <div className="progress-fill"></div>

        </div>

        <small>6.5 GB of 10 GB used</small>

      </div>

      {/* Footer */}

      <div className="sidebar-footer">

        <button>

          <FaCog />

          Settings

        </button>

        <button>

          <FaUserCircle />

          Profile

        </button>

      </div>

    </aside>

  );

}

export default ChatSidebar;
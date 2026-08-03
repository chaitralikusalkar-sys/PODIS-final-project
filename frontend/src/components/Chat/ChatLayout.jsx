import "./ChatLayout.css";

import ChatSidebar from "./ChatSidebar";
import ChatHeader from "./ChatHeader";

function ChatLayout({ children }) {
  return (
    <div className="chat-layout">

      {/* Left Sidebar */}

      <ChatSidebar />

      {/* Main Chat Area */}

      <div className="chat-main">

        <ChatHeader />

        <div className="chat-body">

          {children}

        </div>

      </div>

    </div>
  );
}

export default ChatLayout;
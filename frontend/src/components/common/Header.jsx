import "../css/Header.css";

function Header() {
    return (
        <header className="header">

            <div className="logo">
                🤖 PODIS AI
            </div>

            <div className="title">
                AI Document Assistant
            </div>

            <button className="header-btn">
                New Chat
            </button>

        </header>
    );
}

export default Header;
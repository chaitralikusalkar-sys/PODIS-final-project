function AIChatEmptyState() {
    return (
        <div className="ai-empty-state">

            <div className="ai-empty-icon">
                🤖
            </div>

            <h2>
                Welcome to PODIS AI
            </h2>

            <p>
                Ask a question about your uploaded documents
                to get started.
            </p>

            <div className="ai-empty-info">

                <div>
                    <span>📄</span>
                    <p>Document-based answers</p>
                </div>

                <div>
                    <span>🔒</span>
                    <p>Private & Offline</p>
                </div>

                <div>
                    <span>📌</span>
                    <p>Source citations</p>
                </div>

            </div>

        </div>
    );
}

export default AIChatEmptyState;
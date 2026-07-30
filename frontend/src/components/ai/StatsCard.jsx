import "../css/StatsCard.css";

function StatsCard({ stats }) {

    if (!stats) return null;

    return (

        <div className="stats-card">

            <h3>📊 AI Processing Statistics</h3>

            <div className="stats-grid">

                <div className="stat-item">

                    <span>📄 Document</span>

                    <strong>{stats.filename}</strong>

                </div>

                <div className="stat-item">

                    <span>🧠 OCR Engine</span>

                    <strong>{stats.ocr_engine}</strong>

                </div>

                <div className="stat-item">

                    <span>📚 Chunks</span>

                    <strong>{stats.total_chunks}</strong>

                </div>

                <div className="stat-item">

                    <span>🔢 Embedding Size</span>

                    <strong>{stats.embedding_dimension}</strong>

                </div>

            </div>

        </div>

    );

}

export default StatsCard;
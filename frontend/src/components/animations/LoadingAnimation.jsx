import "../css/LoadingAnimation.css";

function LoadingAnimation() {

    return (

        <div className="loading-container">

            <div className="loading-circle">

                <div className="spinner"></div>

            </div>

            <div className="loading-text">

                <h3>🤖 PODIS AI</h3>

                <p>Analyzing your document...</p>

            </div>

        </div>

    );

}

export default LoadingAnimation;
import "../css/LoadingSkeleton.css";

function LoadingSkeleton() {

    return (

        <div className="loading-card">

            <div className="loading-avatar"></div>

            <div className="loading-content">

                <div className="loading-line"></div>

                <div className="loading-line short"></div>

            </div>

        </div>

    );

}

export default LoadingSkeleton;
import "../css/SummaryModal.css";

function SummaryModal({

    open,

    loading,

    summary,

    onClose

}) {

    if (!open) return null;

    return (

        <div className="summary-overlay">

            <div className="summary-modal">

                <div className="summary-header">

                    <h2>

                        📄 AI Document Summary

                    </h2>

                    <button

                        className="close-btn"

                        onClick={onClose}

                    >

                        ✕

                    </button>

                </div>

                {

                    loading ?

                    (

                        <div className="summary-loading">

                            <div className="loader"></div>

                            <p>

                                Generating Summary...

                            </p>

                        </div>

                    )

                    :

                    (

                        <div className="summary-content">

                            {summary}

                        </div>

                    )

                }

            </div>

        </div>

    );

}

export default SummaryModal;
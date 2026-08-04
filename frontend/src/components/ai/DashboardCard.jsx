import "../css/DashboardCard.css";

function DashboardCard({

    icon,

    title,

    description,

    color,

    onClick

}) {

    return (

        <div

            className="dashboard-card"

            onClick={onClick}

            style={{

                borderTop: `4px solid ${color}`

            }}

        >

            <div

                className="card-icon"

                style={{

                    background: color

                }}

            >

                {icon}

            </div>

            <h3>

                {title}

            </h3>

            <p>

                {description}

            </p>

            <button className="card-btn">

                Open

            </button>

        </div>

    );

}

export default DashboardCard;
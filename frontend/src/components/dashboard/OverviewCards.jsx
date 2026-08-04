function OverviewCards() {

    const cards = [

        {
            title: "Documents",
            value: "0"
        },

        {
            title: "Processed",
            value: "0"
        },

        {
            title: "AI Chats",
            value: "0"
        },

        {
            title: "Embeddings",
            value: "0"
        }

    ];

    return (

        <div className="overview-cards">

            {

                cards.map((card, index) => (

                    <div
                        key={index}
                        className="card"
                    >

                        <h3>

                            {card.title}

                        </h3>

                        <p>

                            {card.value}

                        </p>

                    </div>

                ))

            }

        </div>

    );

}

export default OverviewCards;
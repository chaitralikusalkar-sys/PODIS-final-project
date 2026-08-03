import { useEffect, useState } from "react";

import ConfirmationDialog from "../components/ui/ConfirmationDialog/ConfirmationDialog";
import HistoryCard from "../components/history/HistoryCard";

import "../styles/History.css";


function History() {

  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);

  const [itemToDelete, setItemToDelete] = useState(null);



  useEffect(() => {

    fetchHistory();

  }, []);



  const fetchHistory = async () => {

    try {

      const response = await fetch(
        "http://localhost:8000/history/"
      );


      const data = await response.json();


      console.log(
        "History data:",
        data
      );


      setHistory(data);


    } catch(error) {

      console.error(
        "History error:",
        error
      );

    }
    finally {

      setLoading(false);

    }

  };



  const handleOpen = (document) => {

    window.open(
        `http://localhost:8000/documents/view/${document}`,
        "_blank"
    );

};



  const handleDelete = (id)=>{

    setItemToDelete(id);

    setIsConfirmationOpen(true);

  };



  const confirmDelete = async()=>{


    await fetch(
      `http://localhost:8000/history/${itemToDelete}`,
      {
        method:"DELETE"
      }
    );


    setHistory(
      history.filter(
        item=>item.id !== itemToDelete
      )
    );


    setIsConfirmationOpen(false);

    setItemToDelete(null);


  };



  const cancelDelete=()=>{

    setIsConfirmationOpen(false);

    setItemToDelete(null);

  };



  return (

    <div className="history-page">


      <h1 className="history-title">
        History
      </h1>



      {
        loading ? (

          <p className="empty-history">
            Loading...
          </p>


        ) : history.length === 0 ? (

          <p className="empty-history">
            No history available.
          </p>


        ) : (

          history.map((item)=>(

            <HistoryCard

              key={item.id}

              document={item.document}

              question={item.question}

              date={item.date}

              onOpen={()=>
                handleOpen(item.document)
              }

              onDelete={()=>
                handleDelete(item.id)
              }

            />

          ))

        )
      }



      <ConfirmationDialog

        isOpen={isConfirmationOpen}

        title="Delete History"

        message="Are you sure you want to delete this history item?"

        onConfirm={confirmDelete}

        onCancel={cancelDelete}

      />


    </div>

  );

}


export default History;
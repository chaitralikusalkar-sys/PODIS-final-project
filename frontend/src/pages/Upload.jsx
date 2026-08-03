import "./Upload.css";
import UploadBox from "../components/UploadBox";
import FileCard from "../components/FileCard";

import { useEffect, useState } from "react";


function Upload() {

  const [files, setFiles] = useState([]);



  useEffect(() => {

    const fetchDocuments = async () => {

      try {

        const response = await fetch(
          "http://127.0.0.1:8000/documents/"
        );


        if (!response.ok) {

          throw new Error(
            "Failed to fetch documents"
          );

        }


        const data = await response.json();


        console.log(
          "Documents:",
          data
        );


        // Handles both:
        // [ {filename:"test.pdf"} ]
        // { documents:[ {filename:"test.pdf"} ] }

        if (Array.isArray(data)) {

          setFiles(data);

        } 
        else if (Array.isArray(data.documents)) {

          setFiles(data.documents);

        } 
        else {

          setFiles([]);

        }


      } 
      catch (error) {

        console.error(
          "Document fetch error:",
          error
        );

        setFiles([]);

      }

    };


    fetchDocuments();


  }, []);



  return (

    <div className="upload-page">


      <div className="upload-header">


        <h1>
          📂 Upload Documents
        </h1>


        <p>
          Upload your PDF documents and start chatting with PODIS AI.
        </p>


      </div>



      <UploadBox />



      <div className="recent-files">


        <h2>
          Recent Uploads
        </h2>



        {
          files.length === 0 ? (

            <p>
              No documents uploaded.
            </p>

          ) : (

            files.map((file, index)=>(

              <FileCard

                key={file.id || index}

                file={{

                  name: file.filename,

                  size: file.size,

                  status: file.status

                }}

              />

            ))

          )
        }



      </div>



    </div>

  );

}


export default Upload;
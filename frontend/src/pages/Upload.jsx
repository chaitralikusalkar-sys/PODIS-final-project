import { useState } from "react";
import axios from "axios";


function Upload(){

  const [file,setFile] = useState(null);

  const [text,setText] = useState("");

  const [analysis,setAnalysis] = useState("");

  const [loading,setLoading] = useState(false);



  const uploadFile = async()=>{


    if(!file){
      alert("Select file first");
      return;
    }


    const formData = new FormData();

    formData.append(
      "file",
      file
    );


    try{

      setLoading(true);


      const res = await axios.post(

        "http://127.0.0.1:8000/upload",

        formData,

        {
          headers:{
            "Content-Type":"multipart/form-data"
          }
        }

      );


      console.log(res.data);



      if(res.data.success){

        setText(
          res.data.text
        );

      }


    }
    catch(error){

      console.log(error);

    }


    setLoading(false);

  };





  const analyzeDocument = async()=>{


    if(!text){

      alert("Upload document first");

      return;

    }


    try{


      setLoading(true);



      const res = await axios.post(

        "http://127.0.0.1:8000/ai/ask",

        {
          question:
          `
          Analyze this document.

          Give:
          1. Summary
          2. Important points
          3. Keywords


          Document:

          ${text}
          `
        }

      );


      setAnalysis(
        res.data.answer
      );


    }
    catch(error){

      console.log(error);

      setAnalysis(
        "AI analysis failed"
      );

    }


    setLoading(false);


  };




  return(

    <div
      style={{
        width:"700px",
        margin:"40px auto"
      }}
    >

      <h1>
        📄 AI Document Analyzer
      </h1>


      <input

        type="file"

        onChange={
          (e)=>setFile(e.target.files[0])
        }

      />


      <br/><br/>


      <button onClick={uploadFile}>
        Upload Document
      </button>


      <button

        style={{
          marginLeft:"20px"
        }}

        onClick={analyzeDocument}

      >
        Analyze With AI
      </button>



      {
        loading &&
        <p>
          Processing...
        </p>
      }



      {
        text &&

        <div>

          <h3>
            Extracted Text
          </h3>

          <p>
            {text}
          </p>

        </div>

      }



      {
        analysis &&

        <div
          style={{
            border:"1px solid gray",
            padding:"20px",
            marginTop:"20px"
          }}
        >

          <h3>
            🤖 AI Analysis
          </h3>


          <p>
            {analysis}
          </p>


        </div>

      }



    </div>

  );

}


export default Upload;
import "./Podi.css";
import SpeechBubble from "./SpeechBubble";

function Podi() {
  return (
    <div className="podi-container">

      <SpeechBubble />

      <div className="podi">

        <div className="antenna">
          <div className="antenna-light"></div>
        </div>

        <div className="head">

          <div className="eyes">

            <div className="eye"></div>

            <div className="eye"></div>

          </div>

          <div className="mouth"></div>

        </div>

        <div className="body">

          <div className="logo">P</div>

        </div>

        <div className="arm left-arm"></div>

        <div className="arm right-arm"></div>

        <div className="leg left-leg"></div>

        <div className="leg right-leg"></div>

      </div>

    </div>
  );
}

export default Podi;
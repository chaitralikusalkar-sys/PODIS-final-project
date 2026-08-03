import { TypeAnimation } from "react-type-animation";

function SpeechBubble() {
  return (
    <div className="speech-bubble">

      <TypeAnimation
        sequence={[
          "Hi! 👋",
          1200,
          "Hi! I'm PODI 🤖",
          1800,
          "How can I help you today?",
          2200,
          "Upload a PDF and let's explore it together!",
          2500,
        ]}
        wrapper="span"
        speed={55}
        repeat={Infinity}
      />

    </div>
  );
}

export default SpeechBubble;

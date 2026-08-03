import "./SuggestedQuestions.css";
import {
  FiFileText,
  FiBookOpen,
  FiEdit3,
  FiSearch,
} from "react-icons/fi";

const suggestions = [
  {
    icon: <FiFileText />,
    title: "Summarize PDF",
    subtitle: "Generate a quick summary of your uploaded document.",
  },
  {
    icon: <FiBookOpen />,
    title: "Explain a Page",
    subtitle: "Understand any page in simple language.",
  },
  {
    icon: <FiEdit3 />,
    title: "Generate Notes",
    subtitle: "Create concise study notes automatically.",
  },
  {
    icon: <FiSearch />,
    title: "Find Keywords",
    subtitle: "Locate important topics instantly.",
  },
];

function SuggestedQuestions() {
  return (
    <div className="suggestions-grid">

      {suggestions.map((item, index) => (

        <div className="suggestion-card" key={index}>

          <div className="suggestion-icon">

            {item.icon}

          </div>

          <h3>{item.title}</h3>

          <p>{item.subtitle}</p>

        </div>

      ))}

    </div>
  );
}

export default SuggestedQuestions;
const BASE_URL = "http://127.0.0.1:8000";

// Upload PDF
export async function uploadPDF(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload PDF.");
  }

  return await response.json();
}

// Ask Question
export async function askQuestion(question) {

  const language =
    localStorage.getItem("language") || "English";

  const responseMode =
    localStorage.getItem("responseMode") || "Balanced";

  const response = await fetch(`${BASE_URL}/ask`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({

      question,
      language,
      response_mode: responseMode,

    }),

  });

  if (!response.ok) {
    throw new Error("Failed to get answer.");
  }

  return await response.json();
}
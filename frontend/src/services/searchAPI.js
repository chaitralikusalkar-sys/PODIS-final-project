const BASE_URL = "http://127.0.0.1:8000";

export async function searchDocument(question, mode = "AI") {

  // Read the correct key
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${BASE_URL}/chat/ask`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        question,
        mode,
      }),
    }
  );

  if (!response.ok) {

    const error = await response.json();

    throw new Error(
      error.detail || "Search failed."
    );

  }

  return await response.json();
}
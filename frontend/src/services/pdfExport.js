import { jsPDF } from "jspdf";

export function exportChatToPDF(messages) {
  if (messages.length === 0) {
    alert("No chat available to export.");
    return;
  }

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("PODIS AI Chat Export", 20, 20);

  doc.setFontSize(11);

  let y = 35;

  messages.forEach((msg) => {

    const role = msg.sender === "user" ? "User" : "AI";

    doc.setFont(undefined, "bold");
    doc.text(`${role}:`, 20, y);

    doc.setFont(undefined, "normal");

    const lines = doc.splitTextToSize(msg.text, 170);

    y += 8;
    doc.text(lines, 20, y);

    y += lines.length * 7 + 10;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });

  doc.save("PODIS_Chat.pdf");
}
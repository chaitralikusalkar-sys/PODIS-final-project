
import { useState } from "react";

import ChatWindow from "./ChatWindow";
import PromptInput from "./PromptInput";
import AIChatEmptyState from "./AIChatEmptyState";

import { chatWithAI } from "../../api/chatApi";

import "../css/AIChatWorkspace.css";

function AIChatWorkspace() {
    const [messages, setMessages] = useState([]);
    const [typing, setTyping] = useState(false);

    const sendMessage = async (text) => {
        if (!text.trim()) return;

        const now = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        const userMessage = {
            type: "user",
            message: text,
            time: now,
        };

        setMessages((prev) => [...prev, userMessage]);
        setTyping(true);

        try {
            // 🔒 Existing backend API — DO NOT CHANGE
            const result = await chatWithAI(text);
            console.log("RAW AI ANSWER:");
console.log(result.answer);

            /*
             * Backend response:
             *
             * {
             *   question: "...",
             *   answer: "...",
             *   page: 5,
             *   confidence: "95%",
             *   mode: "Exact",
             *   document: "Education_Rights.pdf",
             *   citation: "Education_Rights.pdf (Page 5)",
             *   document_id: 31,
             *   filename: "Education_Rights.pdf"
             * }
             */

            const citation = result.document || result.filename
                ? {
                    document: result.document || result.filename || "Unknown document",
                    filename: result.filename || result.document || "Unknown document",
                    page: result.page ?? "N/A",
                    citation: result.citation || "",
                    document_id: result.document_id ?? null,
                    mode: result.mode || "Exact",
                }
                : null;

            const aiMessage = {
                type: "ai",

                message:
                    result.answer ||
                    "No answer was returned by the AI.",

                confidence:
                    result.confidence ?? "0%",

                mode:
                    result.mode || "Exact",

                sources:
                    citation ? [citation] : [],

                time:
                    new Date().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    }),
            };

            setMessages((prev) => [
                ...prev,
                aiMessage,
            ]);

        } catch (error) {
            console.error("AI CHAT ERROR:", error);

            setMessages((prev) => [
                ...prev,
                {
                    type: "ai",
                    message:
                        "Unable to connect with the AI service. Please make sure the backend is running.",
                    confidence: "0%",
                    mode: "Error",
                    sources: [],
                    time: now,
                },
            ]);

        } finally {
            setTyping(false);
        }
    };

    const clearChat = () => {
        setMessages([]);
    };

    return (
        <div className="workspace">

            <div className="workspace-overlay">

                {/* Header */}
                <div className="workspace-header">

                    <div>
                        <h1>
                            PODIS AI Assistant
                        </h1>

                        <p>
                            Ask questions from your private documents
                        </p>
                    </div>

                    <div className="header-actions">

                        {messages.length > 0 && (
                            <button
                                className="clear-btn"
                                onClick={clearChat}
                            >
                                Clear Chat
                            </button>
                        )}

                        <span className="status">
                            🟢 Online
                        </span>

                    </div>

                </div>

                {/* Main Content */}
                <div className="workspace-content">

                    {messages.length === 0 ? (
                        <AIChatEmptyState />
                    ) : (
                        <ChatWindow
                            messages={messages}
                            typing={typing}
                        />
                    )}

                </div>

                {/* Chat Input */}
                <div className="workspace-footer">

                    <PromptInput
                        sendMessage={sendMessage}
                    />

                </div>

            </div>

        </div>
    );
}

export default AIChatWorkspace;


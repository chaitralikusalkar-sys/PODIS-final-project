import { useState } from "react";

import ChatWindow from "./ChatWindow";
import PromptInput from "./PromptInput";
import Dashboard from "./Dashboard";

import { chatWithAI } from "../../api/chatApi";

import "../css/AIChatWorkspace.css";

function AIChatWorkspace() {

    const [messages, setMessages] = useState([]);

    const [typing, setTyping] = useState(false);

    const sendMessage = async (text) => {

        if (!text.trim()) return;

        const now = new Date().toLocaleTimeString([], {

            hour: "2-digit",

            minute: "2-digit"

        });

        const userMessage = {

            type: "user",

            message: text,

            time: now

        };

        setMessages((prev) => [...prev, userMessage]);

        setTyping(true);

        try {

            const result = await chatWithAI(text);

            const aiMessage = {

                type: "ai",

                message: result.answer || "No response received.",

                confidence: result.confidence || 0,

                sources: result.sources || [],

                time: new Date().toLocaleTimeString([], {

                    hour: "2-digit",

                    minute: "2-digit"

                })

            };

            setMessages((prev) => [...prev, aiMessage]);

        }

        catch {

            setMessages((prev) => [

                ...prev,

                {

                    type: "ai",

                    message: "Unable to connect with AI.",

                    confidence: 0,

                    sources: [],

                    time: now

                }

            ]);

        }

        finally {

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

                        <h1>PODIS AI Assistant</h1>

                        <p>AI Powered Document Intelligence</p>

                    </div>

                    <div className="header-actions">

                        <button

                            className="clear-btn"

                            onClick={clearChat}

                        >

                            Clear Chat

                        </button>

                        <span className="status">

                            🟢 Online

                        </span>

                    </div>

                </div>

                {/* Main Content */}

                <div className="workspace-content">

                    {

                        messages.length === 0

                        ?

                        <Dashboard />

                        :

                        <ChatWindow

                            messages={messages}

                            typing={typing}

                        />

                    }

                </div>

                {/* Footer */}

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
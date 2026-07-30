import { useEffect, useRef } from "react";

import ResponseCard from "./ResponseCard";
import LoadingSkeleton from "./LoadingSkeleton";

import "../css/ChatWindow.css";

function ChatWindow({

    messages = [],

    typing = false

}) {

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({

            behavior: "smooth"

        });

    }, [messages, typing]);

    return (

        <div className="chat-window">

            {

                messages.length === 0 && (

                    <div className="welcome-screen">

                        <div className="welcome-logo">

                            🤖

                        </div>

                        <h1>

                            Welcome to PODIS AI

                        </h1>

                        <p>

                            Ask questions about your uploaded documents.

                        </p>

                        <div className="welcome-features">

                            <div className="feature-card">

                                📄

                                <span>

                                    Document Analysis

                                </span>

                            </div>

                            <div className="feature-card">

                                🔍

                                <span>

                                    Semantic Search

                                </span>

                            </div>

                            <div className="feature-card">

                                🧠

                                <span>

                                    AI Assistant

                                </span>

                            </div>

                            <div className="feature-card">

                                📚

                                <span>

                                    Citation Support

                                </span>

                            </div>

                        </div>

                    </div>

                )

            }

            {

                messages.map((message, index) => (

                    <ResponseCard

                        key={index}

                        message={message}

                    />

                ))

            }

            {

                typing &&

                <LoadingSkeleton />

            }

            <div ref={bottomRef}></div>

        </div>

    );

}

export default ChatWindow;
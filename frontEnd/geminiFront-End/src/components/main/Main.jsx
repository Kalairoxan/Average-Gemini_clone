import React, { useState, useEffect } from 'react';
import './Main.css';
import axios from 'axios';
import { assets } from "../../assets/assets.js";
import ReactMarkdown from "react-markdown";

const Main = ({ setLastPrompt }) => {
    const [input, setInput] = useState("");
    const [response, setResponse] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [typedText, setTypedText] = useState("");

    const handleInputChange = (e) => setInput(e.target.value);

    const handleSubmit = async () => {
        if (input.trim()) {
            setIsLoading(true);
            setTypedText("");
            setLastPrompt(input);

            try {
                const result = await axios.post('http://localhost:8080/Gemini/process',
                    { content: input },
                    { headers: { 'Content-Type': 'application/json' } }
                );

                if (result.data && typeof result.data === 'string') {
                    let fixedText = cleanResponse(result.data);
                    setResponse(fixedText);
                } else {
                    setResponse("Invalid response received.");
                }
            } catch (error) {
                setResponse("There was an error processing your request.");
            }
            setIsLoading(false);
            setInput("");
        }
    };

    // ✅ Function to clean the first word
    const cleanResponse = (text) => {
        if (!text || typeof text !== "string") return text;

        let trimmed = text.trim();

        // Capitalize first character if it's lowercase
        trimmed = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);

        // Fix common chopped words (basic dictionary)
        const fixes = {
            "Hllo": "Hello",
            "Hlo": "Hello",
            "H there": "Hi there",
            "He letter": "The letter",
            "Hlp": "Help",
            "Hppy": "Happy"
        };

        for (let wrong in fixes) {
            if (trimmed.startsWith(wrong)) {
                trimmed = trimmed.replace(wrong, fixes[wrong]);
                break;
            }
        }

        return trimmed;
    };

    // Typing effect
    useEffect(() => {
        if (response && typeof response === 'string') {
            let index = 0;
            setTypedText("");
            const interval = setInterval(() => {
                if (index < response.length) {
                    setTypedText(prev => prev + response[index]);
                    index++;
                } else {
                    clearInterval(interval);
                }
            }, 5);
            return () => clearInterval(interval);
        }
    }, [response]);

    return (
        <div className="main">
            <div className="main-container">
                <div className="greet">
                    <p><span>Hello, Kalaiyarasan Dhatchanamoorthy</span></p>
                    <p>How can I help you today?</p>
                </div>

                {isLoading ? (
                    <p>Loading...</p>
                ) : (
                    typedText && (
                        <div className="response-text">
                            {/* ✅ Markdown rendering */}
                            <ReactMarkdown>{typedText}</ReactMarkdown>
                        </div>
                    )
                )}

                <div className="main-bottom">
                    <div className="search-box">
                        <input
                            className="input"
                            type="text"
                            value={input}
                            onChange={handleInputChange}
                            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                            placeholder="Enter a prompt here"
                        />
                        <div onClick={handleSubmit}>
                            <img className="img" src={assets.gallery_icon} alt="gallery" />
                            <img className="img" src={assets.mic_icon} alt="mic" />
                            <img className="img" src={assets.send_icon} alt="send" />
                        </div>
                    </div>
                    <p className="bottom-info">
                        Gemini displays inaccurate info, including about people, so double-check its responses.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Main;

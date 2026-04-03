"use client";

import { useState, useRef, useEffect } from "react";
import DOMPurify from "dompurify";

export default function SelfHelpPage() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "<strong>Hi 👋</strong> How may I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    const response = await fetch("/api/self", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: updatedMessages }),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let aiMessage = { role: "assistant", content: "" };

    setMessages((prev) => [...prev, aiMessage]);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      aiMessage.content += chunk;

      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = { ...aiMessage };
        return newMessages;
      });
    }

    setLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400">
      {/* Header */}
      <div className="p-4 text-center text-white text-2xl font-bold bg-blue-600 shadow-md">
        💙 Self Help AI
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`max-w-2xl p-4 rounded-2xl shadow overflow-y-auto ${
              msg.role === "user"
                ? "bg-blue-600 text-white ml-auto"
                : "bg-white text-gray-800"
            }`}
          >
            <div  
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(msg.content),
              }}
            />
          </div>
        ))}

        {loading && (
          <h1 class="text-xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
            AI Thinking...
          </h1>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white/80 backdrop-blur-md flex gap-2 border-t">
        <input
          type="text"
          className="flex-1 border rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Ask for guidance..."
          value={input}
          disabled={loading}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className={`px-6 py-2 rounded-full text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}

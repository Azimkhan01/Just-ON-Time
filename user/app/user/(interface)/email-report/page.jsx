"use client";
import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [subject, setSubject] = useState("");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(false);
  const editorRef = useRef(null);

  const generateEmail = async () => {
    setLoading(true);
    setSubject("");

    if (editorRef.current) {
      editorRef.current.innerHTML = "";
    }

    const res = await fetch("/api/email", {
      method: "POST",
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();

    setSubject(data.subject || "");

    if (editorRef.current) {
      editorRef.current.innerHTML = data.body || "";
    }

    setLoading(false);
  };

  const format = (command, value = null) => {
    document.execCommand(command, false, value);
  };

  const sendEmail = async () => {
    const html = editorRef.current.innerHTML;

    await fetch("/api/email-send", {
      method: "POST",
      body: JSON.stringify({
        to,
        subject,
        html,
      }),
    });

    alert("Email sent 🚀");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      {/* 🔥 AI Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-200 to-cyan-200" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-400/30 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/30 blur-3xl rounded-full" />

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-2xl backdrop-blur-xl bg-white/70 border border-blue-200 rounded-2xl p-6 space-y-5 shadow-xl"
      >
        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 bg-clip-text text-transparent drop-shadow">
          AI Email Sender
        </h1>

        {/* Recipient */}
        <input
          className="w-full p-3 rounded-lg bg-white border border-blue-200"
          placeholder="Recipient email"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        {/* Prompt */}
        <textarea
          className="w-full p-3 rounded-lg bg-white border border-blue-200"
          placeholder="Describe the email you want AI to write..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        {/* Generate Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={generateEmail}
          className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-600"
        >
          {loading ? "🤖 AI is thinking..." : "Generate Email"}
        </motion.button>

        {/* Subject */}
        {loading ? (
          <div className="h-12 rounded-lg bg-blue-200 animate-pulse" />
        ) : (
          <input
            className="w-full p-3 rounded-lg bg-white border border-blue-200 font-semibold"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
          />
        )}

        {/* Toolbar */}
        <div className="flex gap-2 flex-wrap items-center">
          <button
            onClick={() => format("bold")}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            B
          </button>

          <button
            onClick={() => format("underline")}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            U
          </button>

          <input
            type="color"
            onChange={(e) => format("foreColor", e.target.value)}
            className="w-10 h-8 border rounded cursor-pointer"
          />

          <input
            type="color"
            onChange={(e) => format("hiliteColor", e.target.value)}
            className="w-10 h-8 border rounded cursor-pointer"
          />

          <button
            onClick={() => format("removeFormat")}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Clear
          </button>
        </div>

        {/* Editor */}
        {loading ? (
          <div className="space-y-2">
            <div className="h-4 bg-blue-200 rounded animate-pulse" />
            <div className="h-4 bg-blue-200 rounded animate-pulse w-5/6" />
            <div className="h-4 bg-blue-200 rounded animate-pulse w-4/6" />
            <div className="h-4 bg-blue-200 rounded animate-pulse w-3/6" />
          </div>
        ) : (
          <div
            ref={editorRef}
            contentEditable
            className="min-h-[220px] p-4 rounded-lg bg-blue-50 border border-blue-200 outline-none"
          ></div>
        )}

        {/* Send Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={sendEmail}
          disabled={loading}
          className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-700 disabled:opacity-50"
        >
          Send Email 🚀
        </motion.button>
      </motion.section>
    </div>
  );
}

"use client";
import Link from "next/link";
import React, { useState, useCallback } from "react";
import { Triangle } from "react-loader-spinner";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();

  const [description, setDescription] = useState("");
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [file, setFile] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  /* -----------------------------
     Drag & Drop Config
  -------------------------------- */

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: false,
    maxSize: 5 * 1024 * 1024,
  });

  /* -----------------------------
     Generate Questions
  -------------------------------- */

  const getQuestion = async () => {
    if (!description || description.length < 3) {
      setError("Please enter at least 3 characters.");
      return;
    }

    try {
      setError("");
      setQuestion(null);
      setLoading(true);

      const res = await fetch("/api/report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setQuestion(data);
    } catch (err) {
      console.error(err);
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* -----------------------------
     Submit Final Report
  -------------------------------- */

  const submitReport = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("description", description);
      formData.append("heading", question.heading);
      formData.append("aiDescription", question.description);
      formData.append("questions", JSON.stringify(question.questions));
      formData.append("answers", JSON.stringify(answers));

      if (file) {
        formData.append("image", file);
      }

      const res = await fetch("/api/save-report", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to submit");
        return;
      }

      // Reset state
      setDescription("");
      setQuestion(null);
      setAnswers([]);
      setFile(null);

      // Show success popup
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6 md:p-10 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            Just<span className="text-blue-500">-on-</span>Time
          </h1>
          <p className="text-lg font-semibold">Describe Your Issue</p>
          <p className="text-sm text-gray-500">
            Our AI will generate relevant questions to help solve it faster.
          </p>
        </div>

        {/* Description */}
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Explain your issue in detail..."
          className="w-full min-h-[120px] border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400 transition"
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* File Upload */}
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition 
          ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}`}
        >
          <input {...getInputProps()} />
          {file ? (
            <p className="text-sm text-green-600">Selected File: {file.name}</p>
          ) : isDragActive ? (
            <p className="text-blue-500">Drop the file here...</p>
          ) : (
            <p className="text-gray-500">
              Drag & drop a file here, or click to select (Max 5MB)
            </p>
          )}
        </div>

        {/* Generate Button */}
        <button
          onClick={getQuestion}
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold transition 
          ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600 text-white"
          }`}
        >
          {loading ? "Generating..." : "Generate Questions"}
        </button>
        <Link
          className="text-neutral-500  text-sans tracking-tight text-sm"
          href={"/user/self"}
        >
          Self Help ?
        </Link>
        {/* Loading Spinner */}
        {loading && (
          <div className="flex justify-center pt-6">
            <Triangle height="60" width="60" color="blue" />
          </div>
        )}

        {/* AI Result */}
        {!loading && question && (
          <div className="space-y-6 pt-4 border-t">
            <h2 className="text-2xl font-bold">{question.heading}</h2>
            <p className="text-gray-600">{question.description}</p>

            <form onSubmit={submitReport} className="space-y-4">
              {question.questions?.map((q, i) => (
                <div key={i}>
                  <label className="font-medium text-gray-700">
                    {i + 1}. {q.question}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your answer..."
                    className="w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-400 transition"
                    onChange={(e) => {
                      const updated = [...answers];
                      updated[i] = {
                        question: q.question,
                        answer: e.target.value,
                      };
                      setAnswers(updated);
                    }}
                  />
                </div>
              ))}

              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-semibold transition"
              >
                Submit Answers
              </button>
            </form>
          </div>
        )}
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-xl text-center space-y-4 w-[90%] max-w-md">
            <h2 className="text-2xl font-bold text-green-600">
              ✅ Report Submitted Successfully!
            </h2>
            <p className="text-gray-600">
              Your report has been saved. You can track its progress anytime.
            </p>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setShowSuccess(false);
                  router.push("/user/report/status");
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold"
              >
                View Report Status
              </button>

              <button
                onClick={() => setShowSuccess(false)}
                className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

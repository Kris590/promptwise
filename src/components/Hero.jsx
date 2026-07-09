import { useState, useEffect } from "react";
import axios from "axios";
import jsPDF from "jspdf";

import { useAuth } from "../context/AuthContext";
import PromptTemplates from "./PromptTemplates";

import {
  savePrompt,
  getPromptHistory,
  deletePrompt,
} from "../services/firestore";

function Hero() {
  const { user } = useAuth();

  const [model, setModel] = useState("ChatGPT");
  const [prompt, setPrompt] = useState("");
  const [optimized, setOptimized] = useState("");
  const [loading, setLoading] = useState(false);

  const [history, setHistory] = useState([]);

  const [search, setSearch] = useState("");

  const [stats, setStats] = useState({
    prompts: 0,
    wordsSaved: 0,
  });

  useEffect(() => {
    if (user) {
      loadHistory();
    }
  }, [user]);

  async function loadHistory() {
    const data = await getPromptHistory(user.uid);

    setHistory(data);

    calculateStats(data);
  }

  function calculateStats(data) {
    let words = 0;

    data.forEach((item) => {
      const before = item.prompt.split(" ").length;
      const after = item.optimized.split(" ").length;

      if (before > after) {
        words += before - after;
      }
    });

    setStats({
      prompts: data.length,
      wordsSaved: words,
    });
  }

  async function optimizePrompt() {
    if (!prompt.trim()) {
      alert("Please enter a prompt.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/optimize",
        {
          prompt,
          model,
        }
      );

      const result = response.data.result;

      setOptimized(result);

      if (user) {
        await savePrompt(
          user.uid,
          model,
          prompt,
          result
        );

        loadHistory();
      }
    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(error.response.data.error);
      } else {
        alert("Failed to connect to server.");
      }
    }

    setLoading(false);
  }

  function copyPrompt() {
    navigator.clipboard.writeText(optimized);

    alert("Copied!");
  }

  function clearPrompt() {
    setPrompt("");

    setOptimized("");
  }

  async function removePrompt(id) {
    if (!window.confirm("Delete this prompt?")) return;

    await deletePrompt(id);

    loadHistory();
  }

  function downloadPDF() {
    if (!optimized) return;

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text("PromptWise", 20, 20);

    doc.setFontSize(13);

    doc.text("Model: " + model, 20, 40);

    doc.text("Original Prompt", 20, 55);

    const original = doc.splitTextToSize(
      prompt,
      170
    );

    doc.text(original, 20, 65);

    let y = 65 + original.length * 8;

    doc.text("Optimized Prompt", 20, y);

    y += 10;

    const optimizedText =
      doc.splitTextToSize(
        optimized,
        170
      );

    doc.text(optimizedText, 20, y);

    doc.save("PromptWise.pdf");
  }

  const filteredHistory = history.filter((item) =>
    item.prompt
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-12 px-6">

      <h1 className="text-6xl font-bold text-center">
        🚀 PromptWise
      </h1>

      <p className="text-center text-gray-500 mt-4">
        Optimize prompts for every AI model.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">

        <div className="bg-blue-600 text-white rounded-2xl p-6">
          <h2 className="text-lg">
            Total Prompts
          </h2>

          <p className="text-4xl font-bold mt-3">
            {stats.prompts}
          </p>
        </div>

        <div className="bg-green-600 text-white rounded-2xl p-6">
          <h2 className="text-lg">
            Words Saved
          </h2>

          <p className="text-4xl font-bold mt-3">
            {stats.wordsSaved}
          </p>
        </div>

        <div className="bg-purple-600 text-white rounded-2xl p-6">
          <h2 className="text-lg">
            Current Model
          </h2>

          <p className="text-2xl font-bold mt-3">
            {model}
          </p>
        </div>

        <div className="bg-orange-500 text-white rounded-2xl p-6">
          <h2 className="text-lg">
            Login Status
          </h2>

          <p className="text-xl font-bold mt-3">
            {user ? "Connected" : "Guest"}
          </p>
        </div>
      </div>

      <PromptTemplates
        onSelect={(text) => setPrompt(text)}
      />

      <div className="grid lg:grid-cols-3 gap-8 mt-10">

        <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8">

          <label className="font-bold">
            AI Model
          </label>

          <select
            value={model}
            onChange={(e) =>
              setModel(e.target.value)
            }
            className="border rounded-xl w-full p-3 mt-3 mb-6"
          >
            <option>ChatGPT</option>
            <option>Gemini</option>
            <option>Claude</option>
            <option>Grok</option>
            <option>Midjourney</option>
            <option>Veo</option>
            <option>Kling</option>
          </select>
                    <textarea
            className="border rounded-xl w-full h-56 p-4"
            placeholder="Write your prompt..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />

          <button
            onClick={optimizePrompt}
            className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl"
          >
            {loading ? "Optimizing..." : "✨ Optimize Prompt"}
          </button>

          {optimized && (
            <>
              <h2 className="text-2xl font-bold mt-10">
                Optimized Prompt
              </h2>

              <textarea
                value={optimized}
                readOnly
                className="border rounded-xl w-full h-56 p-4 mt-4 bg-gray-50"
              />

              <div className="flex flex-wrap gap-4 mt-6">

                <button
                  onClick={copyPrompt}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl"
                >
                  📋 Copy
                </button>

                <button
                  onClick={downloadPDF}
                  className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
                >
                  📄 Download PDF
                </button>

                <button
                  onClick={clearPrompt}
                  className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-3 rounded-xl"
                >
                  🗑 Clear
                </button>

              </div>
            </>
          )}

        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="flex justify-between items-center">

            <h2 className="text-2xl font-bold">
              Prompt History
            </h2>

            <span className="text-sm text-gray-500">
              {filteredHistory.length} prompts
            </span>

          </div>

          <input
            type="text"
            placeholder="Search history..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl w-full p-3 mt-5"
          />

          <div className="mt-6 space-y-4 max-h-[600px] overflow-y-auto">

            {filteredHistory.length === 0 && (
              <p className="text-gray-500">
                No prompts found.
              </p>
            )}

            {filteredHistory.map((item) => (

              <div
                key={item.id}
                className="border rounded-xl p-4 hover:bg-gray-100 transition"
              >

                <div className="flex justify-between items-center">

                  <div className="font-bold">
                    {item.model}
                  </div>

                  <button
                    onClick={() => removePrompt(item.id)}
                    className="text-red-600"
                  >
                    Delete
                  </button>

                </div>

                <p
                  onClick={() => {
                    setPrompt(item.prompt);
                    setOptimized(item.optimized);
                    setModel(item.model);
                  }}
                  className="mt-3 text-sm text-gray-600 cursor-pointer line-clamp-3"
                >
                  {item.prompt}
                </p>

                <div className="text-xs text-gray-400 mt-3">
                  {item.createdAt?.seconds
                    ? new Date(
                        item.createdAt.seconds * 1000
                      ).toLocaleString()
                    : ""}
                </div>

              </div>

            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default Hero;
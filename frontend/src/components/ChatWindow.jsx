import { useState, useRef, useEffect } from "react";
import axios from "axios";
import MessageBubble from "./MessageBubble";

const API = import.meta.env.VITE_API_URL;

export default function ChatWindow({ sessionId, hasDocuments }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const { data } = await axios.post(`${API}/api/chat/`, {
        session_id: sessionId,
        message: userMsg.content,
        history: messages,
      });
      setMessages((prev) => [...prev, { role: "assistant", content: data.answer, sources: data.sources }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Error getting response. Check API keys." }]);
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <p className="text-4xl mb-4">💬</p>
            <p>{hasDocuments ? "Ask a question about your documents" : "Upload a document to start chatting"}</p>
          </div>
        )}
        {messages.map((msg, i) => <MessageBubble key={i} message={msg} />)}
        {loading && <div className="text-gray-400 text-sm animate-pulse">Thinking...</div>}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-gray-800 p-4 flex gap-3">
        <input
          className="flex-1 bg-gray-800 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={hasDocuments ? "Ask about your documents..." : "Upload a document first"}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          disabled={!hasDocuments}
        />
        <button
          onClick={send}
          disabled={!hasDocuments || loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 px-5 py-3 rounded-lg text-sm font-medium transition-colors"
        >
          Send
        </button>
      </div>
    </div>
  );
}

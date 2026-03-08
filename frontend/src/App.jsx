import { useState } from "react";
import FileUpload from "./components/FileUpload";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [sessionId] = useState(() => crypto.randomUUID());

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <header className="border-b border-gray-800 px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">🔍</span>
        <h1 className="text-xl font-semibold">RAG Document Chat</h1>
        <span className="ml-auto text-sm text-gray-400">
          {uploadedFiles.length} document{uploadedFiles.length !== 1 ? "s" : ""} indexed
        </span>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 border-r border-gray-800 p-4 flex flex-col gap-4">
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide">Upload Documents</h2>
          <FileUpload onUpload={(f) => setUploadedFiles((prev) => [...prev, f])} />
          <div className="flex flex-col gap-2">
            {uploadedFiles.map((f, i) => (
              <div key={i} className="text-xs bg-gray-800 rounded px-3 py-2 truncate text-gray-300">
                📄 {f.filename}
              </div>
            ))}
          </div>
        </aside>

        <main className="flex-1 flex flex-col">
          <ChatWindow sessionId={sessionId} hasDocuments={uploadedFiles.length > 0} />
        </main>
      </div>
    </div>
  );
}

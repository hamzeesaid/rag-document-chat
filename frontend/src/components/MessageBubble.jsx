import ReactMarkdown from "react-markdown";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${isUser ? "bg-blue-600" : "bg-gray-800"}`}>
        <ReactMarkdown className="prose prose-invert prose-sm max-w-none">
          {message.content}
        </ReactMarkdown>
        {message.sources?.length > 0 && (
          <div className="mt-2 pt-2 border-t border-gray-600">
            <p className="text-xs text-gray-400 mb-1">Sources:</p>
            {message.sources.map((s, i) => (
              <p key={i} className="text-xs text-gray-500">
                📄 {s.document} {s.page ? `(p.${s.page})` : ""}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

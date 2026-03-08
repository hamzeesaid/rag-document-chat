import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export default function FileUpload({ onUpload }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const onDrop = useCallback(async (files) => {
    setUploading(true);
    setError(null);
    for (const file of files) {
      const form = new FormData();
      form.append("file", file);
      try {
        const { data } = await axios.post(`${API}/api/upload/`, form);
        onUpload(data);
      } catch (e) {
        setError(e.response?.data?.detail || "Upload failed");
      }
    }
    setUploading(false);
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [], "text/plain": [], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [] },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
        ${isDragActive ? "border-blue-500 bg-blue-500/10" : "border-gray-700 hover:border-gray-500"}`}
    >
      <input {...getInputProps()} />
      {uploading ? (
        <p className="text-sm text-blue-400">Indexing...</p>
      ) : (
        <>
          <p className="text-sm text-gray-400">Drop PDF, DOCX, or TXT</p>
          <p className="text-xs text-gray-600 mt-1">or click to browse</p>
        </>
      )}
      {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
    </div>
  );
}

import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
function Upload() {
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file && !notes) {
      alert("Please upload a file or paste some notes.");
      return;
    }

    const formData = new FormData();

    if (file) {
      formData.append("file", file);
    }

    if (notes) {
      formData.append("text", notes);
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(res.data.notes || "Notes generated successfully!");
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          "Error while generating notes."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-10">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-4xl">
        <h1 className="text-5xl font-bold text-blue-600 text-center mb-10">
          Upload Study Notes
        </h1>

        <form onSubmit={handleSubmit}>
          <label className="font-semibold text-xl">
            Upload PDF / DOCX / TXT
          </label>

          <input
            type="file"
            className="w-full border rounded-lg p-3 mt-3"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <div className="mt-8">
            <label className="font-semibold text-xl">
              Or Paste Notes
            </label>

            <textarea
              rows="10"
              className="w-full border rounded-lg p-4 mt-3"
              placeholder="Paste your notes here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg text-xl font-semibold mt-8"
          >
            {loading ? "Generating..." : "Generate AI Notes"}
          </button>
        </form>

        {result && (
          <div className="mt-10 p-6 bg-green-100 rounded-lg">
            <h2 className="text-2xl font-bold mb-3">
              Generated Notes
            </h2>

            <ReactMarkdown className="whitespace-pre-wrap" remarkPlugins={[remarkGfm]}>
              {result}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

export default Upload;
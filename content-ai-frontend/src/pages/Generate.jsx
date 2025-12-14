import { useState } from "react";
import { generateIdeas } from "../api/client";

export default function Generate() {
  const [contentType, setContentType] = useState("blog");
  const [keywords, setKeywords] = useState("");
  const [audience, setAudience] = useState("");
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setIdeas([]);

    try {
      const data = await generateIdeas({
        content_type: contentType,
        keywords,
        audience,
        num_ideas: 5,
      });

      setIdeas(data.ideas || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">
          Generate Content Ideas
        </h1>

        <label className="block mb-2 text-sm font-medium">
          Content Type
        </label>
        <select
          value={contentType}
          onChange={(e) => setContentType(e.target.value)}
          className="w-full mb-4 p-2 border rounded"
        >
          <option value="blog">Blog</option>
          <option value="video">Short Video</option>
          <option value="social post">Social Post</option>
        </select>

        <label className="block mb-2 text-sm font-medium">
          Target Audience
        </label>
        <input
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          placeholder="e.g. CS students"
          className="w-full mb-4 p-2 border rounded"
        />

        <label className="block mb-2 text-sm font-medium">
          Keywords
        </label>
        <input
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="AI, Python, FastAPI"
          className="w-full mb-4 p-2 border rounded"
        />

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
        >
          {loading ? "Generating..." : "Generate Ideas"}
        </button>

        {error && (
          <p className="text-red-500 mt-4 text-sm">{error}</p>
        )}

        {ideas.length > 0 && (
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-2">
              Generated Ideas
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              {ideas.map((idea, idx) => (
                <li key={idx} className="text-gray-700">
                  {idea}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

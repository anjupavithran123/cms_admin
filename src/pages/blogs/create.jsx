import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, uploadFile } from "../../lib/supabase";
import slugify from "../../utils/slugify";

export default function BlogsCreate() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(false);
  const [cover, setCover] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      let coverURL = null;
      if (cover) {
        coverURL = await uploadFile(cover, "uploads"); // file first, bucket second
      }

      const { data, error } = await supabase
        .from("blogs")
        .insert([
          {
            title,
            slug: slugify(title),
            category,
            content,
            published,
            coverimage: coverURL,
            createdat: new Date().toISOString(),
          },
        ])
        .select()
        .single();

      if (error) throw error;

      navigate("/blogs");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to create blog");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Create Blog</h2>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded shadow">
        <input
          className="border p-2 rounded w-full"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          className="border p-2 rounded w-full"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <textarea
          className="border p-2 rounded w-full"
          placeholder="Content"
          rows={8}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div>
          <label className="block mb-1">Cover Image</label>
          <input type="file" accept="image/*" onChange={(e) => setCover(e.target.files[0])} />
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            <span>Published</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="ml-auto px-4 py-2 bg-sky-600 text-white rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

// src/pages/blogs/edit.jsx

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase, uploadFile } from "../../lib/supabase";
import slugify from "../../utils/slugify";

export default function BlogsEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(false);
  const [cover, setCover] = useState(null);

  useEffect(() => {
    fetchBlog();
    // eslint-disable-next-line
  }, [id]);

  // ✅ Fetch existing blog
  async function fetchBlog() {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    setBlog(data);
  }

  // ✅ Update blog
  async function handleSave(e) {
    e.preventDefault();
    setLoading(true);

    try {
      let coverURL = blog.coverimage ?? null;

      // ✅ Upload new image if chosen
      if (cover) {
        coverURL = await uploadFile({
          file: cover,
          path: "blogs",
        });
      }

      const { error } = await supabase
        .from("blogs")
        .update({
          title: blog.title,
          slug: slugify(blog.title),
          category: blog.category,
          content: blog.content,
          published: blog.published,
          coverimage: coverURL, // ✅ CORRECT FIELD
        })
        .eq("id", id);

      if (error) throw error;

      navigate("/blogs");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to update blog");
    } finally {
      setLoading(false);
    }
  }

  // ✅ Delete blog
  async function handleDelete() {
    if (!confirm("Delete this blog?")) return;

    const { error } = await supabase
      .from("blogs")
      .delete()
      .eq("id", id);

    if (error) return alert(error.message);

    navigate("/blogs");
  }

  if (!blog) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Edit Blog</h2>

      <form
        onSubmit={handleSave}
        className="space-y-4 bg-white p-6 rounded shadow"
      >
        {/* ✅ Title */}
        <div>
          <label className="block text-sm">Title</label>
          <input
            value={blog.title}
            onChange={(e) =>
              setBlog({ ...blog, title: e.target.value })
            }
            className="mt-1 block w-full p-2 border rounded"
            required
          />
        </div>

        {/* ✅ Category */}
        <div>
          <label className="block text-sm">Category</label>
          <input
            value={blog.category}
            onChange={(e) =>
              setBlog({ ...blog, category: e.target.value })
            }
            className="mt-1 block w-full p-2 border rounded"
          />
        </div>

        {/* ✅ Content */}
        <div>
          <label className="block text-sm">Content</label>
          <textarea
            value={blog.content}
            onChange={(e) =>
              setBlog({ ...blog, content: e.target.value })
            }
            rows={8}
            className="mt-1 block w-full p-2 border rounded"
          />
        </div>

        {/* ✅ Cover Image */}
        <div>
          <label className="block text-sm">Cover Image</label>

          {/* ✅ Existing Image Preview */}
          {blog.coverimage && (
            <img
              src={blog.coverimage}
              alt="cover"
              className="w-48 h-32 object-cover rounded mb-2"
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCover(e.target.files[0])}
          />
        </div>

        {/* ✅ Published & Buttons */}
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={blog.published}
              onChange={(e) =>
                setBlog({ ...blog, published: e.target.checked })
              }
            />
            <span>Published</span>
          </label>

          <div className="ml-auto flex gap-2">
            <button
              type="button"
              onClick={handleDelete}
              className="px-3 py-1 bg-red-600 text-white rounded"
            >
              Delete
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-sky-600 text-white rounded"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

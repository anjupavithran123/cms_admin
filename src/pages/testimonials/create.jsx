import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, uploadFile } from "../../lib/supabase";

export default function TestimonialsCreate() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      let imageURL = null;

      // ✅ Upload image if selected
      if (image) {
        imageURL = await uploadFile({
          file: image,
          path: "testimonials",
        });
      }

      const { error } = await supabase.from("testimonials").insert([
        {
          name,
          position,
          message,
          rating,
          image: imageURL, // ✅ MUST MATCH DB COLUMN NAME
        },
      ]);

      if (error) throw error;

      navigate("/testimonials");
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to create testimonial");
    } finally {
      setLoading(false);
    }
  }

  // ✅ Handle image select + preview
  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file)); // ✅ INSTANT PREVIEW
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Create Testimonial</h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white p-6 rounded shadow"
      >
        <input
          required
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <input
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 border rounded"
          rows={5}
        />

        <div>
          <label>Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="ml-2 p-1 border rounded"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ IMAGE UPLOAD + PREVIEW */}
        <div>
          <label className="block mb-1 font-medium">Image</label>

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="w-32 h-32 object-cover rounded mb-2"
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <div className="flex justify-end">
          <button
            disabled={loading}
            className="px-4 py-2 bg-sky-600 text-white rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

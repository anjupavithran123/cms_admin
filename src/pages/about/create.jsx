import React, { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function CreateAbout() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    content: "",
    phone: "",
    resume: null,
    photo: null,
  });
  const [loading, setLoading] = useState(false);

  // -------------------------
  // Upload file helper
  // -------------------------
  const uploadFile = async (file, folder) => {
    if (!file) return null;

    try {
      const fileName = `${Date.now()}_${file.name}`;
      const { data, error } = await supabase.storage.from(folder).upload(fileName, file);

      if (error) {
        console.error(`Upload Error (${folder}):`, error.message);
        return null;
      }

      // Correct way to get public URL
      const { data: urlData, error: urlError } = supabase
        .storage
        .from(folder)
        .getPublicUrl(fileName);

      if (urlError) {
        console.error("URL Error:", urlError.message);
        return null;
      }

      return urlData.publicUrl; // <-- store this in Supabase
    } catch (err) {
      console.error("Unexpected Upload Error:", err);
      return null;
    }
  };

  // -------------------------
  // Save About entry
  // -------------------------
  const handleSave = async () => {
    if (!form.name || !form.content) {
      return alert("Name and Content are required!");
    }

    setLoading(true);

    const resumeUrl = form.resume ? await uploadFile(form.resume, "resumes") : null;
    const photoUrl = form.photo ? await uploadFile(form.photo, "photos") : null;

    const { error } = await supabase.from("about").insert([
      {
        name: form.name,
        content: form.content,
        phone: form.phone,
        resume: resumeUrl,
        photo: photoUrl,
      },
    ]);

    setLoading(false);

    if (error) {
      console.error("Insert Error:", error.message);
      return alert("Failed to save About entry.");
    }

    alert("About entry saved successfully!");
    navigate("/about");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create About</h1>

      <div className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded w-full"
        />

        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="border p-2 rounded w-full"
        />

        <input
          type="text"
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border p-2 rounded w-full"
        />

        <div>
          <label className="block mb-1">Resume:</label>
          <input
            type="file"
            onChange={(e) => setForm({ ...form, resume: e.target.files[0] })}
          />
        </div>

        <div>
          <label className="block mb-1">Photo:</label>
          <input
            type="file"
            onChange={(e) => setForm({ ...form, photo: e.target.files[0] })}
          />
        </div>

        <button
          onClick={handleSave}
          className={`w-full mt-4 py-2 px-4 rounded text-white ${loading ? "bg-gray-500" : "bg-blue-600"}`}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}

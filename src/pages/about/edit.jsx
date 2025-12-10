import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate, useParams } from "react-router-dom";

export default function EditAbout() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    content: "",
    phone: "",
    resume: null,
    photo: null,
    resumeUrl: "", // existing file URL
    photoUrl: "",
  });

  const fetchAbout = async () => {
    const { data, error } = await supabase.from("about").select("*").eq("id", id).single();
    if (error) return console.error(error);

    setForm({
      name: data.name,
      content: data.content,
      phone: data.phone,
      resume: null,
      photo: null,
      resumeUrl: data.resume || "",
      photoUrl: data.photo || "",
    });
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const uploadFile = async (file, folder) => {
    if (!file) return null;

    const fileName = `${Date.now()}_${file.name}`;
    const { data, error } = await supabase.storage.from(folder).upload(fileName, file);

    if (error) {
      console.error(`Upload Error (${folder}):`, error.message);
      return null;
    }

    const { data: urlData, error: urlError } = supabase.storage.from(folder).getPublicUrl(fileName);
    if (urlError) {
      console.error(`URL Error (${folder}):`, urlError.message);
      return null;
    }

    return urlData.publicUrl;
  };

  const handleUpdate = async () => {
    const updateData = {
      name: form.name,
      content: form.content,
      phone: form.phone,
    };

    // Only upload if new file selected
    if (form.resume) {
      const resumeUrl = await uploadFile(form.resume, "resumes");
      if (resumeUrl) updateData.resume = resumeUrl;
    }
    if (form.photo) {
      const photoUrl = await uploadFile(form.photo, "photos");
      if (photoUrl) updateData.photo = photoUrl;
    }

    const { error } = await supabase.from("about").update(updateData).eq("id", id);
    if (error) return console.error(error);

    navigate("/about");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit About</h1>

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
          <label>Resume:</label>
          {form.resumeUrl && (
            <p className="text-blue-600 underline">
              <a href={form.resumeUrl} target="_blank" rel="noopener noreferrer">
                Existing Resume
              </a>
            </p>
          )}
          <input
            type="file"
            onChange={(e) => setForm({ ...form, resume: e.target.files[0] })}
          />
        </div>

        <div>
          <label>Photo:</label>
          {form.photoUrl && (
            <img
              src={form.photoUrl}
              alt="Current"
              className="w-24 h-24 rounded-full mb-2"
            />
          )}
          <input
            type="file"
            onChange={(e) => setForm({ ...form, photo: e.target.files[0] })}
          />
        </div>

        <button
          onClick={handleUpdate}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update
        </button>
      </div>
    </div>
  );
}

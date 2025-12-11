// contact/edit.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function ContactEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ phone: "", email: "", place: "" });

  useEffect(() => {
    fetchContact();
  }, []);

  async function fetchContact() {
    const { data, error } = await supabase
      .from("contacts")
      .select("*")
      .eq("id", id)
      .single();

    if (!error && data) setForm(data);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("contacts")
      .update({
        phone: form.phone,
        email: form.email,
        place: form.place,
      })
      .eq("id", id);

    if (!error) navigate("/contacts");
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Edit Contact</h2>
        <Link
          to="/contacts"
          className="bg-gray-600 text-white px-4 py-2 rounded"
        >
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="phone"
          value={form.phone}
          placeholder="Phone"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          name="email"
          value={form.email}
          placeholder="Email"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          name="place"
          value={form.place}
          placeholder="Place"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
          Update
        </button>
      </form>
    </div>
  );
}

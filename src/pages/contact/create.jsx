// contact/create.jsx
import React, { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate, Link } from "react-router-dom";

export default function ContactCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    phone: "",
    email: "",
    place: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { error } = await supabase.from("contacts").insert([form]);

    if (!error) {
      navigate("/contacts"); // redirect after success
    } else {
      console.error("Insert error:", error);
      alert("Failed to create contact");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Create Contact</h2>

        <Link to="/contact" className="bg-gray-600 text-white px-4 py-2 rounded">
          Back
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="phone"
          placeholder="Phone"
          className="border p-2 w-full"
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          className="border p-2 w-full"
          onChange={handleChange}
        />
        <input
          name="place"
          placeholder="Place"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Create
        </button>
      </form>
    </div>
  );
}

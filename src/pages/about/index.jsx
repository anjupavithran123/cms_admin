import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function AboutList() {
  const [about, setAbout] = useState([]);

  const fetchAbout = async () => {
    const { data, error } = await supabase.from("about").select("*");
    if (error) console.error(error);
    else setAbout(data);
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await supabase.from("about").delete().eq("id", id);
    fetchAbout();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">About</h1>
        <Link
          to="/about/create"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add About
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Content</th>
              <th className="p-3 border">Phone</th>
              <th className="p-3 border">Resume</th>
              <th className="p-3 border">Photo</th>
              <th className="p-3 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {about.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="p-3 border">{item.name}</td>

                <td className="p-3 border max-w-xs truncate">{item.content}</td>

                <td className="p-3 border">{item.phone}</td>

                <td className="p-3 border">
                  {item.resume ? (
                    <a
                      href={item.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      View Resume
                    </a>
                  ) : (
                    "-"
                  )}
                </td>

                <td className="p-3 border">
                  {item.photo ? (
                    <img
                      src={item.photo}
                      alt="photo"
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  ) : (
                    "-"
                  )}
                </td>

                <td className="p-3 border text-center">
                  <div className="flex justify-center gap-4 text-xl">
                    <Link
                      to={`/about/edit/${item.id}`}
                      className="text-yellow-600 hover:text-yellow-800"
                      title="Edit"
                    >
                      <FaEdit />
                    </Link>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

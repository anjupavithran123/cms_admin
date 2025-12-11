import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { Pencil, Trash } from "lucide-react";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchContacts();
  }, []);

  async function fetchContacts() {
    const { data, error } = await supabase.from("contacts").select("*");
    if (!error) setContacts(data);
  }

  // DELETE FUNCTION
  async function deleteContact(id) {
    const yes = confirm("Are you sure you want to delete this contact?");
    if (!yes) return;

    const { error } = await supabase.from("contacts").delete().eq("id", id);

    if (!error) {
      fetchContacts(); // refresh list
    }
  }

  return (
    <div className="p-6 max-w-xl mx-auto">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Contact</h1>

        <Link
          to="/contact/create"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + New
        </Link>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Phone</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Place</th>
            <th className="border p-2 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((c) => (
            <tr key={c.id}>
              <td className="border p-2">{c.phone}</td>
              <td className="border p-2">{c.email}</td>
              <td className="border p-2">{c.place}</td>

              <td className="border p-2 flex justify-center gap-4">

                {/* EDIT ICON */}
                <button
                  onClick={() => navigate(`/contact/edit/${c.id}`)}
                  className="text-blue-600 hover:text-blue-800"
                  title="Edit"
                >
                  <Pencil size={18} />
                </button>

                {/* DELETE ICON */}
                <button
                  onClick={() => deleteContact(c.id)}
                  className="text-red-600 hover:text-red-800"
                  title="Delete"
                >
                  <Trash size={18} />
                </button>

              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

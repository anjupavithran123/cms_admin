import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import CRUDTable from "../../components/CRUDTable";

export default function ExperienceIndex() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const { data, error } = await supabase
      .from("experience")
      .select("*")
      .order("startDate", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setRows(data || []);
  }

  async function handleDelete(row) {
    if (!confirm("Delete experience?")) return;

    const { error } = await supabase
      .from("experience")
      .delete()
      .eq("id", row.id);

    if (error) {
      alert(error.message);
      return;
    }

    setRows((s) => s.filter((x) => x.id !== row.id));
  }

  // ✅ FULL COLUMN SET WITH DATES + DESCRIPTION
  const columns = [
    { key: "role", label: "Role" },
    { key: "company", label: "Company" },
    { key: "location", label: "Location" },

    {
      key: "startDate",
      label: "Start Date",
      render: (row) =>
        row.startDate
          ? new Date(row.startDate).toLocaleDateString()
          : "—",
    },

    {
      key: "endDate",
      label: "End Date",
      render: (row) =>
        row.endDate
          ? new Date(row.endDate).toLocaleDateString()
          : "Present",
    },

    {
      key: "description",
      label: "Description",
      render: (row) => (
        <p className="max-w-xs truncate">
          {row.description || "—"}
        </p>
      ),
    },
  ];

  return (
    <div>
      <header className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-semibold">Experience</h2>

        <Link
          to="/experience/create"
          className="px-4 py-2 bg-sky-600 text-white rounded"
        >
          New
        </Link>
      </header>

      <CRUDTable
        columns={columns}
        data={rows}
        onDelete={handleDelete}
        basePath="/experience/edit"
      />
    </div>
  );
}

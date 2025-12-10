import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useNavigate } from "react-router-dom";

export default function SkillCreate() {
  const [skillInput, setSkillInput] = useState("");
  const [proficiency, setProficiency] = useState("Beginner");
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Add skill + proficiency
  const handleAddSkill = () => {
    const name = skillInput.trim();
    if (!name) return;

    if (skills.some((s) => s.name === name)) {
      return alert("Skill already added!");
    }

    setSkills([...skills, { name, proficiency }]);
    setSkillInput("");
    setProficiency("Beginner");
  };

  // Remove skill
  const handleRemoveSkill = (name) => {
    setSkills(skills.filter((s) => s.name !== name));
  };

  // Save to Supabase
  const handleSave = async () => {
    if (skills.length === 0) return alert("Add at least one skill");

    setLoading(true);
    const { error } = await supabase.from("skills").insert(skills);
    setLoading(false);

    if (error) {
      alert("Failed to save skills: " + error.message);
    } else {
      alert("Skills saved successfully!");
      navigate("/skills");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Skills</h1>

      {/* INPUTS */}
      <div className="flex flex-col gap-3 mb-4">
        <input
          type="text"
          placeholder="Enter skill name"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <select
          value={proficiency}
          onChange={(e) => setProficiency(e.target.value)}
          className="border p-2 rounded"
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Expert</option>
        </select>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded"
          onClick={handleAddSkill}
        >
          Add
        </button>
      </div>

      {/* ADDED SKILLS LIST */}
      {skills.length > 0 && (
        <ul className="mb-4 space-y-2">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="flex justify-between items-center border p-2 rounded"
            >
              <span>
                {skill.name} — 
                <span className="text-blue-600"> {skill.proficiency}</span>
              </span>

              <button
                className="text-red-600 font-bold"
                onClick={() => handleRemoveSkill(skill.name)}
              >
                X
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        className={`w-full py-2 px-4 rounded text-white ${
          loading ? "bg-gray-500" : "bg-blue-600"
        }`}
        onClick={handleSave}
        disabled={loading}
      >
        {loading ? "Saving..." : "Save All Skills"}
      </button>
    </div>
  );
}

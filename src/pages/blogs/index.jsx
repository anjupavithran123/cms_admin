import React, { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { Link } from "react-router-dom";

export default function BlogsIndex() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("blogs").select("*").order("createdat", { ascending: false });
    if (error) {
      console.error(error);
      setBlogs([]);
    } else {
      setBlogs(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Blogs</h1>
        <Link to="/blogs/create" className="bg-blue-600 text-white px-4 py-2 rounded">
          + Add New
        </Link>
      </div>

      {loading ? (
        <p>Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <p>No blogs yet.</p>
      ) : (
        <ul className="space-y-4">
          {blogs.map((blog) => (
           <li
           key={blog.id}
           className="border p-4 rounded flex flex-col md:flex-row md:justify-between gap-4"
         >
           <div className="flex-1">
             {blog.coverimage && (
               <img
                 src={blog.coverimage}
                 alt={blog.title}
                 className="w-full md:w-64 h-40 object-cover rounded mb-2"
               />
             )}
         
             <h2 className="font-semibold text-lg">{blog.title}</h2>
         
             <p className="text-sm text-gray-500 mb-2">
               Category: {blog.category}
             </p>
         
             {/* ✅ BLOG CONTENT NOW SHOWN */}
             <p className="text-gray-700 line-clamp-3">
               {blog.content}
             </p>
           </div>
         
           <div className="flex gap-2 md:flex-col md:justify-center">
             <Link
               to={`/blogs/edit/${blog.id}`}
               className="bg-yellow-500 text-white px-3 py-1 rounded"
             >
               Edit
             </Link>
           </div>
         </li>
         
          ))}
        </ul>
      )}
    </div>
  );
}

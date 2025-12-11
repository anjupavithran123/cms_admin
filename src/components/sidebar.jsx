import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-5 fixed">
      <h2 className="text-2xl font-bold mb-8">CMS</h2>

      <nav className="space-y-4">
        {/* Default Pages */}
        <Link to="/" className="block hover:text-gray-300">Dashboard</Link>
        <Link to="/about" className="block hover:text-gray-300">About</Link>
        <Link to="/skills" className="block hover:text-gray-300">Skills</Link>
        <Link to="/projects" className="block hover:text-gray-300">Projects</Link>
        <Link to="/blogs" className="block hover:text-gray-300">Blogs</Link>
        <Link to="/testimonials" className="block hover:text-gray-300">Testimonials</Link>
        <Link to="/experience" className="block hover:text-gray-300">Experience</Link>
        <Link to="/services" className="block hover:text-gray-300">Services</Link>
        <Link to="/contacts" className="block hover:text-gray-300">Contact</Link>

      </nav>
    </div>
  );
}

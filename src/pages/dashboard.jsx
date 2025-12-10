export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">

        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Welcome to the CMS Dashboard
        </h1>

        <p className="text-gray-600 mt-2 text-lg">
          Manage your content easily.
        </p>

        {/* Decorative Divider */}
        <div className="mt-6 h-1 w-24 bg-indigo-600 rounded-full"></div>

        {/* Info Section */}
        <div className="mt-8 bg-indigo-50 border border-indigo-200 p-6 rounded-xl">
          <p className="text-indigo-700 font-medium">
            Use the sidebar to navigate and manage your website content, including About, Skills, Projects, and Testimonials.
          </p>
        </div>
      </div>
    </div>
  );
}

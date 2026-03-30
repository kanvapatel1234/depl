import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";




function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">

      {/* Navbar */}
      <nav className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">MyApp</h1>
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">
          Login
        </button>
      </nav>

      {/* Hero */}
      <section className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          Build Faster with Tailwind 🚀
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          This is a demo UI to test Tailwind CSS. It includes grid, cards,
          hover effects, and responsive layout.
        </p>
      </section>

      {/* Cards */}
      <section className="grid md:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Performance</h3>
          <p className="text-gray-400">
            Tailwind helps you build fast and optimize styles easily.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Flexibility</h3>
          <p className="text-gray-400">
            Fully customizable design system using utility classes.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-gray-900 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Modern UI</h3>
          <p className="text-gray-400">
            Create sleek and modern interfaces without writing CSS.
          </p>
        </div>

      </section>

      {/* Button Section */}
      <div className="flex justify-center mt-12">
        <button className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-full text-lg font-semibold transition">
          Get Started
        </button>
      </div>

    </div>
  );
}

export default App;
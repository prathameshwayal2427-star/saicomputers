import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#06142b] text-white font-sans overflow-hidden">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071c3d] via-[#0a2b5e] to-[#04101f] text-white py-20 px-6">
        {/* GLOW EFFECTS */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-700/20 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT CONTENT */}
            <div>
              {/* MKCL LOGO - Using a placeholder as the actual image path isn't provided in the context */}
              <div className="mb-6">
                <img
                  src="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=1200&auto=format&fit=crop"
                  alt="MKCL Logo"
                  className="w-28 md:w-36 bg-white p-2 rounded-2xl shadow-2xl"
                />
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]">
                Sai Computers
              </h1>
              <p className="text-cyan-300 text-xl md:text-2xl font-bold mb-4">
                3 Centre Code : 27210365
              </p>
              <p className="text-2xl md:text-3xl font-semibold mb-6 text-gray-100">
                Learn Today, Lead Tomorrow
              </p>
              <p className="text-base md:text-lg leading-relaxed text-gray-200 max-w-2xl">
                Your trusted institute for computer education, coding skills, MS-CIT, government certified courses, and professional career development with practical learning and expert guidance.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-8 py-3 rounded-full shadow-[0_0_25px_rgba(34,211,238,0.6)] transition duration-300">
                  Admission Open
                </button>
                <button className="border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black font-semibold px-8 py-3 rounded-full transition duration-300">
                  Offline Classes Only
                </button>
              </div>
            </div>
            {/* RIGHT IMAGE */}
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
                alt="Sai Computers Setup"
                className="w-full max-w-2xl rounded-3xl shadow-2xl object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}
      <section className="py-20 px-6 bg-[#08182f]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">
              About Us
            </h2>
            <div className="w-28 h-1 bg-cyan-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* CONTENT */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-10 hover:scale-105 transition duration-500">
              <p className="text-lg leading-relaxed text-gray-200">
                Sai Computers is a professional computer training institute dedicated to providing high-quality education in computer basics, advanced IT skills, coding, government-certified courses, and career-focused training.
              </p>
              <p className="text-lg leading-relaxed text-gray-200 mt-6">
                Our mission is to make every student digitally strong, technologically skilled, and career-ready through practical learning and expert guidance.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-cyan-400 text-2xl">✔</span>
                  <p className="font-medium text-white">Government Certified Courses</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-cyan-400 text-2xl">✔</span>
                  <p className="font-medium text-white">100% Practical Training</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-cyan-400 text-2xl">✔</span>
                  <p className="font-medium text-white">Expert Faculty Guidance</p>
                </div>
              </div>
            </div>
            {/* IMAGE */}
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
                alt="Sai Computers Classroom"
                className="rounded-3xl shadow-2xl w-full max-w-2xl object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= COURSES SECTION ================= */}
      <section className="bg-gradient-to-b from-[#091b35] to-[#06142b] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">
              Our Courses
            </h2>
            <div className="w-28 h-1 bg-cyan-400 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* BASIC COURSE */}
            <div className="bg-white/10 backdrop-blur-xl border border-cyan-400/20 rounded-3xl shadow-[0_0_30px_rgba(0,255,255,0.15)] p-8 hover:-translate-y-3 hover:shadow-cyan-500/30 transition duration-500">
              <div className="w-20 h-20 rounded-full bg-cyan-400/20 flex items-center justify-center text-4xl mx-auto mb-6">
                💻
              </div>
              <h3 className="text-2xl
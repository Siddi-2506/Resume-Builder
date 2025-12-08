import { motion } from "framer-motion";

function About() {
  const values = [
    { icon: "🎯", title: "Our Mission", desc: "To make professional resume building accessible and effortless for everyone." },
    { icon: "💡", title: "Innovation", desc: "Constantly improving our tools with the latest design and technology trends." },
    { icon: "🤝", title: "User-Centric", desc: "Your success is our priority. We listen, improve, and deliver." },
    { icon: "🚀", title: "Excellence", desc: "Delivering high-quality, ATS-friendly resumes that get noticed." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl sm:text-6xl font-extrabold text-slate-900 mb-6">
            About <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">EliteResume</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to empower professionals worldwide with tools to create stunning, ATS-friendly resumes that open doors.
          </p>
        </motion.div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-10 shadow-xl mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-4">
            EliteResume was born from a simple observation: creating a professional resume shouldn't be complicated or expensive. 
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            We noticed talented individuals struggling with formatting, ATS compatibility, and lack of design options. 
            That's why we built EliteResume — a platform that combines simplicity with professional design, 
            ensuring your resume gets past the bots and impresses hiring managers.
          </p>
        </motion.div>

        {/* Values Section */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center text-gray-800 mb-12"
        >
          Our Core Values
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-emerald-200"
            >
              <div className="text-4xl mb-4">{value.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{value.title}</h3>
              <p className="text-gray-600 text-sm">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-12 text-white mb-20"
        >
          <h2 className="text-3xl font-bold mb-12 text-center">By The Numbers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-extrabold mb-2">10K+</div>
              <p className="text-lg opacity-90">Resumes Created</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-extrabold mb-2">5</div>
              <p className="text-lg opacity-90">Premium Templates</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-extrabold mb-2">100%</div>
              <p className="text-lg opacity-90">ATS-Optimized</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default About;

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Gallery() {
  const templates = [
    {
      id: 1,
      name: "Modern",
      desc: "Clean, contemporary design with bold typography",
      icon: "🎨",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 2,
      name: "Professional",
      desc: "Traditional corporate style with elegant layout",
      icon: "💼",
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: 3,
      name: "Creative",
      desc: "Unique design for creative professionals",
      icon: "✨",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 4,
      name: "Minimal",
      desc: "Simple and focused on content",
      icon: "📄",
      color: "from-gray-600 to-slate-700",
    },
    {
      id: 5,
      name: "Elegant",
      desc: "Sophisticated design with subtle details",
      icon: "🎭",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  const samples = [
    {
      role: "Software Engineer",
      company: "Tech Corp",
      template: "Modern",
      preview: "Experienced developer with 5+ years in full-stack development"
    },
    {
      role: "Marketing Manager",
      company: "Creative Agency",
      template: "Creative",
      preview: "Strategic marketer with proven track record in campaign management"
    },
    {
      role: "Business Analyst",
      company: "Finance Solutions",
      template: "Professional",
      preview: "Data-driven professional specializing in process optimization"
    },
    {
      role: "Product Designer",
      company: "Design Studio",
      template: "Elegant",
      preview: "UX/UI designer with expertise in digital product design"
    },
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
            Resume <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">Gallery</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of professionally designed resume templates and see what's possible with EliteResume.
          </p>
        </motion.div>

        {/* Templates Section */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center text-gray-800 mb-12"
        >
          Available Templates
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${template.color} rounded-2xl p-8 h-40 flex flex-col items-center justify-center text-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2`}>
                <div className="text-5xl mb-4">{template.icon}</div>
                <h3 className="text-xl font-bold text-center mb-2">{template.name}</h3>
              </div>
              <p className="text-gray-600 text-sm text-center mt-4">{template.desc}</p>
              <Link
                to="/editor"
                className="block mt-4 text-center text-emerald-600 hover:text-emerald-700 font-semibold text-sm transition-colors"
              >
                Use Template →
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Sample Resumes Section */}
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center text-gray-800 mb-12"
        >
          Sample Resumes
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-20">
          {samples.map((sample, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-emerald-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{sample.role}</h3>
                  <p className="text-gray-600">{sample.company}</p>
                </div>
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {sample.template}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{sample.preview}</p>
              <Link
                to="/editor"
                className="inline-block text-emerald-600 hover:text-emerald-700 font-semibold text-sm transition-colors"
              >
                View Details →
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-12 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Resume?</h2>
          <p className="text-lg opacity-90 mb-8">
            Choose any template and customize it to showcase your unique skills and experience.
          </p>
          <Link
            to="/editor"
            className="inline-block bg-white text-teal-600 hover:bg-gray-100 font-semibold px-10 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            Start Creating Now 🚀
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default Gallery;

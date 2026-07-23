import { motion } from "framer-motion";
import { FaBrain, FaFilePdf } from "react-icons/fa";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
      <div className="max-w-7xl mx-auto px-8 py-24 flex flex-col lg:flex-row items-center justify-between">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:w-1/2"
        >
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
            Generate Smart
            <br />
            AI Study Notes
          </h1>

          <p className="mt-6 text-xl text-blue-100">
            Upload PDFs, DOCX, or Paste Text and instantly generate
            summaries, flashcards, quizzes, and study notes using AI.
          </p>

          <div className="flex gap-4 mt-10">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition">
              Upload PDF
            </button>

            <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-600 transition">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="lg:w-1/2 flex justify-center mt-16 lg:mt-0"
        >
          <div className="bg-white text-blue-600 rounded-3xl p-12 shadow-2xl">
            <FaBrain className="text-8xl mx-auto mb-6" />
            <FaFilePdf className="text-6xl mx-auto" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
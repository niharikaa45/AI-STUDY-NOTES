import { FaFilePdf, FaBrain, FaQuestionCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const features = [
  {
    icon: <FaFilePdf size={45} />,
    title: "Upload Documents",
    description:
      "Upload PDFs and DOCX files for instant AI-powered processing.",
  },
  {
    icon: <FaBrain size={45} />,
    title: "Smart AI Notes",
    description:
      "Generate clean, structured study notes in seconds using Gemini AI.",
  },
  {
    icon: <FaQuestionCircle size={45} />,
    title: "Flashcards & Quiz",
    description:
      "Automatically create revision flashcards and practice quizzes.",
  },
];

function Features() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-14">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <div className="text-blue-600 flex justify-center mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
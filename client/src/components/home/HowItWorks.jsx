import { motion } from "framer-motion";
import { FaUpload, FaRobot, FaDownload } from "react-icons/fa";

const steps = [
  {
    icon: <FaUpload size={40} />,
    title: "Upload Your File",
    description: "Upload a PDF, DOCX, or paste your notes."
  },
  {
    icon: <FaRobot size={40} />,
    title: "AI Generates Notes",
    description: "Gemini AI creates summaries, flashcards, and quizzes."
  },
  {
    icon: <FaDownload size={40} />,
    title: "Download & Study",
    description: "Save your notes as PDF and revise anytime."
  }
];

function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-16">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {steps.map((step, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <div className="text-blue-600 flex justify-center mb-6">
                {step.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {step.title}
              </h3>

              <p className="text-gray-600">
                {step.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
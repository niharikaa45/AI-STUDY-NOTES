import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Computer Science Student",
    review:
      "This app helped me prepare for exams in half the time. The AI summaries are incredibly useful.",
  },
  {
    name: "Priya Reddy",
    role: "Engineering Student",
    review:
      "The flashcards and quizzes made revision much easier. The interface is clean and easy to use.",
  },
  {
    name: "Rahul Verma",
    role: "University Student",
    review:
      "Uploading my notes and getting organized summaries saved me hours of study time.",
  },
];

function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-bold text-center mb-16">
          What Students Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-gray-100 rounded-2xl p-8 shadow-lg"
            >
              <p className="text-gray-600 italic mb-6">
                "{item.review}"
              </p>

              <h3 className="font-bold text-xl">
                {item.name}
              </h3>

              <p className="text-blue-600">
                {item.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
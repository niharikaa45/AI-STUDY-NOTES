import { motion } from "framer-motion";

const stats = [
  {
    number: "10K+",
    title: "Students"
  },
  {
    number: "100K+",
    title: "Notes Generated"
  },
  {
    number: "99%",
    title: "Accuracy"
  }
];

function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-16">
          Trusted by Thousands
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {stats.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-blue-600 text-white rounded-3xl p-10 shadow-xl text-center"
            >

              <h1 className="text-6xl font-bold">
                {item.number}
              </h1>

              <p className="mt-4 text-xl">
                {item.title}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;
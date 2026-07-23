import { FaStickyNote, FaBrain, FaQuestionCircle } from "react-icons/fa";

const cards = [
  {
    title: "Total Notes",
    value: "18",
    icon: <FaStickyNote />,
    color: "bg-blue-600",
  },
  {
    title: "Flashcards",
    value: "62",
    icon: <FaBrain />,
    color: "bg-green-600",
  },
  {
    title: "Quizzes",
    value: "14",
    icon: <FaQuestionCircle />,
    color: "bg-purple-600",
  },
];

function DashboardCards() {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.color} text-white rounded-2xl shadow-lg p-6`}
        >
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg">{card.title}</h3>
              <p className="text-4xl font-bold mt-2">{card.value}</p>
            </div>

            <div className="text-4xl">
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;
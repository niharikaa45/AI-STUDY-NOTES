const notes = [
  "Operating Systems",
  "Machine Learning",
  "Database Management Systems",
  "Computer Networks",
];

function RecentNotes() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h3 className="text-2xl font-bold mb-6">
        Recent Notes
      </h3>

      <ul className="space-y-4">
        {notes.map((note) => (
          <li
            key={note}
            className="border-b pb-3 hover:text-blue-600 cursor-pointer"
          >
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecentNotes;
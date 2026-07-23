const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            AI Study Notes Generator. Built for students, powered by AI.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
            <span>Gemini & Groq AI</span>
            <span>•</span>
            <span>MERN Stack</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

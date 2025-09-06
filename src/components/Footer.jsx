import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white relative z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm sm:text-base">
          © {new Date().getFullYear()} Ujjawal Singh
        </p>

        <div className="flex gap-4 items-center justify-center flex-wrap">
          <a
            href="https://github.com/the-ujjawal-singh"   
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-gray-400 transition-colors"
          >
            <FaGithub className="w-6 h-6" />
          </a>

          <a
            href="https://www.linkedin.com/in/theujjawal-singh/"  
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-blue-400 transition-colors"
          >
            <FaLinkedin className="w-6 h-6" />
          </a>
        </div>
      </div>
    </footer>
  );
}

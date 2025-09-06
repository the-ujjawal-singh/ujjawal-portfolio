// src/components/SocialLinks.jsx
const SocialLinks = () => {
  return (
    <div className="flex space-x-4">
      <a href="https://github.com/the-ujjawal-singh" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-github text-xl hover:text-gray-700"></i>
      </a>
      <a href="https://www.linkedin.com/in/theujjawal-singh/" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-linkedin text-xl hover:text-blue-700"></i>
      </a>
      {/* <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer">
        <i className="fab fa-twitter text-xl hover:text-blue-500"></i>
      </a> */}
    </div>
  );
};

export default SocialLinks;

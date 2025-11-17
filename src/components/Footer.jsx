import { motion } from "framer-motion";

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="bg-gray-950 dark:bg-black text-gray-300 py-14 mt-20 border-t border-gray-800"
    >
      <div className="max-w-4xl mx-auto text-center px-6">

        {/* Title */}
        <h2 className="text-3xl font-bold mb-4">Bharath</h2>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
          I am a passionate developer who builds modern, aesthetic and functional
          web applications using React, Tailwind CSS & JavaScript.  
          Follow me on social media and stay connected!
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-5 mb-10">
          
          {/* Facebook */}
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
          >
            <svg fill="white" className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22,12A10,10 0 1,0 12,22A10,10 0 0,0 22,12M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M11,17H13V12H15L15.5,10H13V9C13,8.45 13.45,8 14,8H15.5V6H14C12.62,6 11.5,7.12 11.5,8.5V10H10V12H11V17Z" />
            </svg>
          </a>

          {/* Twitter / X */}
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
          >
            <svg fill="white" className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.46 6c-.77.35-1.5.59-2.24.69.81-.48 1.46-1.26 1.76-2.18-.78.46-1.62.79-2.49.97A4.15 4.15 0 0 0 16.11 4c-2.27 0-4.1 1.88-4.1 4.22 0 .33.04.65.11.96C8 9.06 5.13 7.38 3.14 4.8c-.36.65-.57 1.4-.57 2.2 0 1.49.72 2.81 1.82 3.58-.66-.02-1.28-.21-1.82-.5v.05c0 2.08 1.44 3.82 3.34 4.22-.35.11-.72.17-1.1.17-.27 0-.53-.03-.79-.08.53 1.72 2.08 2.97 3.9 3a8.34 8.34 0 0 1-5.3 1.9c-.34 0-.67-.02-1-.06A11.73 11.73 0 0 0 8.29 21c7.55 0 11.68-6.44 11.68-12.03 0-.18 0-.36-.01-.54A8.75 8.75 0 0 0 22.46 6z"/>
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
          >
            <svg fill="white" className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M7,2A5,5 0 0,0 2,7V17A5,5 0 0,0 7,22H17A5,5 0 0,0 22,17V7A5,5 0 0,0 17,2H7M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M17.5,6A1.5,1.5 0 0,1 19,7.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 16,7.5A1.5,1.5 0 0,1 17.5,6Z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-indigo-600 transition"
          >
            <svg fill="white" className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.09 17V10.5H5V17H8.09M6.5 9.27A1.27 1.27 0 1 0 6.5 6.73A1.27 1.27 0 0 0 6.5 9.27M19 17V13.43C19 11.23 17.34 9.68 15.7 9.68C14.78 9.68 13.9 10.19 13.5 11H13.44V10.5H10.5V17H13.59V13.58C13.59 12.5 14.37 11.7 15.3 11.7C16.23 11.7 17 12.5 17 13.58V17H19Z" />
            </svg>
          </a>

        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          Copyright ©2025 <span className="text-indigo-400">Bharath</span>. All Rights Reserved.
        </p>
      </div>
    </motion.footer>
  );
}

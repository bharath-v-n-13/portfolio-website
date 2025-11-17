import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-black text-white pt-32"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div>
          <p className="text-gray-400 mb-2">HELLO, I'M</p>

          {/* Name */}
          <h1 className="text-5xl font-extrabold leading-tight">
            <span className="text-white">Bharath </span>
            <span className="text-pink-500">V N</span>
          </h1>

          {/* Typing Effect */}
          <h2 className="text-3xl font-bold mt-2 text-pink-500">
            <Typewriter
              options={{
                strings: [
                  "Software Engineer",
                  "Full-Stack Developer",
                  "Java Developer",
                  "Problem Solver"
                ],
                autoStart: true,
                loop: true
              }}
            />
          </h2>

          {/* Description */}
          <p className="mt-6 text-gray-400 leading-relaxed">
          Motivated backend developer with strong fundamentals in Java, Spring Boot, REST APIs, and MySQL. Experienced in building scalable backend systems, optimizing database queries, and developing secure, efficient APIs. Passionate about clean architecture, problem-solving, and backend engineering, with a strong willingness to learn advanced technologies in real-world environments.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <a
            href="/resume.pdf"
                download="Bharath_VN.pdf"
            className="px-7 py-3 bg-pink-600 hover:bg-pink-700 rounded-md font-semibold shadow"
            >
  Download Resume
</a>
            <a
              href="#contact"
              className="px-7 py-3 border border-pink-500 text-pink-500 hover:bg-pink-600 hover:text-white rounded-md font-semibold transition"
            >
              Contact Me
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-10">
            {/* LinkedIn */}
            <IconBox>
              <svg fill="#ff0066" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M19 3A2 2 0 0 1 21 5V19...Z" />
              </svg>
            </IconBox>

            {/* GitHub */}
            <IconBox>
              <svg fill="#ff0066" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12..." />
              </svg>
            </IconBox>

            {/* Instagram */}
            <IconBox>
              <svg fill="#ff0066" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M7,2A5,5 0 0,0 2,7..." />
              </svg>
            </IconBox>

            {/* LeetCode */}
            <IconBox>
              <svg fill="#ff0066" className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M13.4 2.1c-.4-.1-.8..." />
              </svg>
            </IconBox>
          </div>
        </div>

        {/* RIGHT SIDE – PROFILE IMAGE */}
        <div className="flex justify-center md:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative w-72 h-72 md:w-96 md:h-96"
          >
            <div className="absolute inset-0 rounded-full border-[6px] border-pink-600"></div>

            <img
              src="/myphoto.png"
              alt="Profile"
              className="rounded-full object-cover w-full h-full grayscale hover:grayscale-0 transition"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* Reusable Social Icon Box */
function IconBox({ children }) {
  return (
    <div className="w-10 h-10 flex items-center justify-center rounded-md bg-[#111] border border-gray-700 hover:border-pink-500 transition cursor-pointer">
      {children}
    </div>
  );
}

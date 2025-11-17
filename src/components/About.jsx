import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-6"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-lg leading-relaxed text-gray-700 dark:text-gray-300"
        >
          I am a passionate developer who loves building modern, aesthetic and 
          functional web applications. I specialize in React, Tailwind CSS, 
          animations, and UI design.
        </motion.p>
      </div>
    </section>
  );
}

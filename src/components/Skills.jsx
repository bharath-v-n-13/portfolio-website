import { motion } from "framer-motion";

export function Skills() {
  const skills = [
    "Java",
    "SpringBoot","Git & GitHub",
    "HTML5",
    "CSS",
    "React",
    "MySql",
    "MongoDB"
  ];

  return (
    <section id="skills" className="py-20 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-4 bg-white dark:bg-gray-800 text-center rounded-xl shadow hover:scale-105 transition"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

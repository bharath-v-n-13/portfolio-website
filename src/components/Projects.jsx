import { motion } from "framer-motion";
import { Shimmer } from "./ui/Shimmer";
import { projectData } from "../utils/projectData";

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projectData.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2 }}
              className="rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-800"
            >
              <Shimmer />
              <img src={p.img} alt="" className="w-full h-48 object-cover" />

              <div className="p-5">
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

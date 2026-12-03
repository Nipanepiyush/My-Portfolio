import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "NagpurVerse",
    tech: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    id: "02",
    title: "RailMitra",
    tech: ["AI", "ESP32", "IoT", "Python"],
  },
  {
    id: "03",
    title: "Personal Portfolio",
    tech: ["React", "Framer Motion", "Tailwind", "GSAP"],
  },
  {
    id: "04",
    title: "Pothole Detection System",
    tech: ["Python", "YOLO", "OpenCV", "Flask"],
  },
];

const Project = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden py-28"
      style={{

      }}
    >
      {/* Grid Background */}

      <div className="absolute inset-0 opacity-[0.05]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Top */}

        <div className="mb-20 grid gap-10 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >
           <h2 className="text-7xl font-semibold leading-none text-[#F5F1E8]">
              Featured
            </h2>

         <h2 className="mt-2 text-6xl italic font-light text-[#B7B1A5]">
              Projects
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .2, duration: .8 }}
            viewport={{ once: true }}
            className="flex items-start justify-end"
          >
            <p className="max-w-lg text-lg leading-8 text-[#B7B1A5] italic">
              A curated showcase of engineering projects spanning Artificial
              Intelligence, Full Stack Development, IoT Systems and Computer
              Vision. Every project focuses on solving real-world problems with
              modern technologies.
            </p>
          </motion.div>

        </div>

        {/* Project List */}

        <div>

          {projects.map((project) => (

            <motion.div
              key={project.id}
              whileHover={{
                backgroundColor: "rgba(255,255,255,.03)",
              }}
              transition={{
                duration: .3,
              }}
       className="group flex cursor-pointer items-center justify-between border-t border-white/10 py-12 transition-all duration-500 hover:bg-white/[0.02]"
            >

              {/* Left */}

              <div className="flex items-center gap-10">

                <span className="text-6xl font-light text-[#8F8A80] transition-all duration-500 group-hover:text-[#CBB98F]">
                  {project.id}
                </span>

                <h3 className="text-5xl font-light tracking-tight text-[#D5D2C0] transition-all duration-500 group-hover:translate-x-3 group-hover:text-[#F5F1E8]">
                  {project.title}
                </h3>

              </div>

              {/* Right */}

              <div className="flex items-center gap-12">

              <div className="flex flex-wrap items-center gap-8">
  {project.tech.map((item) => (
    <span
      key={item}
      className="text-sm font-medium uppercase tracking-[2px] text-[#d6c7a1] transition-colors duration-300 group-hover:text-white"
    >
     <span className="text-[#B7B1A5] transition-all duration-300 group-hover:text-[#F5F1E8]">
  → {item}
</span>
    </span>
  ))}
</div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 transition duration-300 group-hover:rotate-90 group-hover:border-[#CBB98F]/50">

             <Plus className="h-5 w-5 text-[#CBB98F] transition-all duration-300 group-hover:rotate-90 group-hover:scale-125" />

                </div>

              </div>

            </motion.div>

          ))}

          <div className="border-t border-white/10" />

        </div>

{/* Bottom Button */}

  <div className="mt-16 flex justify-end">

          <button className="group flex items-center gap-4 rounded-full border border-[#CBB98F]/20 bg-white/5 px-8 py-4 text-[#F5F1E8] backdrop-blur-xl transition-all duration-500 hover:border-[#CBB98F]/40 hover:bg-[#CBB98F]/10">

            <span className="tracking-wide">
              Explore All Projects
            </span>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#CBB98F]/10 transition-all duration-500 group-hover:translate-x-2 group-hover:bg-[#CBB98F]/20">

              <ArrowRight
                size={18}
                className="text-[#CBB98F]"
              />
    </div>
  </button>
</div>

      </div>
    </section>
  );
};

export default Project;
import { motion } from "framer-motion";

import VerticalGallery from "./VerticalGallery";
import ExperienceCard from "./ExperienceCard";

const Experience = () => {
  return (
<section
  id="achievements"
  className="relative overflow-hidden py-10"
>
   

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* Badge */}

       <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="mb-14"
>
  <div className="inline-flex items-center gap-3 rounded-full border border-[#CBB98F]/20 bg-white/5 px-5 py-2 backdrop-blur-xl">
    <span className="h-2.5 w-2.5 rounded-full bg-[#CBB98F] shadow-[0_0_10px_rgba(203,185,143,0.8)]" />

    <span className="h-7.5 pt-1 bg-gradient-to-r from-[#F5F1E8] via-[#D5D2C0] to-[#CBB98F] bg-clip-text text-sm font-semibold tracking-[4px] text-transparent">
      Experience & Achievements
    </span>
  </div>
</motion.div>

        {/* Main Layout */}

        <div className="grid items-center gap-20 lg:grid-cols-[0.95fr_1.05fr]">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .9 }}
            viewport={{ once: true }}
          >
            <VerticalGallery />
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .9 }}
            viewport={{ once: true }}
          >
            <ExperienceCard />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
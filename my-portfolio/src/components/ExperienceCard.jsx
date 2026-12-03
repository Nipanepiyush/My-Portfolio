import { motion } from "framer-motion";
import { experiences } from "../data/experienceData";

const cardVariant = {
  hidden: {
    opacity: 0,
    x: 60,
  },

  show: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.7,
    },
  }),
};

const ExperienceCard = () => {
  return (
    <div className="space-y-6">

      {experiences.map((item, index) => (

        <motion.div
          key={index}
          custom={index}
          variants={cardVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          whileHover={{
            scale: 1.02,
            y: -6,
          }}
          className="group rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-500 hover:border-[#CBB98F]/50 hover:bg-white/[0.07] hover:shadow-[0_20px_60px_rgba(203,185,143,0.12)]"
        >

          <div className="flex items-start gap-6">

            {/* Number */}

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#CBB98F]/20 bg-[#CBB98F]/10 transition-all duration-500 group-hover:bg-[#CBB98F]/20 group-hover:border-[#CBB98F]/40">

              <span className="bg-gradient-to-r from-[#F5F1E8] via-[#D5D2C0] to-[#CBB98F] bg-clip-text text-3xl font-bold text-transparent">
                {item.number}
              </span>

            </div>

            {/* Content */}

            <div className="flex-1">

              <h3 className="text-2xl font-semibold text-[#F5F1E8] transition-all duration-500 group-hover:text-[#CBB98F]">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-[#A7A39A]">
                {item.description}
              </p>

            </div>

          </div>

        </motion.div>

      ))}

    </div>
  );
};

export default ExperienceCard;
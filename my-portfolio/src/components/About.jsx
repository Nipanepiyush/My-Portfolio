"use client";

import { motion } from "motion/react";

const About = () => {
  return (
<section className="relative overflow-hidden pt-28 pb-10" id="about">
      {/* Background Glow */}
     
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 80 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="rounded-[40px] border border-white/10 bg-white/[0.03] px-14 py-20 backdrop-blur-xl"
        >
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-4xl text-center leading-[1.25]"
            style={{ fontSize: "48px" }}
          >
            <span className="text-white">I am </span>

           <span className="bg-gradient-to-r from-[#F5F1E8] via-[#D5D2C0] to-[#CBB98F] bg-clip-text text-transparent font-bold">
              Piyush Nipane
            </span>

            <span className="text-white">, an </span>

            <span
              className="italic text-gray-300"
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontWeight: 500,
                fontSize: "48px",
              }}
            >
              AR/VR & Java Full Stack Developer
            </span>

            <span className="text-white">
              . I build immersive experiences, AI-powered applications and
              full-stack solutions.
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mx-auto mt-10 max-w-2xl text-center text-[18px] leading-8 text-white/80"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 30%, rgba(255,255,255,0.6) 65%, rgba(255,255,255,0.15) 100%)",
              maskImage:
                "linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.9) 30%, rgba(255,255,255,0.6) 65%, rgba(255,255,255,0.15) 100%)",
            }}
          >
            Driven by real-world problem solving, I have mentored at SIH 2025
            and acted as a Hackathon Judge at IIIT Nagpur. Having won 10
            national hackathons, I thrive in fast-paced environments where code
            meets creativity.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

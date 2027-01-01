import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaArrowRight,
} from "react-icons/fa";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 70,
    filter: "blur(10px)",
  },

  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const Contact = () => {
  return (
    <section className="relative overflow-hidden text-white" id="contact">

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundSize: "70px 70px",
        }}
      />

      {/* Glow Right */}
      <motion.div
        animate={{
          x: [0, -60, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-1/3 h-[450px] w-[450px] rounded-full bg-neutral-500/10 blur-[180px]"
      />

      {/* Hero */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-8 py-10 lg:px-12">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center"
        >
          <h1
            className="
            text-[70px]
            md:text-[110px]
            lg:text-[130px]
            font-light
            italic
            tracking-tight
            text-[#F4F1EA]
            "
            style={{
              fontFamily:
                '"Cormorant Garamond","Playfair Display",serif',
            }}
          >
            Collaborate.
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-9 text-[#A7A39A]">
            I'm always open to meaningful conversations,
            innovative products, startup ideas,
            freelance work, internships and full-time
            opportunities.
            <br />
            Let's create something impactful together.
          </p>

          <div className="mt-10 flex justify-center">
          </div>

        </motion.div>

      </div>

      {/* Divider */}
      <div className="border-t border-[#CBB98F]/15" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-8 py-20 lg:px-12">

        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 xl:grid-cols-4">
          {/* ================= Navigation ================= */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="xl:border-r xl:border-[#CBB98F]/15 xl:pr-10"
          >
            <p className="mb-8 text-xs uppercase tracking-[4px] text-[#8F8A80]">
              Navigation
            </p>

            <div className="space-y-5">
              {[
                "About",
                "Projects",
                "Experience",
                "Skills",
                "Achievements",
              ].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="group flex items-center text-2xl text-[#D5D2C0] transition-all duration-300 hover:text-[#F5F1E8]"
                >
                  <span>{item}</span>

                  <FaArrowRight
                    size={14}
                    className="ml-3 -translate-x-3 text-[#CBB98F] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </motion.div>

          {/* ================= Socials ================= */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="xl:border-r xl:border-[#CBB98F]/15 xl:px-10"
          >
            <p className="mb-8 text-xs uppercase tracking-[4px] text-[#8F8A80]">
              Socials
            </p>

            <div className="space-y-5">

              <a
                href="https://github.com/Nipanepiyush"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between text-2xl text-[#D5D2C0] transition-all duration-300 hover:text-[#F5F1E8]"
              >
                GitHub
                <FaGithub className="text-[#CBB98F] opacity-70 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
              </a>

              <a
                href="https://www.linkedin.com/in/piyush-nipane-26b401332/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between text-2xl text-[#D5D2C0] transition-all duration-300 hover:text-[#F5F1E8]"
              >
                LinkedIn
                <FaLinkedin className="text-[#CBB98F] opacity-70 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between text-2xl text-[#D5D2C0] transition-all duration-300 hover:text-[#F5F1E8]"
              >
                Twitter
                <FaTwitter className="text-[#CBB98F] opacity-70 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100" />
              </a>

            </div>
          </motion.div>

          {/* ================= Contact ================= */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="xl:border-r xl:border-[#CBB98F]/15 xl:px-10"
          >
            <p className="mb-8 text-xs uppercase tracking-[4px] text-[#8F8A80]">
              Contact
            </p>

            <div className="space-y-6">

              <a
                href="mailto:piyushnipane74@gmail.com"
                className="block text-xl text-[#D5D2C0] transition-all duration-300 hover:text-[#F5F1E8]"
              >
                piyushnipane74@gmail.com
              </a>

              <a
                href="https://wa.me/917559280605"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xl text-[#D5D2C0] transition-all duration-300 hover:text-[#F5F1E8]"
              >
                +91 75592 80605
              </a>

            </div>
          </motion.div>

          {/* ================= Location ================= */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="mb-8 text-xs uppercase tracking-[4px] text-[#8F8A80]">
              Location
            </p>

            <div className="space-y-2 text-xl leading-10 text-[#D5D2C0]">
              <p>Nagpur,</p>
              <p>Maharashtra,</p>
              <p>India</p>
            </div>
          </motion.div>

        </div>

        {/* ================= Divider ================= */}
        <div className="my-14 h-px w-full bg-neutral-800" />

        {/* ================= CTA ================= */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-12 lg:flex-row"
        >
          {/* Left */}
          <div className="max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[5px] text-[#8F8A80]">
              Let's Work Together
            </p>

            <h2
              className="text-5xl font-light italic text-[#F4F1EA] md:text-6xl"
              style={{
                fontFamily:
                  '"Cormorant Garamond","Playfair Display",serif',
              }}
            >
              Building ideas into reality.
            </h2>

            <p className="mt-6 text-lg leading-8 text-[#A7A39A]">
              Whether you have a startup idea, freelance project,
              internship opportunity, or full-time role,
              I'd love to hear about it.
            </p>
          </div>

          {/* Right */}
          <div>

            <a
              href="mailto:piyushnipane74@gmail.com"
              className="
              mr-10
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-[#CBB98F]/30
              bg-[#CBB98F]/10
              px-5
              py-4
              text-lg
              text-[#F5F1E8]
              backdrop-blur-xl
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-[#CBB98F]/60
              hover:bg-[#CBB98F]/20
              "
            >
              Say Hello
              <FaArrowRight size={16} />
            </a>

            <a
              href="/PIYUSHNIPANE.docx"
              download="Piyush_Nipane_Resume.docx"
              className="
              inline-flex
              items-center
              gap-5
              rounded-full
              bg-gradient-to-r
              from-[#E9DFC8]
              to-[#CBB98F]
              px-8
              py-4
              text-lg
              font-semibold
              text-[#1A1A1A]
              transition-all
              duration-300
              hover:-translate-y-1
              "
            >
              Download Resume
            </a>

          </div>
        </motion.div>

      </div>

      {/* Back To Top Button */}
      <motion.a
        href="#home"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="
          fixed
          bottom-8
          right-8
          z-50
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          border
          border-neutral-700
          bg-neutral-900/80
          text-white
          backdrop-blur-md
          transition-all
          duration-300
          hover:border-white
          hover:bg-white
          hover:text-black
        "
      >
        ↑
      </motion.a>

    </section>
  );
};

export default Contact;
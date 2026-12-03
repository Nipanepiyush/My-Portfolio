import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <section className="relative overflow-hidden bg-[#05070d]  pb-5">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(203,185,143,0.06),transparent_70%)]" />

      <div className="relative z-10">

        <div className="mt-1 border-t border-[#CBB98F]/15" />

        <motion.footer
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-8 py-10 md:flex-row"
        >
          {/* Left */}
          <div className="pl-[15px]">
          <h3 className="bg-gradient-to-r from-[#EDE7D8] via-[#DCCFAE] to-[#C5A96B] bg-clip-text text-xl font-bold tracking-wide text-transparent">
  Piyush Nipane
</h3>

            <p className="mt-2 text-neutral-500">
              React Developer • AR Enthusiast
            </p>
          </div>

          {/* Center */}
          <div className="flex items-center gap-8">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 transition duration-300 hover:text-white"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 transition duration-300 hover:text-white"
            >
              <FaLinkedin size={24} />
            </a>

            <a
              href="https://twitter.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 transition duration-300 hover:text-white"
            >
              <FaTwitter size={24} />
            </a>
          </div>

          {/* Right */}
          <div className="pr-[20px] text-center md:text-right">
            <p className="text-neutral-500">
              Designed & Developed by
            </p>

         <p className="bg-gradient-to-r from-[#EDE7D8] via-[#DCCFAE] to-[#C5A96B] bg-clip-text text-xl font-bold tracking-wide text-transparent">
  Piyush Nipane
</p>
          </div>

        </motion.footer>

      </div>

    </section>
  );
};

export default Footer;
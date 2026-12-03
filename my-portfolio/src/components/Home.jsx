import heroVideo from "../assets/Home-Video.mp4";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

const Home = () => {
  return (
    <section className="relative min-h-[105vh] overflow-hidden"  id="home">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "55px 55px",
        }}
      ></div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center pt-36 lg:pt-44">
        <div className="mx-auto w-full max-w-7xl px-8 lg:px-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 rounded-full border border-[#CBB98F]/25 bg-gradient-to-r from-[#CBB98F]/10 via-white/5 to-[#D5D2C0]/10 px-6 py-2.5 text-sm font-medium text-[#F5F1E8] backdrop-blur-xl shadow-[0_0_25px_rgba(203,185,143,0.08)] transition-all duration-500 hover:border-[#CBB98F]/50 hover:shadow-[0_0_35px_rgba(203,185,143,0.18)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBB98F] animate-pulse"></span>
            Available for Opportunities
          </div>

          {/* Heading */}

          <h1 className="mt-8 text-6xl font-black leading-tight text-white md:text-8xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-[#F8F4E6] via-[#DDD5C0] to-[#CBB98F] bg-clip-text text-transparent">
              Piyush Nipane
            </span>
          </h1>

          {/* Role */}

          <h2 className="mt-6 text-3xl font-semibold text-white md:text-5xl">
            AR/VR Developer
          </h2>

          {/* Description */}

          <p className="mt-8 max-w-2xl text-lg leading-9 text-gray-300">
            Building immersive AR experiences, AI-powered applications, and
            scalable full-stack web solutions using Unity, React, Node.js, and
            modern technologies. Passionate about solving real-world problems
            through innovation.
          </p>

          {/* Buttons */}

          <div className="mt-12 flex flex-wrap gap-5">
            {/* Resume */}

         <a
  href="/PIYUSHNIPANE.docx"
  download="Piyush_Nipane_Resume.docx"
  className="group inline-flex items-center gap-3 rounded-xl border border-[#CBB98F]/30 bg-gradient-to-r from-[#CBB98F]/10 via-white/5 to-[#D5D2C0]/10 px-8 py-4 font-semibold text-[#F5F1E8] backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-[#CBB98F]/60 hover:shadow-[0_0_30px_rgba(203,185,143,0.18)]"
>
  <FaDownload className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
  Download Resume
</a>

            {/* GitHub */}
            <a
              href="https://github.com/Nipanepiyush"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-xl border border-[#CBB98F]/30 bg-gradient-to-r from-[#CBB98F]/10 via-white/5 to-[#D5D2C0]/10 px-8 py-4 font-semibold text-[#F5F1E8] backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-[#CBB98F]/60 hover:shadow-[0_0_30px_rgba(203,185,143,0.18)]"
            >
              <FaGithub className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
              GitHub
            </a>

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/piyush-nipane-26b401332/"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-xl border border-[#CBB98F]/30 bg-gradient-to-r from-[#CBB98F]/10 via-white/5 to-[#D5D2C0]/10 px-8 py-4 font-semibold text-[#F5F1E8] backdrop-blur-xl transition-all duration-500 hover:scale-105 hover:border-[#CBB98F]/60 hover:shadow-[0_0_30px_rgba(203,185,143,0.18)]"
            >
              <FaLinkedin className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
              LinkedIn
            </a>
          </div>

          {/* Stats */}

          <div className="mt-14 flex flex-wrap gap-10">
            <div>
              <h3 className="text-3xl font-bold text-[#CBB98F]">5</h3>
              <p className="text-gray-400">Projects</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#CBB98F]">5X</h3>
              <p className="text-gray-400">Hackathon Winner</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#CBB98F]">100+</h3>
              <p className="text-gray-400">Students Train</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;

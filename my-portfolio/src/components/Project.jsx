import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight, Play, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import aakritiHome from "../assets/projects/aakriti/home.jpg";
import aakritiScans from "../assets/projects/aakriti/scans.jpg";
import aakritiDetails from "../assets/projects/aakriti/details.jpg";
import aakriti3d from "../assets/projects/aakriti/model-3d.jpg";
import aakritiAr from "../assets/projects/aakriti/ar-view.jpg";

const projects = [
  {
    id: "01",
    title: "AAkriti",
    subtitle: "AR-Based Medical Visualization & Doctor Platform",
    role: "Frontend, AR View & 3D Visualization",
    github: "https://github.com/Nipanepiyush/AAKRITI",
    tech: ["React Native", "Expo", "AR", "Node.js", "MongoDB"],
    fullTech: [
      "React Native",
      "Expo",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Augmented Reality (AR)",
    ],
    description: [
      "AAkriti is a full-stack medical visualization and doctor platform designed to make medical information more interactive and accessible through Augmented Reality (AR).",
      "The platform allows doctors to access and visualize medical scans such as X-rays, MRI and CT scans. It integrates AR technology to display interactive 3D medical models, helping users understand complex anatomical structures in a more engaging and visual way.",
      "AAkriti also provides doctor authentication, profile management and a dedicated interface for managing medical visualizations.",
    ],
    features: [
      "AR-based 3D medical visualization",
      "X-ray, MRI and CT scan categories",
      "Interactive 3D anatomical models",
      "Doctor registration and authentication",
      "Doctor profile management",
      "JWT-based secure authentication",
      "Cross-platform mobile application",
    ],
    media: [
      {
        type: "video",
        src: "/videos/AAkriti.mp4",
        label: "Demo Video",
        poster: aakritiHome,
      },
      {
        type: "image",
        src: aakritiHome,
        label: "Home Screen",
      },
      {
        type: "image",
        src: aakritiScans,
        label: "Scan Categories",
      },
      {
        type: "image",
        src: aakritiDetails,
        label: "Case Details",
      },
      {
        type: "image",
        src: aakriti3d,
        label: "3D View",
      },
      {
        type: "image",
        src: aakritiAr,
        label: "AR View",
      },
    ],
  },
  {
    id: "02",
    title: "NagpurVerse",
    tech: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    id: "03",
    title: "RailMitra",
    tech: ["AI", "ESP32", "IoT", "Python"],
  },
  {
    id: "04",
    title: "Personal Portfolio",
    tech: ["React", "Framer Motion", "Tailwind", "GSAP"],
  },
  {
    id: "05",
    title: "Pothole Detection System",
    tech: ["Python", "YOLO", "OpenCV", "Flask"],
  },
];

const ProjectShowcase = ({ project }) => {
  const [selectedMediaIdx, setSelectedMediaIdx] = useState(0);
  const currentMedia = project.media?.[selectedMediaIdx];

  return (
    <div className="grid gap-10 pb-12 pt-4 lg:grid-cols-12">
      {/* Left: Media Showcase */}
      {project.media && (
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Active Viewer */}
          <div className="relative flex h-[480px] w-full items-center justify-center overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0e16]/90 p-3 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
            <AnimatePresence mode="wait">
              {currentMedia.type === "video" ? (
                <motion.video
                  key={currentMedia.src}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  src={currentMedia.src}
                  poster={currentMedia.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full rounded-[20px] object-contain bg-black"
                />
              ) : (
                <motion.img
                  key={currentMedia.src}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  src={currentMedia.src}
                  alt={`${project.title} - ${currentMedia.label}`}
                  className="h-full w-full rounded-[20px] object-contain"
                />
              )}
            </AnimatePresence>

            {/* Label badge */}
            <div className="pointer-events-none absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-[#CBB98F]/30 bg-black/70 px-3 py-1 text-xs font-medium text-[#F5F1E8] backdrop-blur-md">
              {currentMedia.type === "video" ? (
                <Play size={12} className="text-[#CBB98F]" />
              ) : (
                <ImageIcon size={12} className="text-[#CBB98F]" />
              )}
              {currentMedia.label}
            </div>
          </div>

          {/* Thumbnail Selector */}
          <div className="grid grid-cols-6 gap-2">
            {project.media.map((item, idx) => {
              const isSelected = idx === selectedMediaIdx;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedMediaIdx(idx);
                  }}
                  title={item.label}
                  className={`relative h-16 overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#CBB98F] ring-2 ring-[#CBB98F]/40 scale-[1.03]"
                      : "border-white/10 opacity-65 hover:opacity-100 hover:border-[#CBB98F]/50"
                  }`}
                >
                  {item.type === "video" ? (
                    <div className="relative h-full w-full bg-black">
                      <img
                        src={item.poster}
                        alt={item.label}
                        className="h-full w-full object-cover opacity-50"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#CBB98F] text-[#1A1A1A]">
                          <Play size={12} fill="currentColor" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={item.label}
                      className="h-full w-full object-cover"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Right: Details */}
      <div className={`${project.media ? "lg:col-span-7" : "lg:col-span-12"} flex flex-col justify-between`}>
        <div>
          {project.subtitle && (
            <p className="text-sm uppercase tracking-[3px] text-[#CBB98F]">
              {project.subtitle}
            </p>
          )}

          {project.role && (
            <div className="mt-4 inline-flex items-center rounded-full border border-[#CBB98F]/25 bg-[#CBB98F]/10 px-4 py-1.5 text-xs font-medium text-[#F5F1E8]">
              My Role: <span className="ml-1.5 text-[#CBB98F]">{project.role}</span>
            </div>
          )}

          {/* Description */}
          <div className="mt-6 space-y-4 text-base leading-7 text-[#B7B1A5]">
            {project.description?.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Key Features */}
          {project.features && (
            <div className="mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-[3px] text-[#D5D2C0]">
                Key Features
              </h4>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#D5D2C0]"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-[#CBB98F]"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          {project.fullTech && (
            <div className="mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-[3px] text-[#D5D2C0]">
                Technology Stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.fullTech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#F5F1E8] transition-colors hover:border-[#CBB98F]/40 hover:bg-[#CBB98F]/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        {project.github && (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E9DFC8] to-[#CBB98F] px-6 py-3 text-sm font-semibold text-[#1A1A1A] shadow-[0_8px_30px_rgba(203,185,143,0.18)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <FaGithub size={16} />
              View Code on GitHub
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

const Project = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleProject = (project) => {
    if (!project.description && !project.media) return;
    setExpandedId((prev) => (prev === project.id ? null : project.id));
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden py-28"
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
            transition={{ duration: 0.8 }}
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
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-start justify-end"
          >
            <p className="max-w-lg text-lg leading-8 text-[#B7B1A5] italic">
              A curated showcase of engineering projects spanning Augmented
              Reality, Artificial Intelligence, Full Stack Development, IoT
              Systems and Computer Vision. Every project focuses on solving
              real-world problems with modern technologies.
            </p>
          </motion.div>
        </div>

        {/* Project List */}
        <div>
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            const hasDetails = Boolean(project.description || project.media);

            return (
              <div key={project.id} className="border-t border-white/10">
                <motion.div
                  onClick={() => toggleProject(project)}
                  whileHover={{
                    backgroundColor: "rgba(255,255,255,.03)",
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  className={`group flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between transition-all duration-500 ${
                    hasDetails ? "cursor-pointer" : "cursor-default"
                  } ${isExpanded ? "bg-white/[0.02]" : "hover:bg-white/[0.02]"}`}
                >
                  {/* Left */}
                  <div className="flex items-center gap-6 md:gap-10">
                    <span
                      className={`text-4xl md:text-6xl font-light transition-all duration-500 ${
                        isExpanded
                          ? "text-[#CBB98F]"
                          : "text-[#8F8A80] group-hover:text-[#CBB98F]"
                      }`}
                    >
                      {project.id}
                    </span>

                    <h3
                      className={`text-3xl md:text-5xl font-light tracking-tight transition-all duration-500 ${
                        isExpanded
                          ? "translate-x-2 text-[#F5F1E8]"
                          : "text-[#D5D2C0] group-hover:translate-x-3 group-hover:text-[#F5F1E8]"
                      }`}
                    >
                      {project.title}
                    </h3>
                  </div>

                  {/* Right */}
                  <div className="flex items-center justify-between gap-6 md:gap-12">
                    <div className="flex flex-wrap items-center gap-4 md:gap-8">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="text-xs md:text-sm font-medium uppercase tracking-[2px] text-[#d6c7a1] transition-colors duration-300 group-hover:text-white"
                        >
                          <span className="text-[#B7B1A5] transition-all duration-300 group-hover:text-[#F5F1E8]">
                            → {item}
                          </span>
                        </span>
                      ))}
                    </div>

                    <div
                      className={`flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                        isExpanded
                          ? "rotate-45 border-[#CBB98F]/60 bg-[#CBB98F]/10"
                          : "border-white/10 group-hover:rotate-90 group-hover:border-[#CBB98F]/50"
                      }`}
                    >
                      <Plus
                        className={`h-5 w-5 text-[#CBB98F] transition-all duration-300 ${
                          isExpanded ? "scale-110" : "group-hover:scale-125"
                        }`}
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Expandable Showcase */}
                <AnimatePresence initial={false}>
                  {isExpanded && hasDetails && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <ProjectShowcase project={project} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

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

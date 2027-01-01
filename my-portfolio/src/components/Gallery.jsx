import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Trophy,
  Cpu,
  Code2,
  Users,
  Award,
} from "lucide-react";

import "./Gallery.css";

// ================= IMAGES =================


import img1 from "../assets/gallery/img1.jpg";
import img2 from "../assets/gallery/img2.jpg";
import img3 from "../assets/gallery/img3.jpg";
import img4 from "../assets/gallery/img4.jpg";
import img6 from "../assets/gallery/img6.jpg";
import img7 from "../assets/gallery/img7.jpg";
import img9 from "../assets/gallery/img9.jpg";
import img10 from "../assets/gallery/img10.jpg";
import img11 from "../assets/gallery/img11.jpg";
import img12 from "../assets/gallery/img12.jpg";
import img13 from "../assets/gallery/img13.jpg";
import img14 from "../assets/gallery/img14.jpg";
import img15 from "../assets/gallery/img15.jpg";
import img16 from "../assets/gallery/img16.jpg";
import img17 from "../assets/gallery/img17.jpg";

const gallery = [
  {
    image: img1,
    title: "Team Outing",
    subtitle: "Campus Memories",
    icon: Users,
  },
  {
    image: img2,
    title: "NSDC Chapter",
    subtitle: "Leadership Team",
    icon: Award,
  },
  {
    image: img3,
    title: "Workshop",
    subtitle: "Mentoring & Learning",
    icon: Code2,
  },
  {
    image: img4,
    title: "Presentation",
    subtitle: "Project Pitch",
    icon: Cpu,
  },
  {
    image: img6,
    title: "Record Event",
    subtitle: "UN-SDG Initiative",
    icon: Trophy,
  },
  {
    image: img7,
    title: "Team Vibes",
    subtitle: "Campus Walk",
    icon: Users,
  },
  {
    image: img9,
    title: "E-THON",
    subtitle: "Auditorium Moments",
    icon: Trophy,
  },
  {
    image: img10,
    title: "Graphic Era",
    subtitle: "Hackathon Team",
    icon: Code2,
  },
  {
    image: img11,
    title: "Rail Innovation",
    subtitle: "Model Showcase",
    icon: Cpu,
  },
  {
    image: img12,
    title: "Hackathon Desk",
    subtitle: "Building Together",
    icon: Code2,
  },
  {
    image: img13,
    title: "Certification",
    subtitle: "Achievement Award",
    icon: Award,
  },
  {
    image: img14,
    title: "Mentoring Round",
    subtitle: "Live Evaluation",
    icon: Users,
  },
  {
    image: img15,
    title: "IoT Prototype",
    subtitle: "Hardware Project",
    icon: Cpu,
  },
  {
    image: img16,
    title: "CODEHUNT",
    subtitle: "Fireblaze Hackathon",
    icon: Trophy,
  },
  {
    image: img17,
    title: "Friends",
    subtitle: "Great Memories",
    icon: Users,
  },
];

// ================= POSITIONS =================

const positions = [
  {
    x: -520,
    scale: 0.55,
    rotate: -28,
    opacity: 0.25,
    zIndex: 0,
  },
  {
    x: -250,
    scale: 0.82,
    rotate: -14,
    opacity: 0.75,
    zIndex: 1,
  },
  {
    x: 0,
    scale: 1,
    rotate: 0,
    opacity: 1,
    zIndex: 5,
  },
  {
    x: 250,
    scale: 0.82,
    rotate: 14,
    opacity: 0.75,
    zIndex: 1,
  },
  {
    x: 520,
    scale: 0.55,
    rotate: 28,
    opacity: 0.25,
    zIndex: 0,
  },
];

// ================= COMPONENT =================

export default function Gallery() {

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const containerRef = useRef(null);

  // ================= AUTOPLAY =================

  useEffect(() => {

    if (paused) return;

    const timer = setInterval(() => {
      next();
    }, 3500);

    return () => clearInterval(timer);

  }, [paused]);

  // ================= CONTROLS =================

  function next() {
    setCurrent((prev) => (prev + 1) % gallery.length);
  }

  function prev() {
    setCurrent((prev) =>
      prev === 0 ? gallery.length - 1 : prev - 1
    );
  }

  // ================= MOUSE PARALLAX =================

  const handleMouseMove = (e) => {

    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const cards = containerRef.current.querySelectorAll(".glass");

    cards.forEach((card) => {

      const cardRect = card.getBoundingClientRect();

      const x =
        mouseX -
        (cardRect.left - rect.left + cardRect.width / 2);

      const y =
        mouseY -
        (cardRect.top - rect.top + cardRect.height / 2);

      const rotateY = x / 30;
      const rotateX = -y / 30;

      card.style.transform =
        `perspective(1200px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)`;

    });

  };

  const resetCards = () => {

    if (!containerRef.current) return;

    containerRef.current
      .querySelectorAll(".glass")
      .forEach((card) => {

        card.style.transform = "";

      });

  };

  // ================= VISIBLE CARDS =================

  const visibleCards = [
    gallery[(current - 2 + gallery.length) % gallery.length],
    gallery[(current - 1 + gallery.length) % gallery.length],
    gallery[current],
    gallery[(current + 1) % gallery.length],
    gallery[(current + 2) % gallery.length],
  ];

  return (
    <section className="gallery-section">

      <div className="gallery-grid"></div>

      <div className="gallery-glow"></div>

      <motion.div
        className="gallery-wrapper"
        initial={{
          opacity: 0,
          y: 120,
          filter: "blur(15px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
      >

        <div className="gallery-main">

          <motion.button
            className="gallery-btn"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={prev}
          >
            <ChevronLeft size={28} />
          </motion.button>

          <div
            ref={containerRef}
            className="glass-container"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              resetCards();
            }}
            onMouseMove={handleMouseMove}
          >

            <AnimatePresence mode="popLayout">
                            {visibleCards.map((item, index) => {

                const position = positions[index];
                const Icon = item.icon;

                return (

                  <motion.div
                    key={`${item.image}-${index}-${current}`}
                    className="glass"

                    initial={{
                      opacity: 0,
                      x: position.x,
                      y: 40,
                      scale: 0.4,
                      rotate: position.rotate,
                    }}

                    animate={{
                      opacity: position.opacity,
                      x: position.x,
                      y: [0, -10, 0],
                      scale: [
                        position.scale,
                        position.scale + 0.02,
                        position.scale,
                      ],
                      rotate: position.rotate,
                    }}

                    exit={{
                      opacity: 0,
                      scale: 0.35,
                      y: 40,
                    }}

                    transition={{
                      duration: 0.7,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}

                    style={{
                      zIndex: position.zIndex,
                    }}
                  >

                    {/* Image */}

                    <img
                      src={item.image}
                      alt={item.title}
                      className="glass-image"
                    />

                    {/* Overlay */}

                    <div className="glass-overlay"></div>

                    {/* Icon */}

                    <motion.div
                      className="glass-icon"
                      whileHover={{
                        rotate: 360,
                        scale: 1.15,
                      }}
                      transition={{
                        duration: 0.6,
                      }}
                    >
                      <Icon size={24} />
                    </motion.div>

                    {/* Content */}

                    <motion.div
                      className="glass-content"
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.25,
                      }}
                    >
                      <h3>{item.title}</h3>

                      <p>{item.subtitle}</p>
                    </motion.div>

                  </motion.div>

                );

              })}

            </AnimatePresence>

          </div>

          {/* Next Button */}

          <motion.button
            className="gallery-btn"
            whileHover={{
              scale: 1.08,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={next}
          >
            <ChevronRight size={28} />
          </motion.button>

        </div>

      </motion.div>

    </section>
  );

}
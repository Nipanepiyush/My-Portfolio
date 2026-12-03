
import img1 from "../assets/experience/img1.jpg";
import img2 from "../assets/experience/img2.jpg";
import img3 from "../assets/experience/img3.jpg";
import img4 from "../assets/experience/img4.jpg";
import img5 from "../assets/experience/img5.jpg";
import img6 from "../assets/experience/img6.jpg";
import img7 from "../assets/experience/img7.jpg";
import img8 from "../assets/experience/img8.jpg";

const leftImages = [
  {
    image: img1,
    height: "h-[300px]",
  },
  {
    image: img2,
    height: "h-[190px]",
  },
  {
    image: img3,
    height: "h-[340px]",
  },
  {
    image: img4,
    height: "h-[240px]",
  },
];

const rightImages = [
  {
    image: img5,
    height: "h-[220px]",
  },
  {
    image: img6,
    height: "h-[340px]",
  },
  {
    image: img7,
    height: "h-[190px]",
  },
  {
    image: img8,
    height: "h-[300px]",
  },
];

const Card = ({ image, height }) => (
<div
    className={`gallery-card ${height}
    relative
    overflow-hidden
    rounded-[30px]
    border
    border-white/10
    bg-white/[0.04]
    backdrop-blur-xl`}
>
   <img
      loading="lazy"
      src={image}
      alt=""
   className="h-full w-full object-cover"
      draggable={false}
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60" />
  </div>
);

const VerticalGallery = () => {
  return (
  <div
 className="
 relative
 h-[620px]
 md:h-[700px]
 lg:h-[780px]
 xl:h-[860px]
 overflow-hidden
 rounded-[40px]
"
>

      {/* TOP FADE */}

      <div className="pointer-events-none absolute top-0 z-20 h-24 w-full to-transparent" />

      {/* BOTTOM FADE */}

      <div className="pointer-events-none absolute bottom-0 z-20 h-24 w-full to-transparent" />

      <div className="grid h-full grid-cols-2 gap-6">

        {/* LEFT COLUMN */}

        <div className="group overflow-hidden">

          <div className="animate-scroll-up space-y-5">

            {[...leftImages, ...leftImages].map((item, index) => (
              <Card
                key={index}
                image={item.image}
                height={item.height}
              />
            ))}

          </div>

        </div>

        {/* RIGHT COLUMN */}

        <div className="group overflow-hidden">

          <div className="animate-scroll-down space-y-5">

            {[...rightImages, ...rightImages].map((item, index) => (
              <Card
                key={index}
                image={item.image}
                height={item.height}
              />
            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default VerticalGallery;
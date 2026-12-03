
const achievements = [
  "𝓗𝓪𝓬𝓴𝓪𝓽𝓱𝓸𝓷 𝓦𝓲𝓷𝓷𝓮𝓻𝓼",
    "𝓟𝓻𝓸𝓳𝓮𝓬𝓽𝓼",      
  "𝓐𝕽 / 𝓥𝕽",  
  "𝓡𝓔𝓐𝓒𝓣",
  "𝕲𝖎𝖙 𝕲𝖎𝖙𝕳𝖚𝖇",
  "𝒰𝓃𝒾𝓉𝓎",
  "𝓕𝓾𝓵𝓵 𝓢𝓽𝓪𝓬𝓴",
  "𝓒𝓵𝓸𝓾𝓭",
  "𝕺𝖕𝖊𝖓 𝕾𝖔𝖚𝖗𝖈𝖊",
   "𝓟𝓻𝓸𝓫𝓵𝓮𝓶 𝓢𝓸𝓵𝓿𝓮𝓻",


  "𝓕𝓾𝓵𝓵 𝓢𝓽𝓪𝓬𝓴 𝓓𝓮𝓿",
  "𝕹𝖔𝖉𝖊.𝖏𝖘",
"𝓟𝔂𝓽𝓱𝓸𝓷",
  "𝒥𝒶𝓋𝒶",
  "𝕿𝖆𝖎𝖑𝖜𝖎𝖓𝖉 𝕮𝕾𝕾",
  "𝓐𝓷𝓭𝓻𝓸𝓲𝓭",
  "𝑼𝑰 / 𝑼𝑿",
  "𝕱𝖎𝖗𝖊𝖇𝖆𝖘𝖊",
 "𝓗𝓪𝓬𝓴𝓮𝓻𝓡𝓪𝓷𝓴",
];

const firstRow = achievements.slice(0, 10);
const secondRow = achievements.slice(10);

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-black py-10">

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

      {/* Glow */}
<div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CBB98F]/8 blur-[140px]" />

{/* Left Fade */}
<div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-56 bg-gradient-to-r from-[#05070D] via-[#05070D]/70 to-transparent" />

{/* Right Fade */}
<div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-56 bg-gradient-to-l from-[#05070D] via-[#05070D]/70 to-transparent" />
      <div className="relative z-10 space-y-7 overflow-hidden">

        {/* First Row */}
        <div className="overflow-hidden">
          <div className="marquee">
            {[...firstRow, ...firstRow].map((item, index) => (
              <h2 key={index} className="title">
                {item}
              </h2>
            ))}
          </div>
        </div>

        {/* Second Row */}
        <div className="overflow-hidden">
          <div className="marqueeReverse">
            {[...secondRow, ...secondRow].map((item, index) => (
              <h2 key={index} className="title">
                {item}
              </h2>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .marquee{
          display:flex;
          width:max-content;
          animation:scrollLeft 60s linear infinite;
        }

        .marqueeReverse{
          display:flex;
          width:max-content;
          animation:scrollRight 60s linear infinite;
        }

        .title{
          white-space:nowrap;
          margin:0 45px;
          font-size:56px;
        color:#b8c0cf;
          font-weight:500;
          letter-spacing:.1px;
        }

        @keyframes scrollLeft{
          from{
            transform:translateX(0);
          }
          to{
            transform:translateX(-50%);
          }
        }

        @keyframes scrollRight{
          from{
            transform:translateX(-50%);
          }
          to{
            transform:translateX(0);
          }
        }
      `}</style>

    </section>
  );
};

export default Banner;
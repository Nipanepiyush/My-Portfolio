import GitHubContributions from "./GitHubContributions";

const Coding = () => {
  return (
    <section
      id="coding"
      className="relative overflow-hidden py-28"
    >
      {/* Background Grid */}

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

        {/* Badge */}

        <div className="inline-flex rounded-full border border-[#CBB98F]/25 bg-gradient-to-r from-[#CBB98F]/10 via-white/5 to-[#D5D2C0]/10 px-5 py-2 backdrop-blur-xl shadow-[0_0_25px_rgba(203,185,143,0.08)]">
          <span className="text-xs uppercase tracking-[4px] bg-gradient-to-r from-[#F5F1E8] via-[#D5D2C0] to-[#CBB98F] bg-clip-text text-transparent font-medium">
            Coding Journey
          </span>
        </div>

        {/* Heading */}

        <h2 className="mt-8 text-5xl md:text-6xl font-bold text-white leading-tight">
          Building Through
          <br />

          <span className="bg-gradient-to-r from-[#F8F4E6] via-[#DDD5C0] to-[#CBB98F] bg-clip-text text-transparent">
            Code & Consistency.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-gray-400 leading-8">
          Every solved problem, contribution and repository reflects my
          continuous learning journey as a software engineer.
        </p>

        {/* GitHub Contribution Chart */}

        <div className="mt-16">
          <GitHubContributions />
        </div>

        {/* Bento Layout */}

        <div className="mt-7 grid gap-7 lg:grid-cols-5">

          {/* GitHub */}

          <div
            className="
            lg:col-span-2
            rounded-[32px]
            border
            border-white/10
            bg-white/5
            p-10
            backdrop-blur-xl
            transition-all
            duration-500
            hover:-translate-y-2
            hover:border-[#CBB98F]/50
            hover:shadow-[0_0_40px_rgba(203,185,143,.15)]
          "
          >

            <p className="text-sm uppercase tracking-[3px] text-[#CBB98F]">
              GitHub
            </p>

            <h3 className="mt-4 text-4xl font-bold text-white">
              50+
            </h3>

            <p className="mt-2 text-xl text-white">
              Public Repositories
            </p>

            <div className="mt-12 space-y-5">

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Projects
                </span>

                <span className="text-white font-semibold">
                  50+
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Commits
                </span>

                <span className="text-white font-semibold">
                  3000+
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Technologies
                </span>

                <span className="text-white font-semibold">
                  15+
                </span>

              </div>

            </div>

            <a
              href="https://github.com/Nipanepiyush"
              target="_blank"
              rel="noreferrer"
              className="mt-12 inline-block rounded-full border border-[#CBB98F]/25 px-5 py-2 text-sm text-[#CBB98F] transition-all duration-300 hover:bg-[#CBB98F]/10 hover:border-[#CBB98F]/50"
            >
              Explore GitHub ↗
            </a>

          </div>

          {/* HackerRank */}

          <div
            className="
            lg:col-span-3
            rounded-[32px]
            border
            border-white/10
            bg-white/5
            p-10
            backdrop-blur-xl
            transition-all
            duration-500
            hover:-translate-y-2
            hover:border-[#CBB98F]/50
            hover:shadow-[0_0_40px_rgba(203,185,143,.15)]
          "
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm uppercase tracking-[3px] text-[#CBB98F]">
                  Featured Profile
                </p>

                <h3 className="mt-4 text-4xl font-bold text-white">
                  HackerRank
                </h3>

              </div>

              <a
                href="https://www.hackerrank.com/profile/Nipanepiyush"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#CBB98F]/25 px-5 py-2 text-sm text-[#CBB98F] transition-all duration-300 hover:bg-[#CBB98F]/10 hover:border-[#CBB98F]/50"
              >
                Visit ↗
              </a>

            </div>

            <div className="mt-14">

              <h1 className="text-7xl font-black text-transparent bg-gradient-to-r from-[#F8F4E6] via-[#DDD5C0] to-[#CBB98F] bg-clip-text">
                ★★★★★
              </h1>

              <p className="mt-6 text-xl text-white">
                5 Star Java Programmer
              </p>

              <p className="mt-3 max-w-lg text-gray-400 leading-7">
                Strong foundation in Java programming, problem solving
                and algorithmic thinking with consistent practice on
                HackerRank.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Coding;
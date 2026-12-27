import { useEffect, useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa";

const USERNAME = "Nipanepiyush";

// Champagne/gold theme matching the portfolio palette
const LEVEL_COLORS = [
  "bg-white/[0.06] border-white/[0.04]", // 0 contributions
  "bg-[#CBB98F]/25 border-[#CBB98F]/15", // level 1
  "bg-[#CBB98F]/45 border-[#CBB98F]/25", // level 2
  "bg-[#DDD5C0]/75 border-[#DDD5C0]/40", // level 3
  "bg-[#F8F4E6] border-[#F8F4E6]/60 shadow-[0_0_8px_rgba(203,185,143,0.45)]", // level 4
];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function groupIntoWeeks(contributions) {
  if (!contributions.length) return [];

  const weeks = [];
  let currentWeek = [];

  // Pad first week with null placeholders so days align Sun..Sat
  const firstDayOfWeek = new Date(contributions[0].date + "T00:00:00").getDay();
  for (let i = 0; i < firstDayOfWeek; i++) {
    currentWeek.push(null);
  }

  for (const day of contributions) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  return weeks;
}

function getMonthLabels(weeks) {
  const labels = [];
  let lastMonth = -1;

  weeks.forEach((week, index) => {
    const firstValid = week.find((d) => d !== null);
    if (!firstValid) return;

    const month = new Date(firstValid.date + "T00:00:00").getMonth();
    if (month !== lastMonth) {
      labels.push({ month: MONTHS[month], weekIndex: index });
      lastMonth = month;
    }
  });

  return labels;
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const YEAR_OPTIONS = [
  { label: "Last Year", value: "last" },
  { label: "2026", value: "2026" },
  { label: "2025", value: "2025" },
  { label: "2024", value: "2024" },
];

const GitHubContributions = () => {
  const [selectedYear, setSelectedYear] = useState("last");
  const [contributions, setContributions] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hoveredDay, setHoveredDay] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchContributions() {
      setLoading(true);
      setError(false);

      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=${selectedYear}`
        );

        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        if (cancelled) return;

        const list = Array.isArray(data.contributions)
          ? data.contributions
          : [];
        setContributions(list);

        if (selectedYear === "last" && data.total?.lastYear != null) {
          setTotal(data.total.lastYear);
        } else if (data.total?.[selectedYear] != null) {
          setTotal(data.total[selectedYear]);
        } else {
          setTotal(list.reduce((sum, item) => sum + (item.count || 0), 0));
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchContributions();

    return () => {
      cancelled = true;
    };
  }, [selectedYear]);

  const weeks = useMemo(() => groupIntoWeeks(contributions), [contributions]);
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks]);

  const stats = useMemo(() => {
    let activeDays = 0;
    let longestStreak = 0;
    let runningStreak = 0;

    for (const day of contributions) {
      if (day.count > 0) {
        activeDays++;
        runningStreak++;
        if (runningStreak > longestStreak) longestStreak = runningStreak;
      } else {
        runningStreak = 0;
      }
    }

    return { activeDays, longestStreak };
  }, [contributions]);

  return (
    <div
      className="
        rounded-[32px]
        border
        border-white/10
        bg-white/5
        p-6
        md:p-10
        backdrop-blur-xl
        transition-all
        duration-500
        hover:border-[#CBB98F]/50
        hover:shadow-[0_0_40px_rgba(203,185,143,.15)]
      "
    >
      {/* Header */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[3px] text-[#CBB98F]">
            GitHub Activity
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <FaGithub className="text-white" size={26} />
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Contribution Chart
            </h3>
            <span className="rounded-full border border-[#CBB98F]/25 bg-[#CBB98F]/10 px-3 py-0.5 text-xs text-[#CBB98F]">
              @{USERNAME}
            </span>
          </div>
        </div>

        {/* Year selector */}
        <div className="flex flex-wrap items-center gap-2">
          {YEAR_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSelectedYear(opt.value)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer ${
                selectedYear === opt.value
                  ? "bg-gradient-to-r from-[#E9DFC8] to-[#CBB98F] text-[#1A1A1A] shadow-[0_0_20px_rgba(203,185,143,0.25)]"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:border-[#CBB98F]/40 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div>
            <span className="text-gray-400">Contributions: </span>
            <span className="font-semibold text-white">
              {loading ? "—" : total.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-gray-400">Active Days: </span>
            <span className="font-semibold text-white">
              {loading ? "—" : stats.activeDays}
            </span>
          </div>
          <div>
            <span className="text-gray-400">Longest Streak: </span>
            <span className="font-semibold text-white">
              {loading ? "—" : `${stats.longestStreak} days`}
            </span>
          </div>
        </div>

        {/* Hover preview text */}
        <div className="min-h-[20px] text-xs text-[#DDD5C0]">
          {hoveredDay ? (
            <span>
              <strong className="text-white">
                {hoveredDay.count}{" "}
                {hoveredDay.count === 1 ? "contribution" : "contributions"}
              </strong>{" "}
              on {formatDate(hoveredDay.date)}
            </span>
          ) : (
            <span className="text-gray-500">
              Hover over a square to see details
            </span>
          )}
        </div>
      </div>

      {/* Heatmap grid */}
      <div className="mt-6 overflow-x-auto pb-2">
        {loading ? (
          <div className="flex h-[150px] items-center justify-center text-sm text-gray-400">
            Loading GitHub contributions...
          </div>
        ) : error ? (
          <div className="flex h-[150px] flex-col items-center justify-center gap-3 text-sm text-gray-400">
            <p>Unable to load live contributions right now.</p>
            <a
              href={`https://github.com/${USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#CBB98F]/30 px-4 py-1.5 text-xs text-[#CBB98F] transition hover:bg-[#CBB98F]/10"
            >
              View on GitHub ↗
            </a>
          </div>
        ) : (
          <div className="inline-block min-w-full">
            {/* Month labels */}
            <div className="mb-2 flex pl-8 text-[11px] text-gray-400">
              {weeks.map((_, weekIndex) => {
                const label = monthLabels.find(
                  (m) => m.weekIndex === weekIndex
                );
                return (
                  <div
                    key={weekIndex}
                    className="w-[14px] shrink-0 mr-[3px] overflow-visible whitespace-nowrap"
                  >
                    {label ? label.month : ""}
                  </div>
                );
              })}
            </div>

            <div className="flex">
              {/* Day labels */}
              <div className="mr-2 flex flex-col justify-between py-[2px] text-[10px] text-gray-500 w-6 shrink-0">
                <span className="h-[14px]" />
                <span className="h-[14px] leading-[14px]">Mon</span>
                <span className="h-[14px]" />
                <span className="h-[14px] leading-[14px]">Wed</span>
                <span className="h-[14px]" />
                <span className="h-[14px] leading-[14px]">Fri</span>
                <span className="h-[14px]" />
              </div>

              {/* Weeks columns */}
              <div className="flex gap-[3px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day, dIdx) =>
                      day ? (
                        <div
                          key={day.date}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          className={`h-[14px] w-[14px] rounded-[3px] border transition-transform duration-150 hover:scale-125 hover:z-10 ${
                            LEVEL_COLORS[Math.min(day.level || 0, 4)]
                          }`}
                          title={`${day.count} contribution${
                            day.count === 1 ? "" : "s"
                          } on ${formatDate(day.date)}`}
                        />
                      ) : (
                        <div
                          key={`empty-${wIdx}-${dIdx}`}
                          className="h-[14px] w-[14px]"
                        />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-between gap-4 text-xs text-gray-400">
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="text-[#CBB98F] transition hover:text-[#F5F1E8]"
        >
          github.com/{USERNAME} ↗
        </a>

        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {LEVEL_COLORS.map((cls, i) => (
            <span
              key={i}
              className={`inline-block h-[12px] w-[12px] rounded-[3px] border ${cls}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
};

export default GitHubContributions;

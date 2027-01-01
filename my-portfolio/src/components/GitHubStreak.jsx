import { useEffect, useMemo, useState } from "react";
import { FaGithub, FaFire } from "react-icons/fa";

const USERNAME = "Nipanepiyush";

function formatShortDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function calculateStreaks(contributions) {
  if (!contributions.length) {
    return {
      total: 0,
      firstDate: null,
      lastDate: null,
      currentStreak: 0,
      currentStart: null,
      currentEnd: null,
      longestStreak: 0,
      longestStart: null,
      longestEnd: null,
    };
  }

  let total = 0;
  let longestStreak = 0;
  let longestStart = null;
  let longestEnd = null;
  let runLen = 0;
  let runStart = null;

  for (const day of contributions) {
    const count = day.count || 0;
    total += count;

    if (count > 0) {
      if (runLen === 0) runStart = day.date;
      runLen++;
      if (runLen > longestStreak) {
        longestStreak = runLen;
        longestStart = runStart;
        longestEnd = day.date;
      }
    } else {
      runLen = 0;
      runStart = null;
    }
  }

  // Current streak: walk backwards from the last entry;
  // allow today to have 0 commits if yesterday was active.
  let idx = contributions.length - 1;
  if (idx >= 0 && (contributions[idx].count || 0) === 0) {
    idx--;
  }

  let currentStreak = 0;
  let currentEnd = idx >= 0 ? contributions[idx].date : null;
  let currentStart = null;

  while (idx >= 0 && (contributions[idx].count || 0) > 0) {
    currentStart = contributions[idx].date;
    currentStreak++;
    idx--;
  }

  if (currentStreak === 0) {
    currentEnd = null;
  }

  return {
    total,
    firstDate: contributions[0].date,
    lastDate: contributions[contributions.length - 1].date,
    currentStreak,
    currentStart,
    currentEnd,
    longestStreak,
    longestStart,
    longestEnd,
  };
}

const GitHubStreak = () => {
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(false);

      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`
        );
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        if (cancelled) return;

        setContributions(
          Array.isArray(data.contributions) ? data.contributions : []
        );
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  const stats = useMemo(
    () => calculateStreaks(contributions),
    [contributions]
  );

  return (
    <div
      className="
        mt-7
        rounded-[32px]
        border
        border-white/10
        bg-white/5
        p-8
        md:p-10
        backdrop-blur-xl
        transition-all
        duration-500
        hover:border-[#CBB98F]/50
        hover:shadow-[0_0_40px_rgba(203,185,143,.15)]
      "
    >
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FaGithub className="text-white" size={24} />
          <div>
            <p className="text-xs uppercase tracking-[3px] text-[#CBB98F]">
              GitHub Streak
            </p>
            <p className="text-sm text-gray-400">@{USERNAME} • Last 365 days</p>
          </div>
        </div>

        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-[#CBB98F]/25 px-4 py-1.5 text-xs text-[#CBB98F] transition-all duration-300 hover:bg-[#CBB98F]/10 hover:border-[#CBB98F]/50"
        >
          View Profile ↗
        </a>
      </div>

      {loading ? (
        <div className="flex h-[160px] items-center justify-center text-sm text-gray-400">
          Loading GitHub streak...
        </div>
      ) : error ? (
        <div className="flex h-[160px] flex-col items-center justify-center gap-3 text-sm text-gray-400">
          <p>Unable to load live streak stats right now.</p>
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#CBB98F]/30 px-4 py-1.5 text-xs text-[#CBB98F] transition hover:bg-[#CBB98F]/10"
          >
            Open GitHub ↗
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3 md:gap-0">
          {/* Total Contributions */}
          <div className="flex flex-col items-center justify-center text-center md:border-r md:border-white/10 md:px-6">
            <p className="text-5xl font-bold bg-gradient-to-r from-[#F8F4E6] via-[#DDD5C0] to-[#CBB98F] bg-clip-text text-transparent">
              {stats.total.toLocaleString()}
            </p>
            <p className="mt-3 text-base font-semibold text-white">
              Total Contributions
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {formatShortDate(stats.firstDate)} –{" "}
              {formatShortDate(stats.lastDate)}
            </p>
          </div>

          {/* Current Streak */}
          <div className="flex flex-col items-center justify-center text-center md:border-r md:border-white/10 md:px-6">
            <div className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#CBB98F] bg-[#CBB98F]/10 shadow-[0_0_30px_rgba(203,185,143,0.2)]">
              <FaFire className="mb-1 text-[#CBB98F]" size={18} />
              <span className="text-4xl font-bold leading-none text-white">
                {stats.currentStreak}
              </span>
            </div>
            <p className="mt-4 text-base font-semibold text-[#CBB98F]">
              Current Streak
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {stats.currentStreak > 0
                ? `${formatShortDate(stats.currentStart)} – ${formatShortDate(
                    stats.currentEnd
                  )}`
                : "No active streak today"}
            </p>
          </div>

          {/* Longest Streak */}
          <div className="flex flex-col items-center justify-center text-center md:px-6">
            <p className="text-5xl font-bold bg-gradient-to-r from-[#F8F4E6] via-[#DDD5C0] to-[#CBB98F] bg-clip-text text-transparent">
              {stats.longestStreak}
            </p>
            <p className="mt-3 text-base font-semibold text-white">
              Longest Streak
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {stats.longestStreak > 0
                ? `${formatShortDate(stats.longestStart)} – ${formatShortDate(
                    stats.longestEnd
                  )}`
                : "—"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GitHubStreak;

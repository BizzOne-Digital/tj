import type { ElementarySeasonId } from "@/data/elementary-seasons";

export type ScheduleWeek = {
  week: number | string;
  date: string;
  label?: string;
  games: string[];
};

export type ScheduleDivision = {
  id: string;
  title: string;
  teams: string[];
  weeks: ScheduleWeek[];
};

export type ElementarySchedule = {
  season: string;
  title: string;
  divisions: ScheduleDivision[];
};

export const elementarySchedule2025_26: ElementarySchedule = {
  season: "2025–26",
  title: "P-O Elementary Basketball League 2025–26 Season Schedule (11 Weeks) @ MS",
  divisions: [
    {
      id: "3rd-6th",
      title: "3rd/6th Grade League",
      teams: [
        "Philipsburg Marble and Granite",
        "Nittany Energy",
        "Under Pressure Pro Cleaners",
        "Lee Industries",
      ],
      weeks: [
        { week: 1, date: "Nov. 21st", games: ["#1 vs #4 6pm", "#2 vs #3 7pm"] },
        { week: 2, date: "Nov. 28th", games: ["#2 vs #4 6pm", "#1 vs #3 7pm"] },
        { week: 3, date: "Dec. 5th", games: ["#3 vs #4 6pm", "#2 vs #1 7pm"] },
        { week: 4, date: "Dec. 12th", games: ["#3 vs #2 6pm", "#1 vs #4 7pm"] },
        { week: 5, date: "Dec. 19th", games: ["#1 vs #2 6pm", "#4 vs #3 7pm"] },
        { week: 6, date: "Jan. 2nd", games: ["#1 vs #4 6pm", "#2 vs #3 7pm"] },
        { week: 7, date: "Jan. 9th", games: ["#2 vs #4 6pm", "#1 vs #3 7pm"] },
        { week: 8, date: "Jan. 16th", games: ["#2 vs #4 6pm", "#1 vs #3 7pm"] },
        { week: "Cash Bash", date: "Jan 23rd", games: ["Cash Bash Event 6pm"] },
        { week: 9, date: "Jan. 30th", games: ["#3 vs #4 6pm", "#2 vs #1 7pm"] },
        {
          week: 10,
          date: "Feb. 6th",
          label: "Playoffs (Think Pink Game)",
          games: ["#1 Seed vs #4 Seed 5pm", "#2 Seed vs #3 Seed 6pm", "Championship Game 8pm"],
        },
        {
          week: 11,
          date: "Feb. 13th",
          label: "All-Star Game",
          games: ["#1 East vs #2 West 9am 3/4th Game", "#1 East vs #2 West 10am 5/6th Game"],
        },
      ],
    },
    {
      id: "1st-2nd",
      title: "1st–2nd Grade League @ M.S.",
      teams: ["Central PA Lions AAU", "Glenn O. Hawbaker", "PA Warhawks"],
      weeks: [
        { week: 1, date: "Nov. 21st", games: ["#1 vs #3 4pm", "#2 vs #1 5pm"] },
        { week: 2, date: "Nov. 28th", games: ["#2 vs #3 4pm", "#1 vs #2 5pm"] },
        { week: 3, date: "Dec. 5th", games: ["#3 vs #1 4pm", "#2 vs #3 5pm"] },
        { week: 4, date: "Dec 12th", games: ["#2 vs #1 4pm", "#1 vs #3 5pm"] },
        { week: 5, date: "Dec. 19th", games: ["#3 vs #2 4pm", "#1 vs #3 5pm"] },
        { week: 6, date: "Jan. 2nd", games: ["#1 vs #3 4pm", "#2 vs #1 5pm"] },
        { week: 7, date: "Jan. 9th", games: ["#2 vs #3 4pm", "#1 vs #2 5pm"] },
        { week: 8, date: "Jan. 16th", games: ["#3 vs #1 4pm", "#2 vs #3 5pm"] },
        { week: "Cash Bash", date: "Jan 23rd", games: ["Cash Bash 6pm"] },
        { week: 9, date: "Jan. 30th", games: ["#2 vs #1 4pm", "#1 vs #3 5pm"] },
        {
          week: 10,
          date: "Feb. 6th",
          label: "Playoffs (Think Pink Game)",
          games: ["#1 Seed vs #4 Seed 5pm", "#2 Seed vs #3 Seed 6pm", "Championship Game 8pm"],
        },
        {
          week: 11,
          date: "Feb. 13th",
          label: "All-Star Game",
          games: ["#1 East vs #2 West 9am 3/4th Game", "#1 East vs #2 West 10am 5/6th Game"],
        },
      ],
    },
    {
      id: "pre-k-k",
      title: "Pre-K–K Grade League @ M.S.",
      teams: ["Central PA Lions AAU", "PA Warhawks"],
      weeks: buildPreKWeeks(),
    },
  ],
};

export const elementarySchedule2026_27: ElementarySchedule = {
  season: "2026–27",
  title: "P-O Elementary Basketball League 2026–27 Season Schedule (11 Weeks) @ MS",
  divisions: [
    {
      id: "3rd-6th",
      title: "3rd/6th Grade League",
      teams: [
        "Moshannon Valley Am Vets",
        "Luzier Cleaning Service",
        "Alexander Property and Repair & Restoration",
        "Lee Industries",
      ],
      weeks: [
        { week: 1, date: "Nov. 21st", games: ["#1 vs #4 6pm", "#2 vs #3 7pm"] },
        { week: 2, date: "Nov. 28th", games: ["#2 vs #4 6pm", "#1 vs #3 7pm"] },
        { week: 3, date: "Dec. 5th", games: ["#3 vs #4 6pm", "#2 vs #1 7pm"] },
        { week: 4, date: "Dec. 12th", games: ["#3 vs #2 6pm", "#1 vs #4 7pm"] },
        { week: 5, date: "Dec. 19th", games: ["#1 vs #2 6pm", "#4 vs #3 7pm"] },
        { week: 6, date: "Jan. 2nd", games: ["#1 vs #4 6pm", "#2 vs #3 7pm"] },
        { week: 7, date: "Jan. 9th", games: ["#2 vs #4 6pm", "#1 vs #3 7pm"] },
        { week: 8, date: "Jan. 16th", games: ["#1 vs #4 6pm", "#2 vs #3 7pm"] },
        { week: "Cash Bash", date: "Jan 23rd", games: ["Cash Bash Event 6pm"] },
        { week: 9, date: "Jan. 30th", games: ["#3 vs #4 6pm", "#2 vs #1 7pm"] },
        {
          week: 10,
          date: "Feb. 6th",
          label: "Playoffs (Think Pink Game)",
          games: ["#1 Seed vs #4 Seed 5pm", "#2 Seed vs #3 Seed 6pm", "Championship Game 8pm"],
        },
        {
          week: 11,
          date: "Feb. 13th",
          label: "All-Star Game",
          games: ["#1 East vs #2 West 9am 3/4th Game", "#1 East vs #2 West 10am 5/6th Game"],
        },
      ],
    },
    {
      id: "1st-2nd",
      title: "K-2nd Grade League @ M.S.",
      teams: ["Nittany Minimart", "Glenn O. Hawbaker", "PA Warhawks"],
      weeks: [
        { week: 1, date: "Nov. 21st", games: ["#1 vs #3 4pm", "#2 vs #1 5pm"] },
        { week: 2, date: "Nov. 28th", games: ["#2 vs #3 4pm", "#1 vs #2 5pm"] },
        { week: 3, date: "Dec. 5th", games: ["#3 vs #1 4pm", "#2 vs #3 5pm"] },
        { week: 4, date: "Dec 12th", games: ["#2 vs #1 4pm", "#1 vs #3 5pm"] },
        { week: 5, date: "Dec. 19th", games: ["#3 vs #2 4pm", "#1 vs #3 5pm"] },
        { week: 6, date: "Jan. 2nd", games: ["#1 vs #3 4pm", "#2 vs #1 5pm"] },
        { week: 7, date: "Jan. 9th", games: ["#2 vs #3 4pm", "#1 vs #2 5pm"] },
        { week: 8, date: "Jan. 16th", games: ["#3 vs #1 4pm", "#2 vs #3 5pm"] },
        { week: "Cash Bash", date: "Jan 23rd", games: ["Cash Bash 6pm"] },
        { week: 9, date: "Jan. 30th", games: ["#2 vs #1 4pm", "#1 vs #3 5pm"] },
        {
          week: 10,
          date: "Feb. 6th",
          label: "Playoffs (Think Pink Game)",
          games: ["#1 Seed vs #4 Seed 5pm", "#2 Seed vs #3 Seed 6pm", "Championship Game 8pm"],
        },
        {
          week: 11,
          date: "Feb. 13th",
          label: "All-Star Game",
          games: ["#1 East vs #2 West 9am 3/4th Game", "#1 East vs #2 West 10am 5/6th Game"],
        },
      ],
    },
    {
      id: "pre-k-k",
      title: "Pre-K Grade League @ M.S.",
      teams: ["Morning Grind, LLC", "Manning Photography"],
      weeks: buildPreKWeeks(),
    },
  ],
};

function buildPreKWeeks(): ScheduleWeek[] {
  const dates = [
    "Nov. 21st",
    "Nov. 28th",
    "Dec. 5th",
    "Dec 12th",
    "Dec. 19th",
    "Jan. 2nd",
    "Jan. 9th",
    "Jan. 16th",
    "Jan. 30th",
    "Feb. 6th",
    "Feb 13th",
  ];
  const weeks: ScheduleWeek[] = [];
  let dateIndex = 0;
  for (let i = 1; i <= 11; i++) {
    if (i === 9) {
      weeks.push({ week: "Cash Bash", date: "Jan 23rd", games: ["Cash Bash 6pm"] });
      continue;
    }
    weeks.push({ week: i, date: dates[dateIndex] ?? "TBD", games: ["#2 vs #1 3pm"] });
    dateIndex += 1;
  }
  return weeks;
}

export function getElementarySchedule(seasonId: ElementarySeasonId): ElementarySchedule {
  return seasonId === "2026-27" ? elementarySchedule2026_27 : elementarySchedule2025_26;
}

export type GameResultsWeek = {
  week: number;
  label: string;
  scores: { game: string; score?: string; videoUrl?: string }[];
  playersOfTheGame: string[];
  /** League graphics (records, game breakdowns) shown under the week, grouped by division. */
  graphics?: { division: string; src: string; alt: string }[];
};

function emptyResultsWeeks(): GameResultsWeek[] {
  return Array.from({ length: 11 }, (_, i) => ({
    week: i + 1,
    label: `Week #${i + 1}`,
    scores: [],
    playersOfTheGame: [],
  }));
}

/** 2026–27 results: game scores, players of the game, videos, and league graphics. */
function withResults2026_27(weeks: GameResultsWeek[]): GameResultsWeek[] {
  weeks[0].scores = [
    { game: "Pre-K: Morning Grind vs Manning Photography", score: "Morning Grind 11, Manning Photography 10", videoUrl: "https://youtu.be/Zd3P9LPSVwk" },
    { game: "K-2nd Grade, 4pm: Nittany Minimart vs PA Warhawks", score: "PA Warhawks 18, Nittany Minimart 12", videoUrl: "https://youtu.be/tcUF8KHjWXA" },
    { game: "K-2nd Grade, 5pm: Nittany Minimart vs Glenn O. Hawbaker", score: "Glenn O. Hawbaker 14, Nittany Minimart 12", videoUrl: "https://youtu.be/dpTjhNtL4AM" },
    { game: "3rd-6th Grade, 6pm: Moshannon Valley AMVETS vs Lee Industries", score: "AMVETS 55, Lee Industries 53", videoUrl: "https://youtu.be/4qrVAxF9fbo" },
    { game: "3rd-6th Grade, 7pm: Luzier Cleaning Service vs Alexander Property and Repair & Restoration", score: "Luzier 40, Alexander Property and Repair & Restoration 31", videoUrl: "https://youtu.be/lhGZr-erThc" },
  ];
  weeks[0].playersOfTheGame = [
    "Pre-K: Maverick Foster (6 pts)",
    "K-2nd Grade: Pasquale Ricotta (8 pts), Andrew Stodart (8 pts)",
    "3rd-6th Grade: Cam Supenia (24 pts)",
  ];
  weeks[0].graphics = [
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-1/3-6-league-records.jpg", alt: "Week 1 league records, 3rd-6th grade" },
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-1/3-6-luzier-vs-alexander-b.jpg", alt: "Week 1 game breakdown: Luzier Cleaning Service vs Alexander Property and Repair & Restoration" },
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-1/3-6-amvets-vs-lee.jpg", alt: "Week 1 game breakdown: Moshannon Valley AMVETS vs Lee Industries" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-1/k-2-league-records.jpg", alt: "Week 1 league records, K-2nd grade" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-1/k-2-hawbaker-vs-nittany.jpg", alt: "Week 1 game breakdown: Glenn O. Hawbaker vs Nittany Minimart" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-1/k-2-warhawks-vs-nittany.jpg", alt: "Week 1 game breakdown: PA Warhawks vs Nittany Minimart" },
    { division: "Pre-K", src: "/images/elementary-results/2026-27/week-1/pre-k-game-breakdown.jpg", alt: "Week 1 game breakdown, Pre-K: Morning Grind vs Manning Photography" },
  ];

  weeks[1].scores = [
    { game: "Pre-K: Morning Grind vs Manning Photography", score: "Manning Photography 24, Morning Grind 22" },
    { game: "K-2nd Grade: PA Warhawks vs Glenn O. Hawbaker", score: "PA Warhawks 20, Glenn O. Hawbaker 18" },
    { game: "K-2nd Grade: Glenn O. Hawbaker vs Nittany Minimart", score: "Glenn O. Hawbaker 34, Nittany Minimart 32" },
    { game: "3rd-6th Grade: Moshannon Valley AMVETS vs Alexander Property and Repair & Restoration", score: "AMVETS 42, Alexander Property and Repair & Restoration 19" },
    { game: "3rd-6th Grade: Luzier Cleaning Service vs Lee Industries", score: "Luzier 51, Lee Industries 46" },
  ];
  weeks[1].playersOfTheGame = [
    "Pre-K: Harlow Thompson (12 pts)",
    "K-2nd Grade: Andrew Stodart (16 pts and 32 pts)",
    "3rd-6th Grade: Bo Willis (18 pts), Cam Supenia (32 pts)",
  ];
  weeks[1].graphics = [
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-2/3-6-league-records.jpg", alt: "Week 2 league records, 3rd-6th grade" },
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-2/3-6-amvets-vs-alexander-b.jpg", alt: "Week 2 game breakdown: Moshannon Valley AMVETS vs Alexander Property and Repair & Restoration" },
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-2/3-6-luzier-vs-lee.jpg", alt: "Week 2 game breakdown: Luzier Cleaning Service vs Lee Industries" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-2/k-2-league-records.jpg", alt: "Week 2 league records, K-2nd grade" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-2/k-2-warhawks-vs-hawbaker.jpg", alt: "Week 2 game breakdown: PA Warhawks vs Glenn O. Hawbaker" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-2/k-2-hawbaker-vs-nittany.jpg", alt: "Week 2 game breakdown: Glenn O. Hawbaker vs Nittany Minimart" },
    { division: "Pre-K", src: "/images/elementary-results/2026-27/week-2/pre-k-game-recap.jpg", alt: "Week 2 game recap, Pre-K: Morning Grind vs Manning Photography" },
  ];

  weeks[2].scores = [
    { game: "Pre-K: Morning Grind vs Manning Photography", score: "Morning Grind 18, Manning Photography 2" },
    { game: "K-2nd Grade: PA Warhawks vs Glenn O. Hawbaker", score: "Glenn O. Hawbaker 22, PA Warhawks 10" },
    { game: "K-2nd Grade: PA Warhawks vs Nittany Minimart", score: "PA Warhawks 26, Nittany Minimart 6" },
    { game: "3rd-6th Grade: Alexander Property and Repair & Restoration vs Lee Industries", score: "Alexander Property and Repair & Restoration 40, Lee Industries 30" },
    { game: "3rd-6th Grade: Luzier Cleaning Service vs Moshannon Valley AMVETS", score: "Luzier 54, AMVETS 45" },
  ];
  weeks[2].playersOfTheGame = [
    "Pre-K: Scoring leaders Maverick Foster, Cole Rees, Shep Kennedy (6 pts each)",
    "K-2nd Grade: Andrew Stodart (18 pts), Cayden Sipes (10 pts)",
    "3rd-6th Grade: Kyler Jarrett (16 pts), Cam Supenia (33 pts)",
  ];
  weeks[2].graphics = [
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-3/3-6-league-records.jpg", alt: "Week 3 league records, 3rd-6th grade" },
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-3/3-6-alexander-b-vs-lee.jpg", alt: "Week 3 game breakdown: Alexander Property and Repair & Restoration vs Lee Industries" },
    { division: "3rd-6th Grade", src: "/images/elementary-results/2026-27/week-3/3-6-luzier-vs-amvets.jpg", alt: "Week 3 game breakdown: Luzier Cleaning Service vs Moshannon Valley AMVETS" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-3/k-2-league-records.jpg", alt: "Week 3 league records, K-2nd grade" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-3/k-2-warhawks-vs-hawbaker.jpg", alt: "Week 3 game breakdown: PA Warhawks vs Glenn O. Hawbaker" },
    { division: "K-2nd Grade", src: "/images/elementary-results/2026-27/week-3/k-2-warhawks-vs-nittany.jpg", alt: "Week 3 game breakdown: PA Warhawks vs Nittany Minimart" },
    { division: "Pre-K", src: "/images/elementary-results/2026-27/week-3/pre-k-three-week-records.jpg", alt: "Pre-K three-week team records through Week 3" },
    { division: "Pre-K", src: "/images/elementary-results/2026-27/week-3/pre-k-game-recap.jpg", alt: "Week 3 game recap, Pre-K: Morning Grind vs Manning Photography" },
  ];

  return weeks;
}

const gameResultsBySeason: Record<ElementarySeasonId, GameResultsWeek[]> = {
  "2025-26": emptyResultsWeeks(),
  "2026-27": withResults2026_27(emptyResultsWeeks()),
};

export function getGameResultsWeeks(seasonId: ElementarySeasonId): GameResultsWeek[] {
  return gameResultsBySeason[seasonId];
}

/** @deprecated Use getGameResultsWeeks */
export const gameResultsWeeks = gameResultsBySeason["2026-27"];

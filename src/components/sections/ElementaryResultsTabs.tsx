"use client";

import Image from "next/image";
import { Tabs } from "@/components/ui/Tabs";
import type { GameResultsWeek } from "@/data/elementary-schedule";

function WeekResults({ week }: { week: GameResultsWeek }) {
  return (
    <div className="rounded-lg border border-mountie-blue/10 bg-white p-6">
      {week.scores.length === 0 && week.playersOfTheGame.length === 0 && !week.graphics?.length ? (
        <p className="text-sm text-mountie-blue/60">Scores and players of the week pending update.</p>
      ) : (
        <>
          {week.scores.length > 0 && (
            <ul className="space-y-2 text-sm text-mountie-blue/80">
              {week.scores.map((s, i) => (
                <li key={i}>
                  {s.game}
                  {s.score ? ` — ${s.score}` : ""}
                  {s.videoUrl && (
                    <>
                      {" — "}
                      <a
                        href={s.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-electric-blue hover:underline"
                      >
                        Watch Game Video
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
          {week.playersOfTheGame.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-bold uppercase text-electric-blue">Players of the Game</p>
              <ul className="mt-2 text-sm">
                {week.playersOfTheGame.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
      {week.graphics && week.graphics.length > 0 && <WeekGraphics graphics={week.graphics} />}
    </div>
  );
}

function WeekGraphics({ graphics }: { graphics: NonNullable<GameResultsWeek["graphics"]> }) {
  const divisions = Array.from(new Set(graphics.map((g) => g.division)));
  return (
    <div className="mt-8 space-y-8">
      {divisions.map((division) => (
        <div key={division}>
          <p className="text-xs font-bold uppercase text-electric-blue">{division} — Records &amp; Game Breakdowns</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {graphics
              .filter((g) => g.division === division)
              .map((g) => (
                <a
                  key={g.src}
                  href={g.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-lg border border-mountie-blue/10 bg-light-bg shadow-sm transition-shadow hover:shadow-md"
                >
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={1024}
                    height={1536}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-auto w-full"
                  />
                </a>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ElementaryResultsTabs({ weeks }: { weeks: GameResultsWeek[] }) {
  const tabs = weeks.map((week) => ({
    id: `week-${week.week}`,
    label: week.label,
    content: <WeekResults week={week} />,
  }));

  return <Tabs tabs={tabs} defaultTab={tabs[0]?.id} />;
}

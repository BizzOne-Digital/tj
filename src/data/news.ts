export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  datePublished: string;
  category: string;
  featured?: boolean;
  image?: string;
  /** Public folder path (under public/) for inline photo gallery */
  galleryFolder?: string;
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "welcome-coach-christian-treon",
    title: "Welcome to the Little Mounties, Coach Christian Treon!",
    excerpt:
      "Christian Treon joins the P-O Elementary Select Basketball Program as our 5th & 6th Grade Assistant Coach.",
    image: "/images/news/coach-christian-treon.jpg",
    content: `🏀 Welcome to the Little Mounties, Coach Christian Treon!

Please join me in welcoming Christian Treon to the P-O Elementary Select Basketball Program as our 5th & 6th Grade Assistant Coach!

Some of you may remember Christian from his playing days with the Central PA Lions. I had the opportunity to coach him for four years in AAU, and I'm excited to work with him again, this time on the bench.

Christian is a recent Claysburg High School graduate who recently coached at Claysburg High School. He wants to coach at the high school level someday, and he'll work alongside me as he develops as a coach and helps our young Mounties grow as players and teammates.

Congratulations, Christian! We're glad to have you in the P-O Basketball family. Good luck this season! 💙🤍

Coach Anderson
One Team. One Goal. One Purpose.`,
    datePublished: "2026-11-27",
    category: "Select Program",
    featured: true,
  },
  {
    slug: "po-3-on-3-league-week-1-results",
    title: "P-O 3-on-3 League — Week 1 Results",
    excerpt:
      "Week 1 is in the books! Team White went 4–0. Full scores, standings, recap, and photos from the P-O 3-on-3 Fall Basketball League.",
    image: "/images/leagues/3-on-3-week-1/week-1-results-graphic.jpg",
    galleryFolder: "images/leagues/3-on-3-week-1",
    content: `‼️🏀 P-O 3-ON-3 LEAGUE — WEEK 1 RESULTS 🏀‼️

The first week of the P-O 3-on-3 Fall Basketball League is officially in the books!

Our players competed hard, made quick decisions, worked on their individual skills, and gained valuable game experience. With every player receiving more touches and more opportunities to make plays, this league is doing exactly what it was designed to do—help our athletes develop!

## Game Results

- 🔴 Red 21, Blue 8
- ⚪ White 21, Pink 2
- ⚪ White 20, Red 9
- 🔵 Blue 21, Pink 16
- 🔴 Red 21, Pink 0
- ⚪ White 22, Blue 13
- ⚪ White 21, Pink 12
- 🔵 Blue 22, Red 9

## Standings After Week 1

- 1️⃣ White: 4–0
- 2️⃣ Red: 2–2
- 3️⃣ Blue: 2–2
- 4️⃣ Pink: 0–4

Congratulations to Team White on completing an undefeated opening week! There is still plenty of basketball remaining, and every team will have an opportunity to improve and climb the standings.

Compete. Develop. Get Better.

#POBasketball #POBrotherhood #3on3Basketball #PlayerDevelopment #GetBetterEveryDay 🏀💙🤍

## Week #1 Recap

P-O 3-ON-3 FALL LEAGUE OPENS WITH AN EXCITING FIRST WEEK

The first annual P-O 3-on-3 Fall Basketball League tipped off on Saturday, September 5, with eight games featuring Team White, Team Red, Team Blue, and Team Pink.

Team White finished the opening week undefeated at 4–0, while Team Red and Team Blue each earned two victories. Team Pink continued competing throughout the afternoon and will look to earn its first victory during Week 2.

### Game 1: Red 21, Blue 8

Team Red opened the season with a strong 21–8 victory over Team Blue. Red established control early and became the first team to earn a win in the new league. Blue continued battling but could not overcome Red’s fast start.

### Game 2: White 21, Pink 2

Team White made an impressive league debut with a 21–2 victory over Team Pink. White's performance began what would become a perfect opening week. Pink gained valuable game experience and prepared for another opportunity in the next round.

### Game 3: White 20, Red 9

Two opening-game winners met when Team White faced Team Red. White remained unbeaten by earning a 20–9 victory. Red entered the contest with momentum, but White secured its second consecutive win and moved to 2–0.

### Game 4: Blue 21, Pink 16

Team Blue earned its first victory with a competitive 21–16 win over Team Pink. Pink delivered its closest performance of the week and stayed within striking distance, but Blue finished the game successfully to even its record at 1–1.

### Game 5: Red 21, Pink 0

Team Red returned to the win column with a 21–0 victory over Team Pink. The result improved Red's record to 2–1 and kept the team near the top of the standings entering the final round.

### Game 6: White 22, Blue 13

Team White continued its outstanding start by defeating Team Blue, 22–13. Blue competed after earning a victory in the previous round, but White collected its third win and remained the league's only undefeated team.

### Game 7: White 21, Pink 12

Team White completed a perfect opening week with a 21–12 victory over Team Pink. Pink showed improvement from the teams' first meeting, scoring 10 more points in the rematch. White finished the afternoon at 4–0 and secured first place in the standings.

### Game 8: Blue 22, Red 9

Team Blue closed Week 1 with a 22–9 victory over Team Red. The win allowed Blue to finish the afternoon at 2–2, matching Red's record. Both teams ended the week two games behind undefeated Team White.

## Standings After Week 1

- White: 4–0
- Red: 2–2
- Blue: 2–2
- Pink: 0–4

Week 1 provided our athletes with more touches, more decisions, and more opportunities to develop. We look forward to watching every team continue to compete, learn, and improve throughout the season.

Compete. Develop. Get Better.`,
    datePublished: "2025-09-05",
    category: "3-on-3 League",
    featured: true,
  },
  {
    slug: "po-3-on-3-league-week-2-results",
    title: "P-O 3-on-3 League — Week 2 Results",
    excerpt:
      "Team Red and Team Pink each went 3–1 in Week 2. Full scores, week records, cumulative standings after Weeks 1–2, and recap from the P-O 3-on-3 Fall League.",
    image: "/images/leagues/3-on-3-week-2/week-2-results-graphic.jpg",
    galleryFolder: "images/leagues/3-on-3-week-2",
    content: `‼️🏀 P-O 3-ON-3 LEAGUE — WEEK 2 RESULTS 🏀‼️

Week 2 of the P-O 3-on-3 Fall Basketball League is officially complete!

Team Red and Team Pink led the way, each finishing the afternoon with a 3–1 record. Team Red opened the week with three consecutive victories before Team Pink responded with two straight wins to finish the day.

Unfortunately, Team White was unable to attend and forfeited its scheduled games.

## Week 2 Results

- 🔴 Red 22, Pink 2
- 🔴 Red 20, Blue 11
- 🩷 Pink 21, Blue 8
- 🔴 Red 21, Blue 2
- 🩷 Pink 21, Red 11
- 🩷 Pink 20, Blue 8

White Team — No-show • All games forfeited

## Week 2 Records

- 🔴 Red: 3–1
- 🩷 Pink: 3–1
- 🔵 Blue: 0–4
- ⚪ White: 0–4 — Forfeits

Every week gives our players more touches, more decisions, and more opportunities to improve. We look forward to seeing everyone return and compete during Week 3!

Compete. Develop. Get Better.

#POBasketball #LittleMounties #3on3Basketball #PlayerDevelopment #GetBetterEveryDay 🏀💙🤍

## Updated Records After Weeks 1–2

- 1️⃣ Red: 5–3
- 2️⃣ White: 4–4
- 3️⃣ Pink: 3–5
- 4️⃣ Blue: 2–6

## Week #2 Recap

P-O 3-ON-3 FALL LEAGUE CONTINUES WITH A COMPETITIVE SECOND WEEK

Week 2 of the P-O 3-on-3 Fall Basketball League took place Saturday, September 12. Team Red, Team Pink, and Team Blue competed in six games after Team White was unable to attend and forfeited its scheduled contests.

Team Red and Team Pink each finished the afternoon with three victories, while Team Blue continued gaining valuable experience against strong competition.

### Game 1: Red 22, Pink 2

Team Red started Week 2 with an impressive 22–2 victory over Team Pink. Red established control early and carried that momentum throughout the contest to earn its first victory of the afternoon.

### Game 2: Red 20, Blue 11

Team Red continued its strong start with a 20–11 victory over Team Blue. Blue competed hard and delivered a much closer challenge, but Red made enough plays to secure its second consecutive win.

### Game 3: Pink 21, Blue 8

Team Pink bounced back from its opening loss with a 21–8 victory over Team Blue. Pink responded well, earned its first win of the week, and began building momentum for the second half of the schedule.

### Game 4: Red 21, Blue 2

Team Red collected its third straight victory by defeating Team Blue, 21–2. The result moved Red to 3–0 and placed the team in position to complete an undefeated afternoon.

### Game 5: Pink 21, Red 11

Team Pink ended Red's undefeated run with a strong 21–11 victory. Pink's second consecutive win moved both teams to 3–1 and created a tie for the best record of Week 2.

### Game 6: Pink 20, Blue 8

Team Pink completed its impressive turnaround with a 20–8 victory over Team Blue. After dropping its first game, Pink won three straight contests to finish the afternoon with a 3–1 record.

## Week 2 Records

- Red: 3–1
- Pink: 3–1
- Blue: 0–4
- White: 0–4 — Forfeits

Team Red and Team Pink shared the top Week 2 record, while Team Blue continued competing and developing throughout the afternoon. Week 2 provided another valuable opportunity for our athletes to improve their skills, decision-making, teamwork, and confidence.

Compete. Develop. Get Better.`,
    datePublished: "2025-09-12",
    category: "3-on-3 League",
    featured: true,
  },
  {
    slug: "po-3-on-3-league-week-3-results",
    title: "P-O 3-on-3 League — Week 3 Results",
    excerpt:
      "Team White returned and completed a perfect 4–0 Week 3. Full scores, week records, cumulative standings after Weeks 1–3, and recap from the P-O 3-on-3 Fall League.",
    image: "/images/leagues/3-on-3-week-3/week-3-results-graphic.jpg",
    galleryFolder: "images/leagues/3-on-3-week-3",
    content: `‼️🏀 P-O 3-ON-3 FALL LEAGUE: WHITE COMPLETES A PERFECT WEEK 3 🏀‼️

Week 3 of the P-O 3-on-3 Fall Basketball League took place Saturday, September 19, with all four teams returning to action.

Team White delivered an outstanding performance and finished the afternoon undefeated at 4–0. Team Red and Team Pink each went 2–2, while Team Blue continued competing and gaining valuable experience.

## Week 3 Results

- 🩷 Pink 20, Blue 2
- ⚪ White 21, Red 17
- ⚪ White 20, Blue 4
- 🔴 Red 20, Pink 14
- 🔴 Red 20, Blue 15
- ⚪ White 21, Pink 18
- ⚪ White 20, Blue 8
- 🩷 Pink 20, Red 9

## Week 3 Records

- 1️⃣ White: 4–0
- 2️⃣ Red: 2–2
- 3️⃣ Pink: 2–2
- 4️⃣ Blue: 0–4

Congratulations to Team White on completing a perfect Week 3! Every team received more opportunities to compete, make decisions, develop skills, and grow together.

Compete. Develop. Get Better.

#POBasketball #LittleMounties #3on3Basketball #PlayerDevelopment #GetBetterEveryDay 🏀💙🤍

## Updated Records After Weeks 1–3

- 1️⃣ White: 8–4
- 2️⃣ Red: 7–5
- 3️⃣ Pink: 5–7
- 4️⃣ Blue: 2–10

## Week #3 Recap

P-O 3-ON-3 FALL LEAGUE: WHITE COMPLETES A PERFECT WEEK 3

Week 3 of the P-O 3-on-3 Fall Basketball League took place Saturday, September 19, with all four teams returning to action.

Team White delivered an outstanding performance and finished the afternoon undefeated at 4–0. Team Red and Team Pink each went 2–2, while Team Blue continued competing and gaining valuable experience.

### Game 1 — Court 2: Pink 20, Blue 2

Team Pink opened Week 3 with an impressive 20–2 victory over Team Blue. Pink established control early and started the afternoon with a strong all-around performance.

### Game 1 — Court 1: White 21, Red 17

Team White and Team Red competed in one of the closest games of the week. Red stayed within striking distance, but White finished strong and earned a hard-fought 21–17 victory.

### Game 2 — Court 2: White 20, Blue 4

Team White carried its momentum into the second round with a 20–4 win over Team Blue. The victory moved White to 2–0 and continued the team’s excellent start to Week 3.

### Game 2 — Court 1: Red 20, Pink 14

After dropping its opening game, Team Red responded with a 20–14 victory over Team Pink. Red earned its first win of the afternoon and evened its record at 1–1.

### Game 3 — Court 2: Red 20, Blue 15

Team Blue delivered its most competitive performance of the afternoon against Team Red. Blue stayed close throughout the contest, but Red secured a 20–15 victory to earn its second consecutive win.

### Game 3 — Court 1: White 21, Pink 18

Team White and Team Pink produced the closest game of Week 3. Pink challenged White from start to finish, but White held on for a 21–18 victory and improved to 3–0.

### Game 4 — Court 1: White 20, Blue 8

Team White completed its undefeated afternoon with a 20–8 victory over Team Blue. The win gave White a perfect 4–0 Week 3 record.

### Game 4 — Court 2: Pink 20, Red 9

Team Pink closed the afternoon on a strong note by defeating Team Red, 20–9. The victory allowed Pink to finish Week 3 at 2–2, matching Red’s record.

## Week 3 Records

- White: 4–0
- Red: 2–2
- Pink: 2–2
- Blue: 0–4

Week 3 provided another valuable opportunity for our athletes to improve their skills, decision-making, teamwork, and confidence.

Compete. Develop. Get Better.`,
    datePublished: "2025-09-19",
    category: "3-on-3 League",
    featured: true,
  },
  {
    slug: "po-3-on-3-league-week-4-results",
    title: "P-O 3-on-3 Fall League: White Finishes Perfect in Week 4",
    excerpt:
      "Team White went 4–0 in Week 4 on September 26. Full scores, week records, cumulative standings after Weeks 1–4, and recap from the P-O 3-on-3 Fall Basketball League.",
    image: "/images/leagues/3-on-3-week-4/week-4-results-graphic.jpg",
    galleryFolder: "images/leagues/3-on-3-week-4",
    content: `## P-O 3-ON-3 FALL LEAGUE: WHITE FINISHES PERFECT IN WEEK 4

Week 4 of the P-O 3-on-3 Fall Basketball League took place Saturday, September 26, with eight games played across two courts.

Team White delivered another outstanding performance and finished the afternoon undefeated at 4–0. Team Pink went 3–1, Team Red finished 1–3, and Team Blue continued competing and gaining valuable experience throughout the afternoon.

### GAME 1 — COURT 1

RED 21, BLUE 10

Team Red opened Week 4 with a 21–10 victory over Team Blue. Red established control during the opening round and earned its first win of the afternoon. Blue continued competing but could not overcome Red’s strong start.

### GAME 1 — COURT 2

WHITE 20, PINK 8

Team White began its undefeated afternoon with a 20–8 victory over Team Pink. White’s opening performance provided the momentum for what would become a perfect Week 4.

### GAME 2 — COURT 1

WHITE 20, RED 17

Team White and Team Red produced one of the closest games of the afternoon. Red stayed within striking distance, but White held on for a hard-fought 20–17 victory to improve to 2–0.

### GAME 2 — COURT 2

PINK 21, BLUE 8

Team Pink responded to its opening loss with a 21–8 victory over Team Blue. The win evened Pink’s record and began a three-game winning streak to close the afternoon.

### GAME 3 — COURT 1

WHITE 22, BLUE 16

Team Blue delivered a competitive performance against Team White, scoring 16 points in the closest of its four games. White answered the challenge and secured a 22–16 victory to remain undefeated.

### GAME 3 — COURT 2

PINK 21, RED 12

Team Pink continued building momentum with a 21–12 victory over Team Red. Pink’s second consecutive win moved the team to 2–1 entering the final round.

### GAME 4 — COURT 1

PINK 20, BLUE 11

Team Pink completed its strong finish by defeating Team Blue, 20–11. After dropping its opening contest, Pink won three consecutive games to finish Week 4 with a 3–1 record.

### GAME 4 — COURT 2

WHITE 21, RED 14

Team White completed its perfect afternoon with a 21–14 victory over Team Red. The win gave White its fourth victory of the day and another undefeated week in the P-O 3-on-3 Fall Basketball League.

## WEEK 4 RECORDS

- White: 4–0
- Pink: 3–1
- Red: 1–3
- Blue: 0–4

Congratulations to Team White on completing a perfect Week 4 and to every player who continued competing, learning, and developing throughout the afternoon!

COMPETE • DEVELOP • GET BETTER

#POBasketball #LittleMounties #3on3Basketball #PlayerDevelopment #GetBetterEveryDay

## Updated Records After Weeks 1–4

- White: 12–4
- Red: 8–8
- Pink: 8–8
- Blue: 2–14`,
    datePublished: "2026-09-26",
    category: "3-on-3 League",
    featured: true,
  },
  {
    slug: "youth-camp-information-on-request",
    title: "Youth Camp Information Available On Request",
    excerpt:
      "Families can contact Head Coach TJ Anderson for current youth camp dates, availability, and registration details.",
    content: `Families can contact Head Coach TJ Anderson for current youth camp dates, availability, and registration details.

Registration and scheduling details for the Annual Youth Basketball Camp are shared directly with interested families. We want to make sure every parent and athlete receives accurate, up-to-date information about dates, session structure, and what to expect on day one.

## About The Camp

Our youth camp is built around fundamentals, competitive energy, and Mountie team culture. Athletes can expect a structured environment focused on ball handling, shooting, defensive principles, and game situations — all while emphasizing teamwork, discipline, and respect.

Each session is designed to challenge players at their current level while giving them clear feedback they can apply throughout the season and in our training programs.

## Who Should Attend

The camp welcomes youth athletes who want to improve their game and learn what it means to compete as a Mountie. If you are unsure whether the camp is the right fit for your athlete, Coach Anderson is happy to discuss skill level, goals, and recommended next steps.

- Youth athletes looking to build strong fundamentals
- Players preparing for school or competitive seasons
- Families seeking a structured, character-driven camp experience

## How To Register

Camp pricing and dates may vary by season. To request the latest information, please contact Head Coach TJ Anderson by email or phone. When you reach out, include your athlete's name, grade, and any questions you have about scheduling or program fit.

We look forward to welcoming the next generation of Mounties to the gym.`,
    datePublished: "2025-09-01",
    category: "Youth Camp",
    featured: true,
  },
  {
    slug: "welcome-official-mountie-basketball-site",
    title: "Welcome to the Official Mountie Basketball Site",
    excerpt:
      "Our new digital home for programs, news, camp updates, and community stories from Philipsburg-Osceola Mountie Basketball.",
    content: `We are proud to launch the official online home of Philipsburg-Osceola Mountie Basketball — a place where families, players, alumni, and supporters can stay connected to everything happening in our program.

Whether you are interested in our Annual Youth Basketball Camp, ongoing training and development sessions, or following the latest news from the Mounties, this site is designed to keep our community informed and engaged.

## What You Will Find Here

Throughout the season, we will share program announcements, camp registration information, coaching updates, and stories that highlight the character and commitment of our athletes. Our goal is simple: make it easy for you to learn about our programs, connect with Coach Anderson, and support Mountie Basketball.

- Program details for youth camp and training
- Team and coaching staff information
- News, updates, and community highlights
- Contact information for questions and registration

## Looking Ahead

We are building toward our target launch in October 2026, and this website will continue to grow with new content, photography, and updates from the court and the classroom. If you have questions about getting involved — as a player, parent, volunteer, or supporter — we invite you to reach out anytime.

ONE TEAM. ONE GOAL. ONE PURPOSE. Thank you for being part of the Mountie family.`,
    datePublished: "2025-09-01",
    category: "Program News",
    featured: true,
  },
  {
    slug: "state-qualifier-league-2026",
    title: "Official State Qualifier League for 2026 Pennsylvania Middle School Basketball Championship",
    excerpt:
      "Mounties Youth Basketball league is now an official state qualifier league for the 2026 Pennsylvania Middle School Basketball Championship.",
    content:
      "Mounties Youth Basketball is proud to announce that our league is now an official state qualifier league for the 2026 Pennsylvania Middle School Basketball Championship. We are looking for teams to join our league.\n\nFor questions, contact mountiesyouthbasketball@gmail.com.",
    datePublished: "2025-08-01",
    category: "League News",
    featured: true,
  },
  {
    slug: "training-sessions-available",
    title: "One-on-One and Small-Group Training Available",
    excerpt:
      "Personalized basketball training with Coach Anderson — 60 minutes, $65 per player, twice weekly at the MS Gym.",
    content:
      "Mounties Youth Basketball offers one-on-one and small-group training sessions for athletes looking to elevate their game. Sessions are 60 minutes, priced at $65 per player, held twice a week at the MS Gym.\n\nSubmit a training request through our booking page and Coach Anderson will contact you to confirm availability.",
    datePublished: "2025-08-15",
    category: "Training",
    featured: true,
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug);
}

export function getArticleSlugs(): string[] {
  return newsArticles.map((a) => a.slug);
}

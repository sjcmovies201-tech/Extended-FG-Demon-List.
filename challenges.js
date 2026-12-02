/* =====================================================================
   CHALLENGE LIST. Edited exactly like the normal list in config.js.
   Open it from the three-line menu at the top left of the site.
   Points players earn here are ADDED to their normal points.

   GOLDEN RULES: keep the "quotes", keep the commas, don't delete brackets.
   ===================================================================== */

/* ---------- 1) CHALLENGE LIST SETTINGS ---------- */
const CHALLENGE_SETTINGS = {
  title: "Challenge List",                           // big title on the page
  tagline: "Short, hard challenges beaten from our group!", // small text under it
  listSize: 25,       // challenges #1 to #25 give points. After that = "legacy" (0 points)
  top1Points: 100     // how many points the #1 challenge is worth
};

/* ---------- 2) THE CHALLENGES ----------
   The FIRST one is #1, the second is #2, and so on.
   To move one, cut and paste its line. To add one, copy a whole line.
   To remove one, delete its line. Keep the comma at the end.
   requirement = the % a player needs for it to count (usually 100)
*/
const CHALLENGE_LEVELS = [
  { name: "Hopeless Hell",   creator: "StartingXY", verifier: "StartingXY", video: "https://www.youtube.com/watch?v=eE6EGXNhwRQ", gameId: "", requirement: 100 },
  { name: "Tung Tung Falltrap",   creator: "Particlez", verifier: "Particlez", video: "https://www.youtube.com/watch?v=o5AcUAb7MiI&t=39s", gameId: "153132983", requirement: 100 },
  { name: "Journeys End", creator: "StartingXY", verifier: "StartingXY", video: "https://www.youtube.com/watch?v=4aTQfqyl_NE", gameId: "", requirement: 100 },
];

/* ---------- 3) THE CHALLENGE RECORDS ----------
   Copy a line to add a record. "level" must match a challenge name above.
   progress = the percent they got (100 = beat it).
*/
const CHALLENGE_RECORDS = [
  { player: "StartingXY", level: "Hopeless Hell", progress: 100, video: "https://www.youtube.com/watch?v=eE6EGXNhwRQ" },
  { player: "Particlez", level: "Tung Tung Falltrap", progress: 100, video: "https://www.youtube.com/watch?v=o5AcUAb7MiI&t=39s" },
  { player: "StartingXY", level: "Journeys End", progress: 100, video: "https://www.youtube.com/watch?v=4aTQfqyl_NE" },
];

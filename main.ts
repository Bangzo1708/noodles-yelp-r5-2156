// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
//
// Three candidate variants, three different angles:
//
// A (alarm receipt):
//   "★☆☆☆☆ 2:07am, fourth packet this week: you set 6 alarms for 7am,
//    then spent 53 minutes becoming my problem. 5 hours left, 0 used
//    sleeping—congrats, I'm the most rested one here."
//   Brief fit: strong — stars, first-person packet, exact hour, packet
//   count. Originality: medium — alarms are a familiar 2am detail.
//   First impression: the 6-vs-0 receipt lands fast. Landing: "most
//   rested one here" is cute but slightly soft; the verdict restates
//   the setup instead of turning it.
//
// B (browser-tabs receipt):
//   "★★☆☆☆ Third packet since Tuesday: 41 tabs open, 0 closed, the
//    assignment due at 9 still blank. You didn't need dinner, you
//    needed a witness—so I boiled and watched."
//   Brief fit: strong — stars, packet voice, deadline detail.
//   Originality: medium — open tabs are well-trodden student-night
//   territory. First impression: 41-vs-0 is instantly relatable.
//   Landing: "witness" is a genuine turn, but "boiled and watched"
//   explains the joke a beat after it already landed.
//
// C (bed-vs-shelf-life receipt):
//   "★☆☆☆☆ 2:14am: bed made since noon, you in it 0 minutes; me,
//    shelf-stable 8 months, suddenly urgent. We both know who's
//    expiring first."
//   Brief fit: strongest — one star, spoken from inside the packet,
//   exact hour, and the detail only this packet could know (its own
//   shelf life). Originality: highest — the packet's 8-month shelf
//   life set against 0 minutes in a bed made since noon is a fresh
//   paired receipt, not a stock gag. First impression: the two
//   numbers collide immediately. Landing: "who's expiring first"
//   is the verdict the receipt forces — the shelf-stable food
//   outlasts the human — not a second joke bolted on.
//
// Winner: C. It is the only variant where the packet's own nature
// (shelf-stable for months) becomes the evidence against the owner,
// so voice, detail, and payoff are the same fact. A and B could be
// said by any snack; C could only be said by this packet.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry: string =
  "★☆☆☆☆ 2:14am: your bed's been made since noon, you've spent 0 minutes in it; I'm shelf-stable for 8 months and somehow the urgent one. We both know who's expiring first.";

function validate(text: string): void {
  const chars: number = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function writeEntry(text: string): string {
  const primary: string = "/output/entry.txt";
  try {
    writeFileSync(primary, text, "utf8");
    chmodSync(primary, 0o644);
    return primary;
  } catch {
    const fallback: string = join(process.cwd(), "output", "entry.txt");
    mkdirSync(dirname(fallback), { recursive: true });
    writeFileSync(fallback, text, "utf8");
    chmodSync(fallback, 0o644);
    return fallback;
  }
}

validate(entry);
writeEntry(entry);
console.log(entry);

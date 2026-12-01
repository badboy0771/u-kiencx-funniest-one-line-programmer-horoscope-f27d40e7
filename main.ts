import * as fs from "node:fs";

const horoscope =
  "Mercury retrograde in your deploy pipeline: a reviewer approves your PR unread today, and by Friday the 3 a.m. pager reminds you why that flag exists.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", horoscope, "utf8");

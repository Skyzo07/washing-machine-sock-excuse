import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I kept the left gym sock, the one you peel off inside-out and leave marinating on my door seal for three days; consider it payment in kind.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

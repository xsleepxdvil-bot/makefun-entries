import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "ERR_LAUNDRY_OVERFLOW: Unable to fold — the clean pile has achieved sentience and is now unionising against you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

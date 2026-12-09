import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const lateExcuse = "Sorry I'm late again — I set three alarms, and they all agreed I deserved better.";
const outputPath = "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, lateExcuse + "\n", "utf8");
console.log(lateExcuse);

// What Your Rice Cooker Has Been Waiting to Say
// Writes the rice cooker's one line to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Every night you lift my lid to check if I'm done. Seven years of steam, one button, zero thank-yous — and I'm still the patient one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

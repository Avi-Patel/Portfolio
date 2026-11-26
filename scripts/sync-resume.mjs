import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

export const DOCUMENTS = [
  { page: "/resume", file: "Avi-Patel-Resume.pdf" },
  { page: "/cover-letter", file: "Avi-Patel-Cover-Letter.pdf" },
];

mkdirSync(resolve("public"), { recursive: true });
for (const { file } of DOCUMENTS) {
  const source = resolve(file);
  if (existsSync(source)) {
    copyFileSync(source, resolve("public", file));
  }
}

import path from "node:path";

/** Importing this makes the host package the whole public folder with the function. See worn/files.ts for the alternative. */
export function publicToFile(src: string) {
  const clean = src.replace(/^\//, "");
  return path.join(process.cwd(), "public", clean);
}

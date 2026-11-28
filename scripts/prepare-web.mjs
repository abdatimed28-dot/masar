import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const webDir = resolve(root, "www");

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

for (const file of ["index.html", "manifest.webmanifest", "sw.js"]) {
  await cp(resolve(root, file), resolve(webDir, file));
}

await cp(resolve(root, "icons"), resolve(webDir, "icons"), { recursive: true });

console.log("Prepared Masar web bundle in ./www");

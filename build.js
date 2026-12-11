const fs = require("fs");
const path = require("path");

const root = __dirname;
const dist = path.join(root, "dist");
const skip = new Set(["dist", "node_modules", ".git", "build.js", "package.json", "package-lock.json"]);

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

function copy(from, to) {
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (from === root && skip.has(entry.name)) continue;
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(dest, { recursive: true });
      copy(src, dest);
    } else {
      fs.copyFileSync(src, dest);
    }
  }
}

copy(root, dist);
console.log("Build concluído: arquivos copiados para dist/");

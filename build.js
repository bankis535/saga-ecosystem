const fs = require("fs");
const path = require("path");

const requiredFiles = [
  "public/index.html",
  "public/manifest.json",
  "public/sw.js",
  "public/logo.png"
];

console.log("=== Saga Ecosystem Build Check ===");

let missing = [];
for (const file of requiredFiles) {
  const fullPath = path.join(process.cwd(), file);
  if (!fs.existsSync(fullPath)) {
    missing.push(file);
    console.warn(`[WARN] Berkas belum ditemukan: ${file}`);
  } else {
    console.log(`[OK]   ${file}`);
  }
}

if (missing.includes("public/logo.png")) {
  console.warn(
    "[INFO] Pastikan Anda mengunggah file logo.png ke folder public/logo.png di repositori GitHub."
  );
}

console.log("=== Build selesai ===");
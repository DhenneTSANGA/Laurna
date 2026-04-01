import { exec } from "child_process";
import fs from "fs";
import path from "path";

const inputDir = "./public/videos";
const outputDir = "./public/videos-optimized";

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(inputDir).filter((file) =>
  /\.mp4$/i.test(file)
);

files.forEach((file) => {
  const inputPath = path.join(inputDir, file);
  const outputPath = path.join(outputDir, file);

  // H.265 + CRF 28 = bon compromis qualité/poids
  const cmd = `ffmpeg -i "${inputPath}" -vcodec libx265 -crf 28 -preset medium -acodec aac "${outputPath}"`;

  console.log("⏳ Optimisation vidéo :", file);

  exec(cmd, (err, stdout, stderr) => {
    if (err) {
      console.error("❌ Erreur sur", file, ":", err.message);
      return;
    }
    console.log("✅ Vidéo optimisée :", file);
  });
});

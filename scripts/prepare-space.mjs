import { mkdir } from "node:fs/promises";
import sharp from "sharp";

// Static export has no image optimizer. Keep the original art for future edits.
await mkdir("public/space", { recursive: true });
for (const file of ["uranus.jpg", "asteroid.png", "neptune.jpg", "mars.jpg",
                    "astronaut.jpg", "moon.jpg", "space_station.png", "jupiter.jpg"]) {
    const size = file === "jupiter.jpg" ? 768 : 192;
    await sharp("public/" + file)
        .resize(size, size, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 88 })
        .toFile("public/space/" + file.split(".")[0] + ".webp");
}

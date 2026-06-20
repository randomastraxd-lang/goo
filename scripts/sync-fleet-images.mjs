import fs from "fs";
import path from "path";

const UA = "DSGOO-Rental/1.0 (contact: hello@dsgoo.in)";
const OUT = path.join(process.cwd(), "public", "vehicles");

/** Verified unique image URLs per fleet model */
const FLEET_IMAGES = {
  alto: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Maruti_Suzuki_-_Alto_800_LXi_-_Kolkata_2013-04-15_7871.JPG/1280px-Maruti_Suzuki_-_Alto_800_LXi_-_Kolkata_2013-04-15_7871.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Alto800.jpg/1280px-Alto800.jpg",
  ],
  eon: [
    "https://upload.wikimedia.org/wikipedia/commons/c/c9/Hyundai_Eon_Front.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/4e/Hyundai_Eon_Rear.jpg",
  ],
  i10: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Hyundai_i10_in_blue.jpg/1280px-Hyundai_i10_in_blue.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/2020_Hyundai_i10_Premium_1.0_%281%29.jpg/1280px-2020_Hyundai_i10_Premium_1.0_%281%29.jpg",
  ],
  swift: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Maruti_Suzuki_Swift_2092.JPG/1280px-Maruti_Suzuki_Swift_2092.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Maruti_Suzuki_Swift_2093.JPG/1280px-Maruti_Suzuki_Swift_2093.JPG",
  ],
  magnite: [
    "https://upload.wikimedia.org/wikipedia/commons/2/20/2020_Nissan_Magnite_front_view_%28India%29_03.png",
    "https://upload.wikimedia.org/wikipedia/commons/f/f1/2020_Nissan_Magnite_front_view_%28India%29_02.png",
  ],
  fronx: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Suzuki_Fronx_%2854380894571%29.jpg/1280px-Suzuki_Fronx_%2854380894571%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Suzuki_Fronx_%2854381289130%29.jpg/1280px-Suzuki_Fronx_%2854381289130%29.jpg",
  ],
  scorpio: [
    "https://livocarelabs.in/wp-content/uploads/2026/06/image.webp",
  ],
  thar: [
    "https://livocarelabs.in/wp-content/uploads/2026/06/mahindra-thar-1.webp",
  ],
  "bolero-neo": [
    "https://livocarelabs.in/wp-content/uploads/2026/06/20251007110132_Mahindra_Bolero_Neo_Concrete_Grey_Dual_Tone1.webp",
  ],
  "bolero-classic": [
    "https://livocarelabs.in/wp-content/uploads/2026/06/DIAMOND-WHITE.webp",
  ],
  innova: [
    "https://livocarelabs.in/wp-content/uploads/2026/06/Toyota_Innova_Crysta_exterior_10_182ffbab99.webp",
  ],
  hunter: [
    "https://upload.wikimedia.org/wikipedia/commons/d/dd/Royal_Enfield_Hunter_350_Rebel_balck.png",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Hunter_350_side_view_India_Model.png/1280px-Hunter_350_side_view_India_Model.png",
  ],
  r15: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Yamaha_R15_v4_bike.jpg/1280px-Yamaha_R15_v4_bike.jpg",
  ],
  duke: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/KTM_390_Duke_%282017%29.jpg/1280px-KTM_390_Duke_%282017%29.jpg",
  ],
  pulsar: [
    "https://upload.wikimedia.org/wikipedia/commons/f/f0/Red_Bajaj_Pulsar_outside_hotel_in_Goa.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/4a/Black_Bajaj_Pulsar_200.jpg",
  ],
  apache: [
    "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/TVS_Apache_RTR_160_4V.jpg/1280px-TVS_Apache_RTR_160_4V.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Apache_RTR_160_4V.jpg/1280px-Apache_RTR_160_4V.jpg",
  ],
};

async function download(url, dest) {
  const res = await fetch(url, { headers: { "User-Agent": UA } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
}

const manifest = {};

for (const [key, urls] of Object.entries(FLEET_IMAGES)) {
  const localPaths = [];
  for (let i = 0; i < urls.length; i++) {
    const ext = urls[i].includes(".webp") ? "webp" : urls[i].includes(".png") ? "png" : "jpg";
    const rel = `/vehicles/${key}/${i + 1}.${ext}`;
    const dest = path.join(OUT, key, `${i + 1}.${ext}`);
    process.stdout.write(`Downloading ${key}/${i + 1}... `);
    try {
      await download(urls[i], dest);
      localPaths.push(rel);
      console.log("ok");
    } catch (err) {
      console.log("FAIL", err.message);
    }
    await new Promise((r) => setTimeout(r, 800));
  }
  if (localPaths.length > 0) manifest[key] = localPaths;
}

fs.writeFileSync(
  path.join(process.cwd(), "src", "data", "fleet-image-manifest.json"),
  JSON.stringify(manifest, null, 2)
);
console.log("Done. Models:", Object.keys(manifest).length);

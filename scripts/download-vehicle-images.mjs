import fs from "fs";
import path from "path";
import https from "https";

const catalog = {
  alto: {
    local: ["/vehicles/alto/1.jpg", "/vehicles/alto/2.jpg", "/vehicles/alto/3.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/6/60/Maruti_Suzuki_-_Alto_800_LXi_-_Kolkata_2013-04-15_7871.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Suzuki_Alto_800_GL_2013_%289453594959%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/8e/Suzuki_Alto_green_hl.jpg",
    ],
  },
  i10: {
    local: ["/vehicles/i10/1.jpg", "/vehicles/i10/2.jpg", "/vehicles/i10/3.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/4/49/Hyundai_i10_in_blue.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/8a/2021_Hyundai_Grand_i10_Nios_1.0AT_Standard_red_front_view_in_Brunei.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/1e/Hyundai_i10_in_Indore.JPG",
    ],
  },
  swift: {
    local: ["/vehicles/swift/1.jpg", "/vehicles/swift/2.jpg", "/vehicles/swift/3.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/4/43/Maruti_Suzuki_Swift_4456.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/8/86/Maruti_Suzuki_Swift_2093.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/d/d2/Maruti_Suzuki_Swift_2092.JPG",
    ],
  },
  fronx: {
    local: ["/vehicles/fronx/1.jpg", "/vehicles/fronx/2.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/d/d1/Suzuki_Fronx_%2854380894571%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/f/f6/Suzuki_Fronx_%2854381289130%29.jpg",
    ],
  },
  scorpio: {
    local: ["/vehicles/scorpio/1.jpg", "/vehicles/scorpio/2.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/d/dc/Indian_army_mahindra_scorpio.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/7/7e/Mahindra_Scorpio_zipping_by.jpg",
    ],
  },
  thar: {
    local: ["/vehicles/thar/1.jpg", "/vehicles/thar/2.jpg", "/vehicles/thar/3.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/9/91/Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_01.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/12/Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_02.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/13/Mahindra_Thar_Photoshoot_At_Perupalem_Beach_%28West_Godavari_District%2CAP%2CIndia_%29_Djdavid.jpg",
    ],
  },
  bolero: {
    local: ["/vehicles/bolero/1.jpg", "/vehicles/bolero/2.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/4/4e/Mahindra_Bolero_Camper.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/0/04/HOME_MSMOTORS.jpg",
    ],
  },
  hunter: {
    local: ["/vehicles/hunter/1.png", "/vehicles/hunter/2.png"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/4/42/Hunter_350_side_view_India_Model.png",
      "https://upload.wikimedia.org/wikipedia/commons/d/dd/Royal_Enfield_Hunter_350_Rebel_balck.png",
    ],
  },
  r15: {
    local: ["/vehicles/r15/1.jpg", "/vehicles/r15/2.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/6/6e/Yamaha_R15_v4_bike.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/4/4f/Modified_Yamaha_R15_V4_-_Nexus_by_Safayet_Showrav.jpg",
    ],
  },
  duke: {
    local: ["/vehicles/duke/1.jpg", "/vehicles/duke/2.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/8/8f/KTM_390_Duke_%282017%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/5/5a/KTM_200_Duke.jpg",
    ],
  },
  pulsar: {
    local: ["/vehicles/pulsar/1.jpg", "/vehicles/pulsar/2.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/f/f0/Red_Bajaj_Pulsar_outside_hotel_in_Goa.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/4/4a/Black_Bajaj_Pulsar_200.jpg",
    ],
  },
  apache: {
    local: ["/vehicles/apache/1.jpg", "/vehicles/apache/2.jpg", "/vehicles/apache/3.jpg"],
    sources: [
      "https://upload.wikimedia.org/wikipedia/commons/c/c7/TVS_Apache_RTR_160_4V.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/5/5e/Apache_RTR_160_4V.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/9/9c/TVS_Apache_RTR_160_4V_%2853416%29.jpg",
    ],
  },
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https
      .get(url, { headers: { "User-Agent": "DSGOO-Rental/1.0" } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          file.close();
          if (fs.existsSync(dest)) fs.unlinkSync(dest);
          return download(res.headers.location, dest).then(resolve).catch(reject);
        }
        if (res.statusCode !== 200) {
          file.close();
          if (fs.existsSync(dest)) fs.unlinkSync(dest);
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        res.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve();
        });
      })
      .on("error", reject);
  });
}

async function main() {
  const base = path.join(process.cwd(), "public", "vehicles");
  fs.mkdirSync(base, { recursive: true });

  for (const [key, entry] of Object.entries(catalog)) {
    const dir = path.join(base, key);
    fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < entry.sources.length; i++) {
      const ext = path.extname(entry.local[i]);
      const dest = path.join(dir, `${i + 1}${ext}`);
      try {
        process.stdout.write(`Downloading ${key}/${i + 1}... `);
        await download(entry.sources[i], dest);
        console.log("OK");
      } catch (e) {
        console.log("FAILED:", e.message);
      }
      await new Promise((r) => setTimeout(r, 2500));
    }
  }
}

main();

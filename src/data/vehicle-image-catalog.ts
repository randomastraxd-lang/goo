/**
 * Model-specific vehicle images from Wikimedia Commons.
 * Each model has unique photos — no image is shared across vehicles.
 */

export interface ModelImageSet {
  brand: string;
  model: string;
  aliases?: string[];
  images: string[];
}

const W = "https://upload.wikimedia.org/wikipedia/commons";

export const vehicleImageCatalog: Record<string, ModelImageSet> = {
  alto: {
    brand: "Maruti Suzuki",
    model: "Alto",
    aliases: ["alto", "alto 800"],
    images: [
      `${W}/thumb/6/60/Maruti_Suzuki_-_Alto_800_LXi_-_Kolkata_2013-04-15_7871.JPG/1280px-Maruti_Suzuki_-_Alto_800_LXi_-_Kolkata_2013-04-15_7871.JPG`,
      `${W}/thumb/6/6e/Suzuki_Alto_800_GL_2013_%289453594959%29.jpg/1280px-Suzuki_Alto_800_GL_2013_%289453594959%29.jpg`,
      `${W}/thumb/8/8e/Suzuki_Alto_green_hl.jpg/1280px-Suzuki_Alto_green_hl.jpg`,
    ],
  },
  i10: {
    brand: "Hyundai",
    model: "i10",
    aliases: ["grand i10", "grand i10 nios", "i10 nios"],
    images: [
      `${W}/thumb/4/49/Hyundai_i10_in_blue.jpg/1280px-Hyundai_i10_in_blue.jpg`,
      `${W}/thumb/8/8a/2021_Hyundai_Grand_i10_Nios_1.0AT_Standard_red_front_view_in_Brunei.jpg/1280px-2021_Hyundai_Grand_i10_Nios_1.0AT_Standard_red_front_view_in_Brunei.jpg`,
      `${W}/1/1e/Hyundai_i10_in_Indore.JPG`,
    ],
  },
  swift: {
    brand: "Maruti Suzuki",
    model: "Swift",
    images: [
      `${W}/4/43/Maruti_Suzuki_Swift_4456.JPG`,
      `${W}/thumb/8/86/Maruti_Suzuki_Swift_2093.JPG/1280px-Maruti_Suzuki_Swift_2093.JPG`,
      `${W}/thumb/d/d2/Maruti_Suzuki_Swift_2092.JPG/1280px-Maruti_Suzuki_Swift_2092.JPG`,
    ],
  },
  fronx: {
    brand: "Maruti Suzuki",
    model: "Fronx",
    images: [
      `${W}/thumb/d/d1/Suzuki_Fronx_%2854380894571%29.jpg/1280px-Suzuki_Fronx_%2854380894571%29.jpg`,
      `${W}/thumb/f/f6/Suzuki_Fronx_%2854381289130%29.jpg/1280px-Suzuki_Fronx_%2854381289130%29.jpg`,
    ],
  },
  scorpio: {
    brand: "Mahindra",
    model: "Scorpio",
    aliases: ["scorpio n", "scorpio-n"],
    images: [
      `${W}/d/dc/Indian_army_mahindra_scorpio.jpg`,
      `${W}/7/7e/Mahindra_Scorpio_zipping_by.jpg`,
    ],
  },
  thar: {
    brand: "Mahindra",
    model: "Thar",
    images: [
      `${W}/thumb/9/91/Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_01.jpg/1280px-Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_01.jpg`,
      `${W}/thumb/1/12/Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_02.jpg/1280px-Mahindra_Thar_SUV_in_%22Red_Rage%22_color_at_Ashiana_Brahmanda%2C_East_Singbhum_India_%28Ank_Kumar%2C_Infosys_limited%29_02.jpg`,
      `${W}/thumb/1/13/Mahindra_Thar_Photoshoot_At_Perupalem_Beach_%28West_Godavari_District%2CAP%2CIndia_%29_Djdavid.jpg/1280px-Mahindra_Thar_Photoshoot_At_Perupalem_Beach_%28West_Godavari_District%2CAP%2CIndia_%29_Djdavid.jpg`,
    ],
  },
  bolero: {
    brand: "Mahindra",
    model: "Bolero Neo",
    aliases: ["bolero neo", "bolero"],
    images: [
      `${W}/4/4e/Mahindra_Bolero_Camper.jpg`,
      `${W}/0/04/HOME_MSMOTORS.jpg`,
    ],
  },
  hunter: {
    brand: "Royal Enfield",
    model: "Hunter 350",
    aliases: ["hunter", "hunter 350"],
    images: [
      `${W}/thumb/4/42/Hunter_350_side_view_India_Model.png/1280px-Hunter_350_side_view_India_Model.png`,
      `${W}/d/dd/Royal_Enfield_Hunter_350_Rebel_balck.png`,
    ],
  },
  r15: {
    brand: "Yamaha",
    model: "R15",
    aliases: ["r15 v4", "yzf-r15"],
    images: [
      `${W}/thumb/6/6e/Yamaha_R15_v4_bike.jpg/1280px-Yamaha_R15_v4_bike.jpg`,
      `${W}/thumb/4/4f/Modified_Yamaha_R15_V4_-_Nexus_by_Safayet_Showrav.jpg/1280px-Modified_Yamaha_R15_V4_-_Nexus_by_Safayet_Showrav.jpg`,
    ],
  },
  duke: {
    brand: "KTM",
    model: "Duke",
    aliases: ["duke 250", "250 duke", "ktm duke 250"],
    images: [
      `${W}/thumb/8/8f/KTM_390_Duke_%282017%29.jpg/1280px-KTM_390_Duke_%282017%29.jpg`,
      `${W}/thumb/5/5a/KTM_200_Duke.jpg/1280px-KTM_200_Duke.jpg`,
    ],
  },
  pulsar: {
    brand: "Bajaj",
    model: "Pulsar",
    aliases: ["pulsar ns200", "ns200", "pulsar 200"],
    images: [
      `${W}/f/f0/Red_Bajaj_Pulsar_outside_hotel_in_Goa.jpg`,
      `${W}/4/4a/Black_Bajaj_Pulsar_200.jpg`,
    ],
  },
  apache: {
    brand: "TVS",
    model: "Apache",
    aliases: ["apache rtr 160", "apache rtr 160 4v", "rtr 160"],
    images: [
      `${W}/thumb/c/c7/TVS_Apache_RTR_160_4V.jpg/1280px-TVS_Apache_RTR_160_4V.jpg`,
      `${W}/thumb/5/5e/Apache_RTR_160_4V.jpg/1280px-Apache_RTR_160_4V.jpg`,
      `${W}/thumb/9/9c/TVS_Apache_RTR_160_4V_%2853416%29.jpg/1280px-TVS_Apache_RTR_160_4V_%2853416%29.jpg`,
    ],
  },
};

export const seedVehicleImageKeys: Record<string, string> = {
  "v-alto": "alto",
  "v-i10": "i10",
  "v-swift": "swift",
  "v-fronx": "fronx",
  "v-scorpio": "scorpio",
  "v-thar": "thar",
  "v-bolero": "bolero",
  "v-hunter": "hunter",
  "v-r15": "r15",
  "v-duke": "duke",
  "v-pulsar": "pulsar",
  "v-apache": "apache",
};

export function getCatalogImages(key: string): string[] {
  return vehicleImageCatalog[key]?.images ?? [];
}

export function getHeroImageForModel(modelKey: string): string {
  return getCatalogImages(modelKey)[0] ?? "/vehicles/placeholder.svg";
}

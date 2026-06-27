export interface ImageEntry {
  file: string; // path under /personas/
  sourceUrl: string; // where the photo came from
  license: string; // e.g. "CC BY-SA 4.0", "Public domain"
  attribution: string; // author / credit line for the About page
}

/**
 * Persona id -> image metadata. Portraits live in public/personas/{id}.jpg and
 * were sourced from Wikipedia / Wikimedia Commons (free licences only).
 *
 * Personas with NO entry render no picture at all (Avatar returns null): the
 * four archetype_* figures are fictional, and a couple of real figures have no
 * free-licensed photo available. The About screen lists these credits
 * automatically; CC-BY licences require the attribution.
 *
 * Regenerate with: python3 scripts/fetch_portraits.py
 */
export const IMAGE_MANIFEST: Record<string, ImageEntry> = {
  anura_dissanayake: {
    file: "anura_dissanayake.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dissanayake_2026.jpg",
    license: "GODL-India",
    attribution: "Prime Minister's Office, via Wikimedia Commons",
  },
  arjuna_ranatunga: {
    file: "arjuna_ranatunga.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Arjuna_Ranatunga.jpg",
    license: "Public domain",
    attribution: "U.S. Embassy Colombo, Sri Lanka, via Wikimedia Commons",
  },
  basil_rajapaksa: {
    file: "basil_rajapaksa.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Basil_Rajapaksa.JPG",
    license: "CC BY-SA 4.0",
    attribution: "Anuradha Dullewe Wijeyeratne, via Wikimedia Commons",
  },
  champika_ranawaka: {
    file: "champika_ranawaka.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Patali_Champika_Ranawaka_Photo.jpg",
    license: "CC BY-SA 4.0",
    attribution: "Muvindu.JHU, via Wikimedia Commons",
  },
  chandrika_kumaratunga: {
    file: "chandrika_kumaratunga.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chandrika_Kumaratunga_with_PM_Modi_(cropped).jpg",
    license: "GODL-India",
    attribution: "Prime Minister's Office, via Wikimedia Commons",
  },
  dinesh_gunawardena: {
    file: "dinesh_gunawardena.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dinesh_Gunawardena_(cropped).jpg",
    license: "Public domain",
    attribution: "U.S. Department of State from United States, via Wikimedia Commons",
  },
  eran_wickramaratne: {
    file: "eran_wickramaratne.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Eran_Wickramaratne.jpg",
    license: "CC BY 2.0",
    attribution: "Vikalpa Sri Lanka, via Wikimedia Commons",
  },
  gotabaya_rajapaksa: {
    file: "gotabaya_rajapaksa.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gotabaya_Rajapaksa_November_2019_crop.jpg",
    license: "GODL-India",
    attribution: "Government of India, via Wikimedia Commons",
  },
  harsha_de_silva: {
    file: "harsha_de_silva.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Harsha_de_Silva_Portrait.jpg",
    license: "CC0",
    attribution: "AaronGodss7, via Wikimedia Commons",
  },
  karu_jayasuriya: {
    file: "karu_jayasuriya.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Former_Speaker_Karu_Jayasuriya.jpg",
    license: "CC0",
    attribution: "AaronGodss7, via Wikimedia Commons",
  },
  ma_sumanthiran: {
    file: "ma_sumanthiran.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:M._A._Sumanthiran.jpg",
    license: "OGL 2",
    attribution: "Unknown author, via Wikimedia Commons",
  },
  mahinda_rajapaksa: {
    file: "mahinda_rajapaksa.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_former_President_of_Sri_Lanka,_Mr._Mahinda_Rajapaksa_meeting_the_Prime_Minister,_Shri_Narendra_Modi,_in_New_Delhi_on_September_12,_2018_(1)_(cropped).JPG",
    license: "GODL-India",
    attribution: "Prime Minister's Office, via Wikimedia Commons",
  },
  maithripala_sirisena: {
    file: "maithripala_sirisena.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Maithripala-_Russia_(portrait).jpg",
    license: "CC BY 4.0",
    attribution: "Kremlin.ru, via Wikimedia Commons",
  },
  mangala_samaraweera: {
    file: "mangala_samaraweera.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mangala_Samaraweera.jpg",
    license: "CC BY 2.0",
    attribution: "Foreign and Commonwealth Office, via Wikimedia Commons",
  },
  mano_ganesan: {
    file: "mano_ganesan.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mano_Ganesan.jpg",
    license: "CC BY 2.0",
    attribution: "Vikalpa | Groundviews | Maatram | CPA] from Sri Lanka, via Wikimedia Commons",
  },
  namal_rajapaksa: {
    file: "namal_rajapaksa.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Namal_Rajapaksa_in_2026.png",
    license: "CC0",
    attribution: "Dasun Kaveesha De Silva Gunasekera, via Wikimedia Commons",
  },
  ranil_wickremesinghe: {
    file: "ranil_wickremesinghe.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:President_Dr_Muizzu_meets_Sri_Lankan_President_Ranil_Wickremesinghe_(cropped).jpg",
    license: "CC BY 4.0",
    attribution: "The President's Office, via Wikimedia Commons",
  },
  rauff_hakeem: {
    file: "rauff_hakeem.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rauff_Hakeem.jpg",
    license: "Public domain",
    attribution: "U.S. Embassy Colombo, Sri Lanka, via Wikimedia Commons",
  },
  sajith_premadasa: {
    file: "sajith_premadasa.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sajith_Premadasa_(portrait).png",
    license: "CC BY-SA 4.0",
    attribution: "Reda Raouchaia, via Wikimedia Commons",
  },
  sanath_jayasuriya: {
    file: "sanath_jayasuriya.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sanath_jayasuriya_portrait.jpg",
    license: "CC BY 2.0",
    attribution: "User:Chamal_N, via Wikimedia Commons",
  },
  sarath_fonseka: {
    file: "sarath_fonseka.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fonseka_Press_Conference.jpg",
    license: "CC BY 2.0",
    attribution: "Indi Samarajiva, via Wikimedia Commons",
  },
  tilvin_silva: {
    file: "tilvin_silva.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Tilvyn_silva.jpg",
    license: "CC BY-SA 4.0",
    attribution: "Uthmax, via Wikimedia Commons",
  },
  wimal_weerawansa: {
    file: "wimal_weerawansa.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:WimalWeerawansa.jpg",
    license: "CC BY-SA 4.0",
    attribution: "Ajith Pitigala, via Wikimedia Commons",
  },
};

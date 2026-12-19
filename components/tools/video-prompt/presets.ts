import type { Locale } from "@/lib/i18n";
import type { Lang } from "./builder";
import type { VideoPromptState } from "./state";

// Ten complete setups, one per kind of film. The free text exists in both
// prompt languages, because the rules never translate what is typed. `pool`
// holds the options that also suit the same scene: Randomize draws from it,
// so a random setup is still a coherent one.

type Words = Partial<Pick<VideoPromptState, "subject" | "action" | "environment" | "background" | "negative" | "sound" | "reference" | "startFrame" | "endFrame" | "scenes">>;
type Look = { timeOfDay: string; weather: string; lighting: string[] };

export type Preset = {
  id: string;
  label: Record<Locale, string>;
  setup: Partial<VideoPromptState>;
  words: Record<Lang, Words>;
  pool: { looks: Look[]; moods: string[]; camera: string[]; lenses: string[] };
};

export const presets: Preset[] = [
  {
    id: "architectural-commercial",
    label: { en: "Architectural commercial", tr: "Mimari reklam filmi" },
    setup: {
      timeOfDay: "sunset", weather: "clear", mood: "calm", style: "architectural-viz", camera: ["push-in", "parallax"], lens: "24mm", lighting: ["golden-hour", "soft-shadows"],
      format: "16:9", duration: 8, resolution: "1080p", fps: "24", motion: 2, cameraSpeed: "slow", realism: 5, architecturalConsistency: true,
    },
    words: {
      en: {
        subject: "A contemporary concrete and glass residence with a cantilevered upper floor",
        action: "Sheer curtains move slightly behind the glass while the light shifts across the facade",
        environment: "a landscaped hillside plot with a still reflecting pool",
        background: "low hills and a clear horizon",
        negative: "people, cars, lens distortion",
        sound: "soft wind, distant birds, a low ambient pad",
      },
      tr: {
        subject: "Üst katı konsol çıkan, brüt beton ve camdan çağdaş bir konut",
        action: "Camın ardındaki tül perdeler hafifçe kıpırdıyor, ışık cephe boyunca yavaşça kayıyor",
        environment: "durgun bir yansıma havuzu olan, peyzajı yapılmış yamaç arazisi",
        background: "alçak tepeler ve açık bir ufuk",
        negative: "insanlar, arabalar, lens bozulması",
        sound: "hafif rüzgâr, uzaktan kuş sesleri, alçak bir ambiyans",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "sunset", weather: "clear", lighting: ["golden-hour", "soft-shadows"] },
        { timeOfDay: "dusk", weather: "clear", lighting: ["blue-hour"] },
        { timeOfDay: "morning", weather: "fog", lighting: ["daylight", "volumetric"] },
      ],
      moods: ["calm", "luxurious", "warm"],
      camera: ["push-in", "parallax", "crane", "drone-ascending", "orbit"],
      lenses: ["14mm", "24mm", "35mm"],
    },
  },
  {
    id: "luxury-real-estate",
    label: { en: "Luxury real estate", tr: "Lüks gayrimenkul" },
    setup: {
      timeOfDay: "morning", weather: "clear", mood: "luxurious", style: "photoreal", camera: ["dolly-in", "rack-focus"], lens: "35mm", lighting: ["daylight", "soft-shadows"],
      format: "16:9", duration: 10, resolution: "4K", fps: "24", motion: 1, cameraSpeed: "slow", realism: 5, architecturalConsistency: true, objectConsistency: true,
    },
    words: {
      en: {
        subject: "The living room of a penthouse with floor-to-ceiling windows, a stone fireplace and a low linen sofa",
        action: "Daylight moves slowly across the oak floor and the curtains breathe with the air from the terrace",
        environment: "a high floor above the city",
        background: "the skyline and the sea beyond the terrace",
        negative: "people, clutter, fisheye distortion, blown-out windows",
        sound: "quiet room tone, a faint city hum",
      },
      tr: {
        subject: "Tavandan zemine pencereleri, taş şöminesi ve alçak keten koltuğu olan bir çatı katı salonu",
        action: "Gün ışığı meşe zeminde yavaşça ilerliyor, perdeler terastan gelen havayla hafifçe dalgalanıyor",
        environment: "şehrin üzerinde, yüksek bir kat",
        background: "terasın ötesinde şehir silüeti ve deniz",
        negative: "insanlar, dağınıklık, balık gözü bozulması, patlamış pencereler",
        sound: "sakin oda sesi, uzaktan hafif şehir uğultusu",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "morning", weather: "clear", lighting: ["daylight", "soft-shadows"] },
        { timeOfDay: "sunset", weather: "clear", lighting: ["golden-hour"] },
        { timeOfDay: "dusk", weather: "clear", lighting: ["blue-hour", "cinematic"] },
      ],
      moods: ["luxurious", "calm", "warm"],
      camera: ["dolly-in", "rack-focus", "parallax", "pull-back", "push-in"],
      lenses: ["24mm", "35mm", "50mm"],
    },
  },
  {
    id: "product-commercial",
    label: { en: "Product commercial", tr: "Ürün reklamı" },
    setup: {
      mood: "luxurious", style: "commercial", camera: ["orbit", "push-in"], lens: "macro", lighting: ["studio", "volumetric"],
      format: "1:1", duration: 6, resolution: "1080p", fps: "30", motion: 2, cameraSpeed: "slow", realism: 5, objectConsistency: true,
    },
    words: {
      en: {
        subject: "A matte ceramic perfume bottle with a brushed metal cap",
        action: "A thin veil of mist drifts past as the bottle turns a quarter of the way round",
        environment: "a seamless dark studio surface covered by a shallow layer of water",
        background: "a soft backdrop that falls off to black",
        negative: "fingerprints, dust, changing label text",
        sound: "a low sub pulse, a glass chime on the last frame",
      },
      tr: {
        subject: "Fırçalanmış metal kapaklı, mat seramik bir parfüm şişesi",
        action: "Şişe çeyrek tur dönerken önünden ince bir sis tabakası süzülüyor",
        environment: "üzeri sığ bir su tabakasıyla kaplı, kesintisiz koyu stüdyo zemini",
        background: "siyaha doğru sönen yumuşak bir fon",
        negative: "parmak izi, toz, değişen etiket yazısı",
        sound: "alçak bir bas vuruşu, son karede cam tınısı",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "", weather: "", lighting: ["studio", "volumetric"] },
        { timeOfDay: "", weather: "", lighting: ["studio", "soft-shadows"] },
        { timeOfDay: "", weather: "", lighting: ["cinematic", "neon"] },
      ],
      moods: ["luxurious", "mysterious", "futuristic"],
      camera: ["orbit", "push-in", "rack-focus", "parallax", "crane"],
      lenses: ["macro", "85mm", "50mm"],
    },
  },
  {
    id: "automotive-film",
    label: { en: "Automotive film", tr: "Otomotiv filmi" },
    setup: {
      timeOfDay: "sunset", weather: "clear", mood: "epic", style: "cinematic-film", camera: ["tracking", "drone-ascending"], lens: "anamorphic", lighting: ["golden-hour", "cinematic"],
      format: "21:9", duration: 10, resolution: "4K", fps: "24", motion: 4, cameraSpeed: "fast", realism: 5, objectConsistency: true,
    },
    words: {
      en: {
        subject: "A dark grey electric coupe with its headlights on",
        action: "It drives at speed through the bends, the tyres lifting a light spray from the road",
        environment: "a winding coastal road cut into the cliffs",
        background: "the open sea and a low sun",
        negative: "other cars, number plate text, deforming wheels",
        sound: "electric motor whine, tyre noise, wind",
      },
      tr: {
        subject: "Farları açık, koyu gri elektrikli bir coupe",
        action: "Virajlardan hızla geçiyor, lastikler yoldan hafif bir su zerresi kaldırıyor",
        environment: "kayalıklara oyulmuş, kıvrımlı bir sahil yolu",
        background: "açık deniz ve alçalmış güneş",
        negative: "başka arabalar, plaka yazısı, biçimi bozulan jantlar",
        sound: "elektrik motoru vınlaması, lastik sesi, rüzgâr",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "sunset", weather: "clear", lighting: ["golden-hour", "cinematic"] },
        { timeOfDay: "night", weather: "rain", lighting: ["night", "neon"] },
        { timeOfDay: "dawn", weather: "fog", lighting: ["volumetric", "cinematic"] },
      ],
      moods: ["epic", "dramatic", "energetic"],
      camera: ["tracking", "drone-ascending", "drone-forward", "fpv", "orbit", "whip-pan"],
      lenses: ["anamorphic", "24mm", "35mm"],
    },
  },
  {
    id: "logo-animation",
    label: { en: "Logo animation", tr: "Logo animasyonu" },
    setup: {
      mood: "futuristic", style: "3d-render", camera: ["push-in"], lens: "50mm", lighting: ["studio", "volumetric"],
      format: "16:9", duration: 5, resolution: "1080p", fps: "30", motion: 3, cameraSpeed: "medium", realism: 3, objectConsistency: true,
    },
    words: {
      en: {
        subject: "A minimal monogram logo made of brushed metal",
        action: "The parts of the mark slide in from the edges and lock into place, then a line of light sweeps across its surface",
        environment: "a dark, empty studio space",
        background: "a matte black backdrop with a faint reflection on the floor",
        negative: "extra letters, misspelled text, a changed logo shape",
        sound: "a soft whoosh, then a low impact as the mark locks",
        reference: "the logo file: keep its exact shape, proportions and spacing",
        endFrame: "the complete logo, centred and still",
      },
      tr: {
        subject: "Fırçalanmış metalden, yalın bir monogram logo",
        action: "Logonun parçaları kenarlardan kayarak gelip yerine oturuyor, ardından yüzeyinden bir ışık çizgisi geçiyor",
        environment: "karanlık, boş bir stüdyo",
        background: "zeminde hafif yansıması olan mat siyah bir fon",
        negative: "fazladan harfler, yanlış yazılmış metin, biçimi değişen logo",
        sound: "yumuşak bir hava sesi, logo yerine otururken alçak bir vuruş",
        reference: "logo dosyası: biçimi, oranları ve boşlukları birebir korunsun",
        endFrame: "tamamlanmış logo, ortada ve hareketsiz",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "", weather: "", lighting: ["studio", "volumetric"] },
        { timeOfDay: "", weather: "", lighting: ["neon", "cinematic"] },
        { timeOfDay: "", weather: "", lighting: ["studio", "soft-shadows"] },
      ],
      moods: ["futuristic", "luxurious", "dramatic"],
      camera: ["push-in", "orbit", "static", "pull-back"],
      lenses: ["50mm", "35mm", "85mm"],
    },
  },
  {
    id: "cinematic-portrait",
    label: { en: "Cinematic portrait", tr: "Sinematik portre" },
    setup: {
      timeOfDay: "dusk", weather: "rain", mood: "melancholic", style: "cinematic-film", camera: ["push-in", "rack-focus"], lens: "85mm", lighting: ["blue-hour", "neon"],
      format: "16:9", duration: 6, resolution: "1080p", fps: "24", motion: 2, cameraSpeed: "slow", realism: 5, characterConsistency: true,
    },
    words: {
      en: {
        subject: "A woman in her thirties with short dark hair, wearing a charcoal wool coat",
        action: "She turns her head toward the camera and holds a steady look, her breath visible in the cold air",
        environment: "a narrow old-town street",
        background: "blurred shop lights and wet cobblestones",
        negative: "smiling, heavy make-up, lip movement",
        sound: "rain on stone, distant traffic",
      },
      tr: {
        subject: "Otuzlu yaşlarında, kısa koyu saçlı, antrasit yün palto giymiş bir kadın",
        action: "Başını kameraya çeviriyor ve sabit bir bakışla duruyor, nefesi soğuk havada görünüyor",
        environment: "eski şehirde dar bir sokak",
        background: "flu dükkân ışıkları ve ıslak arnavut kaldırımı",
        negative: "gülümseme, ağır makyaj, dudak hareketi",
        sound: "taşa vuran yağmur, uzaktan trafik",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "dusk", weather: "rain", lighting: ["blue-hour", "neon"] },
        { timeOfDay: "night", weather: "fog", lighting: ["night", "volumetric"] },
        { timeOfDay: "sunset", weather: "clear", lighting: ["golden-hour", "soft-shadows"] },
      ],
      moods: ["melancholic", "mysterious", "warm", "dramatic"],
      camera: ["push-in", "rack-focus", "handheld", "orbit", "dolly-in"],
      lenses: ["85mm", "50mm", "135mm", "anamorphic"],
    },
  },
  {
    id: "drone-footage",
    label: { en: "Drone footage", tr: "Drone çekimi" },
    setup: {
      timeOfDay: "dawn", weather: "fog", mood: "epic", style: "documentary", camera: ["drone-forward", "drone-ascending", "orbit"], lens: "24mm", lighting: ["golden-hour", "volumetric"],
      format: "16:9", duration: 12, resolution: "4K", fps: "30", motion: 3, cameraSpeed: "medium", realism: 5,
    },
    words: {
      en: {
        subject: "A lone white lighthouse on a rocky headland",
        action: "Waves break against the rocks and sea birds circle below the lantern",
        environment: "a rugged stretch of coastline",
        background: "the open ocean under a wide sky",
        negative: "propeller shadows, a tilted horizon, jerky movement",
        sound: "wind, surf, gulls",
      },
      tr: {
        subject: "Kayalık bir burnun ucunda tek başına duran beyaz bir deniz feneri",
        action: "Dalgalar kayalara çarpıyor, deniz kuşları fenerin altında daireler çiziyor",
        environment: "sarp bir kıyı şeridi",
        background: "geniş bir gökyüzünün altında açık okyanus",
        negative: "pervane gölgesi, eğik ufuk çizgisi, sarsıntılı hareket",
        sound: "rüzgâr, dalga sesi, martılar",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "dawn", weather: "fog", lighting: ["golden-hour", "volumetric"] },
        { timeOfDay: "sunset", weather: "clear", lighting: ["golden-hour"] },
        { timeOfDay: "afternoon", weather: "storm", lighting: ["daylight", "cinematic"] },
      ],
      moods: ["epic", "calm", "dramatic", "mysterious"],
      camera: ["drone-forward", "drone-ascending", "drone-descending", "orbit", "fpv"],
      lenses: ["14mm", "24mm"],
    },
  },
  {
    id: "social-media-commercial",
    label: { en: "Social media commercial", tr: "Sosyal medya reklamı" },
    setup: {
      timeOfDay: "morning", weather: "clear", mood: "energetic", style: "commercial", camera: ["push-in", "whip-pan", "orbit"], lens: "35mm", lighting: ["daylight", "soft-shadows"],
      format: "9:16", duration: 9, resolution: "1080p", fps: "30", motion: 4, cameraSpeed: "fast", realism: 4, objectConsistency: true, multiScene: true,
    },
    words: {
      en: {
        subject: "An iced coffee built in a tall clear glass",
        action: "Two hands make the drink step by step, in quick close shots",
        environment: "a bright cafe counter of pale wood",
        background: "shelves of plants and cups, out of focus",
        negative: "brand logos, spilled liquid, text overlays",
        sound: "ice clinking, a pour, an upbeat percussive loop",
        scenes: [
          "push-in|Ice cubes drop into the empty glass and settle",
          "whip-pan|Espresso is poured over the ice and swirls into the milk",
          "orbit|The finished drink stands on the counter, condensation running down the glass",
        ],
      },
      tr: {
        subject: "Uzun, şeffaf bir bardakta hazırlanan buzlu kahve",
        action: "İki el içeceği hızlı yakın planlarla adım adım hazırlıyor",
        environment: "açık renk ahşaptan, aydınlık bir kafe tezgâhı",
        background: "flu görünen, bitki ve fincan dolu raflar",
        negative: "marka logoları, dökülen sıvı, ekran yazıları",
        sound: "buz şıngırtısı, dökülme sesi, tempolu bir perküsyon döngüsü",
        scenes: [
          "push-in|Buz küpleri boş bardağa düşüp yerleşiyor",
          "whip-pan|Espresso buzun üzerine dökülüyor ve sütle karışarak girdap yapıyor",
          "orbit|Hazır içecek tezgâhta duruyor, bardaktan buğu damlaları süzülüyor",
        ],
      },
    },
    pool: {
      looks: [
        { timeOfDay: "morning", weather: "clear", lighting: ["daylight", "soft-shadows"] },
        { timeOfDay: "afternoon", weather: "clear", lighting: ["golden-hour", "soft-shadows"] },
        { timeOfDay: "", weather: "", lighting: ["studio"] },
      ],
      moods: ["energetic", "playful", "warm"],
      camera: ["push-in", "whip-pan", "orbit", "handheld", "rack-focus"],
      lenses: ["35mm", "50mm", "macro"],
    },
  },
  {
    id: "fashion-campaign",
    label: { en: "Fashion campaign", tr: "Moda kampanyası" },
    setup: {
      timeOfDay: "noon", weather: "clear", mood: "dramatic", style: "fashion-editorial", camera: ["tracking", "optical-zoom"], lens: "50mm", lighting: ["daylight", "cinematic"],
      format: "4:5", duration: 8, resolution: "1080p", fps: "24", motion: 3, cameraSpeed: "medium", realism: 4, characterConsistency: true,
    },
    words: {
      en: {
        subject: "A model in an oversized ivory suit and sculptural silver jewellery",
        action: "She walks toward the camera with long strides, the fabric moving with every step",
        environment: "a brutalist concrete colonnade",
        background: "repeating columns and hard-edged shadows",
        negative: "a changing outfit, extra accessories, warped hands",
        sound: "a minimal electronic beat, footsteps on concrete",
      },
      tr: {
        subject: "Bol kesim fildişi bir takım ve heykelsi gümüş takılar giymiş bir model",
        action: "Uzun adımlarla kameraya doğru yürüyor, kumaş her adımda hareket ediyor",
        environment: "brütalist bir beton kolonad",
        background: "tekrar eden kolonlar ve keskin kenarlı gölgeler",
        negative: "değişen kıyafet, fazladan aksesuar, bozuk eller",
        sound: "yalın bir elektronik ritim, betonda ayak sesleri",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "noon", weather: "clear", lighting: ["daylight", "cinematic"] },
        { timeOfDay: "sunset", weather: "wind", lighting: ["golden-hour"] },
        { timeOfDay: "", weather: "", lighting: ["studio", "soft-shadows"] },
      ],
      moods: ["dramatic", "luxurious", "mysterious", "playful"],
      camera: ["tracking", "optical-zoom", "dolly-out", "whip-pan", "handheld", "vertigo"],
      lenses: ["50mm", "85mm", "35mm", "anamorphic"],
    },
  },
  {
    id: "smartphone-commercial",
    label: { en: "Smartphone commercial", tr: "Akıllı telefon reklamı" },
    setup: {
      mood: "futuristic", style: "photoreal", camera: ["orbit", "rack-focus", "push-in"], lens: "85mm", lighting: ["studio", "neon"],
      format: "16:9", duration: 8, resolution: "4K", fps: "60", motion: 2, cameraSpeed: "slow", realism: 5, objectConsistency: true,
    },
    words: {
      en: {
        subject: "A slim smartphone with a titanium frame and a dark glass back",
        action: "The phone floats upright and turns slowly, then its screen lights up",
        environment: "an abstract studio space with a glossy black floor",
        background: "a deep graphite backdrop crossed by one thin line of light",
        negative: "fingerprints, a changing camera layout, on-screen text, brand logos",
        sound: "a deep synth swell, a soft click as the screen wakes",
        startFrame: "the phone seen edge-on, only its frame catching the light",
        endFrame: "the phone facing the camera with the screen lit",
      },
      tr: {
        subject: "Titanyum çerçeveli, koyu cam sırtlı ince bir akıllı telefon",
        action: "Telefon dik konumda havada süzülüp yavaşça dönüyor, ardından ekranı aydınlanıyor",
        environment: "parlak siyah zeminli, soyut bir stüdyo",
        background: "tek bir ince ışık çizgisinin geçtiği koyu grafit fon",
        negative: "parmak izi, değişen kamera dizilimi, ekran yazıları, marka logoları",
        sound: "derin bir synth yükselişi, ekran açılırken yumuşak bir tık",
        startFrame: "telefon yandan, yalnızca çerçevesi ışık alıyor",
        endFrame: "telefon kameraya dönük, ekranı açık",
      },
    },
    pool: {
      looks: [
        { timeOfDay: "", weather: "", lighting: ["studio", "neon"] },
        { timeOfDay: "", weather: "", lighting: ["studio", "volumetric"] },
        { timeOfDay: "", weather: "", lighting: ["cinematic", "soft-shadows"] },
      ],
      moods: ["futuristic", "luxurious", "mysterious"],
      camera: ["orbit", "rack-focus", "push-in", "parallax", "pull-back"],
      lenses: ["85mm", "macro", "50mm"],
    },
  },
];

// What a preset or a random setup never touches: the model, the two
// languages' choice and the output tab stay as the user set them.
const keep = (state: VideoPromptState) => ({ model: state.model, language: state.language, output: state.output });

export function applyPreset(preset: Preset, state: VideoPromptState, blank: VideoPromptState): VideoPromptState {
  return { ...blank, ...keep(state), ...preset.setup, ...preset.words[state.language === "tr" ? "tr" : "en"] };
}

// A coherent random setup: one preset's scene, with light, time, mood, camera
// and lens drawn from the options that suit that scene.
export function randomSetup(random: () => number, state: VideoPromptState, blank: VideoPromptState): VideoPromptState {
  const pick = <T,>(items: readonly T[]) => items[Math.floor(random() * items.length)];
  const preset = pick(presets);
  const look = pick(preset.pool.looks);
  const pool = [...preset.pool.camera];
  const camera: string[] = [];
  const count = pool.includes("static") && random() < 0.2 ? 0 : 1 + Math.floor(random() * 2.4);
  for (let i = 0; i < count && pool.length; i++) {
    const move = pool.splice(Math.floor(random() * pool.length), 1)[0];
    if (move !== "static") camera.push(move);
  }
  const base = applyPreset(preset, state, blank);
  return {
    ...base,
    ...look,
    mood: pick(preset.pool.moods),
    lens: pick(preset.pool.lenses),
    camera: camera.length ? camera : ["static"],
    cameraSpeed: pick(base.motion >= 4 ? ["medium", "fast"] : ["slow", "medium"]),
    // A random setup is a single shot: the preset's own scene list would no longer match the new camera.
    multiScene: false,
    scenes: [],
  };
}

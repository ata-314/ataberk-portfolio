import type { VideoModel } from "@/content/hub/video-models";
import type { OutputKind, VideoPromptState } from "./state";

// The prompt generator's rules. Everything here is pure: fields in, text out.
// No model is involved; a prompt is composed from the phrase tables below the
// way a director of photography briefs a shot (subject and action, setting,
// time and weather, camera, lighting, look, motion, continuity, then the
// delivery intent and what to avoid). Only type imports, so the file can be
// loaded by node:test as it is.

export type Lang = "en" | "tr";
export type Model = Partial<VideoModel> | null | undefined;
type Named = { name: string; phrase: string };
type Table = Record<string, Named>;

type Phrases = {
  moves: Table; // phrase: what the camera does, as a verb clause
  lenses: Table; // phrase: a full sentence on what the lens does to the image
  lighting: Table;
  times: Table;
  weather: Table;
  moods: Table;
  styles: Table;
  speed: Record<string, { name: string; phrase: string }>;
  frames: Record<string, string>;
  realism: string[];
  motion: string[];
  consistency: { character: string; architectural: string; object: string };
  consistencyShort: { character: string; architectural: string; object: string };
  neg: Record<"flicker" | "morph" | "warp" | "text" | "watermark" | "plastic" | "cartoon" | "face" | "limbs" | "verticals" | "windows" | "product" | "logo" | "shake" | "frantic", string>;
  label: Record<"subject" | "action" | "setting" | "background" | "when" | "camera" | "lighting" | "look" | "mood" | "motion" | "continuity" | "frames" | "sound" | "format" | "avoid" | "shots" | "shot" | "beat" | "light", string>;
  and: string;
  then: string;
  seconds: (n: number) => string;
  chain: (moves: string[]) => string;
  when: (bits: string[]) => string;
  setting: (environment: string, background: string) => string;
  lit: (list: string) => string;
  look: (style: string) => string;
  mood: (mood: string) => string;
  opens: (text: string) => string;
  ends: (text: string) => string;
  reference: (text: string) => string;
  compose: (frame: string) => string;
  intent: (list: string) => string;
  sequence: (shots: number, total: number) => string;
  range: (from: string, to: string) => string;
  shotCamera: (clause: string) => string;
};

const en: Phrases = {
  moves: {
    "dolly-in": { name: "dolly in", phrase: "dollies in toward the subject" },
    "dolly-out": { name: "dolly out", phrase: "dollies out, away from the subject" },
    "push-in": { name: "push in", phrase: "pushes in, tightening the frame on the subject" },
    "pull-back": { name: "pull back", phrase: "pulls back to reveal the wider scene" },
    orbit: { name: "orbit", phrase: "orbits around the subject, keeping it centred" },
    tracking: { name: "tracking shot", phrase: "tracks alongside the subject, matching its pace" },
    "drone-forward": { name: "forward drone flight", phrase: "flies forward as an aerial drone shot" },
    "drone-ascending": { name: "rising drone shot", phrase: "rises as an aerial drone shot, revealing the surroundings" },
    "drone-descending": { name: "descending drone shot", phrase: "descends as an aerial drone shot toward the subject" },
    crane: { name: "crane up", phrase: "cranes up in a smooth vertical arc" },
    fpv: { name: "FPV flight", phrase: "moves as an FPV drone, flying low and close with banked turns" },
    handheld: { name: "handheld", phrase: "moves handheld, with slight natural shake" },
    "whip-pan": { name: "whip pan", phrase: "whip-pans to the side with motion blur" },
    "optical-zoom": { name: "optical zoom", phrase: "zooms in optically while the camera position stays fixed" },
    static: { name: "static shot", phrase: "holds locked off on a tripod while only the scene moves" },
    parallax: { name: "parallax slide", phrase: "slides sideways so foreground and background shift against each other in parallax" },
    "rack-focus": { name: "rack focus", phrase: "holds its position and racks focus from the foreground to the subject" },
    vertigo: { name: "dolly zoom", phrase: "performs a dolly zoom, dollying in while zooming out so the background stretches behind the subject" },
  },
  lenses: {
    "14mm": { name: "14mm ultra-wide", phrase: "Shot on a 14mm ultra-wide lens: exaggerated perspective, deep focus and a strong sense of scale." },
    "24mm": { name: "24mm wide", phrase: "Shot on a 24mm wide lens: the subject stays connected to its surroundings, with a mild perspective stretch." },
    "35mm": { name: "35mm", phrase: "Shot on a 35mm lens: a natural, slightly wide view, close to how the eye reads a scene." },
    "50mm": { name: "50mm", phrase: "Shot on a 50mm lens: neutral perspective without distortion and a gentle separation from the background." },
    "85mm": { name: "85mm", phrase: "Shot on an 85mm lens: compressed perspective, shallow depth of field and a soft, defocused background." },
    "135mm": { name: "135mm telephoto", phrase: "Shot on a 135mm telephoto lens: strong compression that stacks the background close behind the subject." },
    anamorphic: { name: "anamorphic", phrase: "Shot on an anamorphic lens: oval bokeh, horizontal flares and a wide cinematic field of view." },
    macro: { name: "macro", phrase: "Shot on a macro lens: an extreme close-up with a razor-thin focal plane and visible surface texture." },
  },
  lighting: {
    "golden-hour": { name: "golden hour", phrase: "low, warm golden-hour sun with long shadows" },
    "blue-hour": { name: "blue hour", phrase: "cool, even blue-hour light just after sunset" },
    daylight: { name: "natural daylight", phrase: "clean natural daylight" },
    cinematic: { name: "cinematic lighting", phrase: "motivated cinematic lighting with a strong key and controlled contrast" },
    studio: { name: "studio lighting", phrase: "controlled studio lighting with a soft key and rim lights" },
    neon: { name: "neon light", phrase: "coloured neon light reflecting on the surfaces" },
    "soft-shadows": { name: "soft shadows", phrase: "soft, diffused light with gentle shadows" },
    volumetric: { name: "volumetric light", phrase: "volumetric light with visible beams through haze" },
    night: { name: "night lighting", phrase: "night lighting from practical sources, with deep shadows" },
  },
  times: {
    dawn: { name: "dawn", phrase: "at dawn" },
    morning: { name: "morning", phrase: "in the morning" },
    noon: { name: "noon", phrase: "at noon" },
    afternoon: { name: "afternoon", phrase: "in the afternoon" },
    sunset: { name: "sunset", phrase: "at sunset" },
    dusk: { name: "dusk", phrase: "at dusk" },
    night: { name: "night", phrase: "at night" },
  },
  weather: {
    clear: { name: "clear", phrase: "under a clear sky" },
    overcast: { name: "overcast", phrase: "under an overcast sky" },
    fog: { name: "fog", phrase: "in drifting fog" },
    rain: { name: "rain", phrase: "in steady rain" },
    snow: { name: "snow", phrase: "in falling snow" },
    storm: { name: "storm", phrase: "under storm clouds" },
    wind: { name: "wind", phrase: "in a strong wind" },
  },
  moods: {
    calm: { name: "calm", phrase: "calm and unhurried" },
    epic: { name: "epic", phrase: "epic and large in scale" },
    luxurious: { name: "luxurious", phrase: "luxurious and refined" },
    energetic: { name: "energetic", phrase: "energetic and fast-paced" },
    mysterious: { name: "mysterious", phrase: "mysterious and restrained" },
    warm: { name: "warm", phrase: "warm and inviting" },
    melancholic: { name: "melancholic", phrase: "melancholic and quiet" },
    futuristic: { name: "futuristic", phrase: "futuristic and clean" },
    playful: { name: "playful", phrase: "playful and light" },
    dramatic: { name: "dramatic", phrase: "dramatic and high in contrast" },
  },
  styles: {
    photoreal: { name: "photoreal", phrase: "photorealistic live-action footage" },
    "cinematic-film": { name: "cinematic film", phrase: "a cinematic film look with natural grain and a restrained colour grade" },
    commercial: { name: "commercial", phrase: "a polished commercial look with clean, controlled highlights" },
    documentary: { name: "documentary", phrase: "an observational documentary look with natural, unstaged framing" },
    "architectural-viz": { name: "architectural visualisation", phrase: "an architectural visualisation look with straight verticals and accurate materials" },
    "fashion-editorial": { name: "fashion editorial", phrase: "a fashion editorial look with deliberate composition and styling" },
    "3d-render": { name: "3D render", phrase: "a high-end 3D render with physically based materials" },
    anime: { name: "anime", phrase: "a hand-drawn anime style with clean line work" },
    "stop-motion": { name: "stop motion", phrase: "stop-motion animation with tactile, handmade textures" },
    "vintage-film": { name: "vintage film", phrase: "a vintage film stock look with soft halation and faded colour" },
  },
  speed: {
    slow: { name: "slow", phrase: "The camera move is slow and deliberate." },
    medium: { name: "steady", phrase: "The camera move is steady, at an even pace." },
    fast: { name: "fast", phrase: "The camera move is fast and energetic." },
  },
  frames: { "9:16": "a vertical 9:16 frame", "16:9": "a horizontal 16:9 frame", "1:1": "a square 1:1 frame", "4:5": "a vertical 4:5 frame", "21:9": "an ultra-wide 21:9 frame" },
  realism: [
    "Fully stylised; realism is not the aim.",
    "Stylised, with believable light and weight.",
    "A balance of realism and stylisation.",
    "Realistic textures, materials and physics.",
    "Indistinguishable from real camera footage: true-to-life skin, materials, reflections and physics.",
  ],
  motion: [
    "Motion in the scene is minimal: almost still, with only subtle movement.",
    "Motion in the scene is gentle and slow.",
    "Motion in the scene is moderate and natural.",
    "Motion in the scene is lively and pronounced.",
    "Motion in the scene is intense and fast, with strong dynamic movement.",
  ],
  consistency: {
    character: "Keep the character identical throughout: the same face, hair, body proportions, clothing and accessories in every frame.",
    architectural: "Keep the architecture unchanged between frames: facade geometry, window count, proportions and materials stay exactly the same, and vertical lines stay straight.",
    object: "Keep the product or object unchanged: the same shape, colour, material, logo placement and scale from every angle.",
  },
  consistencyShort: { character: "same character in every frame", architectural: "architecture unchanged between frames", object: "product unchanged from every angle" },
  neg: {
    flicker: "flicker", morph: "morphing or melting shapes", warp: "warped geometry", text: "unintended on-screen text", watermark: "watermarks",
    plastic: "plastic or waxy skin", cartoon: "a cartoon look", face: "a changing face or clothing", limbs: "extra fingers or limbs",
    verticals: "bending vertical lines", windows: "windows or floors that change in number", product: "a product that changes shape or colour", logo: "a distorted logo",
    shake: "any camera movement or shake", frantic: "frantic or sped-up motion",
  },
  label: {
    subject: "Subject", action: "Action", setting: "Setting", background: "Background", when: "Time and weather", camera: "Camera", lighting: "Lighting", look: "Look", mood: "Mood",
    motion: "Motion", continuity: "Continuity", frames: "Frames", sound: "Sound", format: "Format", avoid: "Avoid", shots: "Shots", shot: "Shot", beat: "Beat", light: "Light",
  },
  and: "and",
  then: "then",
  seconds: (n) => `${n} ${n === 1 ? "second" : "seconds"}`,
  chain: (m) => (m.length === 1 ? `The camera ${m[0]}.` : m.length === 2 ? `The camera first ${m[0]}, then ${m[1]}.` : `The camera first ${m[0]}, then ${m[1]}, and finally ${m[2]}.`),
  when: (bits) => `The scene takes place ${bits.join(", ")}.`,
  setting: (e, b) => (e && b ? `The setting: ${e}, with ${b} in the background.` : e ? `The setting: ${e}.` : `In the background: ${b}.`),
  lit: (list) => `The scene is lit by ${list}.`,
  look: (style) => `The look is ${style}.`,
  mood: (mood) => `The mood is ${mood}.`,
  opens: (text) => `The shot opens on: ${text}.`,
  ends: (text) => `The shot ends on: ${text}.`,
  reference: (text) => `Reference image: ${text}.`,
  compose: (frame) => `Compose for ${frame}.`,
  intent: (list) => `Output settings to choose in the model's interface (intent, not a prompt instruction): ${list}.`,
  sequence: (shots, total) => `A sequence of ${shots} ${shots === 1 ? "shot" : "shots"}, ${total} ${total === 1 ? "second" : "seconds"} in total.`,
  range: (from, to) => `${from} to ${to}`,
  shotCamera: (clause) => `The camera ${clause}.`,
};

const tr: Phrases = {
  moves: {
    "dolly-in": { name: "dolly in", phrase: "ray üzerinde özneye doğru ilerler" },
    "dolly-out": { name: "dolly out", phrase: "ray üzerinde özneden uzaklaşır" },
    "push-in": { name: "push in", phrase: "özneye doğru yaklaşarak kadrajı daraltır" },
    "pull-back": { name: "pull back", phrase: "geri çekilerek sahnenin tamamını ortaya çıkarır" },
    orbit: { name: "orbit", phrase: "özneyi merkezde tutarak çevresinde döner" },
    tracking: { name: "takip çekimi", phrase: "özneyle aynı hızda yanında ilerleyerek onu takip eder" },
    "drone-forward": { name: "ileri drone uçuşu", phrase: "drone çekimi olarak havadan ileri doğru uçar" },
    "drone-ascending": { name: "yükselen drone çekimi", phrase: "drone çekimi olarak yükselir ve çevreyi ortaya çıkarır" },
    "drone-descending": { name: "alçalan drone çekimi", phrase: "drone çekimi olarak özneye doğru alçalır" },
    crane: { name: "vinç hareketi", phrase: "vinç hareketiyle yumuşak bir yay çizerek yükselir" },
    fpv: { name: "FPV uçuşu", phrase: "FPV drone gibi alçaktan ve yakından, yatışlı dönüşlerle uçar" },
    handheld: { name: "el kamerası", phrase: "elde, hafif ve doğal bir titremeyle hareket eder" },
    "whip-pan": { name: "whip pan", phrase: "hareket bulanıklığıyla yana doğru sert bir çevrinme yapar" },
    "optical-zoom": { name: "optik zoom", phrase: "yerinden oynamadan optik zoom ile yakınlaşır" },
    static: { name: "sabit kamera", phrase: "tripod üzerinde sabit kalır, yalnızca sahne hareket eder" },
    parallax: { name: "paralaks kaydırma", phrase: "yana doğru kayar, ön plan ile arka plan paralaks yaparak birbirine göre yer değiştirir" },
    "rack-focus": { name: "netlik kaydırma", phrase: "yerinde kalır ve netliği ön plandan özneye kaydırır" },
    vertigo: { name: "dolly zoom", phrase: "dolly zoom yapar, ileri giderken zoom açıldığı için arka plan öznenin arkasında esner" },
  },
  lenses: {
    "14mm": { name: "14mm ultra geniş", phrase: "14mm ultra geniş açı lens: abartılı perspektif, derin netlik ve güçlü bir ölçek hissi." },
    "24mm": { name: "24mm geniş", phrase: "24mm geniş açı lens: özne çevresiyle birlikte görünür, perspektif hafifçe açılır." },
    "35mm": { name: "35mm", phrase: "35mm lens: gözün sahneyi algılayışına yakın, hafif geniş ve doğal bir bakış." },
    "50mm": { name: "50mm", phrase: "50mm lens: bozulmasız, nötr perspektif ve arka plandan hafif bir ayrışma." },
    "85mm": { name: "85mm", phrase: "85mm lens: sıkışmış perspektif, sığ alan derinliği ve yumuşakça flulaşan arka plan." },
    "135mm": { name: "135mm tele", phrase: "135mm tele lens: arka planı öznenin hemen arkasına yığan güçlü bir sıkıştırma." },
    anamorphic: { name: "anamorfik", phrase: "Anamorfik lens: oval bokeh, yatay ışık parlamaları ve geniş, sinematik bir görüş alanı." },
    macro: { name: "makro", phrase: "Makro lens: çok yakın plan, incecik bir netlik düzlemi ve görünür yüzey dokusu." },
  },
  lighting: {
    "golden-hour": { name: "altın saat", phrase: "uzun gölgeler bırakan alçak ve sıcak altın saat güneşi" },
    "blue-hour": { name: "mavi saat", phrase: "gün batımının hemen ardından gelen serin ve dengeli mavi saat ışığı" },
    daylight: { name: "doğal gün ışığı", phrase: "temiz, doğal gün ışığı" },
    cinematic: { name: "sinematik ışık", phrase: "güçlü bir ana ışığı ve kontrollü kontrastı olan sinematik aydınlatma" },
    studio: { name: "stüdyo ışığı", phrase: "yumuşak ana ışık ve kontur ışıklarıyla kontrollü stüdyo aydınlatması" },
    neon: { name: "neon ışık", phrase: "yüzeylere yansıyan renkli neon ışık" },
    "soft-shadows": { name: "yumuşak gölgeler", phrase: "yumuşak gölgeler veren dağınık ışık" },
    volumetric: { name: "hacimsel ışık", phrase: "pusun içinde huzmeleri görünen hacimsel ışık" },
    night: { name: "gece ışığı", phrase: "sahnedeki ışık kaynaklarından gelen, derin gölgeli gece aydınlatması" },
  },
  times: {
    dawn: { name: "şafak", phrase: "şafak vakti" },
    morning: { name: "sabah", phrase: "sabah saatlerinde" },
    noon: { name: "öğle", phrase: "öğle vakti" },
    afternoon: { name: "öğleden sonra", phrase: "öğleden sonra" },
    sunset: { name: "gün batımı", phrase: "gün batımında" },
    dusk: { name: "alacakaranlık", phrase: "alacakaranlıkta" },
    night: { name: "gece", phrase: "gece" },
  },
  weather: {
    clear: { name: "açık", phrase: "açık bir gökyüzü altında" },
    overcast: { name: "kapalı", phrase: "kapalı bir gökyüzü altında" },
    fog: { name: "sis", phrase: "sisin içinde" },
    rain: { name: "yağmur", phrase: "yağmur altında" },
    snow: { name: "kar", phrase: "kar yağarken" },
    storm: { name: "fırtına", phrase: "fırtına bulutları altında" },
    wind: { name: "rüzgâr", phrase: "kuvvetli rüzgârda" },
  },
  moods: {
    calm: { name: "sakin", phrase: "sakin ve acelesiz" },
    epic: { name: "epik", phrase: "epik ve büyük ölçekli" },
    luxurious: { name: "lüks", phrase: "lüks ve rafine" },
    energetic: { name: "enerjik", phrase: "enerjik ve tempolu" },
    mysterious: { name: "gizemli", phrase: "gizemli ve ölçülü" },
    warm: { name: "sıcak", phrase: "sıcak ve davetkâr" },
    melancholic: { name: "melankolik", phrase: "melankolik ve sessiz" },
    futuristic: { name: "fütüristik", phrase: "fütüristik ve temiz" },
    playful: { name: "oyuncu", phrase: "oyuncu ve hafif" },
    dramatic: { name: "dramatik", phrase: "dramatik ve yüksek kontrastlı" },
  },
  styles: {
    photoreal: { name: "fotogerçekçi", phrase: "fotogerçekçi, gerçek çekim görüntüsü" },
    "cinematic-film": { name: "sinema filmi", phrase: "doğal grenli ve ölçülü renk düzenlemeli sinema filmi görünümü" },
    commercial: { name: "reklam filmi", phrase: "temiz ve kontrollü parlamalarıyla cilalı reklam filmi görünümü" },
    documentary: { name: "belgesel", phrase: "doğal, kurgulanmamış kadrajlarıyla gözlemci belgesel görünümü" },
    "architectural-viz": { name: "mimari görselleştirme", phrase: "dik düşeyleri ve doğru malzemeleriyle mimari görselleştirme görünümü" },
    "fashion-editorial": { name: "moda editoryal", phrase: "özenli kompozisyonu ve stiliyle moda editoryal görünümü" },
    "3d-render": { name: "3D render", phrase: "fiziksel tabanlı malzemelerle üst düzey 3D render" },
    anime: { name: "anime", phrase: "temiz çizgileriyle elle çizilmiş anime stili" },
    "stop-motion": { name: "stop motion", phrase: "dokunsal, el yapımı dokularıyla stop-motion animasyon" },
    "vintage-film": { name: "eski film", phrase: "yumuşak haleli ve soluk renkli eski film stoğu görünümü" },
  },
  speed: {
    slow: { name: "yavaş", phrase: "Kamera hareketi yavaş ve kontrollü." },
    medium: { name: "dengeli tempoda", phrase: "Kamera hareketi sabit ve dengeli bir tempoda." },
    fast: { name: "hızlı", phrase: "Kamera hareketi hızlı ve enerjik." },
  },
  frames: { "9:16": "dikey 9:16", "16:9": "yatay 16:9", "1:1": "kare 1:1", "4:5": "dikey 4:5", "21:9": "ultra geniş 21:9" },
  realism: [
    "Tamamen stilize; gerçekçilik hedeflenmiyor.",
    "Stilize, ama ışık ve ağırlık inandırıcı.",
    "Gerçekçilik ile stilizasyon dengede.",
    "Dokular, malzemeler ve fizik gerçekçi.",
    "Gerçek kamera görüntüsünden ayırt edilemez: ten, malzeme, yansıma ve fizik birebir gerçek.",
  ],
  motion: [
    "Sahnedeki hareket çok az: neredeyse durağan, yalnızca ince kıpırtılar var.",
    "Sahnedeki hareket yumuşak ve yavaş.",
    "Sahnedeki hareket orta düzeyde ve doğal.",
    "Sahnedeki hareket canlı ve belirgin.",
    "Sahnedeki hareket yoğun ve hızlı; güçlü, dinamik bir devinim var.",
  ],
  consistency: {
    character: "Karakter baştan sona aynı kalsın: her karede aynı yüz, saç, vücut oranları, kıyafet ve aksesuarlar.",
    architectural: "Mimari kareler arasında değişmesin: cephe geometrisi, pencere sayısı, oranlar ve malzemeler birebir aynı kalsın, düşey çizgiler dik dursun.",
    object: "Ürün ya da nesne değişmesin: her açıdan aynı biçim, renk, malzeme, logo konumu ve ölçek.",
  },
  consistencyShort: { character: "karakter her karede aynı", architectural: "mimari kareler arasında değişmez", object: "ürün her açıdan aynı" },
  neg: {
    flicker: "titreşim (flicker)", morph: "biçim değiştiren ya da eriyen şekiller", warp: "bozulan geometri", text: "istenmeyen ekran yazıları", watermark: "filigran",
    plastic: "plastik ya da mumsu ten", cartoon: "çizgi film görünümü", face: "değişen yüz ya da kıyafet", limbs: "fazladan parmak ya da uzuv",
    verticals: "eğilen düşey çizgiler", windows: "sayısı değişen pencere ya da katlar", product: "biçimi ya da rengi değişen ürün", logo: "bozulmuş logo",
    shake: "herhangi bir kamera hareketi ya da titremesi", frantic: "telaşlı ya da hızlandırılmış hareket",
  },
  label: {
    subject: "Özne", action: "Eylem", setting: "Mekân", background: "Arka plan", when: "Zaman ve hava", camera: "Kamera", lighting: "Işık", look: "Görsel dil", mood: "Atmosfer",
    motion: "Hareket", continuity: "Süreklilik", frames: "Kareler", sound: "Ses", format: "Format", avoid: "Kaçınılacaklar", shots: "Planlar", shot: "Plan", beat: "Bölüm", light: "Işık",
  },
  and: "ve",
  then: "ardından",
  seconds: (n) => `${n} saniye`,
  chain: (m) => (m.length === 1 ? `Kamera ${m[0]}.` : m.length === 2 ? `Kamera önce ${m[0]}, ardından ${m[1]}.` : `Kamera önce ${m[0]}, ardından ${m[1]}, son olarak ${m[2]}.`),
  when: (bits) => `Sahne ${bits.join(", ")} geçiyor.`,
  setting: (e, b) => (e && b ? `Mekân: ${e}; arka planda ${b}.` : e ? `Mekân: ${e}.` : `Arka planda: ${b}.`),
  lit: (list) => `Sahneyi ${list} aydınlatıyor.`,
  look: (style) => `Görsel dil: ${style}.`,
  mood: (mood) => `Atmosfer ${mood}.`,
  opens: (text) => `Çekim şu kareyle açılır: ${text}.`,
  ends: (text) => `Çekim şu kareyle biter: ${text}.`,
  reference: (text) => `Referans görsel: ${text}.`,
  compose: (frame) => `Kompozisyon ${frame} kadraja göre kurulsun.`,
  intent: (list) => `Modelin arayüzünde seçilecek çıkış ayarları (niyet, prompt talimatı değil): ${list}.`,
  sequence: (shots, total) => `${shots} plandan oluşan, toplam ${total} saniyelik bir sekans.`,
  range: (from, to) => `${from} - ${to}`,
  shotCamera: (clause) => `Kamera ${clause}.`,
};

export const phrases: Record<Lang, Phrases> = { en, tr };

// ── Small text helpers ────────────────────────────────────────────────────

const clean = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");
// Free text placed inside a template sentence: no trailing full stop of its own.
const bare = (value: unknown) => clean(value).replace(/[.;,:\s]+$/, "");
export const capitalize = (text: string, lang: Lang) => (text ? text.charAt(0).toLocaleUpperCase(lang === "tr" ? "tr-TR" : "en-US") + text.slice(1) : "");
// Free text as a sentence of its own.
const full = (value: unknown, lang: Lang) => {
  const text = capitalize(clean(value), lang);
  return !text ? "" : /[.!?…]$/.test(text) ? text : `${text}.`;
};
const list = (items: string[], lang: Lang) => (items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} ${phrases[lang].and} ${items[items.length - 1]}`);
const level = (n: unknown) => Math.min(5, Math.max(1, Math.round(typeof n === "number" && Number.isFinite(n) ? n : 3)));
const ids = (value: unknown, table: Record<string, unknown>, max: number) =>
  (Array.isArray(value) ? value : []).filter((v, i, all): v is string => typeof v === "string" && v in table && all.indexOf(v) === i).slice(0, max);
export const promptLang = (state: Pick<VideoPromptState, "language">): Lang => (state.language === "tr" ? "tr" : "en");
export const durationOf = (state: Pick<VideoPromptState, "duration">) => Math.min(120, Math.max(1, Math.round(Number.isFinite(state.duration) ? state.duration : 8)));

// Turkish letters or very common Turkish words in text meant for an English prompt.
export function hasTurkish(text: string) {
  return /[çğıöşüÇĞİÖŞÜ]/.test(text) || /(^|[^a-z])(ve|bir|ile|gibi|olan|bina|gece|sabah|kamera|arka|bu|şu|için)([^a-z]|$)/i.test(text);
}

// ── Scenes ────────────────────────────────────────────────────────────────

// A scene is one string in the state ("one line per scene"). A scene with its
// own camera move is stored as "move-id|description"; a plain line, as the
// prompt library writes them, is a description without a move of its own.
export type Scene = { move: string; text: string };
export const MAX_SCENES = 8;

export function parseScene(line: string): Scene {
  const m = /^([a-z0-9-]+)\|([\s\S]*)$/.exec(typeof line === "string" ? line : "");
  return m && m[1] in en.moves ? { move: m[1], text: m[2] } : { move: "", text: typeof line === "string" ? line : "" };
}
export const formatScene = (scene: Scene) => (scene.move ? `${scene.move}|${scene.text}` : scene.text);

// Cut points of `count` shots over `total` seconds, in tenths of a second.
export function splitDuration(total: number, count: number) {
  const n = Math.max(1, Math.floor(count));
  const at = (i: number) => Math.round(((total * i) / n) * 10) / 10;
  return Array.from({ length: n }, (_, i) => ({ start: at(i), end: at(i + 1) }));
}
export function timecode(seconds: number) {
  const whole = Math.floor(seconds + 1e-9);
  const tenth = Math.round((seconds - whole) * 10);
  const mm = String(Math.floor(whole / 60)).padStart(2, "0");
  const ss = String(whole % 60).padStart(2, "0");
  return `${mm}:${ss}${tenth ? `.${tenth}` : ""}`;
}

const cameraOf = (state: VideoPromptState) => ids(state.camera, en.moves, 3);
const scenesOf = (state: VideoPromptState) =>
  state.multiScene
    ? (Array.isArray(state.scenes) ? state.scenes : []).slice(0, MAX_SCENES).map(parseScene).filter((s) => clean(s.text) || s.move)
    : [];

export type Shot = { index: number; start: number; end: number; text: string; move: string };

// The shot list: the scenes of multi-scene mode, or, without it, one beat per
// camera move (a single shot when there is at most one move). A scene without
// its own move takes the moves of the Camera group in order.
export function shotList(state: VideoPromptState): Shot[] {
  const camera = cameraOf(state);
  const scenes = scenesOf(state);
  const rows = scenes.length
    ? scenes.map((s, i) => ({ text: clean(s.text), move: s.move || (camera.length ? camera[i % camera.length] : "") }))
    : camera.length > 1
      ? camera.map((move) => ({ text: "", move }))
      : [{ text: "", move: camera[0] ?? "" }];
  const cuts = splitDuration(durationOf(state), rows.length);
  return rows.map((r, i) => ({ index: i + 1, ...cuts[i], ...r }));
}

// ── Model awareness ───────────────────────────────────────────────────────

export type Issue = { field: "format" | "duration" | "resolution" | "fps"; value: string; nearest: string };
export type Fit = {
  negativeSeparate: boolean; // the model has its own negative prompt field
  audioInPrompt: boolean; // the model generates sound, so sound belongs in the prompt
  endFrameDocumented: boolean;
  referencesDocumented: boolean;
  issues: Issue[]; // chosen values the model's lists do not contain
};

const ratio = (text: string) => {
  const m = /^(\d+(?:\.\d+)?)\s*[:x/]\s*(\d+(?:\.\d+)?)$/.exec(text.trim());
  return m && Number(m[2]) > 0 ? Number(m[1]) / Number(m[2]) : NaN;
};
// "1080p" → 1080, "4K" → 2160. NaN when the label is something else.
export const resolutionHeight = (text: string) => {
  const t = text.trim().toLowerCase();
  const p = /^(\d{3,4})p$/.exec(t);
  if (p) return Number(p[1]);
  const k = /^(\d)k$/.exec(t);
  return k ? ({ 2: 1440, 4: 2160, 8: 4320 } as Record<string, number>)[k[1]] ?? NaN : NaN;
};
function nearest<T>(items: T[], distance: (item: T) => number) {
  let best = items[0];
  let min = Infinity;
  for (const item of items) {
    const d = distance(item);
    if (Number.isFinite(d) && d < min) {
      min = d;
      best = item;
    }
  }
  return best;
}

// How the chosen fields sit against what the model's data states. Anything
// the data does not confirm (null, false, an empty list) is not assumed.
export function fitModel(state: VideoPromptState, model: Model): Fit {
  const issues: Issue[] = [];
  const ratios = model?.aspectRatios ?? [];
  if (ratios.length && state.format && !ratios.includes(state.format)) {
    const want = ratio(state.format);
    issues.push({ field: "format", value: state.format, nearest: nearest(ratios, (r) => Math.abs(Math.log(ratio(r) / want))) });
  }
  const durations = model?.durations ?? [];
  const duration = durationOf(state);
  if (durations.length && !durations.includes(duration)) {
    issues.push({ field: "duration", value: String(duration), nearest: String(nearest(durations, (d) => Math.abs(d - duration))) });
  }
  const resolutions = model?.resolutions ?? [];
  if (resolutions.length && state.resolution) {
    const want = resolutionHeight(state.resolution);
    const same = (r: string) => r.toLowerCase() === state.resolution.toLowerCase() || (Number.isFinite(want) && resolutionHeight(r) === want);
    if (!resolutions.some(same)) issues.push({ field: "resolution", value: state.resolution, nearest: nearest(resolutions, (r) => Math.abs(resolutionHeight(r) - want)) });
  }
  const rates = model?.fps ?? [];
  if (rates.length && state.fps && !rates.includes(Number(state.fps))) {
    issues.push({ field: "fps", value: state.fps, nearest: String(nearest(rates, (f) => Math.abs(f - Number(state.fps)))) });
  }
  return {
    negativeSeparate: model?.negativePrompt === true,
    audioInPrompt: model?.nativeAudio === true,
    endFrameDocumented: model?.endFrame === true,
    referencesDocumented: model?.referenceImages === true,
    issues,
  };
}

// ── What goes into a prompt ───────────────────────────────────────────────

// True while nothing that describes a shot has been entered.
export function isEmpty(state: VideoPromptState) {
  const texts = [state.subject, state.action, state.environment, state.background, state.startFrame, state.endFrame, state.reference];
  return (
    !texts.some((t) => clean(t)) && !scenesOf(state).some((s) => clean(s.text)) && !cameraOf(state).length && !(state.lens in en.lenses) && !ids(state.lighting, en.lighting, 9).length &&
    !(state.timeOfDay in en.times) && !(state.weather in en.weather) && !(state.mood in en.moods) && !(state.style in en.styles)
  );
}

// What to keep out of the picture: the user's own list first, then the
// artefacts that follow from the chosen settings.
export function negativeItems(state: VideoPromptState, lang: Lang = promptLang(state)): string[] {
  const N = phrases[lang].neg;
  const out = (typeof state.negative === "string" ? state.negative : "").split(/[,;\n]+/).map((s) => bare(s)).filter(Boolean);
  if (!isEmpty(state)) {
    out.push(N.flicker, N.morph, N.warp, N.text, N.watermark);
    const stylised = ["anime", "stop-motion", "3d-render"].includes(state.style);
    if (level(state.realism) >= 4 && !stylised) out.push(N.plastic, N.cartoon);
    if (state.characterConsistency) out.push(N.face, N.limbs);
    if (state.architecturalConsistency) out.push(N.verticals, N.windows);
    if (state.objectConsistency) out.push(N.product, N.logo);
    const camera = cameraOf(state);
    if (camera.length === 1 && camera[0] === "static") out.push(N.shake);
    if (level(state.motion) <= 2) out.push(N.frantic);
  }
  const seen = new Set<string>();
  return out.filter((item) => {
    const key = item.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const buildNegative = (state: VideoPromptState, lang: Lang = promptLang(state)) => negativeItems(state, lang).join(", ");

// Format, duration, resolution and frame rate, as the user intends them. They
// are settings of the model's interface, not something a prompt can enforce.
export function intentItems(state: VideoPromptState, lang: Lang = promptLang(state)) {
  const out = [state.format, phrases[lang].seconds(durationOf(state))].filter(Boolean);
  if (clean(state.resolution)) out.push(clean(state.resolution));
  if (clean(state.fps)) out.push(`${clean(state.fps)} fps`);
  return out;
}

function gather(state: VideoPromptState, model: Model, lang: Lang) {
  const P = phrases[lang];
  const fit = fitModel(state, model);
  const scenes = scenesOf(state);
  const camera = cameraOf(state);
  const lighting = ids(state.lighting, P.lighting, 9);
  const moving = camera.some((m) => m !== "static") || scenes.some((s) => s.move && s.move !== "static");
  const consistency = (["character", "architectural", "object"] as const).filter((k) => state[`${k}Consistency`]);
  return {
    P, fit, scenes, camera, lighting, consistency,
    subject: clean(state.subject), action: clean(state.action), environment: bare(state.environment), background: bare(state.background),
    when: [P.times[state.timeOfDay]?.phrase, P.weather[state.weather]?.phrase].filter((x): x is string => Boolean(x)),
    lens: P.lenses[state.lens], style: P.styles[state.style], mood: P.moods[state.mood],
    speed: moving ? P.speed[state.cameraSpeed] : undefined,
    realism: P.realism[level(state.realism) - 1], motion: P.motion[level(state.motion) - 1],
    start: bare(state.startFrame), end: bare(state.endFrame), reference: bare(state.reference),
    sound: fit.audioInPrompt ? bare(state.sound) : "",
    avoid: fit.negativeSeparate ? [] : negativeItems(state, lang),
    frame: P.frames[state.format],
    intent: intentItems(state, lang),
    shots: shotList(state),
  };
}

const line = (label: string, body: string) => (body ? `${label}: ${body}` : "");

// The labelled brief: one line per department.
function detailed(state: VideoPromptState, model: Model, lang: Lang) {
  const g = gather(state, model, lang);
  const { P } = g;
  const L = P.label;
  const cameraLine = [!g.scenes.length && g.camera.length ? P.chain(g.camera.map((m) => P.moves[m].phrase)) : "", g.speed?.phrase ?? "", g.lens?.phrase ?? ""].filter(Boolean).join(" ");
  const shots = g.scenes.length
    ? [`${L.shots}:`, ...g.shots.map((s) => `${s.index}. (${P.range(timecode(s.start), timecode(s.end))}) ${[full(s.text, lang), s.move ? `${L.camera}: ${P.moves[s.move].name}.` : ""].filter(Boolean).join(" ")}`)].join("\n")
    : "";
  const format = [g.frame ? P.compose(g.frame) : "", P.intent(g.intent.join(", "))].filter(Boolean).join(" ");
  return [
    line(L.subject, full(g.subject, lang)),
    line(L.action, full(g.action, lang)),
    line(L.setting, full(g.environment, lang)),
    line(L.background, full(g.background, lang)),
    line(L.when, g.when.length ? P.when(g.when) : ""),
    shots,
    line(L.camera, cameraLine),
    line(L.lighting, g.lighting.length ? `${capitalize(list(g.lighting.map((l) => P.lighting[l].phrase), lang), lang)}.` : ""),
    line(L.look, [g.style ? `${capitalize(g.style.phrase, lang)}.` : "", g.realism].filter(Boolean).join(" ")),
    line(L.mood, g.mood ? `${capitalize(g.mood.phrase, lang)}.` : ""),
    line(L.motion, g.motion),
    line(L.continuity, g.consistency.map((k) => P.consistency[k]).join(" ")),
    line(L.frames, [g.start ? P.opens(g.start) : "", g.end ? P.ends(g.end) : "", g.reference ? P.reference(g.reference) : ""].filter(Boolean).join(" ")),
    line(L.sound, full(g.sound, lang)),
    line(L.format, format),
    line(L.avoid, g.avoid.length ? `${g.avoid.join(", ")}.` : ""),
  ].filter(Boolean).join("\n");
}

// The same brief as running prose.
function paragraph(state: VideoPromptState, model: Model, lang: Lang) {
  const g = gather(state, model, lang);
  const { P } = g;
  const shots = g.scenes.length
    ? [P.sequence(g.shots.length, durationOf(state)), ...g.shots.map((s) => `${P.label.shot} ${s.index}, ${P.range(timecode(s.start), timecode(s.end))}: ${[full(s.text, lang), s.move ? P.shotCamera(P.moves[s.move].phrase) : ""].filter(Boolean).join(" ")}`)]
    : [];
  return [
    full(g.subject, lang),
    full(g.action, lang),
    g.environment || g.background ? P.setting(g.environment, g.background) : "",
    g.when.length ? P.when(g.when) : "",
    ...shots,
    !g.scenes.length && g.camera.length ? P.chain(g.camera.map((m) => P.moves[m].phrase)) : "",
    g.speed?.phrase ?? "",
    g.lens?.phrase ?? "",
    g.lighting.length ? P.lit(list(g.lighting.map((l) => P.lighting[l].phrase), lang)) : "",
    g.style ? P.look(g.style.phrase) : "",
    g.realism,
    g.mood ? P.mood(g.mood.phrase) : "",
    g.motion,
    ...g.consistency.map((k) => P.consistency[k]),
    g.start ? P.opens(g.start) : "",
    g.end ? P.ends(g.end) : "",
    g.reference ? P.reference(g.reference) : "",
    line(P.label.sound, full(g.sound, lang)),
    g.frame ? P.compose(g.frame) : "",
    P.intent(g.intent.join(", ")),
    line(P.label.avoid, g.avoid.length ? `${g.avoid.join(", ")}.` : ""),
  ].filter(Boolean).join(" ");
}

// The essentials only: what is in frame, how the camera moves, the light, the look.
function short(state: VideoPromptState, model: Model, lang: Lang) {
  const g = gather(state, model, lang);
  const { P } = g;
  const L = P.label;
  const where = [g.environment, ...g.when].filter(Boolean).join(", ");
  const moves = g.scenes.length ? [] : g.camera.map((m) => P.moves[m].name);
  const cameraBits = [moves.length ? `${g.speed ? `${g.speed.name} ` : ""}${moves.join(`, ${P.then} `)}` : "", g.lens ? `${g.lens.name} lens` : ""].filter(Boolean).join("; ");
  const shots = g.scenes.length ? `${g.shots.length} ${L.shots.toLocaleLowerCase(lang)}: ${g.shots.map((s) => [bare(s.text), s.move ? `(${P.moves[s.move].name})` : ""].filter(Boolean).join(" ")).join("; ")}.` : "";
  const user = fitModel(state, model).negativeSeparate ? [] : (typeof state.negative === "string" ? state.negative : "").split(/[,;\n]+/).map((s) => bare(s)).filter(Boolean);
  return [
    full(g.subject, lang),
    full(g.action, lang),
    full(where, lang),
    shots ? capitalize(shots, lang) : "",
    line(L.camera, cameraBits ? `${cameraBits}.` : ""),
    line(L.light, g.lighting.length ? `${g.lighting.slice(0, 2).map((l) => P.lighting[l].name).join(", ")}.` : ""),
    line(L.look, [g.style?.name, g.mood?.name].filter(Boolean).join(", ") ? `${[g.style?.name, g.mood?.name].filter(Boolean).join(", ")}.` : ""),
    g.consistency.length ? `${capitalize(g.consistency.map((k) => P.consistencyShort[k]).join(", "), lang)}.` : "",
    line(L.avoid, user.length ? `${user.join(", ")}.` : ""),
  ].filter(Boolean).join(" ");
}

// A shot list with timecodes: the look once, then every shot on its own line.
function multi(state: VideoPromptState, model: Model, lang: Lang) {
  const g = gather(state, model, lang);
  const { P } = g;
  const L = P.label;
  const name = g.scenes.length ? L.shot : L.beat;
  const overall = [
    full(g.subject, lang),
    full(g.action, lang),
    g.environment || g.background ? P.setting(g.environment, g.background) : "",
    g.when.length ? P.when(g.when) : "",
  ].filter(Boolean).join(" ");
  const look = [
    g.speed?.phrase ?? "",
    g.lens?.phrase ?? "",
    g.lighting.length ? P.lit(list(g.lighting.map((l) => P.lighting[l].phrase), lang)) : "",
    g.style ? P.look(g.style.phrase) : "",
    g.realism,
    g.mood ? P.mood(g.mood.phrase) : "",
    g.motion,
  ].filter(Boolean).join(" ");
  const frames = [g.start ? P.opens(g.start) : "", g.end ? P.ends(g.end) : "", g.reference ? P.reference(g.reference) : ""].filter(Boolean).join(" ");
  return [
    P.sequence(g.shots.length, durationOf(state)),
    overall,
    ...g.shots.map((s) => `${name} ${s.index} (${P.range(timecode(s.start), timecode(s.end))}): ${[full(s.text, lang), s.move ? P.shotCamera(P.moves[s.move].phrase) : ""].filter(Boolean).join(" ")}`.replace(/: $/, "")),
    look,
    line(L.continuity, g.consistency.map((k) => P.consistency[k]).join(" ")),
    frames,
    line(L.sound, full(g.sound, lang)),
    line(L.format, [g.frame ? P.compose(g.frame) : "", P.intent(g.intent.join(", "))].filter(Boolean).join(" ")),
    line(L.avoid, g.avoid.length ? `${g.avoid.join(", ")}.` : ""),
  ].filter(Boolean).join("\n");
}

const prune = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    const items = value.map(prune).filter((v) => v !== undefined);
    return items.length ? items : undefined;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value).map(([k, v]) => [k, prune(v)] as const).filter(([, v]) => v !== undefined);
    return entries.length ? Object.fromEntries(entries) : undefined;
  }
  return value === "" || value === null || value === undefined ? undefined : value;
};

// The same brief as a structured object. Keys are English; values follow the
// prompt language. Settings and delivery notes say what they are.
export function buildJsonObject(state: VideoPromptState, model: Model, lang: Lang = promptLang(state)): Record<string, unknown> {
  if (isEmpty(state)) return {};
  const g = gather(state, model, lang);
  const { P } = g;
  const tr_ = lang === "tr";
  const sound = bare(state.sound);
  const negative = negativeItems(state, lang);
  return (prune({
    model: model?.name ? [model.name, model.version].filter(Boolean).join(" ") : tr_ ? "modelden bağımsız" : "model-agnostic",
    prompt_language: lang,
    subject: g.subject,
    action: g.action,
    environment: g.environment,
    background: g.background,
    time_of_day: P.times[state.timeOfDay]?.name,
    weather: P.weather[state.weather]?.name,
    mood: g.mood?.phrase,
    camera: {
      moves: g.scenes.length ? [] : g.camera.map((m) => ({ move: P.moves[m].name, description: capitalize(P.moves[m].phrase, lang) })),
      speed: g.speed?.name,
      lens: g.lens ? { name: g.lens.name, effect: g.lens.phrase } : undefined,
    },
    lighting: g.lighting.map((l) => P.lighting[l].phrase),
    look: {
      style: g.style?.phrase,
      realism: { level: level(state.realism), description: g.realism },
      motion_intensity: { level: level(state.motion), description: g.motion },
    },
    consistency: g.consistency.map((k) => P.consistency[k]),
    frames: { start: g.start, end: g.end, reference: g.reference },
    shots: g.shots.length > 1 || g.scenes.length ? g.shots.map((s) => ({ index: s.index, start: timecode(s.start), end: timecode(s.end), description: s.text, camera: s.move ? P.moves[s.move].name : "" })) : [],
    sound: sound
      ? { description: sound, delivery: g.fit.audioInPrompt ? (tr_ ? "prompt içinde" : "in the prompt") : tr_ ? "post prodüksiyon notu, prompta dahil değil" : "post-production note, not part of the prompt" }
      : undefined,
    negative: negative.length
      ? { items: negative, delivery: g.fit.negativeSeparate ? (tr_ ? "ayrı negatif prompt alanı" : "separate negative prompt field") : tr_ ? "prompt içinde Kaçınılacaklar satırı" : "folded into the prompt as an Avoid line" }
      : undefined,
    output_intent: {
      note: tr_ ? "Bunlar modelin arayüzünde seçilir; prompt talimatı değildir." : "Choose these in the model's interface; they are not prompt instructions.",
      aspect_ratio: state.format,
      duration_seconds: durationOf(state),
      resolution: clean(state.resolution),
      fps: clean(state.fps) ? Number(state.fps) || clean(state.fps) : undefined,
    },
    prompt: paragraph(state, model, lang),
  }) ?? {}) as Record<string, unknown>;
}

export const buildJson = (state: VideoPromptState, model: Model, lang: Lang = promptLang(state)) => (isEmpty(state) ? "" : JSON.stringify(buildJsonObject(state, model, lang), null, 2));

// One output format of the brief. "" while nothing has been entered.
export function buildPrompt(state: VideoPromptState, model: Model, kind: OutputKind): string {
  const lang = promptLang(state);
  if (kind === "negative") return buildNegative(state, lang);
  if (isEmpty(state)) return "";
  if (kind === "json") return buildJson(state, model, lang);
  if (kind === "paragraph") return paragraph(state, model, lang);
  if (kind === "short") return short(state, model, lang);
  if (kind === "multi") return multi(state, model, lang);
  return detailed(state, model, lang);
}

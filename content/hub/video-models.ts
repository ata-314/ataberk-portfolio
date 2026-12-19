import type { L, Source } from "@/content/hub/types";

// What each AI video model actually supports, read from its maker's own
// documentation. The prompt generator, the model comparison tool and the cost
// calculator read this file; nothing about a model is shown that is not here.
//
// `null` means the maker's pages do not state it: the interface then says
// "not stated" instead of guessing. Re-read the sources and bump `checked`
// whenever a model version changes.

export type Support = boolean | null;

export type VideoModel = {
  key: string;
  // Left out for a model that can be used today; "discontinued" models stay
  // listed for reference but are not offered as a choice in the generator.
  status?: "preview" | "discontinued";
  name: string; // product name as the maker writes it
  version: string; // the version these facts describe
  maker: string;
  url: string; // official product page
  pricingUrl: string | null; // the maker's pricing page (prices themselves are not copied)
  access: L<string>; // where it can be used (app, API, partner platforms)
  durations: number[]; // clip lengths in seconds offered per generation ([] = not stated)
  aspectRatios: string[]; // [] = not stated
  resolutions: string[]; // e.g. "720p", "1080p" ([] = not stated)
  fps: number[]; // [] = not stated
  textToVideo: Support;
  imageToVideo: Support; // a start frame
  endFrame: Support; // first and last frame control
  referenceImages: Support; // character/object/style references beyond a start frame
  nativeAudio: Support; // generates sound with the picture
  negativePrompt: Support; // a separate negative prompt field
  multiShot: Support; // several shots from one prompt
  cameraControl: "prompt" | "native" | null; // moves described in text, or a dedicated control
  promptGuide: L<string>; // the maker's own advice on how to write prompts, summarised
  notes: L<string[]>; // limits worth knowing, each from the sources
  sources: Source[];
  checked: string; // ISO date the sources were read
};

// Whole seconds from `from` to `to`, for models that take any integer length.
const seconds = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

const catalog: VideoModel[] = [
  {
    key: "seedance",
    name: "Dreamina Seedance 2.5",
    version: "2.5",
    maker: "ByteDance",
    url: "https://www.byteplus.com/en/product/seedance",
    pricingUrl: "https://docs.byteplus.com/en/docs/ModelArk/1544106",
    access: {
      tr: "BytePlus ModelArk üzerinden: API ve kod yazmadan deneme için ModelArk Console.",
      en: "Through BytePlus ModelArk: the API, plus the ModelArk Console for trying it without code.",
    },
    durations: seconds(4, 30),
    aspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
    resolutions: ["480p", "720p", "1080p", "4K"],
    fps: [],
    textToVideo: true,
    imageToVideo: true,
    endFrame: true,
    referenceImages: true,
    nativeAudio: true,
    negativePrompt: false,
    multiShot: true,
    cameraControl: "prompt",
    promptGuide: {
      tr: "BytePlus şu sırayı öneriyor: özne + eylem/olay + sahne ve ortam + görsel stil + kamera hareketi/çekim geçişleri + ses; gereksiz kısımlar atlanabilir. Uzun işlerde videoyu zaman damgalarıyla ya da “Shot N” ile bölümlere ayır, referansları @Image 1, @Video 1, @Audio 1 diye çağır ve her birinin neyi sağladığını yaz. Olumlu tarif kullan; olumsuz kısıt yalnızca altyazı ve ses için destekleniyor (“no subtitles”, “no BGM”).",
      en: "BytePlus recommends this order: subject + action/event + scene and environment + visual style + camera movement/shot cuts + sound, omitting what you do not need. For longer pieces, split the video with timestamps or “Shot N”, refer to assets as @Image 1, @Video 1, @Audio 1 and say what each one provides. Describe things positively; negative constraints are supported only for subtitles and audio (“no subtitles”, “no BGM”).",
    },
    notes: {
      tr: [
        "Seri iki modelden oluşuyor: Seedance-2.5 (480p, 720p, 1080p, 4K) ve Seedance-2.5-flash (yalnızca 480p ve 720p).",
        "Süre 4 ile 30 saniye arasında tam sayı ya da -1 (model süreyi kendi seçer). Video düzenlemede süre seçilemez.",
        "İlk kare ve ilk + son kare üretiminde en-boy oranı “adaptive” olmak zorunda: çıktı ilk karenin oranını alır.",
        "Referans sınırı: Seedance-2.5 için 30 görsel, 10 video, 10 ses; flash için 10 görsel, 5 video, 5 ses. Referans video ve seslerin toplamı 30 saniyeyi geçemez.",
        "Gerçek insan yüzü içeren referans görsel ya da video doğrudan yüklenemiyor; BytePlus bunun için ayrı çözümler sunuyor.",
        "Ayrı bir negatif prompt parametresi yok, kamera için de ayrı parametre yok (camera_fixed yalnızca Seedance 1.0 modellerinde).",
        "Üretilen videonun bağlantısı 24 saatte geçersiz oluyor. Çıktı kare hızı okunan sayfalarda yazmıyor.",
        "Belgelerde Dreamina Seedance 2.6 bilgisi yayımlandı, ancak deneme ve API erişimi için “yakında” deniyor.",
      ],
      en: [
        "The series has two models: Seedance-2.5 (480p, 720p, 1080p, 4K) and Seedance-2.5-flash (480p and 720p only).",
        "Duration is any whole number from 4 to 30 seconds, or -1 to let the model choose. Video editing tasks cannot set a duration.",
        "First-frame and first-and-last-frame generation require the ratio to be “adaptive”: the output follows the first frame.",
        "Reference limits: 30 images, 10 videos and 10 audio clips on Seedance-2.5; 10, 5 and 5 on flash. Reference video and audio may not exceed 30 seconds in total each.",
        "Reference images or videos containing real human faces cannot be uploaded directly; BytePlus offers separate routes for portraits.",
        "There is no separate negative prompt parameter and no camera parameter (camera_fixed applies to Seedance 1.0 models only).",
        "The generated video URL expires after 24 hours. Output frame rate is not stated on the pages read.",
        "The docs now publish information on Dreamina Seedance 2.6, but online trials and API access are marked as coming soon.",
      ],
    },
    sources: [
      { label: "BytePlus ModelArk: Dreamina-Seedance-2.5 series tutorial", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5" },
      { label: "BytePlus ModelArk: Dreamina-Seedance-2.5 series prompt guide", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5-prompt-guide" },
      { label: "BytePlus ModelArk: Create video generation task API", url: "https://docs.byteplus.com/en/docs/ModelArk/1520757" },
      { label: "BytePlus: Seedance product page", url: "https://www.byteplus.com/en/product/seedance" },
    ],
    checked: "2026-12-18",
  },
  {
    key: "veo",
    name: "Veo 3.1",
    version: "3.1",
    maker: "Google",
    url: "https://deepmind.google/models/veo/",
    pricingUrl: "https://cloud.google.com/products/gemini-enterprise-agent-platform/pricing",
    access: {
      tr: "Gemini uygulaması, Google Flow ve Google Vids; geliştiriciler için Google Cloud'daki Gemini Enterprise Agent Platform (veo-3.1-generate-001).",
      en: "The Gemini app, Google Flow and Google Vids; for developers, the Gemini Enterprise Agent Platform on Google Cloud (veo-3.1-generate-001).",
    },
    durations: [4, 6, 8],
    aspectRatios: ["16:9", "9:16"],
    resolutions: ["720p", "1080p", "4K"],
    fps: [24],
    textToVideo: true,
    imageToVideo: true,
    endFrame: true,
    referenceImages: true,
    nativeAudio: true,
    negativePrompt: true,
    multiShot: null,
    cameraControl: "native",
    promptGuide: {
      tr: "Google'ın rehberi promptu şu öğelerle kurmayı öneriyor: özne, eylem, sahne ya da bağlam, kamera açısı, kamera hareketi, lens ve optik efektler, görsel stil, zamansal öğeler ve ses; hepsi her promptta gerekmiyor. Sesi ayrı cümlelerle yaz, diyaloğu konuşanı belirtip iki nokta ile ver. Negatif promptta “no” ya da “don't” yazma, istemediğin şeyleri doğrudan say (ör. “wall, frame”).",
      en: "Google's guide builds a prompt from subject, action, scene or context, camera angle, camera movement, lens and optical effects, visual style, temporal elements and audio; not every prompt needs all of them. Put audio in separate sentences and write dialogue as speaker, colon, line. In a negative prompt, do not write “no” or “don't”: list the unwanted things themselves (e.g. “wall, frame”).",
    },
    notes: {
      tr: [
        "Gemini API'deki Veo 3.1 Preview modelleri 22 Ekim 2026'da kapatıldı; Google, Gemini Omni Flash'e ya da Gemini Enterprise Agent Platform'daki GA Veo modellerine geçilmesini öneriyor.",
        "Platformda üç model var: Veo 3.1 (4K'ya kadar), Veo 3.1 Fast (720p ve 1080p) ve önizlemedeki Veo 3.1 Lite (referans görsel desteklemiyor).",
        "Referans görselle üretim yalnızca 8 saniye. Gemini API belgesine göre en fazla 3 referans görsel veriliyor; 1080p ve 4K da 8 saniyelik videolarla sınırlı.",
        "API'de ayrı bir kamera parametresi yok: kamera hareketi promptla yazılıyor. Google DeepMind'ın Veo sayfası ise yetenekler arasında kamera kontrollerini sayıyor.",
        "Platformda prompt dili olarak İngilizce listeleniyor. Çıktılar SynthID filigranı taşıyor.",
        "Google DeepMind, özellikle kısa konuşmalarda doğal ve tutarlı konuşma sesinin hâlâ geliştirildiğini belirtiyor.",
      ],
      en: [
        "The Veo 3.1 Preview models in the Gemini API were shut down on October 22, 2026; Google points to Gemini Omni Flash or the GA Veo models on the Gemini Enterprise Agent Platform.",
        "The platform lists three models: Veo 3.1 (up to 4K), Veo 3.1 Fast (720p and 1080p) and Veo 3.1 Lite in preview (no reference images).",
        "Reference-image generation is 8 seconds only. The Gemini API doc allows up to 3 reference images and also limits 1080p and 4K to 8-second videos.",
        "The API has no camera parameter: camera moves are written in the prompt. Google DeepMind's Veo page does list camera controls among the capabilities.",
        "English is the listed prompt language on the platform. Outputs carry a SynthID watermark.",
        "Google DeepMind says natural, consistent spoken audio, especially in short speech segments, is still being improved.",
      ],
    },
    sources: [
      { label: "Google DeepMind: Veo", url: "https://deepmind.google/models/veo/" },
      { label: "Google DeepMind: Veo prompt guide", url: "https://deepmind.google/models/veo/prompt-guide/" },
      { label: "Google Cloud: Veo 3.1 model page", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate" },
      { label: "Google Cloud: Generate videos from text prompts", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/generate-videos-from-text" },
      { label: "Google Cloud: video generation prompt guide", url: "https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide" },
      { label: "Gemini API: Generate videos with Veo 3.1", url: "https://ai.google.dev/gemini-api/docs/veo" },
    ],
    checked: "2026-12-18",
  },
  {
    key: "kling",
    name: "Kling 4.0",
    version: "4.0",
    maker: "Kuaishou",
    url: "https://kling.ai/feature/kling-4-ai-video-generation",
    pricingUrl: "https://kling.ai/dev/pricing",
    access: {
      tr: "Kling AI'ın kendi video üretim alanı (web) ve uygulaması; geliştiriciler için Kling AI API.",
      en: "Kling AI's own video generation workspace (web) and app; the Kling AI API for developers.",
    },
    durations: seconds(3, 30),
    aspectRatios: ["21:9", "16:9", "1:1", "9:16"],
    resolutions: ["720p", "1080p", "4K"],
    fps: [],
    textToVideo: true,
    imageToVideo: true,
    endFrame: true,
    referenceImages: true,
    nativeAudio: true,
    negativePrompt: null,
    multiShot: true,
    cameraControl: "prompt",
    promptGuide: {
      tr: "Kling, Omni Reference promptunu şu sırayla kurmayı öneriyor: varlıkların rolleri, genel ayarlar (sahne, stil, kamera tonu), zamanlı olay sırası ve ses. Her @Image1 ya da @Video1 için rolünü ve neyin korunacağını yaz; “premium görünüm” gibi soyut ifadeler yerine ışık, malzeme ve kompozisyonu somut tarif et. Olumsuz talimatları en aza indir: istisna, modelin kendiliğinden ekleyebildiği altyazı ve fon müziğini dışlamak.",
      en: "Kling suggests ordering an Omni Reference prompt as asset roles, overall settings (scene, style, camera tone), a timed sequence of events, then audio. State the role of each @Image1 or @Video1 and what must be preserved, and replace abstract terms like “premium look” with concrete lighting, material and composition. Keep negative instructions to a minimum: the exceptions are excluding subtitles and background music, which the model may add by default.",
    },
    notes: {
      tr: [
        "Kling 4.0 3 ile 30 saniye arasında, 1 saniyelik adımlarla üretiyor. Kling 4.0 Flash 3 ile 20 saniye ve 720p ile sınırlı; ilk + son kare ve çoklu ana kare desteklemiyor.",
        "Kullanım kılavuzu 720p, 1080p ve 4K ile 1080p ve 4K'da 10-bit HDR listeliyor; ürün sayfasının bir bölümü ise yerel 1080p ve 4K için hâlâ “yakında” diyor. Hesabındaki seçenekleri arayüzden doğrula.",
        "İki giriş noktası aynı işte birleştirilemiyor: Omni Reference (en fazla 15 varlık: 10 görsel, 5 video, 7 öğe, 3 ses profili) ve Keyframes (en fazla 10 ana kare).",
        "Çoklu çekim Omni üretimde varsayılan olarak açık: model çekimleri kendi bölüyor. Ses de model tarafından üretiliyor; fon müziği ya da efekt dosyası yüklenemiyor, yalnızca ses profili referansı verilebiliyor.",
        "Kamera hareketi prompt diliyle yönlendiriliyor; kılavuzda ayrı bir kamera parametresi geçmiyor. Kare hızı ve ayrı bir negatif prompt alanı okunan sayfalarda yazmıyor.",
        "Tek seferde 45 saniyeye kadar üreten Kling 4.5 Preview Aralık 2026'da yayımlandı; Kling tam sürümün daha sonra geleceğini söylüyor.",
      ],
      en: [
        "Kling 4.0 generates 3 to 30 seconds in 1-second steps. Kling 4.0 Flash is limited to 3 to 20 seconds and 720p, without start-and-last frames or multiple keyframes.",
        "The user guide lists 720p, 1080p and 4K, with 10-bit HDR at 1080p and 4K, while one section of the product page still marks native 1080p and 4K as coming soon. Confirm the options in your own account.",
        "The two entry points cannot be combined in one task: Omni Reference (up to 15 assets: 10 images, 5 videos, 7 elements, 3 voice profiles) and Keyframes (up to 10 keyframes).",
        "Multi-shot is on by default in Omni generation: the model splits the shots itself. Audio is generated by the model too; you cannot upload music or sound effects, only voice profile references.",
        "Camera movement is directed through prompt language; the guide lists no camera parameter. Frame rate and a separate negative prompt field are not stated on the pages read.",
        "Kling 4.5 Preview, which generates up to 45 seconds in one pass, went live in December 2026; Kling says the full version follows later.",
      ],
    },
    sources: [
      { label: "Kling AI: Kling 4.0 User Guide", url: "https://kling.ai/quickstart/kling-4-model-user-guide" },
      { label: "Kling AI: Kling 4.0 feature page", url: "https://kling.ai/feature/kling-4-ai-video-generation" },
      { label: "Kling AI blog: Inside Kling 4.0", url: "https://kling.ai/blog/kling-4-ai-video-model" },
      { label: "Kling AI release notes: Kling 4.5 Preview", url: "https://kling.ai/release-note/release-notes/Kling_4_5_Preview" },
    ],
    checked: "2026-12-18",
  },
  {
    key: "sora",
    status: "discontinued",
    name: "Sora",
    version: "Sora 2 (discontinued)",
    maker: "OpenAI",
    url: "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
    pricingUrl: null,
    access: {
      tr: "Artık kullanılamıyor: Sora web ve uygulama deneyimleri 26 Nisan 2026'da, Sora API 24 Eylül 2026'da sonlandırıldı.",
      en: "No longer available: the Sora web and app experiences were discontinued on April 26, 2026 and the Sora API on September 24, 2026.",
    },
    durations: [],
    aspectRatios: [],
    resolutions: [],
    fps: [],
    textToVideo: null,
    imageToVideo: null,
    endFrame: null,
    referenceImages: null,
    nativeAudio: null,
    negativePrompt: null,
    multiShot: null,
    cameraControl: null,
    promptGuide: {
      tr: "Model kullanımdan kalktığı için OpenAI'ın geçerli bir prompt rehberi yok.",
      en: "The model has been withdrawn, so there is no current prompting guidance from OpenAI.",
    },
    notes: {
      tr: [
        "OpenAI'ın model sayfasına göre Sora 2 modelleri ve Videos API 24 Eylül 2026'da kapatıldı ve bire bir karşılığı olan bir API yok.",
        "OpenAI yardım merkezi yerine geçen bir video ürünü adı vermiyor.",
        "OpenAI, Sora içeriklerinin bir an önce dışa aktarılmasını öneriyor; dışa aktarma süresi bittikten sonra Sora kullanımına bağlı veriler kalıcı olarak siliniyor.",
        "Model sunulmadığı için bu kayıttaki yetenek alanları bilerek boş bırakıldı.",
      ],
      en: [
        "OpenAI's model page says the Sora 2 models and the Videos API were shut down on September 24, 2026, with no one-to-one replacement API.",
        "The OpenAI help center names no replacement video product.",
        "OpenAI recommends exporting Sora content as soon as possible; once any final export window closes, data tied to your Sora use is permanently deleted.",
        "Because the model is no longer offered, the capability fields in this record are left empty on purpose.",
      ],
    },
    sources: [
      { label: "OpenAI Help Center: What to know about the Sora discontinuation", url: "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation" },
      { label: "OpenAI API docs: Sora 2 model page", url: "https://developers.openai.com/api/docs/models/sora-2" },
      { label: "OpenAI API docs: Deprecations", url: "https://developers.openai.com/api/docs/deprecations" },
    ],
    checked: "2026-12-18",
  },
  {
    key: "runway",
    name: "Gen-4.5",
    version: "Gen-4.5",
    maker: "Runway",
    url: "https://runwayml.com/research/introducing-runway-gen-4.5",
    pricingUrl: "https://runwayml.com/pricing",
    access: {
      tr: "Runway web uygulaması (Standard ve üzeri planlar) ve Runway API (model kimliği gen4.5).",
      en: "The Runway web app (Standard plan and higher) and the Runway API (model id gen4.5).",
    },
    durations: seconds(2, 10),
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"],
    resolutions: ["720p"],
    fps: [24, 25],
    textToVideo: true,
    imageToVideo: true,
    endFrame: false,
    referenceImages: false,
    nativeAudio: null,
    negativePrompt: false,
    multiShot: null,
    cameraControl: "prompt",
    promptGuide: {
      tr: "Runway katı bir formül şart koşmuyor; yeni başlayanlara şu yapıyı öneriyor: “[Kamera] shot of [özne/nesne] [eylem] in [ortam]. [Destekleyici tarifler]”. Text to Video promptu hem görseli hem hareketi, Image to Video promptu ise sahnedeki hareketi anlatmalı. Açık ve doğrudan dil, olumlu ifade ve yalın başlayıp ayrıntıyı adım adım eklemek öneriliyor; eylemlerin zamanı için zaman damgası yazılabiliyor.",
      en: "Runway does not require a strict formula; for newcomers it suggests “[Camera] shot of [a subject/object] [action] in [environment]. [Supporting component descriptions]”. A Text to Video prompt describes both the visuals and the motion, an Image to Video prompt the motion of the scene. Use clear, direct, positive language, start simple and add detail as you iterate; timestamps can guide when actions happen.",
    },
    notes: {
      tr: [
        "Web uygulamasında Text to Video yalnızca 16:9 (1280x720) üretiyor; diğer oranlar (9:16, 1:1, 4:3, 3:4, 21:9) Image to Video'da. API'de text-to-video 16:9 ve 9:16 kabul ediyor.",
        "Çıkış çözünürlüğü 720p. Kare hızı gelişmiş ayarlardan 24 ya da 25 fps seçiliyor.",
        "Gen-4.5 şu an yalnızca Text to Video ve Image to Video sunuyor; Runway ek girdi desteğinin yakında geleceğini söylüyor. API'de görsel yalnızca ilk kare olarak verilebiliyor.",
        "Ayrı bir negatif prompt alanı ya da kamera parametresi yok: kamera hareketi promptta tarif ediliyor.",
        "Gen-4.5 sayfaları ses üretiminden söz etmiyor. API'de prompt en fazla 1000 karakter.",
      ],
      en: [
        "In the web app, Text to Video outputs 16:9 (1280x720) only; the other ratios (9:16, 1:1, 4:3, 3:4, 21:9) are for Image to Video. In the API, text-to-video accepts 16:9 and 9:16.",
        "Output resolution is 720p. Frame rate is chosen in Advanced settings: 24 or 25 fps.",
        "Gen-4.5 currently offers Text to Video and Image to Video only; Runway says support for additional inputs is coming soon. In the API an image can be given as the first frame only.",
        "There is no separate negative prompt field or camera parameter: camera motion is described in the prompt.",
        "The Gen-4.5 pages do not mention audio generation. In the API the prompt is limited to 1000 characters.",
      ],
    },
    sources: [
      { label: "Runway Help Center: Creating with Gen-4.5", url: "https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5" },
      { label: "Runway Help Center: Text to Video Prompting Guide", url: "https://help.runwayml.com/hc/en-us/articles/42460036199443-Text-to-Video-Prompting-Guide" },
      { label: "Runway Help Center: Introduction to Prompting", url: "https://help.runwayml.com/hc/en-us/articles/46182941379347-Introduction-to-Prompting" },
      { label: "Runway Help Center: Available Models on Runway", url: "https://help.runwayml.com/hc/en-us/articles/48649877897107-Available-Models-on-Runway" },
      { label: "Runway API reference", url: "https://docs.dev.runwayml.com/api/" },
    ],
    checked: "2026-12-18",
  },
  {
    key: "luma",
    name: "Ray3.2",
    version: "Ray3.2",
    maker: "Luma AI",
    url: "https://lumalabs.ai/ray",
    pricingUrl: "https://lumalabs.ai/pricing",
    access: {
      tr: "Luma uygulaması (app.lumalabs.ai) ve Luma API (model kimliği ray-3.2).",
      en: "The Luma app (app.lumalabs.ai) and the Luma API (model id ray-3.2).",
    },
    durations: [5, 10],
    aspectRatios: ["9:16", "3:4", "1:1", "4:3", "16:9", "21:9"],
    resolutions: ["360p", "540p", "720p", "1080p"],
    fps: [24],
    textToVideo: true,
    imageToVideo: true,
    endFrame: true,
    referenceImages: null,
    nativeAudio: false,
    negativePrompt: null,
    multiShot: null,
    cameraControl: "prompt",
    promptGuide: {
      tr: "Luma'nın API rehberi kısa tutuyor: özneyi, hareketi, kamera hareketini, ışığı ve tempoyu açıkça belirt. Birden fazla ana kare kullanıyorsan hareketi vuruş vuruş planla; daha fazla kare sabitlemek, hareketin niyetine daha sıkı uymasını sağlıyor.",
      en: "Luma's API guide keeps it short: be specific about subject, motion, camera movement, lighting and pacing. With multiple keyframes, plan the motion beat by beat; anchoring more frames tightens adherence to the motion you intend.",
    },
    notes: {
      tr: [
        "text2video ve image2video 5 ya da 10 saniye üretiyor. Duyurudaki “20 saniyeye kadar” ifadesi Modify Video (videodan videoya) için: 24 fps'de 20, 30 fps'de 15, 60 fps'de 7 saniye.",
        "text2video ve image2video ses üretmiyor; seslendirme, müzik ve efekt ayrıca eklenmeli. Modify Video ve Reframe kaynağın sesini koruyor.",
        "API'de 10 saniye; HDR, start_frame ya da end_frame ile birlikte kullanılamıyor. HDR için 720p ya da 1080p gerekiyor; 360p taslak kademesi yalnızca SDR.",
        "Ana kareler: ürün sayfası klip başına 16'ya kadar diyor, API 1 ile 64 arası kılavuz kare kabul ediyor. Ana kareler start_frame/end_frame ile aynı istekte kullanılamıyor.",
        "24 fps, API'nin ana kare konumları için verdiği “süre × 24fps” hesabından geliyor. Karakter referansı ve negatif prompt alanı okunan sayfalarda geçmiyor.",
        "API çıktı bağlantısı 1 saatte geçersiz oluyor.",
      ],
      en: [
        "text2video and image2video produce 5 or 10 seconds. The “up to 20 seconds” in the announcement refers to Modify Video (video to video): 20 seconds at 24 fps, 15 at 30 fps, 7 at 60 fps.",
        "text2video and image2video have no native audio; voiceover, music and effects are added separately. Modify Video and Reframe keep the source audio.",
        "In the API, 10 seconds cannot be combined with HDR, start_frame or end_frame. HDR needs 720p or 1080p; the 360p draft tier is SDR only.",
        "Keyframes: the product page says up to 16 per clip, the API accepts 1 to 64 guide frames. Keyframes cannot share a request with start_frame/end_frame.",
        "The 24 fps figure comes from the API's “duration × 24fps” grid for keyframe positions. Character references and a negative prompt field are not mentioned on the pages read.",
        "API output URLs expire after 1 hour.",
      ],
    },
    sources: [
      { label: "Luma AI: Ray3.2 product page", url: "https://lumalabs.ai/ray" },
      { label: "Luma AI: Introducing Ray3.2", url: "https://lumalabs.ai/news/introducing-ray-3-2" },
      { label: "Luma API docs: Video generation", url: "https://docs.agents.lumalabs.ai/guides/videos/generation/" },
    ],
    checked: "2026-12-18",
  },
  {
    key: "hailuo",
    name: "MiniMax H3",
    version: "H3",
    maker: "MiniMax",
    url: "https://hailuoai.video/tools/minimax-h3",
    pricingUrl: "https://platform.minimax.io/docs/pricing/overview",
    access: {
      tr: "Hailuo AI web editörü (hailuoai.video) ve MiniMax API (kullandıkça öde).",
      en: "The Hailuo AI web editor (hailuoai.video) and the MiniMax API (pay as you go).",
    },
    durations: seconds(4, 15),
    aspectRatios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
    resolutions: ["480p", "768p", "2K"],
    fps: [24],
    textToVideo: true,
    imageToVideo: true,
    endFrame: true,
    referenceImages: true,
    nativeAudio: true,
    negativePrompt: false,
    multiShot: null,
    cameraControl: "prompt",
    promptGuide: {
      tr: "MiniMax ayrıntılı bir prompt rehberi yayımlamıyor. API rehberindeki öneriler: içeriği ve hareketi metinle tanımla, kamera için ilgili tarifin hemen ardına [pan], [zoom], [static] gibi köşeli parantezli komutlar ekle ve referans modunda girdileri numarasıyla an (“reference video 1”, “reference images 1 and 2”).",
      en: "MiniMax publishes no detailed prompt guide. Its API guide advises: define content and motion in text, add bracketed camera commands such as [pan], [zoom] or [static] right after the description they apply to, and in reference mode refer to inputs by number (“reference video 1”, “reference images 1 and 2”).",
    },
    notes: {
      tr: [
        "MiniMax'in güncel video modeli H3 ailesi; Hailuo 2.3 ve Hailuo 02 model listesinde “legacy” olarak duruyor.",
        "Çözünürlük modele göre değişiyor: MiniMax-H3 480P, 768P ve 2K; Highspeed ve Lite 480P ve 768P; Max 480P, 768P ve 1080P (süre 5 ile 15 saniye).",
        "Text-to-video'da oran açıkça verilmeli (“adaptive” olamaz); image-to-video'da oran her zaman giriş görselinden geliyor.",
        "İlk/son kare ile referans girdileri aynı istekte karıştırılamıyor. Referans sınırı toplam 12 dosya: en fazla 9 görsel, 3 video, 3 ses; video ve sesler toplam 15'er saniye.",
        "Ses varsayılan olarak üretiliyor (generate_audio); sessiz video için kapatılabiliyor. API başvurusunda negatif prompt parametresi yok.",
        "Hailuo sayfasında süre bir yerde 5 ile 15, bir yerde 4 ile 15 saniye yazıyor; API 4 ile 15 saniye kabul ediyor.",
      ],
      en: [
        "MiniMax's current video model is the H3 family; Hailuo 2.3 and Hailuo 02 are listed as legacy models.",
        "Resolution depends on the model: MiniMax-H3 does 480P, 768P and 2K; Highspeed and Lite 480P and 768P; Max 480P, 768P and 1080P (duration 5 to 15 seconds).",
        "Text-to-video needs an explicit ratio (not “adaptive”); image-to-video always takes its ratio from the input image.",
        "First/last frames and reference inputs cannot be mixed in one request. References are capped at 12 files: up to 9 images, 3 videos and 3 audio clips, with 15 seconds total each for video and audio.",
        "Audio is generated by default (generate_audio) and can be switched off for a silent video. The API reference has no negative prompt parameter.",
        "The Hailuo page gives the duration as 5 to 15 seconds in one place and 4 to 15 in another; the API accepts 4 to 15 seconds.",
      ],
    },
    sources: [
      { label: "Hailuo AI: MiniMax H3", url: "https://hailuoai.video/tools/minimax-h3" },
      { label: "MiniMax API docs: Video Generation guide", url: "https://platform.minimax.io/docs/guides/video-generation" },
      { label: "MiniMax API docs: Create Video Generation Task", url: "https://platform.minimax.io/docs/api-reference/video-generation-v2-create" },
      { label: "MiniMax API docs: Models", url: "https://platform.minimax.io/docs/guides/models-intro" },
    ],
    checked: "2026-12-18",
  },
  {
    key: "wan",
    name: "Wan2.7",
    version: "2.7",
    maker: "Alibaba",
    url: "https://www.alibabacloud.com/help/en/model-studio/use-video-generation",
    pricingUrl: "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
    access: {
      tr: "Alibaba Cloud Model Studio API'si (wan2.7-t2v, wan2.7-i2v, wan2.7-r2v, wan2.7-videoedit).",
      en: "The Alibaba Cloud Model Studio API (wan2.7-t2v, wan2.7-i2v, wan2.7-r2v, wan2.7-videoedit).",
    },
    durations: seconds(2, 15),
    aspectRatios: ["16:9", "9:16", "1:1", "4:3", "3:4"],
    resolutions: ["720p", "1080p"],
    fps: [30],
    textToVideo: true,
    imageToVideo: true,
    endFrame: true,
    referenceImages: true,
    nativeAudio: true,
    negativePrompt: true,
    multiShot: true,
    cameraControl: "prompt",
    promptGuide: {
      tr: "Alibaba Cloud'un rehberi formüllerle ilerliyor: temel “Varlık + Sahne + Hareket”, gelişmişi buna estetik kontrol ve stilizasyon ekliyor, sesli üretimde ses tarifi (konuşma, efekt, fon müziği) geliyor. Çoklu çekim için: genel tarif + çekim numarası + zaman damgası + çekim içeriği. Kamera hareketini doğrudan adıyla yaz (yaklaşma, sola kayma), sabit plan istiyorsan sabit kamera de.",
      en: "Alibaba Cloud's guide works in formulas: the basic one is “Entity + Scene + Motion”, the advanced one adds aesthetic control and stylization, and for sound you add a sound description (voice, sound effect, background music). For multi-shot: overall description + shot number + timestamp + shot content. Name camera moves directly (push in, move left) and ask for a fixed camera to keep the shot still.",
    },
    notes: {
      tr: [
        "Daha yeni Wan3.0 (30 saniyeye kadar, 480P, 720P, 1080P) Model Studio'da öneriliyor, ancak API başvurusu “şu an önizlemede” diyor; bu kayıt bu yüzden Wan2.7'yi anlatıyor.",
        "Wan2.7 tek model değil: text-to-video (wan2.7-t2v), image-to-video (wan2.7-i2v: ilk kare, ilk + son kare, video devamı) ve referansla üretim (wan2.7-r2v) ayrı modeller.",
        "Süre text-to-video ve image-to-video'da 2 ile 15 saniye; referansla üretim ve video düzenlemede 2 ile 10 saniye.",
        "Buradaki oranlar ve negative_prompt (en fazla 500 karakter) text-to-video başvurusundan; prompt en fazla 5000 karakter.",
        "Ses dosyası vermezsen model uygun fon müziğini ya da efekti kendi üretiyor; kendi sesini audio_url ile verebilirsin (wav ya da mp3, 2 ile 30 saniye).",
        "shot_type parametresi kaldırıldı: tek ya da çoklu çekim promptta, istenirse “Shot 1 [0-3s]” gibi zaman damgalarıyla belirtiliyor.",
        "Görev kimliği ve video bağlantısı 24 saat geçerli.",
      ],
      en: [
        "The newer Wan3.0 (up to 30 seconds, 480P, 720P, 1080P) is the recommended model in Model Studio, but its API reference says it is currently in preview, so this record describes Wan2.7.",
        "Wan2.7 is not one model: text-to-video (wan2.7-t2v), image-to-video (wan2.7-i2v: first frame, first and last frame, video continuation) and reference-based generation (wan2.7-r2v) are separate models.",
        "Duration is 2 to 15 seconds for text-to-video and image-to-video, and 2 to 10 seconds for reference-based generation and video editing.",
        "The ratios here and negative_prompt (up to 500 characters) come from the text-to-video reference; the prompt is limited to 5000 characters.",
        "Without an audio file the model generates matching background music or sound effects itself; you can supply your own through audio_url (wav or mp3, 2 to 30 seconds).",
        "The shot_type parameter is deprecated: single or multi-shot is set in the prompt, optionally with timestamps such as “Shot 1 [0-3s]”.",
        "The task ID and the video URL are valid for 24 hours.",
      ],
    },
    sources: [
      { label: "Alibaba Cloud Model Studio: Video generation overview", url: "https://www.alibabacloud.com/help/en/model-studio/use-video-generation" },
      { label: "Alibaba Cloud Model Studio: Wan2.7 text-to-video API reference", url: "https://www.alibabacloud.com/help/en/model-studio/text-to-video-api-reference" },
      { label: "Alibaba Cloud Model Studio: Text-to-video and image-to-video prompt guide", url: "https://www.alibabacloud.com/help/en/model-studio/text-to-video-prompt" },
      { label: "Alibaba Cloud Model Studio: Wan3.0 video generation API reference", url: "https://www.alibabacloud.com/help/en/model-studio/wan3-video-generation-api-reference" },
    ],
    checked: "2026-12-18",
  },
];

export const videoModels = catalog.filter((model) => model.status !== "discontinued");
export const videoModel = (key: string) => videoModels.find((m) => m.key === key);

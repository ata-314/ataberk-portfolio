import type { Guide } from "@/content/guides";

// Expert line, part B: craft and method pieces for practitioners (camera
// language, character and architecture consistency in AI video, AI-assisted
// campaigns, process automation with agents). Third-party facts were read on
// the makers' own pages on 2026-12-18 and are listed in each `sources`.
// Prompts in `code` blocks stay in English in both languages, as the makers'
// guides give their camera and prompt vocabulary in English.

const DAY = "2026-12-18";

const SRC = {
  veoPrompt: { label: "Video generation prompt guide (Google Cloud)", url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide" },
  veoBest: { label: "Best practices for generating videos (Google Cloud)", url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/best-practice" },
  veoRefs: { label: "Use reference images to guide video generation (Google Cloud)", url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/use-reference-images-to-guide-video-generation" },
  veoFrames: { label: "Generate videos using first and last video frames (Google Cloud)", url: "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/generate-videos-from-first-and-last-frames" },
  runwayCamera: { label: "AI camera prompts (Runway)", url: "https://runway.com/resources/ai-camera-prompts" },
  runwayCharacters: { label: "Create consistent AI characters (Runway)", url: "https://runway.com/en/resources/create-consistent-ai-characters" },
  klingCharacter: { label: "Elements: character consistency guide (Kling AI)", url: "https://kling.ai/quickstart/ai-video-character-consistency" },
  klingO1: { label: "KLING VIDEO O1 user guide (Kling AI)", url: "https://kling.ai/quickstart/klingai-video-o1-user-guide" },
  klingFrames: { label: "Start and end frames guide (Kling AI)", url: "https://kling.ai/quickstart/ai-video-start-end-frames" },
  metaAds: { label: "Expanding GenAI transparency for Meta's ads products (Meta)", url: "https://about.fb.com/news/2025/02/gen-ai-transparency-metas-ads-products/" },
  tiktokAds: { label: "TikTok ads policy: misleading and false content (TikTok)", url: "https://ads.tiktok.com/help/article/tiktok-ads-policy-misleading-and-false-content" },
  tiktokAigc: { label: "Supporting responsible, transparent AI-generated content (TikTok)", url: "https://www.tiktok.com/transparency/en/supporting-responsible-transparent-ai-generated-content/" },
  youtubeAi: { label: "Disclosing use of altered or synthetic content (YouTube Help)", url: "https://support.google.com/youtube/answer/14328491" },
  googleAdsAi: { label: "Use AI content label settings and disclosures (Google Ads Help)", url: "https://support.google.com/google-ads/answer/17140115" },
  agents: { label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
  evals: { label: "Define success criteria and build evaluations (Claude Platform Docs)", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
};

// ── 26. Camera moves in AI video ──────────────────────────────────────────
const cameraMovesTr: Guide = {
  key: "ai-video-camera-moves",
  slug: "yapay-zeka-video-kamera-hareketleri",
  title: "Yapay Zekâ Video Üretiminde Kamera Hareketleri",
  description:
    "Push-in, pan, orbit, crane, dolly zoom ve diğerleri: her kamera hareketi izleyicide ne yapar, prompt'a nasıl yazılır, hangileri aynı çekimde birbirini bozar?",
  h1: "Yapay zekâ video üretiminde kamera hareketleri: sözlük ve prompt dili",
  lead: "AI video modelleri kamera hareketini çoğunlukla prompt'taki sinema terimlerinden okur. Bu yazı on beş hareketi beş grupta toplar: her biri izleyicide ne yapar, prompt'a nasıl yazılır ve hangileri aynı çekimde birbirini bozar. Kısa kural şu: her çekime tek hareket, yanında bir hız ve bir amaç.",
  published: DAY,
  updated: DAY,
  service: "ai-art",
  work: [],
  keywords: ["yapay zeka video kamera hareketleri", "AI video kamera hareketi prompt", "push in pull out pan tilt", "dolly zoom prompt", "orbit shot prompt", "sinematik kamera hareketleri"],
  category: "expert",
  status: "published",
  topics: ["ai-video", "camera", "cinematic", "prompting"],
  tools: ["camera-moves", "video-prompt"],
  prompts: ["camera-moves", "cinematic", "ai-video"],
  sources: [SRC.veoPrompt, SRC.veoBest, SRC.runwayCamera],
  faq: [
    { q: "Kamera terimlerini Türkçe mi, İngilizce mi yazmalıyım?", a: "İngilizce yaz. Google'ın ve Runway'in rehberleri terimleri İngilizce veriyor: pan, tilt, dolly, truck, pedestal gibi. Kullandığın modelin dokümanı Türkçe prompt'u açıkça desteklemiyorsa terimi çevirmek sonucu şansa bırakır." },
    { q: "Kameranın hiç kıpırdamamasını nasıl isterim?", a: "Açıkça yaz. Runway'in rehberi modellerin sabit çekimde kaymaya meyilli olduğunu söylüyor ve kameranın sahne boyunca hareketsiz kaldığını, hareketin yalnızca özneden geldiğini belirten bir cümle öneriyor." },
    { q: "Tek çekimde iki hareket yazılabilir mi?", a: "Yazılabilir ama sıra ve amaç vererek. Runway'in rehberi terimleri birleştirmeyi teşvik ediyor, fakat “orbit ve zoom in ve crane up” gibi fiil yığmaktan kaçınmayı, klip kayıyorsa hareketleri ayrı kliplere bölmeyi öneriyor." },
    { q: "Her model aynı terimi aynı şekilde anlar mı?", a: "Hayır. Google'ın rehberi bazı ileri açı ve mercek terimlerinin resmî olarak desteklenmediğini, sonucun değişebileceğini kendisi not ediyor. Terimi kullanacağın modelde kısa bir denemeyle doğrula." },
  ],
  sections: [
    {
      h2: "Kamera hareketi prompt'ta nasıl yazılır?",
      body: [
        "Google'ın video prompt rehberi kamera hareketini öznenin, aksiyonun ve sahnenin yanında ayrı bir öğe olarak sayar ve terimleri listeler: static, pan, tilt, dolly, truck, pedestal, zoom, crane, aerial ya da drone, handheld, whip pan, arc. Yani model bu kelimeleri tanır; işin geri kalanı onları net kurmak.",
        "Runway'in kamera rehberindeki iki tavsiye her modelde işe yarayan bir iskelet veriyor: her hareket terimi yanında bir hız ya da süreyle daha iyi çalışır ve her hareket bir amaca bağlanmalıdır. “Pan right” yerine “slow pan right to reveal the hidden door”.",
        "Kamera cümlesini özne ve aksiyondan ayrı, tek cümle olarak yaz. Böylece neyin hareket ettiği karışmaz: özne mi yürüyor, kamera mı ilerliyor?",
      ],
      code: {
        lang: "text",
        text: "[SUBJECT and what it does]. [WHERE and WHEN, light].\nCamera: [SPEED] [MOVE] [DIRECTION], [WHAT IT REVEALS OR ENDS ON].\n[LENS or focus, if it matters].",
      },
    },
    {
      h2: "Eksen hareketleri: push-in, pull-out, truck, pedestal",
      body: [
        "Bu grupta kamera gövdesiyle yer değiştirir. İzleyici mekânın içinde hareket ettiğini hisseder, çünkü ön ve arka plan farklı hızlarda kayar. Zoom ise yalnızca kadrajı büyütür; derinlik hissi vermez. İkisini karıştırma.",
      ],
      table: {
        caption: "Kameranın yer değiştirdiği dört hareket",
        rows: [
          ["Hareket", "Kamera ne yapar", "İzleyicide etkisi", "Prompt'ta"],
          ["Push-in (dolly in)", "Özneye doğru ilerler", "Dikkati toplar, anı önemli kılar", "slow dolly push-in toward the subject"],
          ["Pull-out (dolly out)", "Özneden uzaklaşır", "Bağlamı açar, sahneyi kapatır", "slow dolly pull-back revealing the room"],
          ["Truck", "Yana doğru kayar", "Mekânı tarar, özneye eşlik eder", "camera trucks left along the facade"],
          ["Pedestal", "Dikey olarak yükselir ya da alçalır", "Ölçeği gösterir, yeni bir katman açar", "camera pedestals up from street level"],
        ],
      },
      code: {
        lang: "text",
        text: "A ceramic coffee cup on a wooden table by a window, steam rising, soft morning light.\nCamera: slow dolly push-in toward the cup, ending on a close-up of the rim.\nShallow depth of field, background softly blurred.",
      },
    },
    {
      h2: "Yerinde dönüşler: pan, tilt, whip pan",
      body: [
        "Kamera yerinde durur, yalnızca döner. Pan yatay, tilt dikey dönüştür; ikisi de izleyicinin başını çevirmesi gibi okunur ve mekânı tanıtmak için kullanılır. Whip pan çok hızlı bir pandır: görüntü bulanır ve çoğu zaman bir sahne geçişi olarak iş görür.",
        "Dönüşlerde yön ve varış noktası yaz. “Tilt up” tek başına belirsizdir; “slow tilt up from the entrance to the top floor” ise nerede başlayıp nerede biteceğini söyler.",
      ],
      list: [
        "Pan: “slow pan right across the skyline, ending on the tower”.",
        "Tilt: “slow tilt up from the shoes to the face”.",
        "Whip pan: “fast whip pan to the left, motion blur, landing on the second character”.",
      ],
      code: {
        lang: "text",
        text: "A quiet harbour at dawn, fishing boats moored along the pier, mist on the water.\nCamera: slow pan right across the boats, ending on the lighthouse.\nWide lens, eye-level.",
      },
    },
    {
      h2: "Öznenin etrafında ve üstünde: orbit, crane, drone, FPV",
      body: [
        "Orbit (Google'ın rehberinde arc) kameranın öznenin etrafında dönmesidir: ürünü ya da binayı bir heykel gibi gösterir. Crane yerden yükselerek sahneyi açar. Drone çekimi yüksekten, geniş ve sakin bir bakış verir. FPV ise kameranın mekânın içinden hızla uçtuğu, izleyiciyi sürücü koltuğuna oturtan çekimdir.",
        "Bu grubun ortak riski şudur: kamera ne kadar çok yer değiştirirse model o kadar çok yeni yüzey uydurmak zorunda kalır. Orbit'i yarım tur yerine küçük bir yay olarak iste; FPV'de rotayı adım adım tarif et.",
      ],
      list: [
        "Orbit: “slow clockwise orbit around the watch, a quarter turn”.",
        "Crane: “crane shot rising from ground level to reveal the whole square”.",
        "Drone: “high aerial drone shot moving slowly forward over the coastline”.",
        "FPV: “fast FPV drone flight through the open warehouse doors and along the aisle”.",
      ],
      code: {
        lang: "text",
        text: "A matte black wristwatch on a dark stone pedestal, single soft key light from the left.\nCamera: slow clockwise orbit around the watch, a quarter turn, ending on the dial.\nMacro lens, shallow depth of field.",
      },
    },
    {
      h2: "Özneyle birlikte: tracking ve handheld",
      body: [
        "Tracking çekimde kamera hareket eden özneyi takip eder; izleyici karakterle birlikte yürür. Burada özne ile kamera arasındaki ilişkiyi bir fiille kur. Runway'in rehberindeki örnekler bunu gösteriyor: “camera follows the cyclist” ya da “camera trucks left matching the rider's speed”.",
        "Handheld elde tutulan kameranın hafif sarsıntısıdır: belgesel, tanıklık ve gerilim hissi verir. Sarsıntının dozunu yaz, yoksa model ya hiç eklemez ya abartır.",
      ],
      code: {
        lang: "text",
        text: "A cyclist rides along a coastal road at golden hour, low sun behind.\nCamera: low-angle tracking shot, camera trucks left matching the rider's speed.\nNatural motion blur on the road surface.",
      },
    },
    {
      h2: "Mercek hareketleri: rack focus ve dolly zoom",
      body: [
        "Rack focus'ta kamera kıpırdamaz, netlik bir özneden diğerine geçer: izleyicinin gözünü sen yönlendirirsin. Dolly zoom (vertigo efekti) kamera ilerlerken zoom'un geri çekilmesi ya da tersidir: özne aynı boyda kalır, arka plan esner. Tedirginlik ve farkına varma anı için kullanılır.",
        "Google'ın rehberi rack focus'u ve vertigo efektini mercek ve optik efektler arasında sayıyor, ama bazı ileri terimlerin resmî olarak desteklenmediğini de not ediyor. Bu iki hareketi kullanmadan önce modelde dene ve sonucu kare kare kontrol et.",
      ],
      code: {
        lang: "text",
        text: "Two chess players at a table in a dim cafe; a white queen in the foreground, a man's face in the background.\nCamera: static shot. Rack focus from the queen in the foreground to the man's face.\nShallow depth of field, 85mm lens look.",
      },
    },
    {
      h2: "Birbirini bozan kombinasyonlar ve sık yapılan hatalar",
      body: ["Çoğu bozuk çekimin sebebi modele aynı anda birbiriyle çelişen işler vermektir:"],
      list: [
        "Push-in ile zoom out aynı çekimde: bu zaten dolly zoom'dur. İstemiyorsan ikisini birlikte yazma.",
        "Orbit, crane ve zoom'u tek cümlede yığmak: model birini seçer ya da üçünü de yarım yapar. Ayrı kliplere böl.",
        "Whip pan'in ardından yavaş bir hareket: kısa klipte ikisine de yer kalmaz. Whip pan'i klibin sonuna koy ve kurguda kes.",
        "Handheld ile pürüzsüz orbit: biri sarsıntı, diğeri akıcılık ister.",
        "Rack focus ile hızlı kamera hareketi: netlik geçişi ancak kamera sakinken okunur.",
        "FPV ile sabit kalması gereken detaylar: hızlı uçuşta yazı, logo ve mimari detay en çok bozulan şeylerdir.",
        "Hız yazmamak: “pan” yerine “slow pan”. Hızı belirtilmeyen hareket çoğu zaman fazla sert çıkar.",
        "Hareketi amaçsız eklemek: çekimin bir şey göstermesi ya da bir şeyde bitmesi gerekir.",
      ],
    },
    {
      h2: "Hareketi seçmek ve denemek",
      body: ["Her çekim için aynı kısa sırayı izle:"],
      steps: [
        "Çekimin amacını tek cümleyle yaz: neyi gösterecek, neyde bitecek?",
        "Amaca uyan tek hareketi seç ve hızını belirle.",
        "Özne ve sahneyi bir cümlede, kamerayı ayrı bir cümlede yaz.",
        "Kısa bir klip üret; hareket doğruysa detayları ekle, kayıyorsa hareketi sadeleştir.",
        "Birden fazla hareket gerekiyorsa çekimi böl ve kurguda birleştir.",
      ],
      links: [
        { label: "Kamera hareketi aracı: hareketi seç, prompt cümlesini kopyala", href: "/tr/araclar/sinematik-kamera-hareketi-olusturucu" },
        { label: "AI video prompt oluşturucu: özne, ışık ve kamerayı tek prompt'ta kur", href: "/tr/araclar/ai-video-prompt-olusturucu" },
        { label: "AI reklam filmi nasıl üretilir?", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" },
      ],
    },
  ],
};

const cameraMovesEn: Guide = {
  key: "ai-video-camera-moves",
  slug: "ai-video-camera-movements",
  title: "Camera Movements in AI Video: Terms and Prompts",
  description:
    "Push-in, pan, orbit, crane, dolly zoom and more: what each camera move does to the viewer, how to phrase it in a prompt and which moves fight each other.",
  h1: "Camera movements in AI video production: the vocabulary and how to prompt it",
  lead: "AI video models mostly read camera movement from the film terms in your prompt. This guide sorts fifteen moves into five groups: what each does to the viewer, how to phrase it, and which ones break each other in the same shot. The short rule: one move per shot, with a speed and a purpose attached.",
  published: DAY,
  updated: DAY,
  service: "ai-art",
  work: [],
  keywords: ["AI video camera movements", "camera movement prompts", "push in pull out pan tilt", "dolly zoom prompt", "orbit shot prompt", "cinematic camera moves AI"],
  category: "expert",
  status: "published",
  topics: ["ai-video", "camera", "cinematic", "prompting"],
  tools: ["camera-moves", "video-prompt"],
  prompts: ["camera-moves", "cinematic", "ai-video"],
  sources: [SRC.veoPrompt, SRC.veoBest, SRC.runwayCamera],
  faq: [
    { q: "How do I ask for a camera that does not move at all?", a: "Say so explicitly. Runway's guide notes that models tend to drift on static shots and suggests a line stating that the camera is motionless for the whole scene and that movement comes only from the subject." },
    { q: "Can I put two moves in one shot?", a: "Yes, if you give them an order and a purpose. Runway's guide encourages combining camera terms but warns against stacking verbs such as “orbit and zoom in and crane up”, and suggests splitting the moves into separate clips when the result drifts." },
    { q: "Does every model read a term the same way?", a: "No. Google's own prompt guide notes that some advanced angle and lens terms are not officially supported and that results may vary. Confirm a term with a short test on the model you will use." },
    { q: "Is a zoom the same as a push-in?", a: "No. A push-in moves the camera through space, so foreground and background shift at different speeds. A zoom only magnifies the frame. If you want depth, write dolly or push-in, not zoom." },
  ],
  sections: [
    {
      h2: "How to write a camera move in a prompt",
      body: [
        "Google's video prompt guide treats camera motion as its own element next to subject, action and scene, and lists the terms: static, pan, tilt, dolly, truck, pedestal, zoom, crane, aerial or drone, handheld, whip pan, arc. The models know these words. The work is in phrasing them without ambiguity.",
        "Two pieces of advice in Runway's camera guide give a skeleton that travels well between models: every movement term works better with a speed or duration attached, and every move should be tied to a purpose. Not “pan right” but “slow pan right to reveal the hidden door”.",
        "Keep the camera in its own sentence, apart from subject and action. That removes the most common confusion: is the subject walking, or is the camera advancing?",
      ],
      code: {
        lang: "text",
        text: "[SUBJECT and what it does]. [WHERE and WHEN, light].\nCamera: [SPEED] [MOVE] [DIRECTION], [WHAT IT REVEALS OR ENDS ON].\n[LENS or focus, if it matters].",
      },
    },
    {
      h2: "Moves along an axis: push-in, pull-out, truck, pedestal",
      body: [
        "Here the camera body travels. The viewer feels present in the space because foreground and background slide at different speeds. A zoom, by contrast, only enlarges the frame and gives no sense of depth. Do not use the words interchangeably.",
      ],
      table: {
        caption: "Four moves where the camera changes position",
        rows: [
          ["Move", "What the camera does", "Effect on the viewer", "In the prompt"],
          ["Push-in (dolly in)", "Travels toward the subject", "Concentrates attention, marks the moment as important", "slow dolly push-in toward the subject"],
          ["Pull-out (dolly out)", "Travels away from the subject", "Opens the context, closes a scene", "slow dolly pull-back revealing the room"],
          ["Truck", "Slides sideways", "Scans a space, keeps pace with a subject", "camera trucks left along the facade"],
          ["Pedestal", "Rises or lowers vertically", "Shows scale, uncovers a new layer", "camera pedestals up from street level"],
        ],
      },
      code: {
        lang: "text",
        text: "A ceramic coffee cup on a wooden table by a window, steam rising, soft morning light.\nCamera: slow dolly push-in toward the cup, ending on a close-up of the rim.\nShallow depth of field, background softly blurred.",
      },
    },
    {
      h2: "Turning on the spot: pan, tilt, whip pan",
      body: [
        "The camera stays where it is and rotates. A pan turns horizontally, a tilt vertically. Both read like a head turning and are the plain way to introduce a place. A whip pan is a very fast pan: the image smears, and it usually serves as a transition between scenes.",
        "Give rotations a direction and a destination. “Tilt up” alone is vague. “Slow tilt up from the entrance to the top floor” says where the shot starts and where it lands.",
      ],
      list: [
        "Pan: “slow pan right across the skyline, ending on the tower”.",
        "Tilt: “slow tilt up from the shoes to the face”.",
        "Whip pan: “fast whip pan to the left, motion blur, landing on the second character”.",
      ],
      code: {
        lang: "text",
        text: "A quiet harbour at dawn, fishing boats moored along the pier, mist on the water.\nCamera: slow pan right across the boats, ending on the lighthouse.\nWide lens, eye-level.",
      },
    },
    {
      h2: "Around and above the subject: orbit, crane, drone, FPV",
      body: [
        "An orbit (arc, in Google's guide) circles the subject and presents a product or a building like a sculpture. A crane shot rises from the ground and opens the scene. A drone shot gives a high, wide, calm view. FPV is the fast flight through a space that puts the viewer in the pilot's seat.",
        "The group shares one risk: the further the camera travels, the more surface the model has to invent. Ask for a short arc in place of a half turn, and describe an FPV route step by step.",
      ],
      list: [
        "Orbit: “slow clockwise orbit around the watch, a quarter turn”.",
        "Crane: “crane shot rising from ground level to reveal the whole square”.",
        "Drone: “high aerial drone shot moving slowly forward over the coastline”.",
        "FPV: “fast FPV drone flight through the open warehouse doors and along the aisle”.",
      ],
      code: {
        lang: "text",
        text: "A matte black wristwatch on a dark stone pedestal, single soft key light from the left.\nCamera: slow clockwise orbit around the watch, a quarter turn, ending on the dial.\nMacro lens, shallow depth of field.",
      },
    },
    {
      h2: "Moving with the subject: tracking and handheld",
      body: [
        "In a tracking shot the camera follows a moving subject, and the viewer travels with the character. Set the relationship between subject and camera with a verb. The examples in Runway's guide show the pattern: “camera follows the cyclist”, or “camera trucks left matching the rider's speed”.",
        "Handheld is the slight shake of a camera held by a person. It reads as documentary, testimony or tension. State how much shake you want, or the model will add none or far too much.",
      ],
      code: {
        lang: "text",
        text: "A cyclist rides along a coastal road at golden hour, low sun behind.\nCamera: low-angle tracking shot, camera trucks left matching the rider's speed.\nNatural motion blur on the road surface.",
      },
    },
    {
      h2: "Moves made in the lens: rack focus and dolly zoom",
      body: [
        "In a rack focus the camera holds still while focus shifts from one subject to another: you steer the viewer's eye. A dolly zoom (the vertigo effect) moves the camera in while the lens zooms out, or the reverse. The subject keeps its size and the background stretches. It suits unease and moments of realisation.",
        "Google's guide lists rack focus and the vertigo effect among lens and optical effects, and also notes that some advanced terms are not officially supported. Test both on your model before you plan a film around them, and check the result frame by frame.",
      ],
      code: {
        lang: "text",
        text: "Two chess players at a table in a dim cafe; a white queen in the foreground, a man's face in the background.\nCamera: static shot. Rack focus from the queen in the foreground to the man's face.\nShallow depth of field, 85mm lens look.",
      },
    },
    {
      h2: "Combinations that fight each other, and common mistakes",
      body: ["Most broken shots come from asking the model for things that contradict each other:"],
      list: [
        "A push-in with a zoom out in the same shot: that is a dolly zoom. If you do not want one, do not write both.",
        "Orbit, crane and zoom stacked in one sentence: the model picks one or half-does all three. Split them into clips.",
        "A whip pan followed by a slow move: a short clip has no room for both. End the clip on the whip pan and cut in the edit.",
        "Handheld with a smooth orbit: one asks for shake, the other for glide.",
        "Rack focus during a fast camera move: a focus shift only reads when the camera is calm.",
        "FPV past details that must stay intact: text, logos and architectural detail suffer most in fast flight.",
        "No speed word: write “slow pan”, not “pan”. A move without a speed often comes out too abrupt.",
        "Movement with no purpose: a shot should reveal something or land on something.",
      ],
    },
    {
      h2: "Choosing a move and testing it",
      body: ["Use the same short sequence for every shot:"],
      steps: [
        "Write the purpose of the shot in one sentence: what it shows and what it ends on.",
        "Pick the one move that serves that purpose and give it a speed.",
        "Describe subject and scene in one sentence and the camera in another.",
        "Generate a short clip. If the move is right, add detail. If it drifts, simplify the move.",
        "If the idea needs several moves, split the shot and join the clips in the edit.",
      ],
      links: [
        { label: "Camera movement tool: pick a move, copy the prompt line", href: "/en/tools/cinematic-camera-movement-generator" },
        { label: "AI video prompt generator: subject, light and camera in one prompt", href: "/en/tools/ai-video-prompt-generator" },
        { label: "How is an AI commercial made?", href: "/en/guides/how-ai-commercials-are-made" },
      ],
    },
  ],
};


export const expertGuidesB: { tr: Guide[]; en: Guide[] } = {
  tr: [cameraMovesTr],
  en: [cameraMovesEn],
};

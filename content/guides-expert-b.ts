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

// Articles 27 to 30 went live a day after the first one.
const DAY2 = "2026-12-19";

// ── 27. Character consistency in AI video ─────────────────────────────────
const characterTr: Guide = {
  key: "ai-video-character-consistency",
  slug: "ai-video-karakter-tutarliligi",
  title: "AI Videolarda Karakter Tutarlılığı Nasıl Sağlanır?",
  description:
    "AI videoda aynı karakteri her çekimde korumak: karakter sayfası, onaylı karelerden image-to-video, kimlik tarifi, kostüm ve ışık sürekliliği, referanslar.",
  h1: "AI videolarda karakter tutarlılığı nasıl sağlanır?",
  lead: "Karakter tutarlılığı video üretiminde değil, ondan önce kurulur: onaylanmış bir karakter sayfası, her çekim için onaylanmış bir kare, o kareden image-to-video ve her prompt'ta kelimesi kelimesine aynı kimlik tarifi. Modellerin referans görsel özellikleri bu işi kolaylaştırır ama modelden modele değişir; kullanmadan önce güncel dokümana bak.",
  published: DAY2,
  updated: DAY2,
  service: "ai-art",
  work: [],
  keywords: ["AI video karakter tutarlılığı", "yapay zeka video aynı karakter", "tutarlı karakter prompt", "karakter sayfası yapay zeka", "image to video karakter", "referans görsel AI video"],
  category: "expert",
  status: "published",
  topics: ["ai-video", "ai-image", "prompting", "cinematic"],
  tools: ["video-prompt", "image-prompt", "model-compare"],
  prompts: ["ai-video", "cinematic", "fashion"],
  sources: [SRC.veoBest, SRC.veoRefs, SRC.runwayCharacters, SRC.klingCharacter, SRC.klingO1],
  faq: [
    { q: "Yalnızca metinle tutarlı karakter elde edilir mi?", a: "Sınırlı ölçüde. Aynı tarifi her prompt'a aynen yapıştırmak benzerliği artırır, ama bir yüzü kelimeler tek başına sabitleyemez. Güvenilir yol görselle başlamak: onaylı bir kare ya da modelin referans görsel özelliği." },
    { q: "Karakter sayfasında hangi görseller olmalı?", a: "Runway'in rehberi önden bir portre, profil ya da üç çeyrek bir görünüm ve portre dışı sahneler için tam boy bir kare öneriyor: net yüz, dengeli doğal ışık, sade arka plan. Kaç görsel yüklenebileceği modele göre değişir." },
    { q: "Karakterin kıyafetini değiştirebilir miyim?", a: "Evet, ama bilerek. Runway'in rehberi standart referanstan başlayıp kıyafet tarifini eklemeyi, kamera açısını ve ışığı referansa yakın tutmayı öneriyor. Her kıyafeti ayrı bir onaylı kare olarak sakla." },
    { q: "Aynı seed'i kullanmak yeter mi?", a: "Tek başına yetmez. Google'ın rehberi görsel ve üslup tutarlılığı için aynı seed parametresini kullanmayı öneriyor; bu bir yardımcıdır, garanti değil. Her çekimi yine referansla yan yana kontrol et." },
    { q: "Gerçek bir kişiyi karakter olarak kullanabilir miyim?", a: "Yalnızca o kişinin yazılı izniyle. Bir kişinin benzerliğini kullanmak hukuki bir konudur ve platformların da bu konuda kuralları var; izin yoksa kurgusal bir karakter üret." },
  ],
  sections: [
    {
      h2: "Karakter neden çekimden çekime değişir?",
      body: [
        "Her üretim bağımsızdır: model bir önceki çekimi hatırlamaz. Prompt'ta yazmayan her şeyi yeniden uydurur. “Otuzlarında, kısa saçlı bir kadın” tarifi milyonlarca farklı yüze uyar; model her seferinde başka birini seçer.",
        "Bu yüzden tutarlılık bir prompt hilesi değil, bir üretim düzenidir. Karakteri bir kez sabitlersin, sonra her çekimi o sabit kaynaktan türetirsin.",
      ],
    },
    {
      h2: "Önce karakter sayfasını kur",
      body: ["Karakter sayfası, karakterin onaylanmış görsellerinin ve yazılı tarifinin tek dosyasıdır. Video üretimine geçmeden önce bitmiş olmalı:"],
      steps: [
        "Karakteri bir görsel modelinde üret ya da izinli bir fotoğraftan başla. Birkaç aday içinden birini seç ve onayla.",
        "Aynı karakterin önden portresini, üç çeyrek ya da profil görünümünü ve tam boy karesini hazırla.",
        "Görselleri sade tut: net yüz, dengeli ışık, düz arka plan. Sert gölge ve uç açılar yüzü gizler.",
        "Kıyafeti ayrı bir kare olarak sabitle: renk, kumaş, aksesuar.",
        "Kimlik tarifini yaz (aşağıdaki blok) ve bir daha değiştirme.",
        "Tam sahnelere geçmeden önce birkaç deneme üretimiyle tutarlılığı test et.",
      ],
    },
    {
      h2: "Kimliği her çekimde aynı kelimelerle tarif et",
      body: [
        "Google'ın en iyi uygulamalar sayfası bunu açıkça söylüyor: karakter tarifinin tamamını, değiştirmeden, her yeni sahne ya da aksiyon için prompt'a kopyala yapıştır ve yalnızca yeni aksiyonu ya da mekânı anlatan kısmı değiştir.",
        "Eş anlamlı kelime kullanma. “Lacivert ceket” bir çekimde “koyu mavi blazer” olursa model bunu yeni bir bilgi sayar. Tarifi bir kez yaz, kopyala.",
      ],
      code: {
        lang: "text",
        text: "IDENTITY (paste unchanged into every shot):\nMara, a woman in her early thirties, short black bob with a straight fringe, light olive skin, a small mole under the left eye, slim build. She wears a navy wool blazer over a white crew-neck t-shirt, thin gold hoop earrings.\n\nSHOT (the only part that changes):\nMara walks out of a glass office door into a rainy street at dusk and opens a black umbrella.\nCamera: slow tracking shot from the side, eye-level.",
      },
    },
    {
      h2: "Önce kare, sonra video",
      body: [
        "Runway'in rehberi iki adımlı bir süreç öneriyor: önce karakter referansıyla sabit bir görsel üret, doğru göründüğünü onayla, sonra o görseli videoya çevir. Yüzü videoda düzeltmek zordur; karede düzeltmek kolaydır.",
        "Onaylı kareden başladığında prompt'un görevi değişir. Google'ın rehberine göre başlangıç görseli karakter detayının, ışığın ve üslubun temelidir; prompt'ta hareketi anlatmalı, karakteri, arka planı ve ışığı yeniden tarif etmemelisin. Rehber özneye “the woman” ya da “she” gibi genel bir adla atıf yapmayı öneriyor ve gereksiz tekrarın modeli karıştırdığını söylüyor.",
        "Yani iki ayrı kural var: metinden videoda kimlik bloğunu aynen yapıştır; görselden videoda kimliği görsele bırak, yalnızca hareketi yaz.",
      ],
      code: {
        lang: "text",
        text: "(start image: the approved still of Mara at the office door)\n\nThe woman pushes the door open, steps onto the pavement and opens her umbrella. Rain falls steadily.\nCamera: slow tracking shot from the side, eye-level.",
      },
    },
    {
      h2: "Kostüm ve ışık sürekliliği",
      body: ["İzleyici yüzden önce kıyafetin ve ışığın değiştiğini fark eder. Aynı sahnenin çekimlerinde şunları sabit tut:"],
      list: [
        "Kıyafet: aynı parça, aynı renk, aynı aksesuar. Küpe, saat, gözlük gibi küçük şeyler en kolay kaybolanlardır.",
        "Saç: uzunluk, ayrım yönü, ıslak ya da kuru.",
        "Işık yönü ve rengi: anahtar ışık hangi taraftan geliyor, günün hangi saati?",
        "Renk paleti: sahnenin baskın renkleri ve kontrastı.",
        "Mercek hissi: geniş açı yüzü değiştirir; yakın planlarda aynı mercek tarifini kullan.",
        "Ekran yönü: karakter sola bakıyorsa bir sonraki çekimde sebepsiz yere sağa bakmasın.",
      ],
    },
    {
      h2: "Çekimleri tutarlılığa göre planla",
      body: ["Bazı çekimler karakteri korumayı kolaylaştırır, bazıları zorlaştırır. Storyboard'u buna göre kur:"],
      table: {
        caption: "Çekim türü ve karakter riski",
        rows: [
          ["Çekim", "Risk", "Nasıl yönetilir"],
          ["Yakın plan yüz", "En yüksek: her fark görünür", "Onaylı kareden başla, hareketi küçük tut"],
          ["Baş dönüşü, profil", "Yüzün görünmeyen tarafı uydurulur", "Karakter sayfasındaki profil karesini referans ver"],
          ["Geniş plan, karakter küçük", "Düşük", "Kıyafet ve silueti doğru tut"],
          ["Arkadan ya da siluet", "Çok düşük", "Geçiş çekimi olarak kullan"],
          ["İki karakter birlikte", "Özellikler birbirine karışır", "Her karakteri önce tek başına sabitle, sonra birleştir"],
          ["Uzun, karmaşık hareket", "Klip ilerledikçe kayma artar", "Kısa klipler üret, uzunluğu kurguda kur"],
        ],
      },
    },
    {
      h2: "Referans özellikleri nerede işe yarar?",
      body: [
        "Bazı modeller karakteri görsellerle sabitlemek için ayrı bir özellik sunar. Aşağıdakiler yapımcıların kendi sayfalarında yazanlardır. Desteklenen model sürümleri, görsel sayısı ve süre sınırları sık değişir; planlamadan önce sayfanın güncel halini oku.",
      ],
      table: {
        caption: "Yapımcıların dokümanlarında referans özellikleri",
        rows: [
          ["Yapımcı", "Dokümanda yazan", "Ne için kullanılır"],
          ["Google (Veo)", "Tek bir kişinin, karakterin ya da ürünün referans görselleri videoyu yönlendirir ve öznenin görünümünü korur", "Aynı karakteri farklı sahnelere taşımak"],
          ["Kling AI", "Elements: özne, kıyafet ya da sahne görselleri öğe olarak seçilir; bir öğe farklı açılardan birkaç görselle kurulabilir ve prompt'ta @ etiketiyle çağrılır", "Karakteri, kıyafeti ve mekânı ayrı ayrı sabitlemek"],
          ["Runway", "Karakter görseli referans görsel olarak yüklenir; rehber önce kare üretip sonra videoya çevirmeyi önerir", "Onaylı kare üretimi"],
        ],
      },
      links: [{ label: "AI video modellerini yan yana karşılaştır", href: "/tr/araclar/ai-model-karsilastirma" }],
    },
    {
      h2: "Sık yapılan hatalar",
      body: ["Tutarsız karakterlerin çoğu aynı birkaç alışkanlıktan çıkar:"],
      list: [
        "Karakter sayfası olmadan video üretmeye başlamak.",
        "Tarifi her çekimde yeniden yazmak ve farkında olmadan kelimeleri değiştirmek.",
        "Görselden videoda karakteri prompt'ta yeniden tarif etmek.",
        "Referans olarak sert ışıklı, filtreli ya da yüzün yarısının göründüğü görseller kullanmak.",
        "Bozuk bir çekimi üst üste düzeltmeye çalışmak. Onaylı kareye dön ve baştan üret.",
        "Çekimleri tek tek onaylayıp yan yana hiç bakmamak. Kurgudan önce bütün kareleri tek sayfada karşılaştır.",
      ],
      links: [{ label: "AI reklam filmi nasıl üretilir?", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" }],
    },
  ],
};

const characterEn: Guide = {
  key: "ai-video-character-consistency",
  slug: "ai-video-character-consistency",
  title: "How to Keep a Character Consistent in AI Video",
  description:
    "Keep one character across every AI video shot: character sheet, image-to-video from approved stills, a fixed identity block, wardrobe, light, references.",
  h1: "How to keep a character consistent in AI video",
  lead: "Character consistency is set up before any video is generated: an approved character sheet, an approved still for each shot, image-to-video from that still, and the same identity description pasted word for word into every prompt. The reference-image features some models offer make this easier, but they differ by model, so read the current documentation before you rely on one.",
  published: DAY2,
  updated: DAY2,
  service: "ai-art",
  work: [],
  keywords: ["AI video character consistency", "consistent character AI video", "character sheet AI", "image to video character", "reference images AI video", "same character across shots"],
  category: "expert",
  status: "published",
  topics: ["ai-video", "ai-image", "prompting", "cinematic"],
  tools: ["video-prompt", "image-prompt", "model-compare"],
  prompts: ["ai-video", "cinematic", "fashion"],
  sources: [SRC.veoBest, SRC.veoRefs, SRC.runwayCharacters, SRC.klingCharacter, SRC.klingO1],
  faq: [
    { q: "Can I get a consistent character from text alone?", a: "Only up to a point. Pasting the same description into every prompt raises the resemblance, but words cannot pin down a face. The reliable route starts from an image: an approved still, or the model's reference-image feature." },
    { q: "What should a character sheet contain?", a: "Runway's guide recommends a front-facing portrait, a profile or three-quarter view, and a full-body shot for scenes beyond portraits, with a sharp face, even natural light and a simple background. How many images you can upload depends on the model." },
    { q: "Can I change the character's outfit?", a: "Yes, deliberately. Runway's guide suggests starting from your standard reference, adding the clothing description, and keeping camera angle and lighting close to the reference. Save each outfit as its own approved still." },
    { q: "Is reusing the same seed enough?", a: "Not on its own. Google's guide recommends using the same seed parameter to keep visual and stylistic output consistent. Treat it as an aid, not a guarantee, and still compare every shot with the reference." },
    { q: "Can I use a real person as the character?", a: "Only with that person's written consent. Using someone's likeness is a legal matter and the platforms have their own rules on it. Without consent, create a fictional character." },
  ],
  sections: [
    {
      h2: "Why a character changes from shot to shot",
      body: [
        "Each generation is independent. The model does not remember the previous shot, and it invents everything the prompt leaves out. “A woman in her thirties with short hair” fits millions of faces, so the model picks a different one each time.",
        "Consistency is therefore a production routine, not a prompt trick. You fix the character once, then derive every shot from that fixed source.",
      ],
    },
    {
      h2: "Build the character sheet first",
      body: ["A character sheet is one file holding the approved images of the character and the written description. Finish it before generating any video:"],
      steps: [
        "Generate the character in an image model, or start from a photo you have permission to use. Choose one candidate and approve it.",
        "Prepare a front portrait, a three-quarter or profile view and a full-body frame of the same character.",
        "Keep the images plain: sharp face, even light, simple background. Heavy shadow and extreme angles hide features.",
        "Fix the wardrobe in its own frame: colour, fabric, accessories.",
        "Write the identity block (below) and do not edit it again.",
        "Test consistency with a few trial generations before you build full scenes.",
      ],
    },
    {
      h2: "Describe the identity in the same words in every shot",
      body: [
        "Google's best-practices page is explicit: copy and paste the entire, unchanged character description into your prompt for every new scene or action, and modify only the parts that describe the new action or setting.",
        "Avoid synonyms. If “navy blazer” becomes “dark blue jacket” in one shot, the model reads it as new information. Write the description once and copy it.",
      ],
      code: {
        lang: "text",
        text: "IDENTITY (paste unchanged into every shot):\nMara, a woman in her early thirties, short black bob with a straight fringe, light olive skin, a small mole under the left eye, slim build. She wears a navy wool blazer over a white crew-neck t-shirt, thin gold hoop earrings.\n\nSHOT (the only part that changes):\nMara walks out of a glass office door into a rainy street at dusk and opens a black umbrella.\nCamera: slow tracking shot from the side, eye-level.",
      },
    },
    {
      h2: "Still first, video second",
      body: [
        "Runway's guide recommends a two-step process: generate a still image with your character reference, confirm it looks right, then convert that image to video. A face is hard to fix in motion and easy to fix in a still.",
        "Once you start from an approved still, the prompt has a different job. According to Google's guide, the source image is the basis for character detail, lighting and style, so the prompt should focus on the motion you want and should not describe the character, background or lighting again. The guide suggests referring to the subject generically, as “the woman” or “she”, and says redundant prompts confuse the model.",
        "So there are two rules. In text-to-video, paste the identity block unchanged. In image-to-video, leave identity to the image and write only the motion.",
      ],
      code: {
        lang: "text",
        text: "(start image: the approved still of Mara at the office door)\n\nThe woman pushes the door open, steps onto the pavement and opens her umbrella. Rain falls steadily.\nCamera: slow tracking shot from the side, eye-level.",
      },
    },
    {
      h2: "Wardrobe and lighting continuity",
      body: ["Viewers notice a change of clothes or light before they notice a change of face. Within a scene, hold these steady:"],
      list: [
        "Wardrobe: the same garment, colour and accessories. Small items such as earrings, watches and glasses disappear first.",
        "Hair: length, parting, wet or dry.",
        "Light direction and colour: which side the key light comes from, and what time of day it is.",
        "Palette: the dominant colours and contrast of the scene.",
        "Lens feel: a wide lens reshapes a face, so use the same lens description across close-ups.",
        "Screen direction: a character looking left should not look right in the next shot without a reason.",
      ],
    },
    {
      h2: "Plan shots around consistency",
      body: ["Some shots make a character easy to hold and some make it hard. Build the storyboard with that in mind:"],
      table: {
        caption: "Shot type and risk to the character",
        rows: [
          ["Shot", "Risk", "How to handle it"],
          ["Close-up on the face", "Highest: every difference shows", "Start from the approved still, keep motion small"],
          ["Head turn, profile", "The unseen side of the face gets invented", "Give the profile frame from the character sheet as reference"],
          ["Wide shot, character small", "Low", "Keep wardrobe and silhouette right"],
          ["From behind, or silhouette", "Very low", "Use as a bridging shot"],
          ["Two characters together", "Features blend between them", "Establish each character alone first, then combine"],
          ["Long, complex action", "Drift grows as the clip runs", "Generate short clips and build length in the edit"],
        ],
      },
    },
    {
      h2: "Where reference features help",
      body: [
        "Some models offer a dedicated feature for fixing a character with images. The rows below state what each maker's own page says. Supported model versions, image counts and duration limits change often, so read the current page before you plan around one.",
      ],
      table: {
        caption: "Reference features as the makers document them",
        rows: [
          ["Maker", "What the documentation says", "Use it for"],
          ["Google (Veo)", "Reference subject images of a single person, character or product direct the video and preserve the subject's appearance", "Carrying one character into different scenes"],
          ["Kling AI", "Elements: subjects, clothing or scenes in uploaded images are set as elements; an element can be built from several images at different angles and is called in the prompt with an @ tag", "Fixing character, wardrobe and location separately"],
          ["Runway", "The character image is uploaded as a reference image; the guide recommends generating a still first and then converting it to video", "Producing the approved still"],
        ],
      },
      links: [{ label: "Compare AI video models side by side", href: "/en/tools/ai-model-comparison" }],
    },
    {
      h2: "Common mistakes",
      body: ["Most inconsistent characters trace back to the same few habits:"],
      list: [
        "Starting video generation without a character sheet.",
        "Rewriting the description for each shot and changing words without noticing.",
        "Describing the character again in an image-to-video prompt.",
        "Using references with hard light, filters or half the face hidden.",
        "Patching a broken shot again and again. Go back to the approved still and regenerate.",
        "Approving shots one at a time and never viewing them together. Before the edit, compare every frame on one sheet.",
      ],
      links: [{ label: "How is an AI commercial made?", href: "/en/guides/how-ai-commercials-are-made" }],
    },
  ],
};

// ── 28. Architectural consistency in AI video ─────────────────────────────
const architectureTr: Guide = {
  key: "ai-video-architecture-consistency",
  slug: "ai-video-mimari-tutarlilik",
  title: "AI Videolarda Mimari Tutarlılık Nasıl Korunur?",
  description:
    "AI videoda bina neden değişir ve nasıl sabit tutulur: onaylı render ilk kare, ölçülü kamera, değişmeyecekleri yazmak, ilk ve son kare, plana göre kontrol, post.",
  h1: "AI videolarda mimari tutarlılık nasıl korunur?",
  lead: "Video modeli senin binanı değil, inandırıcı görünen bir bina üretir; kat sayısı, pencere düzeni ve oranlar bu yüzden kayar. Tutarlılığı korumanın yolu her çekimi onaylı render'dan ilk kare olarak başlatmak, kamerayı ölçülü hareket ettirmek, neyin hareket edip neyin değişmeyeceğini yazmak ve her çekimi planlarla karşılaştırmaktır. Modelin tutamadığı yer kompozitte düzeltilir.",
  published: DAY2,
  updated: DAY2,
  service: "ai-art",
  work: [],
  keywords: ["AI video mimari tutarlılık", "render'dan video yapay zeka", "konut projesi tanıtım filmi yapay zeka", "mimari render video prompt", "ilk kare son kare AI video", "bina AI video bozulma"],
  category: "expert",
  status: "published",
  topics: ["ai-video", "architecture", "real-estate", "camera"],
  tools: ["video-prompt", "camera-moves", "aspect-ratio"],
  prompts: ["architecture", "real-estate", "drone", "camera-moves"],
  sources: [SRC.veoBest, SRC.veoPrompt, SRC.veoFrames, SRC.klingFrames],
  faq: [
    { q: "Render olmadan, yalnızca planlardan ya da metinden bina videosu üretilir mi?", a: "Projeyi temsil edecek bir film için hayır. Binayı metinle tarif ettiğinde cepheyi model uydurur. Onaylı render'dan başla; planları üretim için değil kontrol için kullan." },
    { q: "Binanın etrafında dönen bir çekim yapılabilir mi?", a: "En riskli çekim budur, çünkü render'da görünmeyen cepheleri model uydurur. Modelin desteklediği yerde aynı projenin iki onaylı render'ını ilk ve son kare olarak ver ve yayı küçük tut." },
    { q: "İç mekân çekimlerinde de aynı kurallar geçerli mi?", a: "Evet. İç mekânda kayan şeyler pencere ve kapı konumları, tavan yüksekliği, mobilya sayısı ve manzaradır. Onaylı iç mekân render'ından başla ve aynı kontrol listesini uygula." },
    { q: "Bir çekim ne kadar uzun olabilir?", a: "Süre seçenekleri modele göre değişir; güncel değerler için modelin dokümanına bak. Mimari çekimde kısa klip daha güvenlidir, çünkü kayma klip ilerledikçe artar. Uzunluğu kurguda kur." },
  ],
  sections: [
    {
      h2: "Bina neden kayar?",
      body: [
        "Model bir cepheyi ölçüleriyle bilmez; gördüğü kareye benzeyen, inandırıcı bir devam üretir. Kamera hareket ettikçe render'da olmayan yüzeyler ortaya çıkar ve model bunları tahmin eder. Sonuç çoğu zaman güzel ama yanlıştır.",
      ],
      list: [
        "Kat sayısı: özellikle tilt ve crane hareketlerinde katlar eklenir ya da kaybolur.",
        "Pencere düzeni: tekrar eden öğeler sayıca ve aralıkça değişir.",
        "Oranlar: bina incelir, genişler ya da perspektif esner.",
        "Balkon, korkuluk ve cephe malzemesi: detaylar sadeleşir ya da başka bir malzemeye döner.",
        "Çevre: komşu binalar, yollar ve peyzaj uydurulur.",
        "Yazı ve logo: tabela ve proje adı bozulur.",
      ],
    },
    {
      h2: "Onaylı render'ı ilk kare yap",
      body: [
        "En güçlü tek karar budur: binayı prompt'la tarif etmek yerine, müşterinin onayladığı render'ı başlangıç görseli olarak ver. Google'ın en iyi uygulamalar sayfasına göre model başlangıç görselini detayın, ışığın ve üslubun temeli olarak kullanır; sayfanın ifadesiyle başlangıç ne kadar güçlüyse sonuç o kadar iyi olur.",
        "Aynı sayfa başlangıç görseliyle çalışırken prompt'ta hareketi anlatmayı, görseldekini yeniden tarif etmemeyi öneriyor. Mimaride bu kural işine yarar: binayı tarif eden her kelime, modele binayı yeniden yorumlama fırsatı verir.",
      ],
      steps: [
        "Render'ın son onaylı sürümünü kullan; revizyon bekleyen görselden üretim yapma.",
        "Görseli filmin en boy oranına üretimden önce kendin kırp. Kırpmayı modele bırakma.",
        "Filigran, taslak yazısı ve ölçü çizgilerini temizle.",
        "Her çekim için ayrı bir render seç: dış cephe, giriş, peyzaj, iç mekân.",
        "Render'ı ve ondan çıkan klibi aynı adla dosyala; kontrol sırasında eşleştirmek kolay olsun.",
      ],
    },
    {
      h2: "Kamerayı ölçülü hareket ettir",
      body: [
        "Kamera ne kadar az yeni yüzey açarsa bina o kadar az değişir. Google'ın sayfası kamera hareketini, sahne sabitken yalnızca kameranın hareket ettiği durum olarak tanımlıyor ve hareket katmanın en basit, en güvenilir yolu olduğunu söylüyor. Mimari için doğru başlangıç noktası bu.",
      ],
      table: {
        caption: "Kamera hareketi ve mimariye riski",
        rows: [
          ["Hareket", "Risk", "Ne zaman kullanılır"],
          ["Yavaş push-in", "Düşük: yeni yüzey açılmaz", "Çoğu çekimin varsayılanı"],
          ["Kısa truck ya da pan", "Düşük, kısa tutulursa", "Cepheyi ya da peyzajı taramak"],
          ["Küçük pedestal ya da crane yükselişi", "Orta: kat sayısı kayabilir", "Ölçeği göstermek; katları say"],
          ["Tam tilt up", "Orta ile yüksek arası", "Yüksek binada son kareyi de ver"],
          ["Orbit", "Yüksek: görünmeyen cepheler uydurulur", "Yalnızca ilk ve son kare ile, küçük yay"],
          ["Drone ile içinden geçiş, FPV", "En yüksek", "Mimari doğruluğun önemli olmadığı atmosfer çekimleri"],
          ["Dolly zoom", "Oranları bilerek bozar", "Bina tanıtımında kullanma"],
        ],
      },
      links: [{ label: "Yapay zekâ video üretiminde kamera hareketleri", href: "/tr/rehber/yapay-zeka-video-kamera-hareketleri" }],
    },
    {
      h2: "Neyin hareket edeceğini, neyin değişmeyeceğini yaz",
      body: [
        "Hareketi binadan değil çevreden al: ağaçlar, su, bulutlar, ışık, insanlar, araçlar. Prompt'ta hareket edenleri say, sonra binanın sabit kaldığını bir cümleyle söyle.",
        "Modelin ayrı bir negatif prompt alanı varsa Google'ın rehberindeki kurala uy: “no” ya da “don't” ile talimat yazma, istemediğin öğeleri isim olarak sırala.",
      ],
      code: {
        lang: "text",
        text: "(start image: the approved exterior render)\n\nCamera: very slow dolly push-in toward the main entrance, eye-level, steady.\nLeaves move gently in the wind, clouds drift slowly, two people walk along the path, water ripples in the pool.\nThe building stays exactly as in the image: same number of floors, same window grid, same balconies, same facade materials, same proportions.\n\nNegative prompt (if the model has the field): extra floors, changed windows, warped lines, added buildings, text, signage",
      },
    },
    {
      h2: "Desteklendiği yerde ilk ve son kare",
      body: [
        "Bazı modeller videonun ilk ve son karesini görsel olarak vermene izin verir. Google'ın dokümanı ilk ve son kareyi belirleyerek video üretmeyi anlatıyor; Kling'in rehberi iki görseli başlangıç ve bitiş karesi olarak kullanıp aradaki geçişi ürettiğini söylüyor.",
        "Mimaride bunun anlamı şudur: çekimin iki ucu da onaylı render olur, model yalnızca arayı doldurur. Kling'in rehberindeki uyarı burada önemli: iki kare birbirine yakın olmalı, büyük fark çekimin ortasında bir kesmeye yol açabilir. Aynı projenin birbirine yakın iki bakış açısını seç.",
        "Hangi model sürümlerinin bu özelliği desteklediği ve süre sınırları değişir. Planlamadan önce modelin güncel sayfasını oku.",
      ],
      links: [{ label: "AI video modellerini yan yana karşılaştır", href: "/tr/araclar/ai-model-karsilastirma" }],
    },
    {
      h2: "Her çekimi planlarla karşılaştır",
      body: ["Göz hareketli görüntüde hatayı kaçırır. Her klibin ilk, orta ve son karesini dışa aktar, render'ın ve planın yanına koy ve sırayla bak:"],
      steps: [
        "Katları say: zemin, ara katlar, çatı katı.",
        "Bir kattaki pencere ve balkon sayısını render'la karşılaştır.",
        "Çatı çizgisine, girişe ve cephe malzemesine bak.",
        "Düşey çizgilerin dik kaldığını kontrol et.",
        "Çevreyi vaziyet planıyla karşılaştır: olmayan bina, yol ya da deniz eklenmiş mi?",
        "İnsan ve araç ölçeğini kontrol et; kapı yüksekliği iyi bir cetveldir.",
        "Yazı, logo ve tabelaları oku.",
        "Hata varsa çekimi reddet ve nedenini not et; aynı hata bir sonraki prompt'un kuralı olur.",
      ],
    },
    {
      h2: "Ne zaman kompozit ya da post?",
      body: [
        "Her sorunu yeniden üretimle çözmek zorunda değilsin, ama her sorunu post'ta yamamak da doğru değil. Ayrımı sorunun türü belirler:",
      ],
      table: {
        caption: "Sorun ve doğru çözüm",
        rows: [
          ["Sorun", "Çözüm"],
          ["Cephede hafif titreme, detay kayması", "Kompozit: binayı render'dan sabit bir katman olarak yerleştir, gökyüzü ve ağaçları videodan al"],
          ["Logo, proje adı, tabela", "Motion design ile gerçek logo dosyasından yerleştir; modele yazı ürettirme"],
          ["Klibin son saniyelerinde kayma", "Kurguda kısalt"],
          ["Yanlış kat sayısı, değişmiş oran", "Çekimi reddet ve baştan üret; yamayla düzelmez"],
          ["Çekimler arasında renk farkı", "Renk düzeltmesiyle tek görünüme çek"],
          ["İki bakış açısı arasında bozuk geçiş", "Geçişi ürettirme; iki klibi kurguda kes"],
        ],
      },
    },
    {
      h2: "Bu disiplin neden önemli?",
      body: [
        "Bir konut filmi, alıcının karar verirken baktığı bir temsildir. Filmde fazladan bir kat ya da olmayan bir deniz manzarası güzel bir hata değil, yanlış bir vaattir. Bu yüzden onaylı render ve planlar üretimin sınırıdır, modelin önerisi değil.",
        "Konut projeleri için render, fotoğraf ve logolardan dikey tanıtım filmleri üretiyorum; filmleri bu sitede izleyebilirsin. Bir AI filminin fikirden kurguya bütün süreci ayrı bir yazıda.",
      ],
      links: [
        { label: "Yapay zekâ destekli tanıtım filmleri", href: "/tr/filmler" },
        { label: "AI reklam filmi nasıl üretilir?", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" },
        { label: "Konut projesi lansman sitesi nasıl olmalı?", href: "/tr/rehber/konut-projesi-lansman-sitesi" },
      ],
    },
  ],
};

const architectureEn: Guide = {
  key: "ai-video-architecture-consistency",
  slug: "ai-video-architectural-consistency",
  title: "Keeping Architecture Consistent in AI Video",
  description:
    "Why buildings drift in AI video and how to hold them: approved render as first frame, restrained camera, what must not change, end frames, plan checks, post.",
  h1: "How to keep architecture consistent in AI video",
  lead: "A video model generates a plausible building, not your building, which is why floor counts, window grids and proportions drift. You hold them by starting every shot from the approved render as its first frame, keeping camera movement restrained, stating what moves and what must not change, and checking each shot against the plans. What the model cannot hold is fixed in compositing.",
  published: DAY2,
  updated: DAY2,
  service: "ai-art",
  work: [],
  keywords: ["AI video architecture consistency", "architectural render to video AI", "real estate AI video", "render to video prompt", "first and last frame AI video", "building morphing AI video"],
  category: "expert",
  status: "published",
  topics: ["ai-video", "architecture", "real-estate", "camera"],
  tools: ["video-prompt", "camera-moves", "aspect-ratio"],
  prompts: ["architecture", "real-estate", "drone", "camera-moves"],
  sources: [SRC.veoBest, SRC.veoPrompt, SRC.veoFrames, SRC.klingFrames],
  faq: [
    { q: "Can I generate the building from plans or text, without a render?", a: "Not for a film that represents the project. When you describe a building in words, the model invents the facade. Start from the approved render and use the plans for checking, not for generating." },
    { q: "Can I do a shot that circles the building?", a: "It is the riskiest shot, because the model invents the facades the render does not show. Where the model supports it, give two approved renders of the same project as first and last frame, and keep the arc small." },
    { q: "Do the same rules apply to interiors?", a: "Yes. Indoors the things that drift are window and door positions, ceiling height, the number of furniture pieces and the view outside. Start from the approved interior render and run the same checklist." },
    { q: "How long can a shot be?", a: "Duration options differ by model, so read the model's documentation for current values. Short clips are safer for architecture because drift grows as a clip runs. Build length in the edit." },
  ],
  sections: [
    {
      h2: "Why buildings drift",
      body: [
        "A model does not know a facade by its dimensions. It produces a believable continuation of the frame it sees. As the camera moves, surfaces that were never in the render come into view and the model guesses them. The result is often attractive and wrong.",
      ],
      list: [
        "Floor count: storeys appear or vanish, especially on tilts and crane moves.",
        "Window grid: repeated elements change in number and spacing.",
        "Proportions: the building narrows, widens, or the perspective stretches.",
        "Balconies, railings and facade materials: detail simplifies or turns into another material.",
        "Surroundings: neighbouring buildings, roads and landscape are invented.",
        "Text and logos: signage and the project name break.",
      ],
    },
    {
      h2: "Make the approved render the first frame",
      body: [
        "This is the strongest single decision. Do not describe the building in a prompt: give the render the client approved as the starting image. Google's best-practices page says the model uses the source image as the basis for detail, lighting and overall style, and puts it this way: the stronger the start, the better the finish.",
        "The same page advises focusing the prompt on motion when you start from an image, and not describing the image again. That rule suits architecture well: every word that describes the building invites the model to reinterpret it.",
      ],
      steps: [
        "Use the final approved version of the render. Do not generate from an image still in revision.",
        "Crop the image to the film's aspect ratio yourself before generating. Do not leave the crop to the model.",
        "Remove watermarks, draft stamps and dimension lines.",
        "Choose a separate render for each shot: exterior, entrance, landscape, interior.",
        "File the render and the clip made from it under the same name, so they are easy to pair when you check.",
      ],
    },
    {
      h2: "Keep camera movement restrained",
      body: [
        "The less new surface the camera uncovers, the less the building changes. Google's page describes camera motion as the case where the camera moves and the scene is static, and calls it the simplest and most reliable way to add dynamism. For architecture that is the right place to start.",
      ],
      table: {
        caption: "Camera moves and their risk to the architecture",
        rows: [
          ["Move", "Risk", "When to use it"],
          ["Slow push-in", "Low: no new surface is revealed", "The default for most shots"],
          ["Short truck or pan", "Low if kept short", "Scanning a facade or the landscape"],
          ["Small pedestal or crane rise", "Medium: the floor count can slip", "Showing scale; count the floors"],
          ["Full tilt up", "Medium to high", "On a tall building, supply the end frame too"],
          ["Orbit", "High: unseen facades are invented", "Only with first and last frames, and a small arc"],
          ["Drone fly-through, FPV", "Highest", "Atmosphere shots where architectural accuracy does not matter"],
          ["Dolly zoom", "Distorts proportions by design", "Leave it out of a building film"],
        ],
      },
      links: [{ label: "Camera movements in AI video production", href: "/en/guides/ai-video-camera-movements" }],
    },
    {
      h2: "Say what moves and what must not change",
      body: [
        "Take the motion from the surroundings, not from the building: trees, water, clouds, light, people, vehicles. List what moves, then state in one sentence that the building stays as it is.",
        "If the model has a separate negative prompt field, follow the rule in Google's prompt guide: do not write instructions with “no” or “don't”. List the unwanted elements as nouns.",
      ],
      code: {
        lang: "text",
        text: "(start image: the approved exterior render)\n\nCamera: very slow dolly push-in toward the main entrance, eye-level, steady.\nLeaves move gently in the wind, clouds drift slowly, two people walk along the path, water ripples in the pool.\nThe building stays exactly as in the image: same number of floors, same window grid, same balconies, same facade materials, same proportions.\n\nNegative prompt (if the model has the field): extra floors, changed windows, warped lines, added buildings, text, signage",
      },
    },
    {
      h2: "First and last frames, where supported",
      body: [
        "Some models let you supply both the first and the last frame of a clip as images. Google's documentation describes generating video by specifying the first and last frames. Kling's guide says the model takes two images as the starting and ending frames and generates the transition between them.",
        "For architecture this means both ends of the shot are approved renders and the model only fills the middle. One warning in Kling's guide matters here: the two frames should be similar, because a large difference may cause a cut in the middle of the shot. Pick two nearby viewpoints of the same project.",
        "Which model versions support the feature, and at what durations, changes over time. Read the model's current page before you plan a shot around it.",
      ],
      links: [{ label: "Compare AI video models side by side", href: "/en/tools/ai-model-comparison" }],
    },
    {
      h2: "Check every shot against the plans",
      body: ["The eye misses errors in moving footage. Export the first, middle and last frame of each clip, place them next to the render and the plan, and go down the list:"],
      steps: [
        "Count the floors: ground, intermediate, penthouse.",
        "Compare the number of windows and balconies on one floor with the render.",
        "Look at the roofline, the entrance and the facade materials.",
        "Check that vertical lines stay vertical.",
        "Compare the surroundings with the site plan: has a building, a road or a sea view been added?",
        "Check the scale of people and vehicles. Door height is a good ruler.",
        "Read all text, logos and signage.",
        "If something is wrong, reject the shot and note why. The same error becomes a rule in the next prompt.",
      ],
    },
    {
      h2: "When to composite or fix in post",
      body: [
        "Not every problem needs a regeneration, and not every problem should be patched in post. The kind of problem decides:",
      ],
      table: {
        caption: "Problem and the right fix",
        rows: [
          ["Problem", "Fix"],
          ["Slight shimmer or detail drift on the facade", "Composite: place the building from the render as a locked layer and take sky and trees from the video"],
          ["Logo, project name, signage", "Place it from the real logo file in motion design. Do not let the model generate text"],
          ["Drift in the last seconds of a clip", "Trim it in the edit"],
          ["Wrong floor count, changed proportions", "Reject and regenerate. A patch will not fix it"],
          ["Colour differences between shots", "Grade them into one look"],
          ["A broken transition between two viewpoints", "Do not generate the transition. Cut between two clips"],
        ],
      },
    },
    {
      h2: "Why this discipline matters",
      body: [
        "A residential film is a representation that buyers look at while they decide. An extra floor or a sea view that does not exist is not a pleasant accident, it is a false promise. That makes the approved render and the plans the boundary of production, and the model's suggestions are not.",
        "I produce vertical brand films for residential projects from renders, photos and logos, and they can be watched on this site. The full process of an AI film, from idea to edit, has its own guide.",
      ],
      links: [
        { label: "AI-assisted brand films", href: "/en/films" },
        { label: "How is an AI commercial made?", href: "/en/guides/how-ai-commercials-are-made" },
        { label: "What a real estate launch website needs", href: "/en/guides/real-estate-launch-website" },
      ],
    },
  ],
};

// ── 29. Preparing an AI-assisted ad campaign ──────────────────────────────
const campaignTr: Guide = {
  key: "ai-ad-campaign",
  slug: "yapay-zeka-destekli-reklam-kampanyasi",
  title: "Yapay Zekâ Destekli Reklam Kampanyası Hazırlama",
  description:
    "İçgörüden konsepte, platform ve formata göre varlık matrisine, AI ile üretime, marka kontrolüne, AI içerik etiketleme kurallarına ve ölçüm planına adım adım.",
  h1: "Yapay zekâ destekli reklam kampanyası nasıl hazırlanır?",
  lead: "Yapay zekâ destekli bir kampanya her kampanya gibi planlanır: bir içgörü, tek bir konsept, sonra platform ve formata göre bir varlık matrisi. Yapay zekâ düşünmeyi değil, varyasyon üretimini hızlandırır. Yeni olan iki iş var: her varlığın marka ve doğruluk kontrolünden geçmesi ve platformların yapay zekâ içeriği için istediği etiketlerin yayından önce okunması.",
  published: DAY2,
  updated: DAY2,
  service: "ai-art",
  work: ["modd-ai"],
  keywords: ["yapay zeka reklam kampanyası", "AI destekli reklam kampanyası", "yapay zeka ile reklam hazırlama", "AI içerik etiketi reklam", "kampanya varlık matrisi", "yapay zeka reklam kuralları"],
  category: "expert",
  status: "published",
  topics: ["marketing", "ai-video", "social-media", "branding"],
  tools: ["aspect-ratio", "video-prompt", "image-prompt", "reels-hook", "caption"],
  prompts: ["social-media", "ai-video", "product"],
  sources: [SRC.metaAds, SRC.tiktokAds, SRC.tiktokAigc, SRC.youtubeAi, SRC.googleAdsAi],
  faq: [
    { q: "Yapay zekâ ile üretilen reklamı etiketlemek zorunda mıyım?", a: "Platforma ve içeriğe göre değişir. TikTok reklam politikası önemli ölçüde yapay zekâyla üretilmiş ya da değiştirilmiş medyanın açıklanmasını istiyor; YouTube gerçekçi görünen içerik için beyan istiyor. Emin değilsen etiketle: TikTok'un politikası da bunu öneriyor." },
    { q: "Renk düzeltmesi ya da arka plan temizliği de etiket gerektirir mi?", a: "TikTok'un reklam politikası ışık, parlaklık ve doygunluk ayarı, arka plan kaldırma ve gürültü giderme gibi küçük düzenlemelerin açıklama gerektirmediğini yazıyor. Diğer platformların tanımı farklı olabilir; her birinin sayfasını ayrı oku." },
    { q: "Kaç varyasyon üretmeliyim?", a: "Kontrol edebildiğin kadar. Yapay zekâ varyasyon üretmeyi ucuzlatır ama her varlık aynı marka ve doğruluk kontrolünden geçmek zorunda. Sayıyı üretim kapasitesi değil, inceleme kapasitesi belirler." },
    { q: "Kampanyanın tamamı yapay zekâyla üretilebilir mi?", a: "Bazı kampanyalarda evet. Gerçek kişilerin tanıklığı ve ürünün birebir doğruluğunun kritik olduğu işlerde çekimle birlikte kullanmak daha güvenli. Ayrımı AI reklam filmi rehberinde anlattım." },
  ],
  sections: [
    {
      h2: "İçgörüden tek konsepte",
      body: [
        "Yapay zekâ kötü bir fikri hızla çoğaltır. Bu yüzden üretimden önce brief'in beş satırı yazılı olmalı. Hiçbiri bir modelin işi değil:",
      ],
      list: [
        "Kime konuşuyoruz: tek bir kitle, tek bir durum.",
        "İçgörü: o kitlenin bugün yaşadığı gerilim ya da ihtiyaç.",
        "Vaat: markanın buna verdiği tek cevap.",
        "Kanıt: vaadi destekleyen gerçek bir özellik, ürün ya da iş.",
        "Aksiyon: izleyiciden istenen tek şey.",
      ],
      links: [{ label: "AI reklam filmi nasıl üretilir?", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" }],
    },
    {
      h2: "Platform ve formata göre varlık matrisi",
      body: [
        "Konsept netleşince neyin üretileceğini bir tabloya dök. Matris hem üretim listesidir hem de ölçüm planının iskeleti: her satır bir varlık, her varlığın bir görevi var.",
        "Oranlar, süre sınırları ve güvenli alanlar platformların reklam özelliklerinde yazar ve değişir. Matrisi doldururken her yerleşimin güncel sayfasını aç; aşağıdaki tablo yalnızca yapıyı gösterir.",
      ],
      table: {
        caption: "Varlık matrisinin yapısı (örnek satırlar)",
        rows: [
          ["Yerleşim", "Format", "Görev", "Varyasyon ekseni"],
          ["Dikey kısa video akışları", "Dikey video", "Dikkati çekmek, konsepti tanıtmak", "Açılış sahnesi (hook)"],
          ["Akış içi görsel", "Tek görsel ya da carousel", "Vaadi ve kanıtı göstermek", "Başlık, ana görsel"],
          ["Yatay video", "Ana film ve kısa kesitler", "Hikâyeyi tam anlatmak", "Süre"],
          ["Açılış sayfası", "Hero görseli ya da videosu", "Aksiyonu aldırmak", "Mesaj uyumu"],
        ],
      },
      links: [{ label: "En boy oranı aracı", href: "/tr/araclar/en-boy-orani-cozunurluk-hesaplayici" }],
    },
    {
      h2: "Yapay zekâ ile üretim",
      body: ["Üretimi matristeki sıraya değil, bağımlılık sırasına göre yap: önce görsel dil, sonra kareler, sonra hareket."],
      steps: [
        "Görsel dili sabitle: palet, ışık, mercek hissi ve kaçınılacaklar tek sayfada.",
        "Ana kareleri üret ve onayla. Her şey bu karelerden türeyecek.",
        "Onaylı karelerden video çekimlerini üret.",
        "Varyasyonları tek eksende çoğalt: aynı film, farklı açılış; aynı görsel, farklı başlık.",
        "Metin, logo ve ürün bilgisini gerçek dosyalardan motion design ile yerleştir.",
        "Her oran için ayrı sürüm hazırla; kırpmayı otomatiğe bırakma.",
        "Her varlığı matristeki satırıyla aynı adla kaydet.",
      ],
    },
    {
      h2: "İnceleme ve marka kontrolü",
      body: [
        "Varlık sayısı arttıkça kontrol kişinin hafızasında yürümez; yazılı bir listeye ve tek bir onay noktasına ihtiyaç var.",
        "ModdTeam'i bu problem için kurdum: her markanın sesi, paleti, yasaklı ifadeleri ve onaylanmış desenleri tek bir kartta duruyor, bir kalite kontrol katmanı her işi yayından önce denetliyor ve onay kapısından geçmeyen hiçbir içerik dışarı çıkmıyor. Aynı mantık elle de uygulanabilir:",
      ],
      list: [
        "Marka: palet, tipografi, ton ve yasaklı ifadeler.",
        "Doğruluk: ürün gerçek ürüne benziyor mu, iddia kanıtlanabilir mi?",
        "Yazı ve logo: her harf doğru, logo gerçek dosyadan mı?",
        "Haklar: müzik, yazı tipi ve bir kişinin benzerliği için izin var mı?",
        "Format: her oranda yazı güvenli alanın içinde mi?",
        "Açıklama: bu varlık platformun yapay zekâ etiketini gerektiriyor mu?",
        "Onay: yayına alan kişi belli mi ve onayı kayıtlı mı?",
      ],
      links: [{ label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" }],
    },
    {
      h2: "Açıklama ve platform politikaları",
      body: [
        "Aşağıdaki satırlar platformların kendi sayfalarında 18 Aralık 2026'da yazanlardır. Kurallar değişir ve ülkeye göre farklılaşır; yayından önce sayfaların güncel halini oku. Bu tablo hukuki görüş değildir: yerel reklam mevzuatı için bir hukukçuya danış.",
      ],
      table: {
        caption: "Platformların yapay zekâ içeriği için yazdıkları",
        rows: [
          ["Platform", "Sayfada yazan"],
          ["Meta reklamları", "Meta'nın kendi üretken yapay zekâ araçlarıyla oluşturulan ya da önemli ölçüde düzenlenen reklamlara “AI info” etiketi konuyor. Meta, üçüncü taraf araçlarla üretilen ya da düzenlenen reklamları sektör standardı sinyallerle otomatik algılayıp “About this ad” bölümünde etiketlemeye başladığını yazıyor"],
          ["TikTok reklamları", "Önemli ölçüde yapay zekâyla üretilmiş ya da değiştirilmiş medya, TikTok'un AIGC etiketiyle ya da reklamverenin kendi açık uyarısı, altyazısı, filigranı ya da çıkartmasıyla açıklanırsa serbest. Açıklanmayan içerik reddedilebilir ya da kısıtlanabilir"],
          ["TikTok organik içerik", "Gerçekçi görünen sahne ya da kişi gösteren yapay zekâ içeriğinin içerik üreticisi tarafından etiketlenmesi isteniyor; bazı içerikler Content Credentials ile otomatik etiketleniyor"],
          ["YouTube", "Gerçekçi görünen, yapay zekâyla üretilmiş ya da değiştirilmiş içeriğin yükleme sırasında beyan edilmesi isteniyor. Gerçekçi olmayan içerik ve estetik amaçlı küçük düzenlemeler kapsam dışı"],
          ["Google Ads", "Yapay zekâ içerik etiketi ayarı, varlıkları yapay zekâyla üretilmiş ya da düzenlenmiş olarak beyan etmeni sağlıyor. Sayfa, bazı bölgelerdeki yasaların etiket gerektirebileceğini ve etiketi kullanmanın mevzuata uyumu garanti etmediğini yazıyor"],
        ],
      },
    },
    {
      h2: "Ölçüm planı: uydurma kıyaslar olmadan",
      body: [
        "Ölçüm planı yayından önce yazılır. Amaç her varlığın işini yapıp yapmadığını kendi verinle görmek. Başkalarının “ortalama” oranları senin kitlen, teklifin ve bütçen için bir şey söylemez; kıyasın kendi geçmiş kampanyaların ve bu kampanyanın varyasyonları olsun.",
      ],
      table: {
        caption: "Amaç, tek ana metrik ve karşılaştırma",
        rows: [
          ["Amaç", "Ana metrik", "Neyi karşılaştırırsın"],
          ["Dikkat", "Videonun ilk saniyelerini geçenlerin oranı", "Açılış varyasyonları"],
          ["İlgi", "Tıklama ya da profil ziyareti oranı", "Başlık ve görsel varyasyonları"],
          ["Aksiyon", "Form, arama ya da satış başına maliyet", "Yerleşimler ve açılış sayfası sürümleri"],
        ],
      },
      list: [
        "Her varlığa matristeki adını ve bir UTM etiketini ver; rapor matrisle aynı dili konuşsun.",
        "Bir testte tek şeyi değiştir. Açılışı ve başlığı aynı anda değiştirirsen neyin işe yaradığını bilemezsin.",
        "Bir varyasyonu durdurma ve bütçeyi kaydırma kuralını yayından önce yaz.",
        "Dönüşümün gerçekten ölçüldüğünü kampanyadan önce bir deneme ile doğrula.",
        "Kampanya sonunda işe yarayan deseni yazıya dök; bir sonraki brief oradan başlasın.",
      ],
    },
    {
      h2: "Sık yapılan hatalar",
      body: ["Yapay zekâ destekli kampanyalarda en sık görülenler:"],
      list: [
        "Konsept netleşmeden üretime başlamak ve yüzlerce ilgisiz varlıkla kalmak.",
        "Her varlıkta görsel dili yeniden kurmak; kampanya tek bir markaya benzemez.",
        "Logoyu ve yazıyı modele ürettirmek.",
        "Varyasyonları adlandırmadan yayına almak; rapor okunmaz hale gelir.",
        "Etiket kurallarını yayından sonra okumak.",
        "Onayı atlamak: yayın geri alınamayan bir adımdır.",
      ],
      links: [{ label: "Yapay zekâ reklam filmi hizmeti", href: "/tr/hizmetler/yapay-zeka-artist" }],
    },
  ],
};

const campaignEn: Guide = {
  key: "ai-ad-campaign",
  slug: "ai-assisted-ad-campaign",
  title: "How to Prepare an AI-Assisted Ad Campaign",
  description:
    "From insight and concept to an asset matrix by platform, AI production, brand review, the platforms' AI disclosure rules and a measurement plan, step by step.",
  h1: "How to prepare an AI-assisted ad campaign",
  lead: "An AI-assisted campaign is planned like any other: an insight, one concept, then a matrix of assets by platform and format. AI speeds up the production of variants, not the thinking. Two jobs are new: every asset has to pass a brand and accuracy review, and the labels each platform asks for on AI-generated content have to be read before launch.",
  published: DAY2,
  updated: DAY2,
  service: "ai-art",
  work: ["modd-ai"],
  keywords: ["AI ad campaign", "AI-assisted advertising campaign", "AI generated ads disclosure", "AI ad creative workflow", "campaign asset matrix", "AI content label ads"],
  category: "expert",
  status: "published",
  topics: ["marketing", "ai-video", "social-media", "branding"],
  tools: ["aspect-ratio", "video-prompt", "image-prompt", "reels-hook", "caption"],
  prompts: ["social-media", "ai-video", "product"],
  sources: [SRC.metaAds, SRC.tiktokAds, SRC.tiktokAigc, SRC.youtubeAi, SRC.googleAdsAi],
  faq: [
    { q: "Do I have to label an ad made with AI?", a: "It depends on the platform and the content. TikTok's ads policy requires disclosure of significantly AI-generated or AI-altered media, and YouTube requires disclosure of content that seems realistic. If you are unsure, label it: TikTok's policy gives the same advice." },
    { q: "Do colour correction or background clean-up need a label?", a: "TikTok's ads policy says minor edits such as adjusting lighting, brightness or saturation, removing or modifying backgrounds, and denoising do not need disclosure. Other platforms may define it differently, so read each page on its own." },
    { q: "How many variants should I make?", a: "As many as you can review. AI makes variants cheap to produce, but each one has to pass the same brand and accuracy checks. Review capacity sets the number, not generation capacity." },
    { q: "Can a whole campaign be produced with AI?", a: "For some campaigns, yes. Where real people's testimony or exact product accuracy is critical, combining AI with a shoot is safer. The guide on how AI commercials are made covers that distinction." },
  ],
  sections: [
    {
      h2: "From insight to one concept",
      body: [
        "AI multiplies a weak idea quickly. So five lines of the brief should be written before production starts. None of them is a model's job:",
      ],
      list: [
        "Who we are talking to: one audience, one situation.",
        "The insight: the tension or need that audience has today.",
        "The promise: the brand's single answer to it.",
        "The proof: a real feature, product or piece of work that backs the promise.",
        "The action: the one thing the viewer is asked to do.",
      ],
      links: [{ label: "How is an AI commercial made?", href: "/en/guides/how-ai-commercials-are-made" }],
    },
    {
      h2: "An asset matrix by platform and format",
      body: [
        "Once the concept is clear, put what will be produced in a table. The matrix is the production list and also the frame of the measurement plan: each row is an asset, and each asset has a job.",
        "Ratios, length limits and safe areas are in each platform's ad specifications and they change. Open the current page for every placement as you fill the matrix. The table below only shows the structure.",
      ],
      table: {
        caption: "Structure of an asset matrix (example rows)",
        rows: [
          ["Placement", "Format", "Job", "Axis of variation"],
          ["Vertical short-video feeds", "Vertical video", "Win attention, introduce the concept", "Opening scene (hook)"],
          ["In-feed image", "Single image or carousel", "Show the promise and the proof", "Headline, key visual"],
          ["Horizontal video", "Main film and cut-downs", "Tell the full story", "Length"],
          ["Landing page", "Hero image or video", "Get the action", "Message match"],
        ],
      },
      links: [{ label: "Aspect ratio tool", href: "/en/tools/aspect-ratio-resolution-calculator" }],
    },
    {
      h2: "Production with AI",
      body: ["Produce in order of dependency, not in the order of the matrix: visual language first, then stills, then motion."],
      steps: [
        "Fix the visual language: palette, light, lens feel and things to avoid, on one page.",
        "Generate and approve the key stills. Everything else derives from them.",
        "Generate the video shots from the approved stills.",
        "Multiply variants along one axis: same film with a different opening, same visual with a different headline.",
        "Place copy, logo and product information from real files in motion design.",
        "Prepare a separate version for each ratio. Do not leave cropping to automation.",
        "Save each asset under the name of its row in the matrix.",
      ],
    },
    {
      h2: "Review and brand checks",
      body: [
        "As the number of assets grows, review cannot live in one person's memory. It needs a written list and a single point of approval.",
        "I built ModdTeam for this problem: each brand's voice, palette, banned phrases and proven patterns live on one card, a quality-control layer reviews everything before publishing, and nothing ships without passing a human approval gate. The same logic works by hand:",
      ],
      list: [
        "Brand: palette, typography, tone and banned phrases.",
        "Accuracy: does the product look like the real product, and can the claim be proven?",
        "Text and logo: is every letter right, and is the logo from the real file?",
        "Rights: is there permission for the music, the typeface and any person's likeness?",
        "Format: is the text inside the safe area in every ratio?",
        "Disclosure: does this asset need the platform's AI label?",
        "Approval: is it clear who releases it, and is the approval recorded?",
      ],
      links: [{ label: "ModdTeam case study", href: "/en/work/modd-ai" }],
    },
    {
      h2: "Disclosure and platform policies",
      body: [
        "The rows below state what the platforms' own pages said on 18 December 2026. Rules change and differ by country, so read the current pages before launch. This table is not legal advice: for local advertising law, ask a lawyer.",
      ],
      table: {
        caption: "What the platforms say about AI-generated content",
        rows: [
          ["Platform", "What the page says"],
          ["Meta ads", "Ads created or significantly edited with Meta's own generative AI creative tools get an “AI info” label. Meta says it is beginning to automatically detect ads created or edited with third-party AI tools through industry-standard signals and to label them in “About this ad”"],
          ["TikTok ads", "Significantly AI-generated or AI-altered media is allowed if disclosed, with TikTok's AIGC label or with the advertiser's own clear disclaimer, caption, watermark or sticker. Undisclosed content can be rejected or restricted"],
          ["TikTok organic content", "Creators are required to label AI-generated content that shows realistic-appearing scenes or people. Some content is labelled automatically through Content Credentials"],
          ["YouTube", "Creators are required to disclose AI-generated or altered content that seems realistic, at upload. Non-realistic content and minor, primarily aesthetic edits are outside the requirement"],
          ["Google Ads", "The AI content label setting lets you disclose assets as AI generated or edited. The page says laws in some regions may require labels, and that using the label does not guarantee compliance with specific regulations"],
        ],
      },
    },
    {
      h2: "A measurement plan without invented benchmarks",
      body: [
        "The measurement plan is written before launch. Its purpose is to see, in your own data, whether each asset did its job. Other people's “average” rates say nothing about your audience, offer or budget. Compare against your own past campaigns and against the variants inside this one.",
      ],
      table: {
        caption: "Objective, one primary metric, and the comparison",
        rows: [
          ["Objective", "Primary metric", "What you compare"],
          ["Attention", "Share of viewers who stay past the first seconds", "Opening variants"],
          ["Interest", "Click or profile-visit rate", "Headline and visual variants"],
          ["Action", "Cost per form, call or sale", "Placements and landing page versions"],
        ],
      },
      list: [
        "Give each asset its matrix name and a UTM tag, so the report speaks the same language as the matrix.",
        "Change one thing per test. If the opening and the headline change together, you cannot tell which one worked.",
        "Write the rule for pausing a variant and moving budget before launch.",
        "Confirm with a trial that conversions are really being recorded before the campaign starts.",
        "At the end, write down the pattern that worked. The next brief starts there.",
      ],
    },
    {
      h2: "Common mistakes",
      body: ["The ones that show up most in AI-assisted campaigns:"],
      list: [
        "Producing before the concept is clear and ending up with hundreds of unrelated assets.",
        "Rebuilding the visual language for each asset, so the campaign does not look like one brand.",
        "Letting the model generate the logo and the text.",
        "Launching variants without names, which makes the report unreadable.",
        "Reading the labelling rules after launch.",
        "Skipping approval. Publishing is a step you cannot take back.",
      ],
      links: [{ label: "AI commercial production service", href: "/en/services/ai-artist" }],
    },
  ],
};

// ── 30. Automating business processes with AI agents ──────────────────────
const automationTr: Guide = {
  key: "ai-agent-process-automation",
  slug: "ai-agent-ile-is-sureci-otomasyonu",
  title: "AI Agent ile İş Süreçleri Nasıl Otomatikleştirilir?",
  description:
    "AI agent ile süreç otomasyonu: doğru süreci seçmek, haritalamak, araç ve yetkiler, insan onayı, gerçek vakalarla test, kademeli yayılım, izleme ve sınırlar.",
  h1: "AI agent ile iş süreçleri nasıl otomatikleştirilir?",
  lead: "Sık tekrar eden, kuralı yazılabilen ve hatası kolay geri alınan tek bir süreç seç. Onu adım adım haritala, agent'a yalnızca o adımların gerektirdiği araç ve yetkiyi ver, geri alınamayan her adımın önüne insan onayı koy ve yayına almadan önce gerçek geçmiş vakalarla test et. Sonra kademeli aç ve her çalışmayı kaydet.",
  published: DAY2,
  updated: DAY2,
  service: "ai",
  work: ["modd-ai", "web-development-agent"],
  keywords: ["AI agent ile otomasyon", "iş süreçleri otomasyonu yapay zeka", "yapay zeka ajanı iş süreci", "AI agent nasıl kurulur", "süreç otomasyonu insan onayı", "agent değerlendirme test"],
  category: "expert",
  status: "published",
  topics: ["ai-agents", "automation", "productivity", "claude-code"],
  tools: [],
  prompts: ["ai-agents", "automation", "claude-code"],
  sources: [SRC.agents, SRC.evals],
  faq: [
    { q: "Her süreç için agent mı gerekir, basit otomasyon yeter mi?", a: "Her adımın kuralı kesinse bir betik ya da sabit bir iş akışı yeter. Anthropic'in rehberi en basit çözümü bulmayı ve karmaşıklığı yalnızca gerektiğinde artırmayı öneriyor. Modeli, dil ya da yargı gerektiren adımlara koy." },
    { q: "Agent'ın hazır olduğunu nasıl anlarım?", a: "Gerçek vakalardan kurduğun test setinde, önceden yazdığın ölçütleri karşıladığında ve onay noktasında reddettiğin işler azaldığında. Ölçütü testten önce yaz; sonuca bakıp eşik belirleme." },
    { q: "Agent şirket verilerime erişmek zorunda mı?", a: "Yalnızca adımın gerektirdiği veriye. Erişimi okuma ve yazma olarak ayır, gizli anahtarları agent'ın göremeyeceği yerde tut ve kullandığın sağlayıcının veri koşullarını oku." },
    { q: "Agent hata yaparsa ne olur?", a: "İyi kurulmuş bir süreçte hata onay noktasında yakalanır ve bir kurala dönüşür. Bu yüzden ilk süreç, hatası geri alınabilen bir süreç olmalı." },
  ],
  sections: [
    {
      h2: "Doğru süreci seç",
      body: [
        "Özel bir agent'ın ne olduğunu ve parçalarını ayrı bir yazıda anlattım. Bu yazı bir sonraki soruyla ilgili: hangi süreç, hangi sırayla? İlk aday üç ölçütü birden karşılamalı: sık, kurallı, düşük riskli.",
      ],
      table: {
        caption: "Aday süreç nasıl değerlendirilir?",
        rows: [
          ["Ölçüt", "İyi aday", "Zayıf aday"],
          ["Sıklık", "Her gün ya da her hafta tekrar eder", "Yılda birkaç kez yapılır"],
          ["Kural", "Nasıl yapıldığı bir sayfada yazılabilir", "Her seferinde farklı, sezgiye dayalı"],
          ["Hata riski", "Hata fark edilir ve geri alınır", "Hata para, müşteri ya da hukuki sonuç doğurur"],
          ["Girdi", "Dijital ve erişilebilir: form, e-posta, dosya", "Telefonda ya da birinin aklında"],
          ["Çıktı", "Doğru olup olmadığı kontrol edilebilir", "İyi sonucun ne olduğu tartışmalı"],
        ],
      },
      links: [{ label: "Özel AI agent nedir, nasıl kurulur?", href: "/tr/rehber/ozel-ai-agent-nedir" }],
    },
    {
      h2: "Süreci haritala",
      body: [
        "Agent, yazılmamış bir süreci otomatikleştiremez. Süreci o işi yapan kişiyle birlikte adım adım yaz ve her adımı üç türden biriyle işaretle: kural (betik yapar), yargı (model yapar), karar (insan yapar).",
        "Anthropic'in rehberi iki yapıyı ayırıyor: iş akışlarında model ve araçlar önceden tanımlı yollar üzerinden yürür; agent'larda model kendi adımlarını ve araç kullanımını kendisi yönlendirir. İş süreçlerinin çoğu ilk türdendir. Haritan netse, büyük kısmı sabit bir akış olarak kurulur ve model yalnızca yargı adımlarında devreye girer.",
      ],
      code: {
        lang: "text",
        text: "PROCESS: incoming quote requests\nTrigger: a new form submission\nInputs: form fields, price list (read-only), calendar (read-only)\n\n1. Check required fields are present            [rule]\n2. Classify the request: type, urgency           [judgment]\n3. Draft a reply from the matching template      [judgment]\n4. Check the draft against the banned-claims list [rule]\n5. Approve or edit the draft                     [human]\n6. Send the reply, log it in the CRM             [rule, after approval]\n\nExceptions: missing fields -> ask once; unknown request type -> hand to a person\nDone when: reply sent, CRM row created, approver recorded",
      },
    },
    {
      h2: "Araçlar ve yetkiler",
      body: [
        "Agent'a verdiğin her araç bir yetkidir. Haritadaki her adım için gereken en dar erişimi yaz ve fazlasını verme.",
        "Anthropic'in rehberi araç arayüzünün ayrıntılı araç dokümantasyonu ve testle özenle kurulmasını öneriyor: iyi bir araç tanımı örnek kullanım ve uç durumlar içerir, ve araç hata yapmayı zorlaştıracak şekilde tasarlanır.",
      ],
      list: [
        "Okuma ve yazmayı ayır: fiyat listesini okuyabilir, değiştiremez.",
        "Gizli bilgileri (API anahtarı, parola) agent'ın bağlamına koyma; yalnızca aracın kendisi kullansın.",
        "Müşterilerin ya da markaların verisini birbirinden ayır. ModdTeam'de marka izolasyonu sistemin temel kuralıdır.",
        "Geri alınamayan araçları (gönder, yayınla, sil, öde) ayrı tut ve onaya bağla.",
        "Agent'ın okuyabileceği bağlamı sınırla. Web Development Agent'ta her görev belirli bir beceriye yönlenir ve bağlam bütçeleri vardır.",
      ],
    },
    {
      h2: "İnsan onayı nereye konur?",
      body: [
        "Onay noktası her adıma değil, geri alınamayan adımların önüne konur: dışarıya bir şey göndermek, yayınlamak, para hareketi, kayıt silmek. Anthropic'in rehberi agent'ların kontrol noktalarında ya da bir engelle karşılaştığında insan geri bildirimi için durabildiğini ve denetimi korumak için durma koşulları eklemeyi anlatıyor.",
        "Kendi sistemlerimde bu kapı mimarinin parçası. ModdTeam'de yayın kuyruğu onay kapılıdır: onay kapısından geçmeden hiçbir içerik dışarı çıkmaz. Web Development Agent'ta staging ve production için ayrı onay kapıları vardır.",
        "İyi bir onay ekranı onaylayana karar vermesi için gerekeni gösterir: girdi, agent'ın önerdiği çıktı, hangi kuralların kontrol edildiği ve tek tıkla düzeltme ya da reddetme.",
      ],
      links: [
        { label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" },
        { label: "Web Development Agent vaka çalışması", href: "/tr/work/web-development-agent" },
      ],
    },
    {
      h2: "Gerçek vakalarla değerlendir",
      body: [
        "Agent'ı uydurma örneklerle değil, sürecin geçmişteki gerçek vakalarıyla test et. Anthropic'in dokümanı başarı ölçütlerinin belirli ve ölçülebilir olmasını, testlerin gerçek iş dağılımını yansıtmasını ve uç durumların unutulmamasını öneriyor.",
      ],
      steps: [
        "Başarı ölçütünü yaz: “iyi cevap” değil, “doğru sınıf, doğru şablon, yasaklı iddia yok”.",
        "Geçmişten gerçek vakaları topla ve kişisel verileri temizle.",
        "Uç durumları ekle: eksik girdi, ilgisiz talep, çok uzun mesaj, insanların da kararsız kalacağı belirsiz vakalar.",
        "Her vaka için o gün bir insanın verdiği doğru sonucu yanına yaz.",
        "Agent'ı bütün sette çalıştır ve sonucu ölçüte göre puanla. Mümkün olan yerde puanlamayı otomatikleştir.",
        "Hataları oku, kuralı ya da aracı düzelt, bütün seti yeniden çalıştır.",
        "Talimatta, araçta ya da modelde her değişiklikten sonra aynı seti tekrar çalıştır.",
      ],
    },
    {
      h2: "Kademeli yayılım",
      body: [
        "Anthropic'in rehberi otonominin maliyeti ve hataların birikme riski nedeniyle korumalı ortamda kapsamlı test ve uygun sınırlar öneriyor. Pratikte bu, yetkiyi adım adım açmak demek:",
      ],
      steps: [
        "Gölge mod: agent taslağı üretir, işi insan yapar. İkisini karşılaştırırsın.",
        "Tam onay: agent işi yapar, her çıktı onaydan geçer.",
        "İstisna onayı: düşük riskli çıktılar kendiliğinden ilerler, geri alınamayan adımlar ve agent'ın emin olmadığı vakalar onaya gelir.",
        "Genişleme: aynı düzenle ikinci sürece geç. Geri alınamayan adımlardaki onayı hiçbir aşamada kaldırma.",
      ],
    },
    {
      h2: "İzleme ve öğrenme",
      body: [
        "Yayındaki bir agent, kayıt tutulmuyorsa denetlenemez. Her çalışma için girdiyi, kullanılan araçları, çıktıyı, kimin onayladığını ve neyin reddedildiğini sakla.",
        "Reddedilen her iş bir veridir: nedenini yaz ve kurala çevir. ModdTeam'de içerik hafızası her üretimden öğrenir. Web Development Agent'ta öğrenilen her şeyin durumu izlenir: kaynak, not ve doğrulama prototipi aşamalarından geçmeden bilgi tabanına doğrulanmış olarak girmez.",
      ],
      list: [
        "Onayda reddedilen ve düzeltilen işlerin sayısını ve nedenlerini izle.",
        "Onaysız ilerleyen işlerden düzenli örnek alıp elle incele.",
        "Çalışma başına maliyeti ve süreyi kaydet.",
        "Araç hatalarında ve beklenmeyen girdilerde bir insana haber veren bir uyarı kur.",
        "Yeni hata türlerini test setine ekle.",
      ],
    },
    {
      h2: "Neyi otomatikleştirmemeli?",
      body: ["Bazı işler agent'a verilebilir ama verilmemeli; bazıları ise hiç uygun değil:"],
      list: [
        "İnsan onayı olmadan geri alınamayan adımlar: ödeme, gönderim, yayın, silme.",
        "İnsanlar hakkındaki kararlar: işe alım, işten çıkarma, performans, kredi.",
        "Hukuki, mali ve sağlıkla ilgili yargı gerektiren işler.",
        "Kriz anları ve hassas müşteri konuşmaları.",
        "Strateji ve markanın riskli konularda ne diyeceği.",
        "Kimsenin nasıl yapıldığını tarif edemediği süreçler. Önce süreci düzelt, sonra otomatikleştir.",
        "Nadiren yapılan işler: kurma ve bakım emeği kazancı aşar.",
      ],
      links: [{ label: "Özel AI agent geliştirme hizmeti", href: "/tr/hizmetler/yapay-zeka-uzmani" }],
    },
  ],
};

const automationEn: Guide = {
  key: "ai-agent-process-automation",
  slug: "automate-business-processes-with-ai-agents",
  title: "How to Automate Business Processes with AI Agents",
  description:
    "Process automation with AI agents: picking the process, mapping it, tools and permissions, human approval, tests on real cases, rollout, monitoring, limits.",
  h1: "How to automate business processes with AI agents",
  lead: "Pick one process that is frequent, rule-bound and easy to undo when it goes wrong. Map it step by step, give the agent only the tools and permissions those steps need, put human approval in front of every irreversible step, and test on real past cases before launch. Then open it up in stages and log every run.",
  published: DAY2,
  updated: DAY2,
  service: "ai",
  work: ["modd-ai", "web-development-agent"],
  keywords: ["automate business processes with AI agents", "AI agent automation", "business process automation AI", "human in the loop AI agent", "AI agent evaluation", "AI agent rollout"],
  category: "expert",
  status: "published",
  topics: ["ai-agents", "automation", "productivity", "claude-code"],
  tools: [],
  prompts: ["ai-agents", "automation", "claude-code"],
  sources: [SRC.agents, SRC.evals],
  faq: [
    { q: "Does every process need an agent, or is simple automation enough?", a: "If every step has a fixed rule, a script or a fixed workflow is enough. Anthropic's guide recommends finding the simplest solution possible and adding complexity only when needed. Put the model where a step needs language or judgment." },
    { q: "How do I know the agent is ready?", a: "When it meets the criteria you wrote in advance on a test set built from real cases, and when you reject less at the approval point. Write the criteria before the test. Do not set the threshold after seeing the result." },
    { q: "Does the agent need access to my company data?", a: "Only to the data a step requires. Separate read access from write access, keep secrets where the agent cannot see them, and read the data terms of the provider you use." },
    { q: "What happens when the agent gets something wrong?", a: "In a well-built process the error is caught at the approval point and turned into a rule. That is why the first process should be one whose mistakes can be undone." },
  ],
  sections: [
    {
      h2: "Pick the right process",
      body: [
        "What a custom agent is, and what it is made of, has its own guide. This one answers the next question: which process, and in what order? The first candidate should meet three tests at once: frequent, rule-bound, low risk.",
      ],
      table: {
        caption: "How to judge a candidate process",
        rows: [
          ["Test", "Good candidate", "Poor candidate"],
          ["Frequency", "Repeats every day or every week", "Done a few times a year"],
          ["Rules", "How it is done fits on one page", "Different every time, based on intuition"],
          ["Risk of error", "A mistake is noticed and undone", "A mistake costs money, a customer or a legal problem"],
          ["Input", "Digital and reachable: form, email, file", "On the phone or in someone's head"],
          ["Output", "Can be checked as right or wrong", "People disagree on what good looks like"],
        ],
      },
      links: [{ label: "What is a custom AI agent?", href: "/en/guides/what-is-a-custom-ai-agent" }],
    },
    {
      h2: "Map the process",
      body: [
        "An agent cannot automate a process nobody has written down. Write it out step by step with the person who does the work, and mark each step as one of three kinds: rule (a script does it), judgment (the model does it), decision (a person does it).",
        "Anthropic's guide separates two structures: in workflows, models and tools are orchestrated through predefined code paths, and in agents the model directs its own process and tool use. Most business processes are the first kind. With a clear map, most of the process becomes a fixed flow and the model only steps in at the judgment steps.",
      ],
      code: {
        lang: "text",
        text: "PROCESS: incoming quote requests\nTrigger: a new form submission\nInputs: form fields, price list (read-only), calendar (read-only)\n\n1. Check required fields are present            [rule]\n2. Classify the request: type, urgency           [judgment]\n3. Draft a reply from the matching template      [judgment]\n4. Check the draft against the banned-claims list [rule]\n5. Approve or edit the draft                     [human]\n6. Send the reply, log it in the CRM             [rule, after approval]\n\nExceptions: missing fields -> ask once; unknown request type -> hand to a person\nDone when: reply sent, CRM row created, approver recorded",
      },
    },
    {
      h2: "Tools and permissions",
      body: [
        "Every tool you give an agent is a permission. For each step on the map, write the narrowest access it needs and grant nothing more.",
        "Anthropic's guide advises crafting the agent's tool interface carefully through thorough tool documentation and testing: a good tool definition includes example usage and edge cases, and the tool is designed so that mistakes are harder to make.",
      ],
      list: [
        "Separate reading from writing: the agent can read the price list and cannot change it.",
        "Keep secrets (API keys, passwords) out of the agent's context. Only the tool itself uses them.",
        "Keep each client's or brand's data apart. In ModdTeam, brand isolation is a base rule of the system.",
        "Keep irreversible tools (send, publish, delete, pay) separate and tie them to approval.",
        "Limit the context the agent may read. In the Web Development Agent each task is routed to a specific skill, and there are context budgets.",
      ],
    },
    {
      h2: "Where human approval goes",
      body: [
        "Approval does not go on every step. It goes in front of the irreversible ones: sending something outside, publishing, moving money, deleting records. Anthropic's guide describes agents pausing for human feedback at checkpoints or when they hit a blocker, and adding stopping conditions to keep control.",
        "In my own systems that gate is part of the architecture. ModdTeam has an approval-gated publish queue: nothing ships without passing a human approval gate. The Web Development Agent has separate approval gates for staging and production.",
        "A good approval screen shows the approver what the decision needs: the input, the output the agent proposes, which rules were checked, and a one-click way to edit or reject.",
      ],
      links: [
        { label: "ModdTeam case study", href: "/en/work/modd-ai" },
        { label: "Web Development Agent case study", href: "/en/work/web-development-agent" },
      ],
    },
    {
      h2: "Evaluate on real cases",
      body: [
        "Test the agent on real past cases from the process, not on examples you made up. Anthropic's documentation advises success criteria that are specific and measurable, evaluations that mirror the real task distribution, and not forgetting edge cases.",
      ],
      steps: [
        "Write the success criteria: not “a good reply” but “right class, right template, no banned claim”.",
        "Collect real cases from the past and strip personal data.",
        "Add edge cases: missing input, irrelevant requests, very long messages, and ambiguous cases people would disagree on too.",
        "Next to each case, write the correct result a person gave at the time.",
        "Run the agent on the whole set and grade it against the criteria. Automate grading where you can.",
        "Read the failures, fix the rule or the tool, and run the whole set again.",
        "Rerun the same set after every change to the instructions, a tool or the model.",
      ],
    },
    {
      h2: "Roll out in stages",
      body: [
        "Because autonomy brings higher costs and the risk of compounding errors, Anthropic's guide recommends extensive testing in sandboxed environments along with appropriate guardrails. In practice that means opening up authority one step at a time:",
      ],
      steps: [
        "Shadow mode: the agent drafts, a person does the work. You compare the two.",
        "Full approval: the agent does the work and every output passes approval.",
        "Approval by exception: low-risk outputs proceed on their own, while irreversible steps and cases the agent is unsure about come to a person.",
        "Expansion: move to a second process with the same routine. At no stage remove approval from irreversible steps.",
      ],
    },
    {
      h2: "Monitoring and learning",
      body: [
        "A live agent cannot be audited without records. For every run, keep the input, the tools used, the output, who approved it and what was rejected.",
        "Every rejection is data: write down the reason and turn it into a rule. In ModdTeam, content memory learns from every production. In the Web Development Agent, the status of everything learned is tracked: it moves from source to notes to a verification prototype before it counts as verified in the knowledge base.",
      ],
      list: [
        "Track how many items are rejected or edited at approval, and why.",
        "Regularly sample items that proceeded without approval and review them by hand.",
        "Record cost and duration per run.",
        "Set an alert that reaches a person on tool errors and unexpected input.",
        "Add each new kind of failure to the test set.",
      ],
    },
    {
      h2: "What not to automate",
      body: ["Some work could be handed to an agent and should not be. Some does not fit at all:"],
      list: [
        "Irreversible steps without human approval: payment, sending, publishing, deleting.",
        "Decisions about people: hiring, dismissal, performance, credit.",
        "Work that needs legal, financial or medical judgment.",
        "Crisis moments and sensitive customer conversations.",
        "Strategy, and what the brand says on risky subjects.",
        "Processes nobody can describe. Fix the process first, then automate it.",
        "Rare tasks: building and maintaining the automation costs more than it saves.",
      ],
      links: [{ label: "Custom AI agent development service", href: "/en/services/ai-specialist" }],
    },
  ],
};

export const expertGuidesB: { tr: Guide[]; en: Guide[] } = {
  tr: [cameraMovesTr, characterTr, architectureTr, campaignTr, automationTr],
  en: [cameraMovesEn, characterEn, architectureEn, campaignEn, automationEn],
};

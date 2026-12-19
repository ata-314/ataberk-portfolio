import type { PromptEntry } from "@/content/hub/types";

// Brand-facing prompts: product, automotive, fashion, logo animation, social
// media and motion design. Model names are product families without version
// numbers; feature-dependent techniques say so in `tips`.

const DAY = "2026-12-18";
const VIDEO_MODELS = ["Veo", "Kling", "Seedance", "Sora", "Runway"];

export const brandPrompts: PromptEntry[] = [
  // ── Product ─────────────────────────────────────────────────────────────
  {
    key: "b-product-cinematic-camera",
    slug: { tr: "urun-reklami-sinematik-kamera", en: "cinematic-camera-product-commercial" },
    title: {
      tr: "Ürün reklamı: karanlıktan açılan sinematik kamera hareketi",
      en: "Product commercial: a cinematic push-in out of darkness",
    },
    seoTitle: { tr: "Ürün reklamı promptu: sinematik kamera", en: "Product commercial prompt: cinematic camera" },
    description: {
      tr: "Ürünü karanlık stüdyoda alçak bir push-in ve açılan ana ışıkla tanıtan, kopyalanmaya hazır yapay zekâ video promptu.",
      en: "A ready-to-paste AI video prompt that reveals a product in a dark studio with a low push-in and a key light that fades up.",
    },
    topics: ["product", "ai-video", "cinematic", "camera", "prompting"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "product",
    kind: "video",
    models: VIDEO_MODELS,
    purpose: {
      tr: "Bir ürün filminin açılış planı için: ürün neredeyse siyah bir kadrajdan, yavaş bir kamera hareketi ve açılan ışıkla ortaya çıkar, plan sabit bir kahraman karede biter.",
      en: "For the opening shot of a product film: the product emerges from a near-black frame through a slow camera move and a light that fades up, and the shot lands on a steady hero frame.",
    },
    prompt:
      "A single [PRODUCT] stands on a low plinth of [SURFACE MATERIAL] in a dark studio, turned three-quarters to camera. The shot opens almost black: only a thin rim light traces the product's edge. The camera starts low and close to the surface and pushes in slowly on a straight line, rising a few centimetres as it travels, on a 50mm lens with shallow depth of field so the plinth edge in the foreground stays soft. As the camera moves, a large soft key light fades up from the upper left and reveals the front face, the material grain and the [KEY DETAIL]. A narrow strip light behind adds a clean highlight along the top edge. The background falls to deep [BRAND COLOUR] with a faint gradient, no visible walls. The product does not move, change shape or gain extra parts; any label stays sharp and unchanged. The move ends on a steady, centred hero frame. No text overlays, no hands, no lens flare, no floating dust.",
    explanation: {
      tr: [
        "Prompt bir yönetmenin plan tarifi sırasıyla ilerliyor: önce ürün ve duruşu, sonra planın nasıl başladığı, ardından kameranın yolu, ışığın değişimi ve en sonda sabit kalması gerekenler. Model ilk cümlelere daha çok ağırlık verdiği için ürün ve zemin en başta.",
        "Hareketi iki şey taşıyor: kamera ve ışık. Kamera alçaktan düz bir hat üzerinde yaklaşırken ana ışık yavaşça açılıyor. Ürünün kendisi kıpırdamadığı için modelin şekli bozma ihtimali düşüyor, ama plan yine de canlı görünüyor.",
        "50mm ve sığ alan derinliği, ön plandaki kaide kenarını yumuşatıp derinlik hissi veriyor. Son cümleler bir kısıt listesi: ürünün şekli, etiketi ve parça sayısı sabit, yazı ve el yok. Bu kısım reklam planlarında en sık bozulan şeyleri hedefliyor.",
      ],
      en: [
        "The prompt follows the order of a director's shot description: the product and its pose, how the shot opens, the camera path, the lighting change, and finally what must stay fixed. Models weigh the first sentences most, so the product and the surface come first.",
        "Two things carry the motion: camera and light. The camera closes in low on a straight line while the key light fades up. Because the product itself never moves, there is less room for the model to deform it, yet the shot still feels alive.",
        "The 50mm lens with shallow depth of field softens the plinth edge in the foreground and gives depth. The closing sentences are a list of constraints: shape, label and part count stay fixed, no text, no hands. They target what breaks most often in product shots.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "Film için 16:9, dikey reklam için 9:16", en: "16:9 for a film, 9:16 for a vertical ad" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "6-8 saniye: ışığın açılmasına yer kalsın", en: "6 to 8 seconds, so the light has room to fade up" } },
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Mümkünse ürünün gerçek fotoğrafını referans veya ilk kare olarak ver", en: "If possible, give a real photo of the product as a reference or first frame" } },
      { label: { tr: "Deneme sayısı", en: "Variations" }, value: { tr: "3-4 üretim al, etiketi en temiz olanı seç", en: "Generate 3 to 4 takes and pick the one with the cleanest label" } },
    ],
    variables: [
      { name: "PRODUCT", hint: { tr: "Ürünün kısa ve somut tarifi: \"mat siyah kablosuz kulaklık kutusu\"", en: "A short, concrete description: \"a matte black wireless earbud case\"" } },
      { name: "SURFACE MATERIAL", hint: { tr: "Kaidenin malzemesi: koyu taş, fırçalanmış çelik, ham beton", en: "The plinth material: dark stone, brushed steel, raw concrete" } },
      { name: "KEY DETAIL", hint: { tr: "Işığın göstermesini istediğin tek ayrıntı: dikiş, düğme, doku", en: "The one detail the light should reveal: stitching, a button, a texture" } },
      { name: "BRAND COLOUR", hint: { tr: "Arka plan tonu, sade bir renk adıyla: \"koyu lacivert\"", en: "The background tone as a plain colour name: \"deep navy\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: ışık açılırken ürünün etiketi veya yazısı eriyip değişir. Çözüm: ürünün gerçek fotoğrafını ilk kare ya da referans olarak ver. Seçtiğin modelin bunu destekleyip desteklemediğini güncel dokümantasyonundan kontrol et.",
        "Kamera hem yaklaşıp hem dönmeye başlarsa \"on a straight line\" ifadesini koru ve \"no orbit, no rotation\" ekle. Tek planda tek hareket en temiz sonucu verir.",
        "Kadraj fazla aydınlık açılıyorsa açılış cümlesini güçlendir: \"the first second is nearly black\". Işık değişimini modelin kendiliğinden yapmasını bekleme, zamanını yaz.",
        "Yazı ve logoyu videoya yazdırmaya çalışma. Son kareyi temiz bırak, tipografiyi kurguda ekle.",
      ],
      en: [
        "The typical failure: as the light comes up, the label or lettering melts and changes. Fix: supply a real photo of the product as the first frame or as a reference. Check the current documentation of your model to confirm it supports that.",
        "If the camera starts to orbit while it pushes in, keep \"on a straight line\" and add \"no orbit, no rotation\". One move per shot gives the cleanest result.",
        "If the frame opens too bright, strengthen the opening: \"the first second is nearly black\". Do not expect the model to time a lighting change on its own; write when it happens.",
        "Do not ask the video model to write text or a logo. Leave the final frame clean and add typography in the edit.",
      ],
    },
    generator: {
      subject: "[PRODUCT] on a low plinth of [SURFACE MATERIAL], turned three-quarters to camera",
      environment: "dark studio, background falling to deep [BRAND COLOUR] with a faint gradient",
      action: "the product stays still while a soft key light fades up and reveals [KEY DETAIL]",
      camera: ["push-in"],
      lens: "50mm",
      lighting: ["studio", "cinematic"],
      mood: "luxurious",
      style: "commercial",
      format: "16:9",
      duration: 8,
      motion: 2,
      cameraSpeed: "slow",
      realism: 5,
      objectConsistency: true,
      startFrame: "almost black, only a thin rim light on the product's edge",
      endFrame: "steady, centred hero frame of the fully lit product",
      negative: "text overlays, hands, lens flare, floating dust, product changing shape, extra parts",
    },
    featured: 4,
  },
  {
    key: "b-product-turntable-macro",
    slug: { tr: "urun-doner-tabla-makro-detay", en: "product-turntable-macro-detail" },
    title: {
      tr: "Döner tablada makro ürün detayı: kontrollü yansımalar",
      en: "Macro product detail on a turntable with controlled reflections",
    },
    seoTitle: { tr: "Makro ürün çekimi promptu: döner tabla", en: "Macro product shot prompt: turntable detail" },
    description: {
      tr: "Sabit kamera, dönen tabla ve siyah-beyaz kartlarla şekillenen yansımalar: parlak ürünlerin detay planı için yapay zekâ video promptu.",
      en: "Locked camera, rotating turntable and reflections shaped with black and white cards: an AI video prompt for detail shots of glossy products.",
    },
    topics: ["product", "ai-video", "photography", "prompting"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "product",
    kind: "video",
    models: VIDEO_MODELS,
    purpose: {
      tr: "Saat, takı, şişe, elektronik gibi parlak ya da dokulu ürünlerde tek bir detayı yakından göstermek için. Kamera durur, ürün döner, ışık yüzeyde gezer.",
      en: "For showing one detail of a glossy or textured product up close: watches, jewellery, bottles, electronics. The camera holds, the product turns, and light travels over the surface.",
    },
    prompt: `SUBJECT: [PRODUCT] made of [MATERIAL], on a matte black turntable that rotates slowly and evenly, about a quarter turn over the whole shot.
CAMERA: locked off on a tripod, macro lens, framed tight on [DETAIL AREA] so the detail fills two thirds of the frame. Depth of field is thin: the focal plane sits on the nearest edge and surfaces roll through focus as the product turns. No camera movement at all.
LIGHT: one long softbox overhead as a broad, soft key. A white card on the right fills the shadows. A black card on the left cuts a dark, straight-edged reflection into glossy surfaces so their shape reads. Highlights travel across the surface as it turns and never blow out.
SURFACE: show real texture: fine machining lines, grain, stitching, tiny bevels. Clean, no fingerprints, no dust.
KEEP CONSTANT: rotation speed, the product's proportions, engraved or printed markings.
AVOID: the reflection of a camera or a room, rainbow glare, warped text, speed changes.`,
    explanation: {
      tr: [
        "Bu prompt düz yazı yerine etiketli bloklardan oluşuyor: konu, kamera, ışık, yüzey, sabit kalacaklar, kaçınılacaklar. Makro planda her blok tek bir işi çözdüğü için, bir sonuç bozuk çıktığında hangi satırı değiştireceğini hemen görürsün.",
        "Işık bölümü gerçek bir ürün fotoğrafçısının masası gibi kurulu. Üstteki uzun softbox ana ışık, beyaz kart gölgeyi dolduruyor, siyah kart ise parlak yüzeye koyu ve düz kenarlı bir yansıma çiziyor. Parlak bir yüzeyin biçimi, üzerine düşen aydınlık ve karanlık yansımaların sınırından okunur.",
        "Hareket yalnızca tabladan geliyor ve çeyrek turla sınırlı. Kısa bir dönüş, modelin ürünün görünmeyen arka yüzünü uydurmasını gerektirmez, yani tutarlılık korunur.",
      ],
      en: [
        "Instead of prose, this prompt uses labelled blocks: subject, camera, light, surface, constants, avoid. In a macro shot each block solves one problem, so when a result goes wrong you can see which line to change.",
        "The light block is laid out like a product photographer's table. The long overhead softbox is the key, the white card fills the shadow, and the black card draws a dark, straight-edged reflection into the glossy surface. The form of a glossy object reads from the border between its bright and dark reflections.",
        "All motion comes from the turntable, and it is limited to a quarter turn. A short rotation does not force the model to invent the unseen back of the product, which protects consistency.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "16:9 veya 1:1", en: "16:9 or 1:1" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "5-6 saniye yeterli, kurguda yavaşlatabilirsin", en: "5 to 6 seconds is enough; you can slow it down in the edit" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "Düşük: ayar varsa en alt kademeler", en: "Low: the bottom of the range if the model has the setting" } },
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Ürünün yakın plan fotoğrafını ilk kare olarak vermek en güvenli yol", en: "A close-up photo of the product as the first frame is the safest route" } },
    ],
    variables: [
      { name: "PRODUCT", hint: { tr: "Ürünün tarifi: \"çelik kasalı mekanik kol saati\"", en: "The product: \"a mechanical wristwatch with a steel case\"" } },
      { name: "MATERIAL", hint: { tr: "Baskın malzeme: cilalı çelik, buzlu cam, tabaklanmış deri", en: "The dominant material: polished steel, frosted glass, tanned leather" } },
      { name: "DETAIL AREA", hint: { tr: "Kadrajı dolduracak bölge: kurma kolu, kapak dişleri, dikiş hattı", en: "The area that fills the frame: the crown, the cap threads, a stitch line" } },
    ],
    tips: {
      tr: [
        "Tipik hata: model \"turntable\" kelimesini görünce ürünü hızla ve tam tur döndürür. Çözüm: \"about a quarter turn over the whole shot\" ifadesini koru ve hareket ayarını düşür.",
        "Üründe yazı ya da kadran varsa metinden üretmek yerine gerçek fotoğrafla başla. Küçük harfler makroda en çabuk bozulan şeydir.",
        "Mat bir üründe siyah kart satırını sil: koyu yansıma yalnızca parlak yüzeylerde işe yarar, matta sadece kadrajı karartır.",
        "Odak sürekli dolaşıyorsa \"the focal plane does not move\" cümlesini ekle. Netlik ürünün dönüşüyle değişmeli, kameranın odak ayarıyla değil.",
      ],
      en: [
        "The typical failure: on seeing \"turntable\" the model spins the product fast and all the way round. Fix: keep \"about a quarter turn over the whole shot\" and lower the motion setting.",
        "If the product carries lettering or a dial, start from a real photo instead of text only. Small type is the first thing to break in macro.",
        "For a matte product, delete the black card line: a dark reflection only helps on glossy surfaces, on matte it just darkens the frame.",
        "If focus keeps hunting, add \"the focal plane does not move\". Sharpness should change because the product turns, not because the lens refocuses.",
      ],
    },
    generator: {
      subject: "[PRODUCT] made of [MATERIAL] on a matte black turntable, framed tight on [DETAIL AREA]",
      environment: "product studio, overhead softbox, white fill card on the right, black card on the left",
      action: "the turntable rotates slowly and evenly, about a quarter turn; highlights travel across the surface",
      camera: ["static"],
      lens: "macro",
      lighting: ["studio", "soft-shadows"],
      style: "commercial",
      format: "16:9",
      duration: 6,
      motion: 1,
      cameraSpeed: "slow",
      realism: 5,
      objectConsistency: true,
      negative: "camera or room reflections, rainbow glare, warped text, speed changes, fingerprints, dust",
    },
  },
  {
    key: "b-product-liquid-splash",
    slug: { tr: "urun-sivi-sicrama-agir-cekim", en: "product-liquid-splash-slow-motion" },
    title: {
      tr: "Ağır çekim sıvı sıçraması içinde ürün planı",
      en: "Product shot inside a slow-motion liquid splash",
    },
    seoTitle: { tr: "Sıvı sıçrama promptu: ağır çekim ürün", en: "Liquid splash prompt: slow-motion product" },
    description: {
      tr: "İki yandan gelen sıvı ürünün arkasında çarpışır, ürün yerinden oynamaz: içecek ve kozmetik için ağır çekim yapay zekâ video promptu.",
      en: "Liquid arcs collide behind a product that never moves: a slow-motion AI video prompt for drinks and cosmetics.",
    },
    topics: ["product", "ai-video", "cinematic", "marketing"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "product",
    kind: "video",
    models: VIDEO_MODELS,
    purpose: {
      tr: "İçecek, parfüm, bakım ürünü gibi sıvıyla anlatılan ürünlerde enerjisi yüksek tek bir plan için. Hareketin tamamı sıvıda, ürün sabit.",
      en: "For one high-energy shot of a product that is told through liquid: drinks, fragrance, skincare. All the motion is in the liquid; the product is fixed.",
    },
    prompt:
      "Extreme slow motion. A sealed [PRODUCT] stands upright in the centre of frame on a wet sheet of black acrylic. Two arcs of [LIQUID] enter from left and right at the same moment, collide behind the product and rise into a crown around it; droplets hang, stretch and break apart. The liquid wraps around the product but never covers the front label. Camera: static, at the product's eye level, 85mm lens with slight compression, focus deep enough that the product and the nearest droplets are both sharp. Lighting: a strong backlight through a diffusion panel makes the liquid glow from within and shows its true [LIQUID COLOUR]; two narrow strip lights, left and right, define the product's edges; black background. The liquid has real weight and surface tension: thick ribbons, round droplets, no mist cloud. The product stays perfectly still, upright and undeformed. Avoid liquid passing through the product, extra bottles, foam, floating ice and any text.",
    explanation: {
      tr: [
        "Sıvı planlarında modelin en çok zorlandığı şey, sıvı ile katı cismin birbirine karışması. Prompt bu yüzden rolleri kesin ayırıyor: sıvı hareket eder, ürün etmez. Sıvının ürünün arkasında çarpışması da bilinçli: çarpışma noktası ürünün önünde olursa etiket kapanır ve model ürünü yeniden çizmek zorunda kalır.",
        "Işık kurulumu içecek reklamlarının klasik düzeni. Sıvıyı parlatan şey arkadan gelen, difüzyondan geçmiş ışıktır; önden aydınlatılan sıvı donuk ve gri görünür. İki dar şerit ışık ise ürünün kenarlarını siyah zeminden ayırır.",
        "\"Real weight and surface tension\" cümlesi fizik tarifidir: kalın şeritler, yuvarlak damlalar, sis yok. Böyle somut tarifler, modelin sıvıyı duman gibi dağıtmasını engeller.",
      ],
      en: [
        "What models struggle with most in liquid shots is liquid and solid blending into each other. So the prompt separates the roles strictly: the liquid moves, the product does not. Having the arcs collide behind the product is deliberate too: if they met in front, the label would be covered and the model would have to redraw the product.",
        "The lighting is the classic drinks commercial setup. What makes liquid glow is diffused light from behind; liquid lit from the front looks dull and grey. The two narrow strip lights separate the product's edges from the black background.",
        "The line about weight and surface tension is a physics description: thick ribbons, round droplets, no mist. Concrete wording like this keeps the model from dispersing the liquid like smoke.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "Dikey ürünler için 9:16 veya 4:5", en: "9:16 or 4:5 for upright products" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "5 saniye civarı: kısa süre ağır çekim hissini korur", en: "Around 5 seconds: a short clip keeps the slow-motion feel" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "Yüksek, ama kamera hareketi kapalı", en: "High, but with camera movement off" } },
      { label: { tr: "Kurgu", en: "Edit" }, value: { tr: "Daha da yavaş istersen kurguda kare enterpolasyonuyla yavaşlat", en: "For an even slower result, retime in the edit with frame interpolation" } },
    ],
    variables: [
      { name: "PRODUCT", hint: { tr: "Kapalı ambalajıyla ürün: \"buzlu cam şişede soğuk demleme kahve\"", en: "The product in its sealed pack: \"cold brew coffee in a frosted glass bottle\"" } },
      { name: "LIQUID", hint: { tr: "Sıçrayan sıvı: su, süt, portakal suyu, yağ", en: "The splashing liquid: water, milk, orange juice, oil" } },
      { name: "LIQUID COLOUR", hint: { tr: "Sıvının arkadan ışıkla görünecek rengi: \"sıcak kehribar\"", en: "The colour the backlight should show: \"warm amber\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: sıçrama anında ürün eğilir, erir ya da ikinci bir şişe belirir. Çözüm: ürünü sıçramasız, gerçek bir fotoğrafla ilk kare olarak ver ve \"the product stays perfectly still\" cümlesini promptun başına da taşı.",
        "Süt, krem gibi opak sıvılarda arka ışık işe yaramaz: \"backlight\" kısmını \"large soft side light\" ile değiştir, yoksa sıvı düz beyaz bir leke olur.",
        "Etiketin okunaklı kalması şartsa ürünü ve sıçramayı ayrı üretip kurguda üst üste bindirmek daha güvenilir bir yoldur.",
        "Ağır çekim ifadesine rağmen hareket hızlıysa süreyi kısalt. Model o zaman olayın tamamını değil, tek bir anını gösterir.",
      ],
      en: [
        "The typical failure: at the moment of the splash the product tilts, melts or a second bottle appears. Fix: give a real, splash-free photo of the product as the first frame and move \"the product stays perfectly still\" to the top of the prompt as well.",
        "With opaque liquids such as milk or cream the backlight does not work: replace it with \"large soft side light\", otherwise the liquid becomes a flat white patch.",
        "If the label must stay legible, generating the product and the splash separately and compositing them in the edit is the more reliable route.",
        "If the motion is still fast despite the slow-motion wording, shorten the duration. The model then shows a single instant of the event instead of the whole event.",
      ],
    },
    generator: {
      subject: "a sealed [PRODUCT] standing upright on a wet sheet of black acrylic",
      environment: "black studio background, backlight through a diffusion panel, two narrow strip lights",
      action: "extreme slow motion: two arcs of [LIQUID] collide behind the product and rise into a crown, the product stays perfectly still",
      camera: ["static"],
      lens: "85mm",
      lighting: ["studio", "cinematic"],
      mood: "energetic",
      style: "commercial",
      format: "9:16",
      duration: 5,
      motion: 5,
      cameraSpeed: "slow",
      realism: 5,
      objectConsistency: true,
      negative: "liquid passing through the product, extra bottles, foam, floating ice, mist cloud, text, covered label",
    },
  },

  // ── Automotive ──────────────────────────────────────────────────────────
  {
    key: "b-auto-rolling-shot-dusk",
    slug: { tr: "otomobil-rolling-shot-alacakaranlik", en: "car-rolling-shot-at-dusk" },
    title: {
      tr: "Alacakaranlıkta otomobil rolling shot: takip kamerası ve hareket bulanıklığı",
      en: "Car rolling shot at dusk with a tracking camera and motion blur",
    },
    seoTitle: { tr: "Otomobil rolling shot promptu: alacakaranlık", en: "Car rolling shot prompt: dusk tracking" },
    description: {
      tr: "Araç net, yol ve arka plan akıyor: alacakaranlıkta araçtan araca takip planı için yapay zekâ video promptu.",
      en: "The car stays sharp while road and background streak past: an AI video prompt for a car-to-car tracking shot at dusk.",
    },
    topics: ["automotive", "ai-video", "cinematic", "camera"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "automotive",
    kind: "video",
    models: VIDEO_MODELS,
    purpose: {
      tr: "Otomobil filmlerinin en tanıdık planı için: kamera araçla aynı hızda yan yana gider, araç kadrajda kilitli kalır, hız hissi arka planın akmasından gelir.",
      en: "For the most familiar shot in car films: the camera travels alongside at the same speed, the car stays locked in frame, and the sense of speed comes from the streaking background.",
    },
    prompt:
      "A [CAR DESCRIPTION] in [PAINT COLOUR] drives at steady speed along [ROAD SETTING] at dusk, headlights and tail lights on. Car-to-car tracking shot: the camera travels alongside at the same speed, low, at wheel-hub height, framing the car in three-quarter front view on a 35mm lens. The car stays sharp and locked in the same position in frame, while the road surface, the barrier and the background streak into horizontal motion blur. The wheels spin with visible rotation blur, the tyres stay in contact with the asphalt and the suspension makes small, natural movements. Light: the last warm glow on the horizon behind the car, cool blue ambient sky above, and the sky reflected as one long clean highlight along the shoulder line and bonnet. Street lamps pass as soft streaks in the paint. The body shape, the wheel design and the number of doors do not change during the shot. No badges, no number plate text, no other vehicles, no visible driver behind the dark glass, no camera shake.",
    explanation: {
      tr: [
        "Rolling shot'ı tarif eden asıl cümle şu: araç net ve kadrajda aynı yerde, çevre yatay bulanıklıkla akıyor. Sadece \"motion blur\" yazarsan model çoğu zaman aracı da bulanıklaştırır. Neyin net, neyin bulanık olacağını ayrı ayrı yazmak bu yüzden şart.",
        "Tekerlekler ayrı bir cümle aldı çünkü yapay zekâ otomobil planlarının en belirgin hatası dönmeyen ya da yere değmeyen tekerlektir. \"Rotation blur\", \"contact with the asphalt\" ve süspansiyonun küçük hareketleri aracı yola oturtur.",
        "Işık kısmı alacakaranlığı iki renge bölüyor: ufukta sıcak son ışık, üstte soğuk mavi gök. Otomobil boyası bir aynadır, yani gökyüzünü tarif etmek aslında gövdedeki yansımayı tarif etmektir. Marka, model ve plaka yazısı bilerek dışarıda: araç genel bir tarifle anlatılıyor.",
      ],
      en: [
        "The sentence that defines a rolling shot is this: the car is sharp and fixed in frame while the surroundings streak horizontally. If you only write \"motion blur\", the model often blurs the car as well. That is why what stays sharp and what blurs are stated separately.",
        "The wheels get their own sentence because the most visible fault in AI car shots is wheels that do not turn or do not touch the ground. Rotation blur, contact with the asphalt and small suspension movements seat the car on the road.",
        "The lighting splits dusk into two colours: a warm last glow on the horizon, a cool blue sky above. Car paint is a mirror, so describing the sky is really describing the reflection on the body. Make, model and plate text are left out on purpose: the car is described generically.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "16:9, sinema hissi için 21:9", en: "16:9, or 21:9 for a cinema feel" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "5-8 saniye", en: "5 to 8 seconds" } },
      { label: { tr: "Kare hızı", en: "Frame rate" }, value: { tr: "Seçilebiliyorsa 24 fps: hareket bulanıklığı daha doğal durur", en: "24 fps where selectable: motion blur looks more natural" } },
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Kendi aracınsa üç çeyrek ön fotoğrafını referans olarak ver", en: "If it is your own car, give a three-quarter front photo as a reference" } },
    ],
    variables: [
      { name: "CAR DESCRIPTION", hint: { tr: "Marka adı olmadan gövde tipi: \"kompakt elektrikli SUV\", \"iki kapılı spor coupe\"", en: "Body type without a make: \"a compact electric SUV\", \"a two-door sports coupe\"" } },
      { name: "PAINT COLOUR", hint: { tr: "Boya ve bitiş: \"metalik koyu yeşil\", \"mat gri\"", en: "Paint and finish: \"metallic dark green\", \"matte grey\"" } },
      { name: "ROAD SETTING", hint: { tr: "Yol ve çevresi: \"boş bir sahil yolu\", \"şehir içi köprü\"", en: "The road and its setting: \"an empty coastal road\", \"a city bridge\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: tekerlekler dönmez ya da araç yolun üstünde kayar gibi görünür. Çözüm: tekerlek cümlesini promptun başına yaklaştır ve hızı somutlaştır: \"at about 80 km/h\".",
        "Kamera aracı geçiyor ya da geride kalıyorsa \"the camera matches the car's speed exactly, the car does not drift in frame\" ekle.",
        "Mat boyada uzun gök yansıması oluşmaz. Mat bir araç için yansıma cümlesini \"soft gradient of sky light across the panels\" ile değiştir.",
        "Belirli bir aracı göstermen gerekiyorsa metinle tarif etmeye çalışma: aracın fotoğrafını referans görsel olarak kullan ve modelin referans görsel desteğini güncel dokümantasyonundan doğrula.",
      ],
      en: [
        "The typical failure: the wheels do not turn, or the car seems to slide over the road. Fix: move the wheel sentence closer to the top and make the speed concrete: \"at about 80 km/h\".",
        "If the camera overtakes the car or falls behind, add \"the camera matches the car's speed exactly, the car does not drift in frame\".",
        "Matte paint does not carry a long sky reflection. For a matte car, replace the reflection sentence with \"soft gradient of sky light across the panels\".",
        "If you need to show a specific car, do not try to describe it in words: use a photo of it as a reference image and confirm in the model's current documentation that reference images are supported.",
      ],
    },
    generator: {
      subject: "a [CAR DESCRIPTION] in [PAINT COLOUR], headlights and tail lights on",
      environment: "[ROAD SETTING], warm glow on the horizon, cool blue sky above",
      action: "drives at steady speed; the car stays sharp and locked in frame while road and background streak into horizontal motion blur; wheels spin with rotation blur",
      timeOfDay: "dusk",
      camera: ["tracking"],
      lens: "35mm",
      lighting: ["blue-hour", "cinematic"],
      mood: "dramatic",
      style: "cinematic-film",
      format: "16:9",
      duration: 8,
      fps: "24",
      motion: 4,
      cameraSpeed: "fast",
      realism: 5,
      objectConsistency: true,
      negative: "badges, number plate text, other vehicles, visible driver, camera shake, wheels not turning, car floating above the road",
    },
    featured: 5,
  },
  {
    key: "b-auto-studio-light-strip",
    slug: { tr: "otomobil-studyo-isik-seridi-reveal", en: "car-studio-light-strip-reveal" },
    title: {
      tr: "Stüdyoda otomobil tanıtımı: gövde üzerinde gezen ışık şeridi",
      en: "Car studio reveal under a moving light strip",
    },
    seoTitle: { tr: "Otomobil stüdyo reveal promptu: ışık şeridi", en: "Car studio reveal prompt: moving light strip" },
    description: {
      tr: "Kamera sabit, hareket eden tek şey ışık: siyah stüdyoda aracın siluetini çizen ışık şeridi için saniye saniye yazılmış video promptu.",
      en: "The camera is locked and only the light moves: a beat-by-beat video prompt for a light strip that draws a car's silhouette in a black studio.",
    },
    topics: ["automotive", "ai-video", "cinematic", "branding"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "automotive",
    kind: "video",
    models: VIDEO_MODELS,
    purpose: {
      tr: "Bir aracı ilk kez gösteren teaser planı için. Araç da kamera da durur; tavandaki ışık şeridi gövde boyunca kayar ve hatları tek tek ortaya çıkarır.",
      en: "For a teaser shot that shows a car for the first time. Car and camera are still; an overhead light strip glides along the body and brings out its lines one by one.",
    },
    prompt: `A [CAR DESCRIPTION] in [PAINT COLOUR] stands still in a black studio with a glossy dark floor. The camera does not move: locked-off side profile, 85mm lens, the whole car in frame with room around it.
0-2s: darkness. Only the faintest outline of the roof.
2-6s: a long, narrow overhead light strip switches on above the bonnet and glides slowly towards the rear. Its reflection moves as one unbroken line across the bonnet, windscreen, roof and boot, drawing the silhouette and every crease in the bodywork.
6-8s: the strip stops above the centre of the car, a low fill rises just enough to show the wheels and the lower body, and the floor carries a soft mirror image.
The light is the only thing that moves. The paint is deep and flawless with clear-coat reflections; the glass is dark. The car's proportions, wheels and lines stay identical from the first frame to the last. No badges or lettering, no people, no smoke, no lens flares, no camera drift.`,
    explanation: {
      tr: [
        "Prompt saniye aralıklarına bölünmüş üç vuruştan oluşuyor: karanlık, kayan ışık, duruş. Işık hareketinin belli bir sırası olduğu için düz bir paragraf yerine zaman çizelgesi kullandım; olayların sırası modele böyle daha açık aktarılıyor.",
        "Plandaki tek hareket ışıkta. Kamera ve araç sabit olunca gövdenin şekli değişmiyor, modelin tek işi yansımayı yürütmek. \"One unbroken line\" ifadesi önemli: gerçek stüdyoda uzun bir ışık şeridi boyada kesintisiz tek bir çizgi olarak görünür ve aracın formunu o çizgi anlatır.",
        "85mm yandan profil, perspektif bozulmasını azaltır ve aracın oranlarını olduğu gibi gösterir. Son vuruştaki hafif dolgu ışığı, tekerleklerin ve alt gövdenin tamamen siyaha gömülmesini önler.",
      ],
      en: [
        "The prompt is three beats split by seconds: darkness, the gliding light, the hold. Because the light follows a fixed order, I used a timeline instead of a plain paragraph; it states the sequence of events more clearly to the model.",
        "The only motion in the shot is the light. With camera and car fixed, the body shape cannot shift and the model has one job: moving the reflection. \"One unbroken line\" matters: in a real studio a long light strip shows in the paint as a single continuous line, and that line describes the car's form.",
        "The 85mm side profile reduces perspective distortion and shows the car's true proportions. The low fill in the last beat keeps the wheels and lower body from sinking into pure black.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "16:9 veya 21:9: yan profil geniş kadraj ister", en: "16:9 or 21:9: a side profile wants a wide frame" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "8 saniye. Daha kısa üretiyorsan saniye aralıklarını orantılı küçült", en: "8 seconds. For a shorter clip, scale the second ranges down in proportion" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "Düşük", en: "Low" } },
      { label: { tr: "Ses", en: "Sound" }, value: { tr: "Model ses üretiyorsa: alçak bir uğultu ve ışık açılırken tek bir elektrik tıkırtısı", en: "If the model generates audio: a low hum and one electrical click as the light switches on" } },
    ],
    variables: [
      { name: "CAR DESCRIPTION", hint: { tr: "Marka adı olmadan gövde tipi: \"alçak, dört kapılı elektrikli sedan\"", en: "Body type without a make: \"a low, four-door electric saloon\"" } },
      { name: "PAINT COLOUR", hint: { tr: "Parlak bir boya seç: \"parlak siyah\", \"metalik gümüş\"", en: "Choose a glossy paint: \"gloss black\", \"metallic silver\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: model ışığı hareket ettirmek yerine kamerayı aracın etrafında döndürür. Çözüm: \"The camera does not move\" cümlesini ilk satırda tut ve kamera hareketi ayarı varsa sabit seç.",
        "Saniye aralıkları her modelde birebir tutmaz. Sıra doğru ama zamanlama kaymışsa aralıkları silip \"first\", \"then\", \"finally\" ile yaz.",
        "Açık renkli ve mat boyalarda ışık çizgisi zayıf kalır. Bu plan koyu ve parlak boyada en iyi sonucu verir.",
        "Ses satırı yalnızca ses üreten modellerde işe yarar. Seçtiğin modelin ses desteğini güncel dokümantasyonundan kontrol et, yoksa sesi kurguda ekle.",
      ],
      en: [
        "The typical failure: instead of moving the light, the model orbits the camera around the car. Fix: keep \"The camera does not move\" in the first line and choose a static camera if the model has a camera setting.",
        "Second ranges do not hold exactly in every model. If the order is right but the timing drifts, drop the ranges and write \"first\", \"then\", \"finally\".",
        "On light or matte paint the light line stays weak. This shot works best on dark, glossy paint.",
        "The sound line only helps with models that generate audio. Check the current documentation of your model for audio support; otherwise add sound in the edit.",
      ],
    },
    generator: {
      subject: "a [CAR DESCRIPTION] in [PAINT COLOUR], side profile, standing still",
      environment: "black studio with a glossy dark floor",
      action: "a long overhead light strip glides from bonnet to rear, its reflection drawing the silhouette as one unbroken line",
      camera: ["static"],
      lens: "85mm",
      lighting: ["studio", "cinematic"],
      mood: "mysterious",
      style: "commercial",
      format: "21:9",
      duration: 8,
      motion: 2,
      cameraSpeed: "slow",
      realism: 5,
      objectConsistency: true,
      sound: "low room hum, one electrical click as the light strip switches on",
      startFrame: "darkness, only the faintest outline of the roof",
      endFrame: "light strip resting above the centre of the car, low fill showing wheels and lower body, soft mirror image on the floor",
      multiScene: true,
      scenes: [
        "0-2s: darkness, faint outline of the roof",
        "2-6s: overhead light strip switches on above the bonnet and glides slowly to the rear",
        "6-8s: strip stops above the centre, low fill rises, floor reflection appears",
      ],
      negative: "badges, lettering, people, smoke, lens flares, camera drift, orbiting camera",
    },
  },

  // ── Fashion ─────────────────────────────────────────────────────────────
  {
    key: "b-fashion-editorial-walk",
    slug: { tr: "moda-editoryal-yuruyus-kumas-hareketi", en: "fashion-editorial-walk-fabric-motion" },
    title: {
      tr: "Moda editoryal yürüyüşü: kumaş hareketi ve yavaş dolly",
      en: "Fashion editorial walk with fabric motion and a slow dolly",
    },
    seoTitle: { tr: "Moda video promptu: editoryal yürüyüş", en: "Fashion video prompt: editorial walk" },
    description: {
      tr: "Model kameraya yürür, kamera aynı hızda geri çekilir, kumaş her adımda gecikmeli salınır: moda filmi için yapay zekâ video promptu.",
      en: "The model walks to camera, the dolly retreats at the same pace and the fabric swings a beat behind each step: an AI video prompt for fashion film.",
    },
    topics: ["fashion", "ai-video", "cinematic", "camera"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "fashion",
    kind: "video",
    models: VIDEO_MODELS,
    purpose: {
      tr: "Bir parçanın nasıl döküldüğünü ve hareket ettiğini göstermek için. Planın konusu model değil, kumaş.",
      en: "For showing how a garment falls and moves. The subject of the shot is the fabric, not the model.",
    },
    prompt:
      "A model walks towards the camera through [LOCATION], wearing [GARMENT] in [FABRIC AND COLOUR]. The stride is unhurried and confident, eyes just past the lens. The fabric is the subject: it swings a beat behind each step, catches air at the hem, and its folds return to rest between strides. The camera is on a dolly, retreating slowly in front of the model at walking pace so the framing holds from the knee up, on an 85mm lens with the background compressed and soft. Light: low sun from behind left as a warm rim on hair and shoulder, a large soft bounce from the front keeping skin natural and textured, no flat beauty lighting. The set is muted so the garment's colour carries the frame. A light wind blows from [WIND DIRECTION]. The garment's cut, length, colour and details stay the same through the shot; face and hands remain natural and consistent. Avoid a floating slow-motion feel, hair covering the face, extra people, changes of outfit, logos and text.",
    explanation: {
      tr: [
        "Kumaş hareketini üç somut fiille tarif ettim: adımın bir vuruş gerisinden salınır, etekte hava yakalar, adımlar arasında durulur. \"Flowing fabric\" gibi genel bir ifade modele kumaşı sürekli uçuşturma izni verir; gecikme ve durulma ise ağırlığı olan gerçek bir kumaşı anlatır.",
        "Kamera modelin önünde, onunla aynı hızda geri çekiliyor. Bu sayede kadraj dizden yukarı sabit kalıyor ve parça plan boyunca aynı ölçekte görünüyor. 85mm arka planı sıkıştırıp yumuşatıyor, dikkat kıyafette kalıyor.",
        "Işık arkadan gelen alçak güneş ve önden büyük, yumuşak bir yansıtıcı. Arka ışık kumaşın kenarını ve saydamlığını gösterir, ön dolgu ise teni düzleştirmeden aydınlatır. Kıyafetin kesimi ve rengi için ayrı bir sabitlik cümlesi var, çünkü yürüyüş planlarında parça kareler arasında değişmeye yatkın.",
      ],
      en: [
        "Fabric motion is described with three concrete verbs: it swings a beat behind the step, catches air at the hem, settles between strides. A general phrase such as \"flowing fabric\" gives the model licence to keep the cloth flying; delay and settling describe a real fabric with weight.",
        "The camera retreats in front of the model at the same pace. The framing therefore holds from the knee up and the garment stays at the same scale throughout. The 85mm lens compresses and softens the background so attention stays on the clothes.",
        "The light is low sun from behind and a large soft bounce from the front. The backlight shows the fabric's edge and translucency; the front fill lights the skin without flattening it. Cut and colour get their own consistency sentence because garments tend to change between frames in walking shots.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "Sosyal medya için 9:16 veya 4:5, film için 16:9", en: "9:16 or 4:5 for social, 16:9 for film" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "5-8 saniye: dört ile altı adım", en: "5 to 8 seconds: four to six steps" } },
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Parçanın gerçek fotoğrafını referans olarak vermek kesimi korur", en: "A real photo of the garment as a reference protects the cut" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "Orta", en: "Medium" } },
    ],
    variables: [
      { name: "LOCATION", hint: { tr: "Sade bir mekân: \"boş bir beton avlu\", \"kumul yolu\"", en: "A plain location: \"an empty concrete courtyard\", \"a path through dunes\"" } },
      { name: "GARMENT", hint: { tr: "Parça ve kesimi: \"bilek boyu, bol kesim trençkot\"", en: "The piece and its cut: \"an ankle-length, loose trench coat\"" } },
      { name: "FABRIC AND COLOUR", hint: { tr: "Kumaş ve renk: \"ağır kum rengi keten\", \"ince siyah ipek\"", en: "Fabric and colour: \"heavy sand linen\", \"thin black silk\"" } },
      { name: "WIND DIRECTION", hint: { tr: "Rüzgârın yönü: \"kadrajın solundan\", \"arkadan\"", en: "Where the wind comes from: \"frame left\", \"behind\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: kıyafet adımlar arasında boy ya da desen değiştirir. Çözüm: parçanın fotoğrafını referans görsel olarak ver ve modelin referans desteğini güncel dokümantasyonundan doğrula. Metinle üretimde deseni sade tut.",
        "Kumaşın ağırlığını yaz. \"Heavy wool\" ile \"thin silk\" tamamen farklı hareket eder; ağırlık belirtilmezse model her kumaşı şifon gibi uçurur.",
        "Yürüyüş kayar gibi görünüyorsa \"each foot plants firmly, natural weight shift at the hips\" ekle ve kadrajı dizden yukarı tut: ayaklar kadrajda değilse hata da görünmez.",
        "Yüz planlar arasında aynı kalmalıysa aynı karakter referansını her üretimde kullan. Metinle tarif edilen yüzler üretimden üretime değişir.",
      ],
      en: [
        "The typical failure: the garment changes length or pattern between steps. Fix: supply a photo of the piece as a reference image and confirm in the model's current documentation that references are supported. For text-only generation, keep the pattern plain.",
        "State the fabric's weight. \"Heavy wool\" and \"thin silk\" move in entirely different ways; without a weight the model flies every fabric like chiffon.",
        "If the walk looks like gliding, add \"each foot plants firmly, natural weight shift at the hips\" and keep the frame from the knee up: feet that are out of frame cannot show the fault.",
        "If the face must match across shots, use the same character reference for every generation. Faces described in text change from one generation to the next.",
      ],
    },
    generator: {
      subject: "a model wearing [GARMENT] in [FABRIC AND COLOUR]",
      environment: "[LOCATION], muted set tones, light wind from [WIND DIRECTION]",
      action: "walks towards the camera with an unhurried stride; the fabric swings a beat behind each step and settles between strides",
      timeOfDay: "sunset",
      weather: "wind",
      camera: ["dolly-out"],
      lens: "85mm",
      lighting: ["golden-hour", "soft-shadows"],
      mood: "calm",
      style: "fashion-editorial",
      format: "9:16",
      duration: 8,
      motion: 3,
      cameraSpeed: "slow",
      realism: 5,
      characterConsistency: true,
      objectConsistency: true,
      negative: "floating slow-motion feel, hair covering the face, extra people, outfit changes, logos, text",
    },
  },
  {
    key: "b-fashion-lookbook-parallax",
    slug: { tr: "lookbook-fotograftan-videoya-paralaks", en: "lookbook-still-to-motion-parallax" },
    title: {
      tr: "Lookbook fotoğrafını hareketlendirme: hafif paralaks ve nefes",
      en: "Lookbook still to motion: subtle parallax and breath",
    },
    seoTitle: { tr: "Lookbook video promptu: fotoğraftan videoya", en: "Lookbook video prompt: still to motion" },
    description: {
      tr: "Elindeki lookbook fotoğrafını kıyafeti değiştirmeden canlandıran, görselden videoya promptu: küçük hareket, hafif paralaks, aynı ışık.",
      en: "An image-to-video prompt that brings a lookbook photo to life without changing the outfit: small motion, slight parallax, the same light.",
    },
    topics: ["fashion", "ai-video", "photography", "social-media"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "fashion",
    kind: "video",
    models: ["Kling", "Runway", "Veo", "Seedance"],
    purpose: {
      tr: "Çekimi bitmiş bir lookbook ya da kampanya fotoğrafını, web sitesi ve sosyal medya için birkaç saniyelik hareketli bir görsele çevirmek için. Yeni bir sahne üretmez, mevcut kareyi korur.",
      en: "For turning a finished lookbook or campaign photograph into a few seconds of motion for a website or social feed. It does not generate a new scene; it preserves the existing frame.",
    },
    prompt:
      "Use the attached lookbook photograph as the first frame and keep it recognisable for the whole clip. Bring the still to life with small, believable motion only: the model breathes, shifts weight slightly and turns the head a few degrees towards [GAZE DIRECTION]; [MOVING ELEMENT] moves gently as if in a light breeze. The camera makes a very slow sideways drift of a few centimetres with a slight push-in, creating parallax between the model and the background, as if a stills camera were mounted on a slider. Keep the original framing, lens look, light direction, colour grade and grain of the photograph. The outfit stays exactly as photographed: same cut, colour, print, buttons and accessories. The face stays the same person. Nothing new enters the frame. No lip movement, no smile that is not in the photo, no large gestures, no sudden zoom, no morphing fabric, no added text.",
    explanation: {
      tr: [
        "Görselden videoya üretimde görüntüyü zaten fotoğraf tarif ediyor, bu yüzden prompt sahneyi yeniden anlatmıyor. Yalnızca iki şeyi söylüyor: ne kadar hareket olacak ve ne değişmeyecek. Fotoğrafta olanı metinle tekrar yazmak, modelin kareyi kendi yorumuyla yeniden çizmesine yol açabilir.",
        "Hareket bilerek küçük tutuldu: nefes, hafif ağırlık aktarımı, birkaç derecelik baş dönüşü ve tek bir hareketli öge. Kameranın birkaç santimlik yana kayışı, modeli arka plandan ayıran paralaksı yaratıyor ve kareye derinlik veriyor.",
        "Promptun ikinci yarısı tamamen koruma listesi: kadraj, ışık yönü, renk, gren, kıyafetin her ayrıntısı ve yüz. Lookbook'ta amaç ürünü göstermek olduğu için kıyafetin fotoğraftakiyle aynı kalması her şeyden önemli.",
      ],
      en: [
        "In image-to-video the photograph already describes the picture, so the prompt does not retell the scene. It states only two things: how much motion there is and what must not change. Rewriting what the photo shows can lead the model to redraw the frame in its own interpretation.",
        "The motion is kept small on purpose: breath, a slight weight shift, a head turn of a few degrees and one moving element. The camera's sideways drift of a few centimetres creates the parallax that separates the model from the background and gives the frame depth.",
        "The second half of the prompt is entirely a protection list: framing, light direction, colour, grain, every detail of the outfit, and the face. In a lookbook the point is to show the product, so the outfit matching the photograph matters more than anything else.",
      ],
    },
    settings: [
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Lookbook fotoğrafı ilk kare olarak: yüksek çözünürlüklü, kırpılmamış", en: "The lookbook photo as the first frame: high resolution, uncropped" } },
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "Fotoğrafın kendi oranı. Farklı oran gerekiyorsa önce fotoğrafı kırp", en: "The photo's own ratio. If you need another, crop the photo first" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "4-5 saniye: süre uzadıkça kare aslından uzaklaşır", en: "4 to 5 seconds: the longer the clip, the further it drifts from the original" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "En düşük kademe", en: "The lowest setting" } },
    ],
    variables: [
      { name: "GAZE DIRECTION", hint: { tr: "Başın döneceği yön: \"kameraya\", \"kadrajın soluna\"", en: "Where the head turns: \"the camera\", \"frame left\"" } },
      { name: "MOVING ELEMENT", hint: { tr: "Fotoğrafta gerçekten bulunan tek hareketli şey: \"saç uçları\", \"eteğin kenarı\", \"arkadaki perde\"", en: "One thing actually in the photo that can move: \"the ends of the hair\", \"the hem of the skirt\", \"the curtain behind\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: birkaç saniye sonra yüz başka birine kayar ya da desen akmaya başlar. Çözüm: süreyi kısalt, hareket ayarını düşür ve baş dönüşü cümlesini sil. Yüz ne kadar az hareket ederse o kadar aynı kalır.",
        "Fotoğrafta olmayan bir şeyi hareket ettirmeye çalışma. Rüzgâr yoksa ve saç toplu ise \"hair moves\" yazmak modeli saç uydurmaya iter.",
        "Döngü olarak kullanacaksan klibi kurguda ileri-geri (ping-pong) oynat. Bu kadar küçük harekette geri oynatma kolay fark edilmez.",
        "Bu prompt ilk kare olarak görsel kabul eden modeller içindir. Seçtiğin modelin görselden videoya desteğini ve kabul ettiği çözünürlüğü güncel dokümantasyonundan kontrol et.",
      ],
      en: [
        "The typical failure: after a few seconds the face drifts into another person or the print starts to flow. Fix: shorten the clip, lower the motion setting and delete the head turn. The less a face moves, the more it stays the same.",
        "Do not try to move something that is not in the photo. If there is no wind and the hair is tied back, writing \"hair moves\" pushes the model to invent hair.",
        "If you will use it as a loop, play the clip forwards then backwards (ping-pong) in the edit. With motion this small the reversal is hard to notice.",
        "This prompt is for models that accept an image as the first frame. Check the current documentation of your model for image-to-video support and accepted resolution.",
      ],
    },
    generator: {
      subject: "the model in the attached lookbook photograph",
      action: "breathes, shifts weight slightly, turns the head a few degrees towards [GAZE DIRECTION]; [MOVING ELEMENT] moves gently",
      camera: ["parallax", "push-in"],
      style: "fashion-editorial",
      mood: "calm",
      format: "4:5",
      duration: 5,
      motion: 1,
      cameraSpeed: "slow",
      realism: 5,
      characterConsistency: true,
      objectConsistency: true,
      reference: "the lookbook photograph is the first frame; keep its framing, light direction, colour grade, grain and the outfit exactly as photographed",
      startFrame: "the attached lookbook photograph, unchanged",
      negative: "lip movement, new smile, large gestures, sudden zoom, morphing fabric, added text, new objects entering the frame",
    },
  },

  // ── Logo animation ──────────────────────────────────────────────────────
  {
    key: "b-logo-particle-reveal-end-frame",
    slug: { tr: "logo-animasyonu-parcacik-son-kare", en: "logo-reveal-particles-end-frame" },
    title: {
      tr: "Parçacıklardan logo animasyonu: logoyu son kare olarak kilitleme",
      en: "Logo reveal from particles with the logo locked as the end frame",
    },
    seoTitle: { tr: "Logo animasyonu promptu: son kare tekniği", en: "Logo animation prompt: end frame technique" },
    description: {
      tr: "Logon yeniden çizilmeden, parçacıkların toplanmasıyla açılır: logoyu son kare olarak veren ya da tersten oynatan video promptu ve tekniği.",
      en: "Your logo appears from gathering particles without being redrawn: a video prompt and technique that uses the logo as the end frame or plays in reverse.",
    },
    topics: ["logo-animation", "ai-video", "branding", "motion", "prompting"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "logo-animation",
    kind: "video",
    models: ["Kling", "Veo", "Runway", "Seedance"],
    purpose: {
      tr: "Hazır bir logoyu bozmadan video açılışı ya da kapanışı üretmek için. Model logoyu çizmez, sana ait görsel dosyasına doğru bir hareket üretir.",
      en: "For producing a video intro or outro from an existing logo without damaging it. The model does not draw the logo; it generates motion that arrives at your own image file.",
    },
    prompt: `Image-to-video with a fixed last frame. The attached logo image is the END frame and must be reached exactly: same shapes, proportions, colours, position and background as supplied.
The clip opens on an empty [BACKGROUND COLOUR] field. Thousands of fine [PARTICLE TYPE] drift in from the edges of the frame, slowly at first, then pulled inward as if by a magnet. They gather into loose streams, trace the outline of the logo and settle in the final second, locking into the flat, clean artwork of the end frame. As they lock, a single soft light sweep passes across from left to right and fades.
Camera: static, straight on, no perspective and no rotation. The motion eases in and eases out; the last half second is completely still.
Do not redraw, restyle or reinterpret the logo. No extra letters, no 3D extrusion, no glow left on the final frame, no additional symbols.`,
    explanation: {
      tr: [
        "Video modelleri bir logoyu metinden güvenilir biçimde çizemez: harfler bozulur, oranlar kayar. Bu promptun dayandığı teknik, logoyu modele çizdirmemek. Logonun temiz bir görselini son kare olarak verirsin, model yalnızca boş zeminden o kareye giden hareketi üretir.",
        "Bu, seçtiğin modelin ilk ve son kare (start/end frame) girdisini desteklemesine bağlı. Model yalnızca ilk kareyi kabul ediyorsa aynı sonucu tersten alırsın: logoyu ilk kare olarak ver, prompttaki hareketi \"logo parçacıklara ayrılıp kenarlara dağılır\" şeklinde ters yaz ve klibi kurguda geri oynat.",
        "Prompt üç bölüm: teknik ve kilit kare, hareketin akışı, kamera ile yasaklar. Kamera bilerek sabit ve perspektifsiz, çünkü logo düz bir grafik: küçük bir dönüş bile modeli onu üç boyutlu yeniden çizmeye iter. Son yarım saniyenin tamamen durgun olması, kurguda gerçek logo dosyasına geçiş için temiz bir nokta bırakır.",
      ],
      en: [
        "Video models cannot reliably draw a logo from text: letters break and proportions drift. The technique behind this prompt is to not let the model draw it. You supply a clean image of the logo as the last frame, and the model only generates the motion from an empty field to that frame.",
        "This depends on your model accepting both a start and an end frame. If it accepts a first frame only, you get the same result in reverse: give the logo as the first frame, rewrite the motion as \"the logo breaks into particles that scatter to the edges\", and play the clip backwards in the edit.",
        "The prompt has three parts: the technique and locked frame, the flow of motion, then camera and prohibitions. The camera is static and free of perspective on purpose, because a logo is flat artwork: even a small rotation pushes the model to redraw it in three dimensions. The fully still last half second leaves a clean point to cut to the real logo file in the edit.",
      ],
    },
    settings: [
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Son kare: logonun videoyla aynı oranda, düz zeminli PNG dosyası", en: "End frame: a PNG of the logo on a flat background, in the same ratio as the video" } },
      { label: { tr: "İlk kare", en: "Start frame" }, value: { tr: "Destekleniyorsa aynı zemin renginde boş bir görsel", en: "Where supported, an empty image in the same background colour" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "4-5 saniye", en: "4 to 5 seconds" } },
      { label: { tr: "Kurgu", en: "Edit" }, value: { tr: "Son karelerde orijinal logo dosyasına kısa bir geçiş yap", en: "Crossfade briefly to the original logo file over the last frames" } },
    ],
    variables: [
      { name: "BACKGROUND COLOUR", hint: { tr: "Logo görselindeki zeminle birebir aynı renk: \"düz siyah\", \"kırık beyaz\"", en: "Exactly the background of your logo image: \"plain black\", \"off-white\"" } },
      { name: "PARTICLE TYPE", hint: { tr: "Parçacığın cinsi: \"altın toz taneleri\", \"mürekkep damlaları\", \"ışık noktaları\"", en: "What the particles are: \"gold dust grains\", \"ink droplets\", \"points of light\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: model son karede logoyu hafifçe yeniden çizer, kenarlar yumuşar ya da renk kayar. Çözüm: buna güvenme. Klibin son karelerinde gerçek logo dosyasına 4-6 karelik bir geçiş yap. Piksel düzeyinde doğruluğu ancak gerçek dosya sağlar.",
        "Logo görselini videonun çıkış çözünürlüğünde ve oranında hazırla. Model görseli kırpar ya da ölçeklerse logonun konumu kayar ve kurgudaki geçiş belli olur.",
        "İnce çizgili ya da küçük yazılı logolarda iki yöntemi de dene: logoyu ilk kare olarak verip klibi tersten oynatmak, ayrıntının korunması açısından farklı sonuç verebilir.",
        "İlk ve son kare desteği modelden modele ve sürümden sürüme değişir. Üretime başlamadan önce seçtiğin modelin güncel dokümantasyonuna bak.",
      ],
      en: [
        "The typical failure: the model slightly redraws the logo on the last frame, with softened edges or shifted colour. Fix: do not rely on it. Crossfade to the real logo file over the last 4 to 6 frames. Only the real file gives pixel accuracy.",
        "Prepare the logo image at the output resolution and ratio of the video. If the model crops or scales it, the logo's position shifts and the cut in the edit shows.",
        "For logos with thin lines or small lettering, try both methods: giving the logo as the first frame and reversing the clip can preserve detail differently.",
        "Start and end frame support differs between models and versions. Read the current documentation of your model before you start generating.",
      ],
    },
    generator: {
      subject: "thousands of fine [PARTICLE TYPE] on an empty [BACKGROUND COLOUR] field",
      action: "particles drift in from the edges, gather into streams, trace the logo outline and lock into the flat logo artwork; a single soft light sweep passes left to right and fades",
      camera: ["static"],
      style: "3d-render",
      mood: "calm",
      format: "16:9",
      duration: 5,
      motion: 3,
      cameraSpeed: "slow",
      realism: 3,
      objectConsistency: true,
      reference: "the attached logo image is the end frame and must be reached exactly, without being redrawn or restyled",
      startFrame: "empty [BACKGROUND COLOUR] field",
      endFrame: "the attached logo image, exactly as supplied, completely still",
      negative: "extra letters, 3D extrusion, leftover glow on the final frame, additional symbols, perspective, rotation, redrawn logo",
    },
    featured: 6,
  },
  {
    key: "b-logo-material-transformation",
    slug: { tr: "logo-sting-metalden-cama-donusum", en: "logo-sting-metal-to-glass" },
    title: {
      tr: "Logo sting: metalden cama malzeme dönüşümü",
      en: "Logo sting: a material transformation from metal to glass",
    },
    seoTitle: { tr: "3D logo sting promptu: malzeme dönüşümü", en: "3D logo sting prompt: material transformation" },
    description: {
      tr: "Üç boyutlu logo nesnesi biçimini korur, yalnızca malzemesi değişir: metalden cama geçen kısa logo sting için görselden videoya promptu.",
      en: "A 3D logo object keeps its form while only its material changes: an image-to-video prompt for a short sting that turns metal into glass.",
    },
    topics: ["logo-animation", "ai-video", "3d", "branding"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "logo-animation",
    kind: "video",
    models: ["Kling", "Veo", "Runway", "Seedance"],
    purpose: {
      tr: "Video sonu ya da sunum açılışı için iki-üç saniyelik, malzeme hissi güçlü bir logo anı üretmek için. Logonun üç boyutlu bir render'ından başlar.",
      en: "For a two to three second logo moment with strong material feel, for the end of a video or the start of a presentation. It starts from a 3D render of the logo.",
    },
    prompt: `Start frame: the attached image, a 3D render of [LOGO DESCRIPTION] as a solid object in brushed [START MATERIAL], centred on a dark seamless background.
Action: the object holds still for a moment, then a transformation line travels across it from [DIRECTION]. Behind the line the surface becomes [END MATERIAL]: clear and thick, with bright refractions and a darker edge. The geometry never changes, only the material.
Camera: a very slow orbit of about ten degrees around the object, close, with shallow depth of field, ending front-on.
Light: one hard key from above right gives a crisp specular highlight that slides across the surface as the camera moves; a cool rim light from behind separates the edges; the dark floor carries a soft reflection.
Finish: the fully transformed object rests still for the final second.
Constraints: identical silhouette, thickness and proportions throughout. No melting, no shattering, no liquid, no extra shapes, no added text, no camera shake.`,
    explanation: {
      tr: [
        "Prompt bir çekim föyü gibi bloklara ayrılmış: ilk kare, aksiyon, kamera, ışık, bitiş, kısıtlar. Parçacıklı logo promptundan farkı şu: burada logo düz bir grafik değil, üç boyutlu bir nesne. Bu yüzden küçük bir kamera dönüşüne izin var ve planı güzel yapan şey ışığın yüzeyde kayması.",
        "Dönüşümü \"transformation line\" ile tarif ettim: nesnenin üzerinden geçen bir sınır çizgisi ve çizginin ardında değişen malzeme. Böyle tarif edilmezse model genelde nesneyi eritir ya da parçalar. \"The geometry never changes, only the material\" cümlesi planın tek kuralı.",
        "Sert ana ışık metali ve camı birbirinden ayıran şeydir: metalde keskin bir parlama, camda kırılma ve koyu kenar oluşturur. Arkadan gelen soğuk kenar ışığı ise saydam nesnenin koyu zeminde kaybolmasını önler.",
      ],
      en: [
        "The prompt is split into blocks like a shot sheet: start frame, action, camera, light, finish, constraints. Unlike the particle logo prompt, the logo here is not flat artwork but a three-dimensional object. That is why a small orbit is allowed, and light sliding over the surface is what makes the shot.",
        "The change is described as a transformation line: a boundary that crosses the object, with the material changing behind it. Without that, models usually melt or shatter the object. \"The geometry never changes, only the material\" is the single rule of the shot.",
        "The hard key is what tells metal and glass apart: a sharp highlight on metal, refraction and a dark edge on glass. The cool rim from behind keeps a transparent object from vanishing against the dark background.",
      ],
    },
    settings: [
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "İlk kare: logonun 3D render'ı. Yoksa önce bir görsel modeliyle ya da 3D yazılımda hazırla", en: "Start frame: a 3D render of the logo. If you have none, make it first in an image model or 3D software" } },
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "16:9, sosyal medya için 1:1", en: "16:9, or 1:1 for social" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "5 saniye üret, kurguda 2-3 saniyeye kırp", en: "Generate 5 seconds, trim to 2 or 3 in the edit" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "Düşük-orta", en: "Low to medium" } },
    ],
    variables: [
      { name: "LOGO DESCRIPTION", hint: { tr: "İlk karedeki biçimin kısa tarifi: \"kalın bir halka içinde tek harf\"", en: "A short description of the form in the start frame: \"a single letter inside a thick ring\"" } },
      { name: "START MATERIAL", hint: { tr: "Başlangıç malzemesi: alüminyum, pirinç, koyu çelik", en: "The starting material: aluminium, brass, dark steel" } },
      { name: "END MATERIAL", hint: { tr: "Bitiş malzemesi: \"şeffaf cam\", \"füme cam\", \"buzlu kristal\"", en: "The final material: \"clear glass\", \"smoked glass\", \"frosted crystal\"" } },
      { name: "DIRECTION", hint: { tr: "Çizginin geldiği yön: \"soldan sağa\", \"alttan yukarı\"", en: "Where the line comes from: \"left to right\", \"bottom to top\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: dönüşüm sırasında logonun biçimi yuvarlanır, harf köşeleri erir. Çözüm: kamera dönüşünü tamamen kaldır (\"static camera\") ve kısıtlar satırını promptun en üstüne taşı. Kamera ve malzeme aynı anda değişince biçimi korumak zorlaşır.",
        "Bu plan marka kılavuzundaki düz logonun yerini tutmaz. Üretilen cam nesne logonun bir yorumudur; resmî kullanım gereken yerde sonuna gerçek logo dosyasını ekle.",
        "Modelin son kare girdisi varsa, cam hâlinin de bir render'ını son kare olarak ver. İki ucu da sabitlemek biçim kaymasını azaltır. Bu desteği modelin güncel dokümantasyonundan doğrula.",
        "Cam koyu zeminde okunmuyorsa zemine hafif bir degrade ekle: saydam malzemenin kıracağı bir şey olmalı.",
      ],
      en: [
        "The typical failure: during the change the logo's form rounds off and letter corners melt. Fix: remove the orbit completely (\"static camera\") and move the constraints line to the top. When camera and material change at once, the form is harder to hold.",
        "This shot does not replace the flat logo in a brand guide. The generated glass object is an interpretation of the logo; where official use is required, add the real logo file after it.",
        "If your model takes an end frame, supply a render of the glass state as the last frame. Fixing both ends reduces form drift. Confirm this support in the model's current documentation.",
        "If the glass does not read against the dark background, add a slight gradient to the backdrop: a transparent material needs something to refract.",
      ],
    },
    generator: {
      subject: "a 3D render of [LOGO DESCRIPTION] as a solid object in brushed [START MATERIAL]",
      environment: "dark seamless background, dark floor with a soft reflection",
      action: "a transformation line travels across the object from [DIRECTION]; behind it the surface becomes [END MATERIAL]; the geometry never changes, only the material",
      camera: ["orbit"],
      lens: "macro",
      lighting: ["studio", "cinematic"],
      mood: "luxurious",
      style: "3d-render",
      format: "16:9",
      duration: 5,
      motion: 2,
      cameraSpeed: "slow",
      realism: 4,
      objectConsistency: true,
      reference: "the attached 3D render of the logo is the start frame",
      startFrame: "the attached render: the logo object in brushed [START MATERIAL], centred",
      endFrame: "the same object, front-on, fully turned into [END MATERIAL], resting still",
      negative: "melting, shattering, liquid, extra shapes, added text, camera shake, changed silhouette",
    },
  },

  // ── Social media ────────────────────────────────────────────────────────
  {
    key: "b-social-reels-topdown-unboxing-hook",
    slug: { tr: "reels-hook-ustten-kutu-acilimi", en: "reels-hook-top-down-unboxing" },
    title: {
      tr: "Reels hook planı: üstten çekim kutu açılımı (9:16)",
      en: "Reels hook shot: a top-down unboxing in 9:16",
    },
    seoTitle: { tr: "Reels hook promptu: üstten kutu açılımı", en: "Reels hook prompt: top-down unboxing" },
    description: {
      tr: "İlk saniyede hareket başlar: eller kutuyu açar, ürünü ortaya koyar. Altyazı ve arayüz için güvenli alan bırakan dikey video promptu.",
      en: "Motion starts in the first second: hands open the box and set the product down. A vertical video prompt that leaves safe areas for captions and app buttons.",
    },
    topics: ["social-media", "instagram", "ai-video", "product", "marketing"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "social-media",
    kind: "video",
    models: VIDEO_MODELS,
    purpose: {
      tr: "Bir Reels ya da dikey reklamın ilk üç saniyesi için. Kamera tam tepede sabit, eller hızlı ve net hareket eder, ürün kadrajın ortasına yerleşir.",
      en: "For the first three seconds of a Reel or vertical ad. The camera is fixed directly overhead, the hands move quickly and clearly, and the product lands in the centre of the frame.",
    },
    prompt:
      "Vertical 9:16, top-down shot from directly above a [SURFACE] tabletop. A closed [PACKAGE DESCRIPTION] sits in the lower middle of the frame. In the first second two hands enter from the bottom edge and lift the lid quickly, straight up and out through the top of the frame: the motion starts immediately, with no slow build. Inside, [PRODUCT] rests in [INNER PACKAGING]. The hands lift it out, turn it once to face the camera and place it in the centre; then with one sweep the right hand lays out [ACCESSORIES] beside it in a tidy row. Camera: locked overhead, 35mm lens, everything in focus. Light: a large soft window light from the top left, soft shadows falling to the lower right, a touch of warm bounce. Keep the top fifth and the bottom quarter of the frame free of important detail so captions and app buttons can cover them. Real hands with five fingers, natural skin, short clean nails. The product keeps the same shape and colour once revealed. No text on the packaging, no logos, no jump cuts, no camera movement.",
    explanation: {
      tr: [
        "Hook planının tek işi kaydırmayı durdurmak, bu yüzden prompt zamanlamayı açıkça yazıyor: hareket ilk saniyede başlar, yavaş bir açılış yoktur. Video modelleri sakin bir girişle başlamaya yatkındır; bunu açık bir cümleyle değiştirmen gerekir.",
        "Üstten çekim bilinçli bir seçim. Kamera sabit ve derinlik az olduğu için perspektif hatasına daha az yer kalır, eller ve nesneler düz bir yüzeyde okunur. Aksiyon tek bir zincir: kapağı kaldır, ürünü çıkar, çevir, yerleştir, aksesuarları diz.",
        "Güvenli alan cümlesi sosyal medya için yazıldı: kadrajın üst beşte biri ve alt çeyreği boş bırakılıyor, çünkü orada altyazı, kullanıcı adı ve arayüz düğmeleri duruyor. El tarifi de ayrı bir cümle: beş parmak, doğal ten. Yakın plan el, bu türün en riskli ögesi.",
      ],
      en: [
        "A hook shot has one job: stopping the scroll. So the prompt states timing outright: motion starts in the first second, with no slow build. Video models lean towards a calm opening, and you need an explicit sentence to change that.",
        "The top-down angle is a deliberate choice. With a fixed camera and little depth there is less room for perspective errors, and hands and objects read clearly on a flat surface. The action is one chain: lift the lid, take the product out, turn it, place it, lay out the accessories.",
        "The safe area sentence is written for social platforms: the top fifth and bottom quarter stay empty because captions, the handle and interface buttons sit there. The hands get their own sentence too: five fingers, natural skin. Close-up hands are the riskiest element of this format.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "9:16", en: "9:16" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "5 saniye üret, en iyi 2-3 saniyeyi hook olarak kes", en: "Generate 5 seconds and cut the best 2 to 3 as the hook" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "Orta-yüksek", en: "Medium to high" } },
      { label: { tr: "Kurgu", en: "Edit" }, value: { tr: "Başlığı ve altyazıyı kurguda ekle, üretime yazdırma", en: "Add the headline and captions in the edit, not in the generation" } },
    ],
    variables: [
      { name: "SURFACE", hint: { tr: "Masa yüzeyi: \"açık meşe\", \"mat beyaz\", \"koyu taş\"", en: "The table surface: \"pale oak\", \"matte white\", \"dark stone\"" } },
      { name: "PACKAGE DESCRIPTION", hint: { tr: "Kutunun rengi ve biçimi: \"mat siyah, kare, kapaklı kutu\"", en: "Colour and form of the box: \"a matte black square box with a lift-off lid\"" } },
      { name: "PRODUCT", hint: { tr: "Kutudan çıkan ürün: \"seramik kupa\", \"deri kartlık\"", en: "What comes out of the box: \"a ceramic mug\", \"a leather card holder\"" } },
      { name: "INNER PACKAGING", hint: { tr: "İç ambalaj: \"kraft kâğıt talaşı\", \"beyaz pelür kâğıdı\"", en: "The inner packing: \"shredded kraft paper\", \"white tissue paper\"" } },
      { name: "ACCESSORIES", hint: { tr: "Yanına dizilecek iki-üç parça: \"bir kart ve bir kaşık\"", en: "Two or three pieces laid beside it: \"a card and a spoon\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: eller fazladan parmakla ya da birbirine karışarak çıkar. Çözüm: aksiyonu kısalt. Aksesuar dizme kısmını sil ve yalnızca kapağı kaldırıp ürünü çıkarmayı bırak. Ellerin yapacağı iş azaldıkça hata da azalır.",
        "Kendi ürününü göstereceksen kapalı kutunun üstten fotoğrafını ilk kare olarak ver. Seçtiğin modelin görselden videoya desteğini güncel dokümantasyonundan kontrol et.",
        "Kapak yavaş açılıyorsa \"quickly\" kelimesine güvenme, süreyi yaz: \"the lid is off within the first second\".",
        "Yapay zekâ ile üretilmiş ürün görüntüsünü reklamda kullanacaksan, yayınlayacağın platformun yapay zekâ içeriği etiketleme kurallarını önce oku ve onlara uy.",
      ],
      en: [
        "The typical failure: hands come out with extra fingers or merge into each other. Fix: shorten the action. Delete the accessories part and keep only lifting the lid and taking the product out. The less the hands have to do, the fewer the faults.",
        "To show your own product, give a top-down photo of the closed box as the first frame. Check the current documentation of your model for image-to-video support.",
        "If the lid opens slowly, do not rely on the word \"quickly\"; write the time: \"the lid is off within the first second\".",
        "If you will use AI-generated product footage in an ad, read the AI content labelling rules of the platform you publish on first, and follow them.",
      ],
    },
    generator: {
      subject: "a closed [PACKAGE DESCRIPTION] on a [SURFACE] tabletop, containing [PRODUCT] in [INNER PACKAGING]",
      environment: "top-down view from directly above the tabletop",
      action: "in the first second two hands lift the lid straight up and out of frame, take the product out, turn it to face the camera, place it in the centre and lay out [ACCESSORIES] in a row",
      camera: ["static"],
      lens: "35mm",
      lighting: ["daylight", "soft-shadows"],
      mood: "energetic",
      style: "commercial",
      format: "9:16",
      duration: 5,
      motion: 4,
      cameraSpeed: "fast",
      realism: 5,
      objectConsistency: true,
      negative: "text on the packaging, logos, jump cuts, camera movement, extra fingers, important detail in the top fifth or bottom quarter of the frame",
    },
  },
  {
    key: "b-social-carousel-cover-image",
    slug: { tr: "carousel-kapak-gorseli-baslik-alani", en: "carousel-cover-image-headline-space" },
    title: {
      tr: "Carousel kapak görseli: başlık için boş alan bırakan natürmort",
      en: "Carousel cover image: a still life that leaves room for the headline",
    },
    seoTitle: { tr: "Carousel kapak promptu: görsel ve başlık alanı", en: "Carousel cover prompt: image with headline space" },
    description: {
      tr: "Tek nesne, sert tek ışık, sağ kenardan taşan kadraj: başlığı sonradan ekleyeceğin 4:5 carousel kapağı için yapay zekâ görsel promptu.",
      en: "One object, one hard light, a crop that runs off the right edge: an AI image prompt for a 4:5 carousel cover where you add the headline later.",
    },
    topics: ["social-media", "instagram", "ai-image", "graphic-design"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "social-media",
    kind: "image",
    models: ["Midjourney", "FLUX", "Imagen"],
    purpose: {
      tr: "Bir Instagram ya da LinkedIn carousel'inin ilk slaytı için arka plan görseli üretir. Başlık görsele yazdırılmaz; tasarım aracında eklemen için sakin bir alan bırakılır.",
      en: "Generates the background image for the first slide of an Instagram or LinkedIn carousel. The headline is not rendered into the image; a calm area is left for you to add it in a design tool.",
    },
    prompt:
      "A carousel cover image, 4:5 vertical, for a post about [TOPIC]. One subject only: [HERO OBJECT], photographed slightly from above at a three-quarter angle, placed in the lower right third of the frame and cropped a little by the right edge, so the eye is pulled towards the next slide. The upper left half is calm, empty [BACKGROUND COLOUR] space with a soft gradient, reserved for a headline that will be added later in a design tool. Light: a single hard light from the upper left, like low sun, casting one long, sharp shadow that points diagonally towards the right edge. The accent colour [ACCENT COLOUR] appears once, on the object or on one small prop, and nowhere else. Editorial still-life photography, real materials, fine surface texture, slight film grain. No text, letters, numbers, logos, borders, hands or people. No busy pattern behind the headline area.",
    explanation: {
      tr: [
        "Prompt kompozisyonu bir tasarımcı gibi kuruyor: nesne sağ alt üçte birde, sol üst yarı boş. Görsel modelleri nesneyi ortaya koyup kadrajı doldurmaya yatkındır; başlık için yer istiyorsan o yeri konumuyla ve amacıyla birlikte tarif etmen gerekir.",
        "İki ayrıntı kaydırmaya hizmet ediyor: nesnenin sağ kenardan hafifçe taşması ve gölgenin çapraz olarak sağa uzanması. İkisi de gözü bir sonraki slayta yönlendirir. Tek ve sert bir ışık, kalabalık bir akışta küçük boyutta bile okunan net bir biçim verir.",
        "Vurgu rengi yalnızca bir kez kullanılıyor ki başlıkla yarışmasın. Yazı, harf ve rakam açıkça yasak: görsele yazdırılan metin sonradan düzeltilemez, kapaktaki yazının ise marka fontuyla, tasarım aracında yazılması gerekir.",
      ],
      en: [
        "The prompt composes like a designer: the object in the lower right third, the upper left half empty. Image models tend to centre the subject and fill the frame; if you want room for a headline you have to describe that room with its position and its purpose.",
        "Two details serve the swipe: the object running slightly off the right edge, and the shadow pointing diagonally to the right. Both lead the eye to the next slide. A single hard light gives a clear shape that reads even at small size in a busy feed.",
        "The accent colour is used once so it does not compete with the headline. Text, letters and numbers are explicitly excluded: text rendered into the image cannot be corrected afterwards, and cover copy should be set in the brand typeface in a design tool.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "4:5 dikey. Yayınlamadan önce platformun güncel önerilen oranını kontrol et", en: "4:5 vertical. Check the platform's current recommended ratio before publishing" } },
      { label: { tr: "Deneme sayısı", en: "Variations" }, value: { tr: "4 varyasyon üret, boş alanı en temiz olanı seç", en: "Generate 4 variations and choose the one with the cleanest empty area" } },
      { label: { tr: "Stil ayarı", en: "Style setting" }, value: { tr: "Stilizasyon ayarı varsa düşük tut: sade fotoğraf görünümü", en: "Keep stylisation low where the model has the setting: a plain photographic look" } },
      { label: { tr: "Sonraki adım", en: "Next step" }, value: { tr: "Başlığı tasarım aracında ekle, küçük ekranda okunurluğu kontrol et", en: "Add the headline in a design tool and check legibility on a small screen" } },
    ],
    variables: [
      { name: "TOPIC", hint: { tr: "Gönderinin konusu, modele bağlam verir: \"küçük işletmeler için e-posta pazarlaması\"", en: "The subject of the post, as context for the model: \"email marketing for small businesses\"" } },
      { name: "HERO OBJECT", hint: { tr: "Konuyu anlatan tek somut nesne: \"açılmış kâğıt bir zarf\", \"eski bir kronometre\"", en: "One concrete object that carries the idea: \"an opened paper envelope\", \"an old stopwatch\"" } },
      { name: "BACKGROUND COLOUR", hint: { tr: "Marka zemin rengi, sade adıyla: \"sıcak kirli beyaz\", \"kömür grisi\"", en: "Your brand background colour in plain words: \"warm off-white\", \"charcoal grey\"" } },
      { name: "ACCENT COLOUR", hint: { tr: "Tek vurgu rengi: \"canlı turuncu\"", en: "The single accent colour: \"vivid orange\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: model boş alanı ikinci bir nesne, bitki ya da desenle doldurur. Çözüm: \"negative space\" ifadesini ekle ve nesne sayısını yeniden vurgula: \"exactly one object in the whole image\".",
        "Soyut bir konuyu soyut bir görselle anlatmaya çalışma. \"Verimlilik\" yerine bir kronometre, \"güven\" yerine bir anahtar seç: somut tek nesne küçük ekranda daha hızlı okunur.",
        "Renk adları modelden modele farklı yorumlanır. Marka rengin kesin olmalıysa görseli nötr üret ve zemini tasarım aracında kendi renk kodunla düzelt.",
        "Seri hâlinde kapak üreteceksen ışık yönünü ve kamera açısını her seferinde aynı tut, yalnızca nesneyi değiştir. Profil ızgarasında tutarlı görünen şey budur.",
      ],
      en: [
        "The typical failure: the model fills the empty area with a second object, a plant or a pattern. Fix: add \"negative space\" and restate the count: \"exactly one object in the whole image\".",
        "Do not try to show an abstract topic with an abstract image. Pick a stopwatch for \"productivity\", a key for \"trust\": one concrete object reads faster on a small screen.",
        "Colour names are interpreted differently by each model. If your brand colour must be exact, generate a neutral image and correct the background with your own colour code in a design tool.",
        "For a series of covers, keep light direction and camera angle the same every time and change only the object. That is what looks consistent on a profile grid.",
      ],
    },
  },
  {
    key: "b-social-transcript-to-reels-script",
    slug: { tr: "uzun-video-transkriptinden-reels-senaryosu", en: "long-video-transcript-to-reels-script" },
    title: {
      tr: "Uzun video transkriptinden Reels senaryosu: hook, vuruşlar ve açıklama",
      en: "Long video transcript to Reels script: hook, beats and caption",
    },
    seoTitle: { tr: "Reels senaryosu promptu: transkriptten kısa video", en: "Reels script prompt: from transcript to short" },
    description: {
      tr: "Uzun bir videonun transkriptini tek fikirli bir Reels senaryosuna çeviren dil modeli promptu: üç hook seçeneği, vuruşlar, kapanış ve açıklama metni.",
      en: "An LLM prompt that turns a long video's transcript into a single-idea Reels script: three hook options, beats, a close and a caption.",
    },
    topics: ["social-media", "instagram", "writing", "prompting", "youtube"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "social-media",
    kind: "text",
    models: ["Claude", "ChatGPT", "Gemini"],
    purpose: {
      tr: "Podcast, webinar ya da YouTube videosu gibi uzun bir kaydı kısa videoya dönüştürürken kullanılır. Model transkriptteki en güçlü tek fikri seçer ve çekime ya da kurguya hazır bir senaryo çıkarır.",
      en: "Used when turning a long recording such as a podcast, webinar or YouTube video into a short. The model picks the single strongest idea in the transcript and returns a script ready to shoot or to cut.",
    },
    prompt: `You are a short-form video editor and scriptwriter. I will give you the transcript of a long video. Turn it into one Reels script of about [TARGET LENGTH] seconds for [AUDIENCE], written in [LANGUAGE].

Rules:
1. Use only what is in the transcript. Do not add facts, numbers, names or claims the speaker did not make. If something you need is missing, write "MISSING:" and say what.
2. First pick the single strongest idea: the one a viewer could repeat to a friend in one sentence. Leave out everything else, however good.
3. Keep the speaker's own wording where it is vivid. If the transcript has timestamps, cite them for each source line so I can cut the original footage.

Output, in this order:
- CORE IDEA: one sentence.
- HOOK OPTIONS: three different openings of at most 12 words each (a result, a contradiction, a direct question). Mark the one you would use and say why in one line.
- BEATS: 4 to 6 beats. For each: the spoken line, on-screen text of at most 6 words, a suggested visual or b-roll, approximate seconds.
- CLOSE: a last line that completes the idea, then one call to action: [CALL TO ACTION].
- CAPTION: 2 to 3 short sentences that add context the video does not give, then 3 to 5 specific hashtags.
- CUT LIST: what you left out and why, in 3 bullets.

Tone: [TONE]. Spoken language, short sentences, no filler openings such as "in this video".

Transcript:
[TRANSCRIPT]`,
    explanation: {
      tr: [
        "Prompt üç katmandan oluşuyor: rol ve görev, kurallar, çıktı biçimi. En önemli kural ilki: model yalnızca transkriptte olanı kullanır ve eksik bir şey varsa uydurmak yerine \"MISSING:\" yazar. Transkriptten içerik üretirken asıl risk, modelin konuşmacının söylemediği bir rakamı ya da iddiayı eklemesidir.",
        "İkinci kural kısa videonun mantığını zorunlu kılıyor: tek fikir. Uzun bir videoyu özetlemeye çalışan senaryo hiçbir şey anlatmaz. \"Bir izleyicinin arkadaşına tek cümleyle aktarabileceği fikir\" ölçütü modele somut bir seçim kriteri verir.",
        "Çıktı biçimi kurguya göre tasarlandı. Üç farklı türde hook istemek (sonuç, çelişki, soru) modelin aynı cümlenin üç varyasyonunu yazmasını önler. Her vuruşta konuşma metni, ekran yazısı, görsel önerisi ve süre ayrı ayrı gelir. \"Cut list\" bölümü de neyin dışarıda kaldığını gösterir; böylece modelin seçimini denetleyebilir, istersen ikinci bir Reels için o malzemeyi kullanabilirsin.",
      ],
      en: [
        "The prompt has three layers: role and task, rules, output format. The first rule matters most: the model uses only what is in the transcript and writes \"MISSING:\" instead of inventing what is not there. The real risk in repurposing a transcript is the model adding a figure or claim the speaker never made.",
        "The second rule enforces the logic of short video: one idea. A script that tries to summarise a long video says nothing. \"The idea a viewer could repeat to a friend in one sentence\" gives the model a concrete selection test.",
        "The output format is designed for the edit. Asking for three hooks of different types (result, contradiction, question) stops the model from writing three variations of one sentence. Each beat arrives with its spoken line, on-screen text, visual suggestion and duration. The cut list shows what was left out, so you can audit the model's choice and reuse that material for a second Reel.",
      ],
    },
    settings: [
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Mümkünse zaman damgalı transkript: kaynak görüntüyü kesmeyi kolaylaştırır", en: "A transcript with timestamps where possible: it makes cutting the source footage easier" } },
      { label: { tr: "Hedef süre", en: "Target length" }, value: { tr: "30-45 saniye iyi bir başlangıç: tek fikir kısa sürede daha net kalır", en: "30 to 45 seconds is a good start: one idea stays clearer in a short runtime" } },
      { label: { tr: "Uzun transkript", en: "Long transcripts" }, value: { tr: "Bağlam penceresine sığmıyorsa bölümlere ayır ve her bölüm için ayrı çalıştır", en: "If it does not fit the context window, split it into sections and run the prompt per section" } },
      { label: { tr: "İkinci tur", en: "Second pass" }, value: { tr: "Aynı sohbette \"cut list'teki ilk maddeden ikinci bir senaryo yaz\" de", en: "In the same chat, ask for \"a second script from the first item in the cut list\"" } },
    ],
    variables: [
      { name: "TARGET LENGTH", hint: { tr: "Saniye olarak hedef süre: \"40\"", en: "Target length in seconds: \"40\"" } },
      { name: "AUDIENCE", hint: { tr: "Kime konuştuğun: \"ilk e-ticaret sitesini kuran küçük işletme sahipleri\"", en: "Who you are speaking to: \"small business owners building their first online shop\"" } },
      { name: "LANGUAGE", hint: { tr: "Senaryonun dili: \"Turkish\", \"English\"", en: "The language of the script: \"Turkish\", \"English\"" } },
      { name: "CALL TO ACTION", hint: { tr: "Tek bir eylem: \"videonun tamamı için profildeki bağlantı\"", en: "One action: \"link in bio for the full video\"" } },
      { name: "TONE", hint: { tr: "Konuşmacının gerçek tonu: \"sakin ve doğrudan\", \"esprili ama bilgili\"", en: "The speaker's real tone: \"calm and direct\", \"witty but informed\"" } },
      { name: "TRANSCRIPT", hint: { tr: "Videonun tam transkripti, varsa zaman damgalarıyla", en: "The full transcript of the video, with timestamps if you have them" } },
    ],
    tips: {
      tr: [
        "Tipik hata: model her şeye yer vermeye çalışır ve senaryo bir özete döner. Çözüm: \"CORE IDEA\" satırını oku. Bir cümleden uzunsa ya da \"ve\" ile iki fikir bağlıyorsa modele \"yalnızca ilk fikri bırak ve yeniden yaz\" de.",
        "Hook'u kabul etmeden önce transkriptte karşılığını ara. İyi bir hook videonun içinde gerçekten verilen bir sonuca ya da iddiaya dayanır; karşılığı yoksa izleyiciyi yanıltmış olursun.",
        "Senaryoyu yüksek sesle oku. Yazıda iyi duran cümleler konuşurken uzun gelir; takıldığın her cümleyi ikiye böl.",
        "Otomatik transkriptlerde özel isimler ve terimler sık sık yanlış yazılır. Yapıştırmadan önce isimleri düzelt, yoksa hata senaryoya ve ekran yazılarına taşınır.",
      ],
      en: [
        "The typical failure: the model tries to fit everything in and the script turns into a summary. Fix: read the CORE IDEA line. If it is longer than one sentence or joins two ideas with \"and\", tell the model to keep only the first idea and rewrite.",
        "Before accepting a hook, find its source in the transcript. A good hook rests on a result or claim the video really delivers; if it has none, you are misleading the viewer.",
        "Read the script aloud. Sentences that look fine on the page run long when spoken; split every sentence you stumble on.",
        "Automatic transcripts often misspell names and terms. Correct the names before pasting, otherwise the errors carry into the script and the on-screen text.",
      ],
    },
  },

  // ── Motion design ───────────────────────────────────────────────────────
  {
    key: "b-motion-kinetic-typography-three-words",
    slug: { tr: "kinetik-tipografi-uc-kelime", en: "kinetic-typography-three-words" },
    title: {
      tr: "Kinetik tipografi: üç kelime, üç vuruş",
      en: "Kinetic typography: three words in three beats",
    },
    seoTitle: { tr: "Kinetik tipografi promptu: üç kelimelik brief", en: "Kinetic typography prompt: a three-word brief" },
    description: {
      tr: "Üç kelimeyi sırayla, her biri farklı bir geçişle getiren düz 2D tipografi animasyonu için vuruş vuruş yazılmış yapay zekâ video promptu.",
      en: "A beat-by-beat AI video prompt for flat 2D type animation that brings in three words one at a time, each with a different transition.",
    },
    topics: ["motion", "ai-video", "graphic-design", "branding"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "motion-design",
    kind: "video",
    models: ["Veo", "Sora", "Kling", "Runway"],
    purpose: {
      tr: "Kısa bir slogan ya da başlığı hareketli tipografiyle göstermek, ya da bir motion tasarımcıya vermeden önce fikri hızlıca taslaklamak için.",
      en: "For showing a short line or title as moving type, or for sketching the idea quickly before handing it to a motion designer.",
    },
    prompt: `Kinetic typography animation, [ASPECT RATIO], flat 2D motion design. Background: solid [BACKGROUND COLOUR]. Type: a heavy grotesque sans serif in [TEXT COLOUR], all capitals, tight tracking. Only these three words appear, spelled exactly, one at a time: "[WORD 1]", "[WORD 2]", "[WORD 3]".
Beat 1: "[WORD 1]" slams in from below, fills the width of the frame, overshoots slightly and settles.
Beat 2: it is pushed off the top as "[WORD 2]" scales up from small to full width in its place, with a quick ease out.
Beat 3: "[WORD 2]" splits horizontally through the middle, the halves slide apart, and "[WORD 3]" is revealed between them in [ACCENT COLOUR] and holds still to the end.
Every move is fast in and soft out, with a hold on each word long enough to read it. Edges stay razor sharp. No camera movement, no 3D, no gradients, no textures, no extra words, no letters changing shape, no background elements.`,
    explanation: {
      tr: [
        "Videoda yazı üretmek hâlâ riskli bir iş, bu yüzden prompt görevi olabildiğince daraltıyor: üç kelime, tek yazı karakteri, düz zemin, iki boyut. Kelimeler tırnak içinde ve \"spelled exactly\" notuyla veriliyor; tırnak işareti, ekranda görünecek metni promptun geri kalanından ayırmanın yaygın yoludur.",
        "Hareket üç vuruşa bölünmüş ve her vuruş farklı bir geçiş kullanıyor: alttan çarpma, ölçeklenerek yer değiştirme, ortadan ikiye ayrılma. Kinetik tipografide ritim, geçişlerin birbirinden farklı olmasından gelir. Her vuruşta tek kelime olması da modelin aynı anda çizmesi gereken harf sayısını azaltır.",
        "\"Fast in, soft out\" ve \"overshoots slightly and settles\" motion tasarımın easing dilidir: hareket hızlı girer, yumuşak durur. Son satırdaki yasaklar (3D, degrade, doku) modeli süslemeye değil, düz ve keskin harflere yönlendirir.",
      ],
      en: [
        "Generating text in video is still risky, so the prompt narrows the job as far as it can: three words, one typeface, a flat background, two dimensions. The words are given in quotation marks with the note \"spelled exactly\"; quotation marks are the common way to separate on-screen text from the rest of a prompt.",
        "The motion is split into three beats and each beat uses a different transition: a slam from below, a scale swap, a horizontal split. Rhythm in kinetic type comes from transitions that differ from one another. One word per beat also reduces how many letters the model has to draw at once.",
        "\"Fast in, soft out\" and \"overshoots slightly and settles\" are the easing language of motion design: a move enters quickly and stops softly. The prohibitions in the last line (3D, gradients, textures) steer the model away from decoration and towards flat, sharp letters.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "Sosyal medya için 9:16 veya 1:1, başlık kartı için 16:9", en: "9:16 or 1:1 for social, 16:9 for a title card" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "5-6 saniye: kelime başına yaklaşık iki saniye", en: "5 to 6 seconds: roughly two seconds per word" } },
      { label: { tr: "Kelime uzunluğu", en: "Word length" }, value: { tr: "Kısa kelimeler seç: uzun kelimelerde harf hatası artar", en: "Choose short words: letter errors increase with long ones" } },
      { label: { tr: "Deneme sayısı", en: "Variations" }, value: { tr: "Birkaç üretim al ve her kareyi yazım için kontrol et", en: "Generate several takes and check every frame for spelling" } },
    ],
    variables: [
      { name: "ASPECT RATIO", hint: { tr: "Kadraj oranı: \"vertical 9:16\", \"16:9\"", en: "The frame ratio: \"vertical 9:16\", \"16:9\"" } },
      { name: "BACKGROUND COLOUR", hint: { tr: "Düz zemin rengi: \"black\", \"off-white\"", en: "The flat background colour: \"black\", \"off-white\"" } },
      { name: "TEXT COLOUR", hint: { tr: "İlk iki kelimenin rengi: \"white\"", en: "The colour of the first two words: \"white\"" } },
      { name: "ACCENT COLOUR", hint: { tr: "Son kelimenin vurgu rengi: \"acid yellow\"", en: "The accent colour of the last word: \"acid yellow\"" } },
      { name: "WORD 1", hint: { tr: "İlk kelime, büyük harfle ve kısa: \"DAHA\"", en: "The first word, short and in capitals: \"MAKE\"" } },
      { name: "WORD 2", hint: { tr: "İkinci kelime: \"AZ\"", en: "The second word: \"LESS\"" } },
      { name: "WORD 3", hint: { tr: "Vurgulanan son kelime: \"GÜRÜLTÜ\"", en: "The final, accented word: \"NOISE\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: harfler hareket sırasında bozulur ya da kelime yanlış yazılır, özellikle ç, ğ, ı, ö, ş, ü gibi Türkçe karakterlerde. Çözüm: bu promptu hareketin taslağı olarak kullan ve nihai işte yazıyı bir motion aracında gerçek fontla kur. Yayına girecek marka metni için model çıktısına güvenme.",
        "Yazım sürekli bozuluyorsa yöntemi değiştir: kelimeleri prompttan çıkar, aynı hareketleri düz renkli dikdörtgen bloklarla ürettir ve yazıyı kurguda blokların üzerine yerleştir.",
        "Marka fontunun adını yazmak yerine sınıfını tarif et: \"heavy grotesque sans serif\", \"high-contrast serif\", \"condensed sans\". Başkasına ait bir font adını prompta koymana gerek yok, model zaten genel görünümü üretir.",
        "Üçten fazla kelime gerekiyorsa tek üretime sığdırmaya çalışma. Her üç kelime için ayrı klip üret ve kurguda birleştir.",
      ],
      en: [
        "The typical failure: letters deform in motion or a word is misspelt, especially with accented or non-English characters. Fix: treat this prompt as a sketch of the motion and build the final piece with a real font in a motion tool. Do not rely on model output for brand copy that will be published.",
        "If spelling keeps breaking, change the method: remove the words from the prompt, generate the same moves with plain solid rectangles, and place the type over the blocks in the edit.",
        "Describe the class of your typeface instead of naming it: \"heavy grotesque sans serif\", \"high-contrast serif\", \"condensed sans\". There is no need to put someone else's font name in the prompt; the model produces a general look anyway.",
        "If you need more than three words, do not force them into one generation. Generate a separate clip for every three words and join them in the edit.",
      ],
    },
    generator: {
      subject: "kinetic typography: the words \"[WORD 1]\", \"[WORD 2]\", \"[WORD 3]\" in a heavy grotesque sans serif, all capitals, [TEXT COLOUR]",
      environment: "solid [BACKGROUND COLOUR] background, flat 2D motion design",
      action: "three words appear one at a time, each with a different transition, fast in and soft out, with a readable hold on each",
      camera: ["static"],
      mood: "energetic",
      format: "9:16",
      duration: 6,
      motion: 4,
      cameraSpeed: "fast",
      realism: 1,
      multiScene: true,
      scenes: [
        "Beat 1: \"[WORD 1]\" slams in from below, fills the frame width, overshoots slightly and settles",
        "Beat 2: it is pushed off the top as \"[WORD 2]\" scales up from small to full width",
        "Beat 3: \"[WORD 2]\" splits through the middle and \"[WORD 3]\" is revealed between the halves in [ACCENT COLOUR], then holds",
      ],
      negative: "camera movement, 3D, gradients, textures, extra words, letters changing shape, background elements, misspelt words",
    },
  },
  {
    key: "b-motion-seamless-loop-hero-background",
    slug: { tr: "web-sitesi-hero-dongu-arka-plan", en: "website-hero-seamless-loop-background" },
    title: {
      tr: "Web sitesi hero'su için kesintisiz döngülü soyut arka plan",
      en: "Seamless looping abstract background for a website hero",
    },
    seoTitle: { tr: "Döngü video promptu: hero arka planı", en: "Seamless loop video prompt: hero background" },
    description: {
      tr: "İlk ve son karesi eşleşen, başlığın arkasında sakin duran soyut döngü: web sitesi hero arka planı için yapay zekâ video promptu ve döngü tekniği.",
      en: "An abstract loop whose first and last frames match and that stays calm behind a headline: an AI video prompt and loop technique for a website hero.",
    },
    topics: ["motion", "ai-video", "web-design", "branding"],
    published: DAY,
    updated: DAY,
    status: "published",
    category: "motion-design",
    kind: "video",
    models: ["Veo", "Kling", "Runway", "Seedance"],
    purpose: {
      tr: "Bir web sitesinin açılış bölümünde, başlığın arkasında sessizce dönen bir video için. Dikkat çekmez, başı ve sonu belli olmaz, metnin okunmasını engellemez.",
      en: "For a video that plays quietly behind the headline in a website's opening section. It does not demand attention, shows no start or end, and does not get in the way of the text.",
    },
    prompt:
      "A seamless looping abstract background for a website hero, 16:9. Slow, soft folds of [MATERIAL LOOK] in [BASE COLOUR] move like heavy cloth under water, with a faint [ACCENT COLOUR] glow passing through the folds. The motion is continuous, gentle and periodic: the forms drift in one direction, from lower left to upper right, at constant speed, with no beginning, no climax and no ending. The final frame matches the first frame exactly so the clip can repeat without a visible cut. Camera: completely static, no zoom, no rotation. Light: soft, from above, low contrast; the left half of the frame stays darker and calmer because headline text will sit there. Fine, even texture with no banding. No objects, no particles popping in or out, no flashes, no text, no logos, no sudden changes of speed or brightness.",
    explanation: {
      tr: [
        "Döngüyü mümkün kılan şey hareketin türü. Prompt bu yüzden tek yönde, sabit hızda, başı ve doruğu olmayan periyodik bir hareket tarif ediyor. Bir olayı olan klip (bir şey belirir, patlar, kaybolur) döngüye sokulduğunda kesim yeri hemen görünür; sürekli akan bir doku ise affedicidir.",
        "\"The final frame matches the first frame exactly\" cümlesi niyeti söyler, ama tek başına garanti vermez. Asıl teknik şu: model ilk ve son kare girdisini destekliyorsa aynı görseli her ikisine de verirsin, model de o kareden çıkıp aynı kareye dönen bir hareket üretir. Desteklemiyorsa döngüyü kurguda kapatırsın (ipuçlarına bak).",
        "Geri kalan cümleler web kullanımı için: kamera tamamen sabit, kontrast düşük, kadrajın sol yarısı daha koyu ve sakin, çünkü başlık orada duracak. \"No banding\" notu da önemli: yumuşak degradeler sıkıştırıldığında şerit şerit görünebilir ve koyu arka plan videolarında bu hemen göze batar.",
      ],
      en: [
        "What makes a loop possible is the kind of motion. So the prompt describes periodic motion in one direction at constant speed, with no start and no peak. A clip with an event in it (something appears, bursts, vanishes) shows its cut as soon as it loops; a continuously flowing texture is forgiving.",
        "\"The final frame matches the first frame exactly\" states the intent but guarantees nothing on its own. The real technique: if the model accepts a start and an end frame, you supply the same image for both, and the model generates motion that leaves that frame and returns to it. If it does not, you close the loop in the edit (see the tips).",
        "The remaining sentences are for web use: a fully static camera, low contrast, and a darker, calmer left half because the headline will sit there. The note on banding matters too: soft gradients can show stripes once compressed, and on a dark background video that is quickly visible.",
      ],
    },
    settings: [
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Destekleniyorsa aynı görseli hem ilk hem son kare olarak ver", en: "Where supported, give the same image as both the start and the end frame" } },
      { label: { tr: "Süre", en: "Duration" }, value: { tr: "8-10 saniye: uzun döngü tekrarı daha az belli eder", en: "8 to 10 seconds: a longer loop makes the repeat less obvious" } },
      { label: { tr: "Hareket şiddeti", en: "Motion strength" }, value: { tr: "Düşük", en: "Low" } },
      { label: { tr: "Dışa aktarım", en: "Export" }, value: { tr: "Sessiz, web için sıkıştırılmış MP4 veya WebM, ayrıca bir poster görseli", en: "Muted MP4 or WebM compressed for the web, plus a poster image" } },
    ],
    variables: [
      { name: "MATERIAL LOOK", hint: { tr: "Dokunun hissi: \"ipek\", \"sıvı metal\", \"yumuşak duman\", \"buzlu cam\"", en: "The feel of the texture: \"silk\", \"liquid metal\", \"soft smoke\", \"frosted glass\"" } },
      { name: "BASE COLOUR", hint: { tr: "Sitenin zemin rengine yakın ana ton: \"neredeyse siyah lacivert\"", en: "The main tone, close to the site's background: \"near-black navy\"" } },
      { name: "ACCENT COLOUR", hint: { tr: "Kıvrımlardan geçen hafif ışığın rengi: \"soğuk camgöbeği\"", en: "The colour of the faint glow in the folds: \"cool cyan\"" } },
    ],
    tips: {
      tr: [
        "Tipik hata: son kare ilk kareyle tam eşleşmez ve döngü noktasında küçük bir sıçrama olur. Çözüm, kurguda: klibi ortadan ikiye böl, ikinci yarıyı başa al ve iki parçanın birleştiği yere bir saniyelik çapraz geçiş koy. Klibin başı ve sonu artık kesintisiz çekilmiş bitişik kareler olduğu için döngü temiz kapanır.",
        "İlk ve son kare desteği modele göre değişir. Bu yöntemi denemeden önce seçtiğin modelin güncel dokümantasyonuna bak.",
        "Arka plan videosu sayfanın hızını etkiler. Çözünürlüğü ihtiyacından büyük tutma, dosyayı sıkıştır ve video yüklenene kadar görünecek bir poster karesi ekle.",
        "Hareket azaltma tercihini açmış ziyaretçilere videonun yerine sabit kareyi göster (prefers-reduced-motion). Başlığın üzerinde okunurluğu en açık ve en koyu karede ayrı ayrı kontrol et.",
      ],
      en: [
        "The typical failure: the last frame does not quite match the first and there is a small jump at the loop point. The fix is in the edit: split the clip in half, move the second half to the front, and put a one-second crossfade where the two parts meet. The start and end of the clip are now neighbouring frames of continuous footage, so the loop closes cleanly.",
        "Start and end frame support varies by model. Read the current documentation of your model before trying that method.",
        "A background video affects page speed. Do not keep the resolution larger than you need, compress the file, and add a poster frame that shows until the video loads.",
        "Show a still frame instead of the video to visitors who have reduced motion turned on (prefers-reduced-motion). Check headline legibility separately on the lightest and the darkest frame.",
      ],
    },
    generator: {
      subject: "slow, soft folds of [MATERIAL LOOK] in [BASE COLOUR] with a faint [ACCENT COLOUR] glow passing through",
      environment: "abstract background, left half darker and calmer for headline text",
      action: "forms drift from lower left to upper right at constant speed, continuous and periodic, no beginning and no ending",
      camera: ["static"],
      lighting: ["soft-shadows"],
      mood: "calm",
      style: "3d-render",
      format: "16:9",
      duration: 8,
      motion: 1,
      cameraSpeed: "slow",
      realism: 3,
      startFrame: "the loop frame: soft folds of [MATERIAL LOOK] in [BASE COLOUR]",
      endFrame: "identical to the start frame, so the clip repeats without a visible cut",
      negative: "objects, particles popping in or out, flashes, text, logos, banding, sudden changes of speed or brightness, zoom, rotation",
    },
  },
];

import type { PromptEntry } from "@/content/hub/types";

// Image prompts for the craft categories: ai-image, photography, graphic-design.
//
// Model names are the makers' own, read on their pages on 2026-12-18:
//   Midjourney         https://www.midjourney.com (product name only: the version docs could not be read that day)
//   FLUX 3.1 Image     https://bfl.ai/models
//   ChatGPT Images 2.5 https://openai.com/index/introducing-chatgpt-images-2-5/
//   Nano Banana 3      https://aistudio.google.com/docs/image-generation
//   Ideogram 4.6       https://docs.ideogram.ai/create/models
//   Firefly Image 5    https://www.adobe.com/products/firefly.html
// Where a prompt leans on a feature (exact text, instruction-based editing,
// tiling, reference images) the tips send the reader to the model's current
// documentation instead of asserting which models have it.
const MJ = "Midjourney";
const FLUX = "FLUX 3.1 Image";
const GPT = "ChatGPT Images 2.5";
const NANO = "Nano Banana 3";
const IDEO = "Ideogram 4.6";
const FIREFLY = "Firefly Image 5";

const DAY = "2026-12-18";
const meta = { published: DAY, updated: DAY, status: "published" } as const;

export const craftPrompts: PromptEntry[] = [
  // ── ai-image ─────────────────────────────────────────────────────────────
  {
    key: "c-character-sheet",
    category: "ai-image",
    kind: "image",
    slug: { tr: "tutarli-karakter-sayfasi", en: "consistent-character-sheet" },
    title: {
      tr: "Tutarlı karakter sayfası: tek karakter, altı görünüm",
      en: "Consistent character sheet: one character, six views",
    },
    seoTitle: {
      tr: "Karakter sayfası promptu: tutarlı yapay zekâ karakteri",
      en: "Character sheet prompt for consistent AI characters",
    },
    description: {
      tr: "Aynı karakteri tek sayfada önden, yandan, arkadan ve yakın planda üreten prompt. Çıkan sayfayı sonraki görsellerde referans olarak kullanırsın.",
      en: "A prompt that draws one character from the front, side, back and in close-up on a single sheet, ready to reuse as a reference image for later scenes.",
    },
    topics: ["ai-image", "prompting", "branding", "ai-video"],
    models: [NANO, GPT, FLUX, MJ],
    purpose: {
      tr: "Bir karakteri sahneden sahneye aynı tutmanın en sağlam yolu, önce onu tek bir referans sayfasında sabitlemek. Bu prompt o sayfayı üretir: dört tam boy açı ve iki yüz yakın planı.",
      en: "The most reliable way to keep a character the same from scene to scene is to fix it on one reference sheet first. This prompt produces that sheet: four full-body angles and two close-ups of the face.",
    },
    prompt:
      "A character reference sheet of one single character: [CHARACTER DESCRIPTION], wearing [OUTFIT]. The same person appears six times on one sheet with identical face, hairstyle, body proportions and clothing in every view. Top row, full body, standing in a neutral pose: front view, three-quarter view, side profile, back view. Bottom row: one close-up of the face with a neutral expression and one close-up with [EXPRESSION]. All full-body figures at the same scale, feet aligned on one baseline, evenly spaced, nothing cropped. Plain light grey seamless background, soft even studio light with no hard shadows, so colours read true. Rendered as [STYLE]. No text, no labels, no props, no extra characters, no change of outfit between views.",
    explanation: {
      tr: [
        "Prompt önce karakteri ve kıyafeti tek cümlede tanımlıyor, hemen ardından asıl kuralı koyuyor: aynı kişi sayfada altı kez görünecek ve yüz, saç, vücut oranı ile kıyafet her görünümde aynı kalacak. Model bu cümleyi görmezse altı benzer ama farklı insan çizer.",
        "Görünümler satır satır sayılıyor: üstte dört tam boy açı (ön, üç çeyrek, profil, arka), altta iki yüz yakın planı. Sayıyı ve sırayı vermek, modelin rastgele bir kolaj yerine düzenli bir sayfa kurmasını sağlar. \"Aynı ölçek, ayaklar tek çizgide, hiçbir şey kesilmemiş\" kısmı da sayfayı sonradan kırpıp tek tek kullanabilmen için var.",
        "Açık gri fon ve gölgesiz, eşit ışık bilinçli bir tercih. Dramatik ışık güzel görünür ama rengi ve yüz hatlarını bozar; referans olarak kullanılacak bir sayfada renklerin doğru okunması gerekir. Sondaki dışlamalar, modelin sayfaya etiket, yazı ve aksesuar eklemesini engeller.",
      ],
      en: [
        "The prompt defines the character and the outfit in one sentence, then states the rule that matters: the same person appears six times, with face, hair, proportions and clothing identical in every view. Without that sentence a model draws six similar but different people.",
        "The views are counted row by row: four full-body angles on top (front, three-quarter, profile, back) and two close-ups of the face below. Giving the number and the order makes the model lay out a tidy sheet instead of a loose collage. The line about equal scale, one baseline and nothing cropped is there so you can cut the sheet into separate references later.",
        "The light grey backdrop and flat, even light are deliberate. Dramatic light looks good but distorts colour and facial structure, and a sheet used as a reference needs colours that read true. The exclusions at the end stop the model from adding labels, captions and accessories.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "3:2 veya 16:9 yatay; altı figür dikey kadraja sığmaz", en: "3:2 or 16:9 landscape; six figures do not fit a portrait frame" } },
      { label: { tr: "Çözünürlük", en: "Resolution" }, value: { tr: "Modelin verdiği en yüksek çözünürlük; yüzler küçük kaldığı için detay önemli", en: "The highest the model offers; the faces are small, so detail matters" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4 üret, altı görünümün en tutarlı olduğu sayfayı seç", en: "Generate 4 and keep the sheet where all six views agree best" } },
      { label: { tr: "Sonraki adım", en: "Next step" }, value: { tr: "Seçtiğin sayfayı yeni sahnelerde referans görsel olarak yükle", en: "Upload the chosen sheet as a reference image for new scenes" } },
    ],
    variables: [
      { name: "CHARACTER DESCRIPTION", hint: { tr: "Yaş aralığı, yapı, ten, saç rengi ve kesimi, ayırt edici bir özellik. Somut yaz: \"otuzlarında, uzun boylu, kısa kıvırcık siyah saçlı, sol kaşında yara izi olan kadın\".", en: "Age range, build, skin tone, hair colour and cut, one distinguishing feature. Be concrete: \"a tall woman in her thirties with short curly black hair and a scar through her left eyebrow\"." } },
      { name: "OUTFIT", hint: { tr: "Parça parça ve renkleriyle: \"hardal rengi yağmurluk, koyu gri pantolon, beyaz spor ayakkabı\".", en: "Piece by piece, with colours: \"a mustard raincoat, dark grey trousers, white trainers\"." } },
      { name: "EXPRESSION", hint: { tr: "İkinci yakın plandaki ifade: \"hafif bir gülümseme\", \"şaşkın\", \"kararlı\".", en: "The expression in the second close-up: \"a slight smile\", \"surprised\", \"determined\"." } },
      { name: "STYLE", hint: { tr: "Görsel dil: \"gerçekçi stüdyo fotoğrafı\", \"düz renkli 2D illüstrasyon\", \"yumuşak 3D animasyon karakteri\".", en: "The visual language: \"a realistic studio photograph\", \"a flat-colour 2D illustration\", \"a soft 3D animation character\"." } },
    ],
    tips: {
      tr: [
        "En sık hata: arka görünümde kıyafetin ya da saçın değişmesi. Düzeltmek için kıyafetin arkadan nasıl göründüğünü de yaz (\"arkada kapüşon, sırtta desen yok\").",
        "Karakteri üç dört belirgin özellikle tanımla. On beş detay yazarsan model her görünümde farklı birkaçını unutur ve tutarlılık düşer.",
        "Bu sayfa bir başlangıç noktası. Referans görsel desteği modele göre değişir; sayfayı referans olarak kullanmadan önce seçtiğin modelin güncel dokümantasyonuna bak.",
        "Yüzler çok küçük çıkarsa sayfayı ikiye böl: bir üretimde yalnızca dört tam boy, ayrı bir üretimde aynı tanımla yalnızca yüz yakın planları.",
      ],
      en: [
        "The usual failure is the outfit or hair changing in the back view. Fix it by describing the back as well (\"hood at the back, no print on the back panel\").",
        "Define the character with three or four strong features. With fifteen details the model forgets a different few in each view and consistency drops.",
        "The sheet is a starting point. Reference image support differs from model to model, so check your model's current documentation before you build a workflow on it.",
        "If the faces come out too small, split the sheet: one generation with the four full-body views only, another with the same description and only the close-ups.",
      ],
    },
    featured: 7,
    ...meta,
  },
  {
    key: "c-single-change-edit",
    category: "ai-image",
    kind: "image",
    slug: { tr: "tek-degisiklik-gorsel-duzenleme", en: "single-change-image-edit" },
    title: {
      tr: "Tek değişiklikli düzenleme: bir şeyi değiştir, gerisine dokunma",
      en: "Single-change edit: alter one thing, leave the rest alone",
    },
    seoTitle: {
      tr: "Görsel düzenleme promptu: yalnızca tek şeyi değiştir",
      en: "Image edit prompt: change one thing, keep the rest",
    },
    description: {
      tr: "Talimatla düzenleme yapan modeller için prompt: neyin değişeceğini ve neyin aynı kalacağını ayrı ayrı söyler, görselin geri kalanı bozulmaz.",
      en: "A prompt for instruction-based image editing: it names the one change and lists what must stay, so the rest of the picture is not redrawn.",
    },
    topics: ["ai-image", "prompting", "photography", "product"],
    models: [NANO, GPT, FLUX],
    purpose: {
      tr: "Hazır bir görselde tek bir şeyi değiştirmek için: bir ürünün rengi, bir duvarın malzemesi, gökyüzü. Prompt, modelin fırsat bulup bütün görseli yeniden yorumlamasını engellemek üzere kurulu.",
      en: "For changing one thing in an existing image: the colour of a product, the material of a wall, the sky. The prompt is built to stop the model from reinterpreting the whole picture while it is at it.",
    },
    prompt:
      "Edit the attached image. Change only one thing: [WHAT TO CHANGE] becomes [NEW STATE]. Keep everything else exactly as it is: the framing and crop, the camera angle and perspective, the position and shape of every other object, the people and their faces, the lighting direction, the shadows, the colour grade and the grain. The changed area must receive the same light as the rest of the scene, with matching shadow direction, reflections and sharpness, so the edit cannot be spotted. Do not restyle, relight, sharpen, upscale or recompose the image, and do not add or remove any other element. Return the image at the same aspect ratio as the original.",
    explanation: {
      tr: [
        "Bu bir betimleme değil, talimat. Bu yüzden \"görseli düzenle\" diye başlıyor ve değişikliği tek cümlede, önceki ve sonraki haliyle veriyor: şu, şuna dönüşecek. İki ayrı değişikliği aynı prompta koymak sonucu belirgin biçimde kötüleştirir; ikinci değişiklik için ikinci bir tur yap.",
        "Promptun uzun kısmı korunacakların listesi: kadraj, kamera açısı, diğer nesneler, yüzler, ışık yönü, gölgeler, renk ve gren. Düzenleme modelleri söylenmeyen şeyi serbest sayar. Ne kadar açık sayarsan, o kadar az şey kayar.",
        "Üçüncü kısım değişen alanın sahneye oturmasını istiyor: aynı ışık, aynı gölge yönü, aynı netlik. Yeni rengin ya da malzemenin yapıştırılmış gibi durmasının nedeni çoğu zaman budur. Son cümleler modelin kendiliğinden yaptığı \"iyileştirmeleri\" (keskinleştirme, yeniden ışıklandırma, yeniden kadrajlama) yasaklıyor.",
      ],
      en: [
        "This is an instruction, not a description. So it opens with \"edit the attached image\" and states the change in one sentence, with a before and an after: this becomes that. Two changes in one prompt give clearly worse results; run a second pass for the second change.",
        "The long part of the prompt is the list of what must be kept: framing, camera angle, other objects, faces, light direction, shadows, grade and grain. Editing models treat anything unmentioned as free to change. The more explicitly you list, the less drifts.",
        "The third part asks the changed area to sit in the scene: same light, same shadow direction, same sharpness. That is usually why a new colour or material looks pasted on. The last sentences forbid the improvements a model makes unasked: sharpening, relighting, recomposing.",
      ],
    },
    settings: [
      { label: { tr: "Girdi", en: "Input" }, value: { tr: "Düzenlenecek görsel, elindeki en yüksek çözünürlükte", en: "The image to edit, at the highest resolution you have" } },
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "Orijinalle aynı; modelde seçenek varsa elle de sabitle", en: "Same as the original; lock it by hand if the model lets you" } },
      { label: { tr: "Tur başına değişiklik", en: "Changes per pass" }, value: { tr: "1. Birden fazla değişiklik için ardışık turlar", en: "1. Use consecutive passes for more than one change" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "2 ile 4; orijinalle üst üste koyup karşılaştır", en: "2 to 4; overlay each on the original to compare" } },
    ],
    variables: [
      { name: "WHAT TO CHANGE", hint: { tr: "Değişecek şeyi yeriyle birlikte tarif et: \"soldaki koltuğun kumaşı\", \"arka duvardaki boya\", \"şişenin kapağı\".", en: "Name the thing with its position: \"the fabric of the armchair on the left\", \"the paint on the back wall\", \"the cap of the bottle\"." } },
      { name: "NEW STATE", hint: { tr: "Yeni hali somut yaz: \"koyu yeşil kadife\", \"brüt beton\", \"mat siyah metal\".", en: "The new state, concretely: \"dark green velvet\", \"raw concrete\", \"matte black metal\"." } },
    ],
    tips: {
      tr: [
        "Bu prompt, görseli talimatla düzenleyebilen bir model ister. Her model ve her sürüm bunu desteklemez; kullanmadan önce seçtiğin modelin güncel dokümantasyonunda düzenleme özelliğine bak.",
        "En sık hata: yüzlerin ve küçük yazıların sessizce yeniden çizilmesi. Sonucu orijinalin üstüne katman olarak koy, yüzde 50 opaklıkta aç kapa; kayan yerler hemen görünür.",
        "Kayma varsa değişen alanı maskeyle kendin birleştir: düzenlenmiş görselden yalnızca o bölgeyi al, gerisini orijinalden bırak. En temiz sonuç çoğu zaman budur.",
        "Aynı görseli üst üste çok kez düzenleme. Her tur biraz detay kaybettirir; üç değişiklik gerekiyorsa her seferinde orijinale en yakın sürümden devam et.",
      ],
      en: [
        "This prompt needs a model that can edit an image from an instruction. Not every model or version does, so look up the editing feature in your model's current documentation first.",
        "The usual failure is faces and small lettering being quietly redrawn. Put the result on a layer above the original and toggle it at 50 percent opacity; anything that moved shows at once.",
        "If things drifted, composite the change yourself with a mask: take only that region from the edited image and keep the rest from the original. That is often the cleanest result.",
        "Do not stack many edits on the same file. Each pass loses a little detail, so when you need three changes, always continue from the version closest to the original.",
      ],
    },
    featured: 8,
    ...meta,
  },
  {
    key: "c-architecture-exterior-massing",
    category: "ai-image",
    kind: "image",
    slug: { tr: "kutle-tarifinden-mimari-dis-cephe", en: "architectural-exterior-from-massing" },
    title: {
      tr: "Kütle tarifinden fotogerçekçi mimari dış cephe",
      en: "Photoreal architectural exterior from a massing description",
    },
    seoTitle: {
      tr: "Mimari dış cephe promptu: kütleden fotogerçekçi görsel",
      en: "Architectural exterior prompt from a massing brief",
    },
    description: {
      tr: "Binanın kütlesini, malzemesini ve günün saatini tarif edip göz hizasından fotogerçekçi bir dış cephe görseli üreten prompt. Erken tasarım aşaması için.",
      en: "Describe the massing, the materials and the hour, and get a photoreal eye-level exterior. Made for early design stages, before a model exists.",
    },
    topics: ["ai-image", "architecture", "real-estate", "photography"],
    models: [MJ, FLUX, NANO, GPT],
    purpose: {
      tr: "Henüz 3D modeli olmayan bir yapının nasıl duracağını görmek için: konsept aşamasında atmosfer, malzeme ve ışık denemesi. Kütleyi sen tarif edersin, prompt onu bir mimari fotoğrafçının çekeceği kareye çevirir.",
      en: "For seeing how a building might stand before a 3D model exists: a study of atmosphere, material and light at concept stage. You describe the massing, the prompt turns it into the frame an architectural photographer would take.",
    },
    prompt:
      "Photorealistic exterior photograph of a [BUILDING TYPE] in [LOCATION AND CLIMATE]. Massing: [MASSING DESCRIPTION]. Facade materials: [MATERIALS], with visible joints, slight weathering and real reflections in the glazing. Seen from eye level at street height, about 1.6 metres, from a three-quarter angle that shows two facades, with vertical lines kept parallel as with a shift lens. Time: [TIME OF DAY], with the sun low from the [SUN DIRECTION], long soft shadows and warm interior lights just visible through the windows. Foreground of [GROUND SURFACE] with native planting, and two or three small human figures for scale, slightly motion blurred. Calm, documentary architectural photography, natural colour, moderate contrast. No fisheye distortion, no oversaturated sky, no lens flare, no text or signage.",
    explanation: {
      tr: [
        "Prompt bir mimarın brif verdiği sırayı izliyor: yapı tipi ve yer, sonra kütle, sonra malzeme. Kütleyi ayrı bir etiketle (\"Massing:\") vermek önemli; model o cümleyi binanın biçimi olarak okur ve atmosfer kelimeleriyle karıştırmaz. \"Görünür derzler, hafif yıpranma\" ifadesi cepheyi maket gibi pürüzsüz olmaktan kurtarır.",
        "Kamera tarifi insan gözüne göre: 1,6 metre yükseklik, iki cepheyi gösteren üç çeyrek açı, paralel düşeyler. Düşeylerin paralel kalması mimari fotoğrafın en tanınır özelliği; bu satır olmadan bina arkaya doğru devrilir.",
        "Günün saati tek kelimeyle bırakılmıyor: güneşin yönü, gölgelerin uzunluğu ve içeriden sızan ışık da yazılıyor. Ölçek için iki üç küçük insan figürü, önde zemin ve bitki var. Dışlamalar, yapay zekâ mimari görsellerinin tipik kusurlarını hedefliyor: balık gözü, aşırı doygun gökyüzü ve uydurma tabela yazıları.",
      ],
      en: [
        "The prompt follows the order of an architect's brief: building type and place, then massing, then materials. Giving the massing its own label matters: the model reads that sentence as the form of the building and does not mix it with atmosphere words. \"Visible joints, slight weathering\" keeps the facade from looking as smooth as a scale model.",
        "The camera is described from a human position: 1.6 metres high, a three-quarter angle showing two facades, verticals parallel. Parallel verticals are the most recognisable trait of architectural photography; without that line the building leans backwards.",
        "The time of day is not left as one word: the direction of the sun, the length of the shadows and the light from inside are spelled out. Two or three small figures give scale, and the foreground gets a surface and planting. The exclusions target the usual flaws of AI architecture images: fisheye, an oversaturated sky and invented signage.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "3:2 yatay; yüksek yapılar için 4:5 dikey", en: "3:2 landscape; 4:5 portrait for tall buildings" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4; önce kütlesi doğru olanı seç, ışığı sonra ayarla", en: "4; pick the one with the right massing first, tune light after" } },
      { label: { tr: "Referans görsel", en: "Reference image" }, value: { tr: "Varsa eskiz ya da kütle modeli ekran görüntüsü; biçim çok daha sadık kalır", en: "A sketch or a massing model screenshot if you have one; the form holds far better" } },
      { label: { tr: "Stil ayarı", en: "Stylisation" }, value: { tr: "Düşük tut; yüksek değerler cepheyi süsler ve kütleyi değiştirir", en: "Keep it low; high values decorate the facade and alter the massing" } },
    ],
    variables: [
      { name: "BUILDING TYPE", hint: { tr: "\"üç katlı müstakil konut\", \"sekiz katlı ofis binası\", \"tek katlı bağ evi\".", en: "\"a three-storey detached house\", \"an eight-storey office building\", \"a single-storey vineyard house\"." } },
      { name: "LOCATION AND CLIMATE", hint: { tr: "Yer ve iklim: \"Ege kıyısında kuru bir yamaç\", \"yağmurlu bir kuzey şehrinde köşe parsel\".", en: "Place and climate: \"a dry hillside on the Aegean coast\", \"a corner plot in a rainy northern city\"." } },
      { name: "MASSING DESCRIPTION", hint: { tr: "Biçimi geometriyle anlat: \"birbirine dik iki dikdörtgen prizma, üstteki 3 metre konsol çıkıyor, düz çatı, zemin kat geri çekilmiş\".", en: "Describe the form as geometry: \"two rectangular volumes at right angles, the upper one cantilevering 3 metres, flat roof, recessed ground floor\"." } },
      { name: "MATERIALS", hint: { tr: "En fazla üç malzeme: \"açık renk brüt beton, koyu ahşap kaplama, bronz doğrama\".", en: "Three materials at most: \"pale board-marked concrete, dark timber cladding, bronze window frames\"." } },
      { name: "TIME OF DAY", hint: { tr: "\"gün batımından yirmi dakika önce\", \"bulutlu bir öğle\", \"mavi saat\".", en: "\"twenty minutes before sunset\", \"an overcast noon\", \"blue hour\"." } },
      { name: "SUN DIRECTION", hint: { tr: "Kadraja göre: \"soldan\", \"kameranın arkasından\", \"binanın arkasından\".", en: "Relative to the frame: \"left\", \"behind the camera\", \"behind the building\"." } },
      { name: "GROUND SURFACE", hint: { tr: "\"ıslak arnavut kaldırımı\", \"çakıl yol\", \"kuru ot ve taş\".", en: "\"wet cobblestones\", \"a gravel drive\", \"dry grass and stone\"." } },
    ],
    tips: {
      tr: [
        "En sık hata: modelin kat sayısını ve pencere düzenini kendince değiştirmesi. Kat sayısını rakamla yaz ve kütle cümlesini kısa, geometrik tut; sıfat ekledikçe biçim kayar.",
        "Bu görsel bir tasarım kararı değil, atmosfer çalışmasıdır. Ölçü, oran ve detay doğru değildir; sunumda \"konsept görseli\" olarak adlandır.",
        "Aynı binayı farklı saatlerde görmek için yalnızca zaman ve güneş yönü satırını değiştir, gerisine dokunma. Böylece kareler birbiriyle karşılaştırılabilir kalır.",
        "İnsan figürleri bozuk çıkıyorsa onları tamamen çıkar ve ölçeği bir kapı, bir bisiklet ya da bir bankla ver.",
      ],
      en: [
        "The usual failure is the model changing the number of floors and the window layout on its own. Write the floor count as a number and keep the massing sentence short and geometric; every adjective you add loosens the form.",
        "This image is an atmosphere study, not a design decision. Dimensions, proportions and details are not accurate, so label it a concept image when you present it.",
        "To see the same building at different hours, change only the time and sun direction and touch nothing else. The frames then stay comparable.",
        "If the human figures come out malformed, remove them and give scale with a door, a bicycle or a bench instead.",
      ],
    },
    ...meta,
  },
  {
    key: "c-isometric-web-scene",
    category: "ai-image",
    kind: "image",
    slug: { tr: "web-bolumu-icin-izometrik-3d-sahne", en: "isometric-3d-scene-for-web-section" },
    title: {
      tr: "Web sitesi bölümü için izometrik 3D sahne",
      en: "Isometric 3D scene for a website section",
    },
    seoTitle: {
      tr: "İzometrik 3D promptu: web sitesi bölümü için sahne",
      en: "Isometric 3D prompt for a website section image",
    },
    description: {
      tr: "Bir özelliği ya da hizmeti küçük bir izometrik dioramayla anlatan prompt. Tek renk fonlu, kolayca dekupe edilen, marka rengine bağlı bir görsel verir.",
      en: "A prompt for a small isometric diorama that explains a feature or service: one brand accent, a flat backdrop and an object that is easy to cut out.",
    },
    topics: ["ai-image", "3d", "web-design", "ui-ux"],
    models: [MJ, GPT, FLUX, IDEO],
    purpose: {
      tr: "Özellik kartları, \"nasıl çalışır\" adımları ve boş durum ekranları için: stok illüstrasyon yerine markanın rengini taşıyan, aynı ailedenmiş gibi duran izometrik sahneler üretir.",
      en: "For feature cards, how-it-works steps and empty states: isometric scenes that carry the brand colour and look like one family, in place of stock illustration.",
    },
    prompt:
      "An isometric 3D illustration of [SCENE SUBJECT], built as a small diorama on a floating rounded platform. True isometric view with no perspective convergence, camera 30 degrees above the horizon, the whole scene centred with generous empty space around it. Objects are simplified, with softly bevelled edges and consistent proportions, made of a matte clay-like material with a few glossy accents. Palette limited to [BRAND COLOUR] as the single accent, two neutral greys and off-white. One soft key light from the upper left, a gentle contact shadow under the platform, no harsh highlights. Solid flat background in [BACKGROUND COLOUR], so the image can be cut out and placed on a web page. Tidy, quiet, friendly. No text, no logos, no people, no background gradient, no clutter.",
    explanation: {
      tr: [
        "Sahne \"yüzen bir platform üzerinde küçük diorama\" olarak tarif ediliyor. Bu, modele net bir sınır verir: her şey platformun üstünde biter, kenarlardan taşan nesne olmaz. Web sayfasına yerleştirilecek bir görsel için bu sınır şart.",
        "\"Perspektif daralması olmayan gerçek izometrik görünüm\" ve 30 derecelik kamera açısı, seride üreteceğin bütün görsellerin aynı açıdan bakmasını sağlar. Açı her görselde değişirse yan yana durdukları anda fark edilir.",
        "Palet tek vurgu rengi, iki gri ve kırık beyazla sınırlanıyor. Malzeme (mat, kil benzeri) ve ışık (sol üstten tek yumuşak ışık) da sabit. Bu üç sabit, konuyu değiştirdiğinde bile görsellerin aynı aileye ait görünmesini sağlar. Düz fon ise dekupeyi kolaylaştırır.",
      ],
      en: [
        "The scene is described as a small diorama on a floating platform. That gives the model a clear boundary: everything ends on the platform and nothing spills over the edges. An image that will sit in a web layout needs that boundary.",
        "\"True isometric view with no perspective convergence\" and the 30 degree camera keep every image in a series looking from the same angle. If the angle shifts between images, it shows the moment they sit side by side.",
        "The palette is held to one accent, two greys and off-white. The material (matte, clay-like) and the light (one soft source from the upper left) are fixed too. Those three constants make the images read as one family even when the subject changes. The flat backdrop makes the cut-out easy.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "1:1 kartlar için, 4:3 geniş bölümler için", en: "1:1 for cards, 4:3 for wider sections" } },
      { label: { tr: "Seri tutarlılığı", en: "Series consistency" }, value: { tr: "İlk beğendiğin görseli sonrakilerde stil referansı olarak kullan", en: "Use the first image you like as the style reference for the next ones" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4; en sade olanı seç", en: "4; choose the simplest" } },
      { label: { tr: "Dışa aktarım", en: "Export" }, value: { tr: "Fonu kaldırıp şeffaf WebP ya da PNG olarak kaydet", en: "Remove the backdrop and save as transparent WebP or PNG" } },
    ],
    variables: [
      { name: "SCENE SUBJECT", hint: { tr: "Anlatılan şeyin nesne karşılığı: \"üzerinde paketler olan bir konveyör ve küçük bir depo\", \"grafikli bir ekran, bir takvim ve bir zarf\".", en: "The idea as objects: \"a conveyor with parcels and a small warehouse\", \"a screen with a chart, a calendar and an envelope\"." } },
      { name: "BRAND COLOUR", hint: { tr: "Rengi adıyla ve tonuyla yaz: \"canlı limon yeşili\", \"derin kobalt mavisi\". Hex kodu her modelde güvenilir çalışmaz.", en: "Name the colour and its tone: \"vivid lime green\", \"deep cobalt blue\". Hex codes are not reliable in every model." } },
      { name: "BACKGROUND COLOUR", hint: { tr: "Sitenin zemin rengi ya da dekupe için kolay ayrışan düz bir renk: \"kırık beyaz\", \"çok koyu gri\".", en: "The site's own ground colour, or a flat colour that separates easily for the cut-out: \"off-white\", \"very dark grey\"." } },
    ],
    tips: {
      tr: [
        "En sık hata: sahnenin kalabalıklaşması. Konuyu en fazla üç dört nesneyle tarif et; küçük boyutta görünecek bir görselde beşinci nesne okunmaz.",
        "Model ekranlara ve tabelalara uydurma yazı koyar. \"Yazı yok\" yetmezse ekranları \"boş, düz renkli\" diye ayrıca tarif et, gerekirse gerçek arayüzü sonradan sen yerleştir.",
        "Vurgu rengi tutmadıysa görseli üretip rengi sonradan ton kaydırmayla markanın tam değerine çek. Düz, mat yüzeylerde bu temiz sonuç verir.",
        "Karanlık temalı bir sitede kullanacaksan fonu da koyu iste. Açık fonda üretilmiş bir görselin kenarında dekupeden sonra açık renk hale kalır.",
      ],
      en: [
        "The usual failure is a crowded scene. Describe the subject with three or four objects at most; in an image shown small, a fifth object cannot be read.",
        "Models put invented lettering on screens and signs. If \"no text\" is not enough, describe the screens as \"blank, flat colour\" and place the real interface yourself afterwards.",
        "If the accent colour is off, generate anyway and shift the hue to the exact brand value afterwards. On flat, matte surfaces that comes out clean.",
        "For a dark site, ask for a dark backdrop too. An image generated on a light backdrop keeps a light halo around its edges after the cut-out.",
      ],
    },
    ...meta,
  },

  // ── photography ──────────────────────────────────────────────────────────
  {
    key: "c-studio-product-three-light",
    category: "photography",
    kind: "image",
    slug: { tr: "uc-isikli-studyo-urun-fotografi", en: "three-light-studio-product-photo" },
    title: {
      tr: "Üç ışıklı stüdyo ürün fotoğrafı: ana, dolgu, kontur",
      en: "Three-light studio product photo: key, fill and rim",
    },
    seoTitle: {
      tr: "Stüdyo ürün fotoğrafı promptu: üç ışıklı kurulum",
      en: "Studio product photo prompt with a three-light setup",
    },
    description: {
      tr: "Ana ışık, dolgu ve kontur ışığını tek tek tarif eden stüdyo ürün fotoğrafı promptu. Fon, yüzey yansıması ve başlık boşluğu dahil.",
      en: "A studio product photo prompt that places the key, the fill and the rim light one by one, with backdrop, surface reflection and room for a headline.",
    },
    topics: ["photography", "product", "ai-image", "marketing"],
    models: [MJ, FLUX, FIREFLY, NANO],
    purpose: {
      tr: "Katalog, ürün sayfası ve reklam için temiz bir stüdyo karesi. \"Stüdyo ışığı\" demek yerine ışıkları bir fotoğrafçının kuracağı gibi konumlarıyla verir; sonuç bu yüzden tahmin edilebilir olur.",
      en: "A clean studio frame for a catalogue, a product page or an ad. It places the lights by position, as a photographer would set them, instead of saying \"studio lighting\", which is why the result is predictable.",
    },
    prompt:
      "Studio product photograph of [PRODUCT], made of [MATERIAL AND FINISH], standing on [SURFACE] in front of a seamless [BACKDROP COLOUR] paper backdrop. Camera at product height, straight on, the product centred with clear space above it for a headline. Shot on a 100mm macro lens at f/11, the whole product sharp from front to back. Lighting: a large softbox as key from the left at 45 degrees, a white reflector card as fill on the right, and a narrow strip light from behind on the right drawing a thin rim along the edge. One clean, long highlight runs down the product, and a soft reflection sits beneath it on the surface. Accurate colour, neutral white balance, fine material texture. No props, no hands, no invented text on the product, no dust or fingerprints.",
    explanation: {
      tr: [
        "Prompt ürünü malzemesiyle birlikte tanıtıyor, çünkü ışığın nasıl davranacağını malzeme belirler: mat seramik ile parlak cam aynı kurulumda bambaşka görünür. Ardından sahne geliyor: yüzey ve kesintisiz kâğıt fon.",
        "Kamera bölümü üç karar içeriyor. Ürün hizasında, tam karşıdan bakış ürünü çarpıtmaz. 100mm makro oranları doğru tutar. f/11 ise ürünün önünü de arkasını da net bırakır; yapay zekâ ürün görsellerinde en sık görülen kusur, ürünün yarısının gereksiz yere bulanık olmasıdır.",
        "Işık üç parçaya ayrılıyor ve her birinin işi söyleniyor: soldan 45 derece softbox biçimi verir, sağdaki beyaz kart gölgeyi açar, arkadan gelen şerit ışık kenara ince bir çizgi çekip ürünü fondan ayırır. \"Tek, temiz, uzun parlama\" ve yüzeydeki yumuşak yansıma, kurulumun gözle görülen sonucunu tarif eder; model ışık adlarından çok bu sonucu izler.",
      ],
      en: [
        "The prompt introduces the product together with its material, because the material decides how light behaves: matte ceramic and glossy glass look completely different under the same setup. Then comes the set: the surface and a seamless paper backdrop.",
        "The camera section holds three decisions. Product height and a straight-on view avoid distortion. A 100mm macro keeps proportions true. And f/11 keeps the front and the back of the product sharp; the most common flaw in AI product images is half the product needlessly out of focus.",
        "The light is split into three parts, each with a job: the softbox at 45 degrees from the left gives shape, the white card on the right opens the shadow, and the strip light from behind draws a thin line that separates the product from the backdrop. \"One clean, long highlight\" and the soft reflection describe the visible result of the setup, and a model follows that result more than the names of the lights.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "4:5 dikey; pazar yeri görselleri için 1:1", en: "4:5 portrait; 1:1 for marketplace images" } },
      { label: { tr: "Referans görsel", en: "Reference image" }, value: { tr: "Gerçek bir ürün için ürünün kendi fotoğrafını ekle; yalnızca metinle gerçek ürünün aynısı çıkmaz", en: "For a real product add its own photo; text alone will not reproduce it" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4; parlamanın tek ve kesintisiz olduğu kareyi seç", en: "4; pick the frame where the highlight is single and unbroken" } },
      { label: { tr: "Stil ayarı", en: "Stylisation" }, value: { tr: "Düşük; ürün görselinde yorum istemezsin", en: "Low; you do not want interpretation in a product shot" } },
    ],
    variables: [
      { name: "PRODUCT", hint: { tr: "Ürün ve biçimi: \"silindirik bir cilt bakım şişesi, pompalı\", \"el yapımı seramik kupa\".", en: "The product and its shape: \"a cylindrical skincare bottle with a pump\", \"a handmade ceramic mug\"." } },
      { name: "MATERIAL AND FINISH", hint: { tr: "\"buzlu cam ve mat alüminyum kapak\", \"sırlı, benekli krem seramik\".", en: "\"frosted glass with a matte aluminium cap\", \"glazed, speckled cream ceramic\"." } },
      { name: "SURFACE", hint: { tr: "\"parlak siyah akrilik\", \"açık renk traverten bir blok\", \"mat beyaz bir masa\". Parlak yüzey belirgin yansıma verir.", en: "\"glossy black acrylic\", \"a pale travertine block\", \"a matte white table\". A glossy surface gives a distinct reflection." } },
      { name: "BACKDROP COLOUR", hint: { tr: "Ürünle kontrast kuran sakin bir renk: \"sıcak gri\", \"soluk adaçayı yeşili\".", en: "A calm colour that contrasts with the product: \"warm grey\", \"pale sage green\"." } },
    ],
    tips: {
      tr: [
        "En sık hata: ürünün üzerinde uydurma, okunmayan etiket yazıları. Gerçek etiketi sonradan kendin yerleştir ya da ürünün fotoğrafını referans olarak ver.",
        "Parlak ve yansıtıcı ürünlerde (krom, cam) ana ışığı \"büyük ve yumuşak\" diye vurgula. Küçük ışık kaynağı yüzeyde sert, dağınık noktalar bırakır.",
        "Koyu ürünü koyu fonda çekiyorsan kontur ışığı vazgeçilmezdir; o satırı çıkarırsan ürün fona karışır.",
        "Gerçek bir ürünü satarken yapay zekâ görselinin ürünü olduğundan farklı göstermediğinden emin ol: renk, oran ve malzeme gerçeğiyle aynı olmalı.",
      ],
      en: [
        "The usual failure is invented, unreadable label text on the product. Place the real label yourself afterwards, or give the product's photo as a reference.",
        "For glossy and reflective products (chrome, glass) stress that the key is \"large and soft\". A small source leaves hard, scattered spots on the surface.",
        "With a dark product on a dark backdrop the rim light is essential; take that line out and the product merges with the background.",
        "When you sell a real product, make sure the AI image does not show it as something it is not: colour, proportion and material must match the real thing.",
      ],
    },
    ...meta,
  },
  {
    key: "c-environmental-portrait-35mm",
    category: "photography",
    kind: "image",
    slug: { tr: "35mm-cevresel-portre", en: "35mm-environmental-portrait" },
    title: {
      tr: "Çevresel portre: 35mm, f/2.8, iş yerinde bir insan",
      en: "Environmental portrait: 35mm, f/2.8, a person at work",
    },
    seoTitle: {
      tr: "Çevresel portre promptu: 35mm lens ve alan derinliği",
      en: "Environmental portrait prompt: 35mm lens and depth",
    },
    description: {
      tr: "Bir insanı çalıştığı ortamla birlikte gösteren portre promptu. 35mm lens, f/2.8 ve tek pencere ışığıyla mekân okunur kalır, yüz net olur.",
      en: "A portrait prompt that shows a person together with the place they work in. A 35mm lens at f/2.8 and one window keep the room readable and the face sharp.",
    },
    topics: ["photography", "ai-image", "camera", "branding"],
    models: [MJ, FLUX, FIREFLY],
    purpose: {
      tr: "\"Hakkımızda\" sayfaları, röportaj görselleri ve marka hikâyeleri için kurgusal bir portre: kişi kadar mekân da anlatır. Stüdyo portresinden farkı, arka planın bilgi taşımasıdır.",
      en: "A fictional portrait for about pages, interview visuals and brand stories, where the place tells as much as the person. Unlike a studio portrait, the background carries information.",
    },
    prompt:
      "Environmental portrait of [PERSON DESCRIPTION], a [PROFESSION], in [WORKPLACE]. The subject stands slightly left of centre, framed from the waist up, hands busy with [TOOL OR OBJECT], looking toward the camera with a relaxed, unposed expression. Shot on a 35mm lens at f/2.8 from about two metres: the face is sharp, while the tools of the trade behind stay readable but soft. Light comes from a single large window on the right and falls off into shadow on the far side of the face, with one warm practical lamp glowing in the background. Muted natural colours, real skin texture with pores and small imperfections, slight film grain. Honest, quiet, documentary mood. No beauty retouching, no studio backdrop, no extra people, no text.",
    explanation: {
      tr: [
        "Çevresel portrede konu iki parçadır: kişi ve yer. Prompt ikisini aynı cümlede veriyor, sonra kişiye bir iş buluyor: elleri bir aletle meşgul. Elleri boş duran bir insan poz verir; elinde iş olan insan doğal durur.",
        "Lens seçimi bu promptun merkezi. 35mm, kişiyi belden yukarı alırken mekânı da kadraja sokar. f/2.8 arka planı yumuşatır ama eritmez; \"okunur ama yumuşak\" ifadesi tam bunu ister. 85mm ve f/1.4 yazsaydık mekân bir renk lekesine dönerdi ve portrenin çevresel tarafı kaybolurdu.",
        "Işık tek pencereden geliyor ve yüzün öbür yanında gölgeye düşüyor; bu, yüze hacim verir. Arkadaki sıcak lamba derinlik ve renk karşıtlığı ekler. Son bölüm cildi koruyor: gözenekler, küçük kusurlar, hafif gren. \"Güzellik rötuşu yok\" satırı, modellerin varsayılan plastik cilt eğilimine karşı duruyor.",
      ],
      en: [
        "An environmental portrait has two subjects: the person and the place. The prompt gives both in one sentence, then gives the person something to do: hands busy with a tool. Someone with empty hands poses; someone with a task looks natural.",
        "The lens is the centre of this prompt. At 35mm the person is framed from the waist up and the room still gets into the frame. f/2.8 softens the background without dissolving it, which is exactly what \"readable but soft\" asks for. An 85mm at f/1.4 would turn the room into a smear of colour and the environmental part of the portrait would be gone.",
        "The light comes from one window and falls into shadow on the far side of the face, which gives the face volume. The warm lamp behind adds depth and colour contrast. The last part protects the skin: pores, small imperfections, slight grain. \"No beauty retouching\" pushes against the plastic skin that models default to.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "3:2 yatay; mekân için yatay kadraj daha çok yer açar", en: "3:2 landscape; a horizontal frame leaves more room for the place" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4; elleri ve gözleri en doğal olanı seç", en: "4; pick the one with the most natural hands and eyes" } },
      { label: { tr: "Stil ayarı", en: "Stylisation" }, value: { tr: "Düşük ya da modelin ham, fotoğrafa yakın modu", en: "Low, or the model's raw, photo-like mode" } },
      { label: { tr: "Alternatif kadraj", en: "Alternative framing" }, value: { tr: "Tam boy için 28mm ve üç metre, yakın portre için 50mm ve f/2", en: "28mm from three metres for full length, 50mm at f/2 for a closer portrait" } },
    ],
    variables: [
      { name: "PERSON DESCRIPTION", hint: { tr: "Kurgusal bir kişi: yaş aralığı, saç, kıyafet. \"ellili yaşlarında, kır saçlı, lacivert iş önlüklü bir adam\". Gerçek bir kişinin adını yazma.", en: "A fictional person: age range, hair, clothing. \"a man in his fifties with grey hair and a navy work apron\". Do not name a real person." } },
      { name: "PROFESSION", hint: { tr: "\"lutiye\", \"fırıncı\", \"mimar\", \"bisiklet tamircisi\".", en: "\"luthier\", \"baker\", \"architect\", \"bicycle mechanic\"." } },
      { name: "WORKPLACE", hint: { tr: "Mekânı iki üç somut nesneyle kur: \"duvarında yarım kalmış kemanlar asılı dar bir atölye\".", en: "Build the place with two or three concrete things: \"a narrow workshop with unfinished violins hanging on the wall\"." } },
      { name: "TOOL OR OBJECT", hint: { tr: "Ellerin tuttuğu şey: \"bir oyma bıçağı\", \"un serpilmiş bir hamur\", \"bir maket\".", en: "What the hands hold: \"a carving knife\", \"a floured piece of dough\", \"a scale model\"." } },
    ],
    tips: {
      tr: [
        "En sık hata eller: fazla parmak ya da aletle kaynaşmış parmaklar. Elin tuttuğu nesneyi basit seç, sonuç bozuksa elleri kadrajın dışına al (\"göğüsten yukarı\").",
        "Kişi kameraya değil işine baksın istersen yalnızca bakış cümlesini değiştir. İşe bakan portre daha belgesel, kameraya bakan daha tanıtım havası verir.",
        "Bu prompt kurgusal bir insan üretir. Ekibindeki gerçek birini göstermek istiyorsan yapılacak şey onun gerçek fotoğrafını çekmektir; üretilmiş bir yüzü gerçek bir çalışan gibi sunma.",
        "Cilt hâlâ fazla pürüzsüzse gren ve doku cümlesini promptun başına taşı. Çoğu model baştaki ifadelere daha çok ağırlık verir.",
      ],
      en: [
        "The usual failure is hands: extra fingers, or fingers fused with the tool. Choose a simple object to hold, and if it still breaks, frame the hands out (\"from the chest up\").",
        "If you want the person looking at the work and not at the camera, change only the gaze sentence. Looking at the work reads as documentary, looking at the camera reads as a profile piece.",
        "This prompt produces a fictional person. To show a real member of your team, photograph them; do not present a generated face as a real employee.",
        "If the skin is still too smooth, move the grain and texture sentence to the start of the prompt. Most models weigh the opening phrases more.",
      ],
    },
    ...meta,
  },
  {
    key: "c-overhead-food-window-light",
    category: "photography",
    kind: "image",
    slug: { tr: "tepeden-yemek-fotografi-pencere-isigi", en: "overhead-food-photo-window-light" },
    title: {
      tr: "Tepeden yemek fotoğrafı: tek pencere, doğal ışık",
      en: "Overhead food photograph: one window, natural light",
    },
    seoTitle: {
      tr: "Yemek fotoğrafı promptu: tepeden, pencere ışığıyla",
      en: "Food photography prompt: overhead, window light",
    },
    description: {
      tr: "Tabağı tam tepeden, tek pencereden gelen gün ışığıyla gösteren yemek fotoğrafı promptu. Menü, sosyal medya ve yazı alanı bırakan kadraj için.",
      en: "A food photography prompt for a true overhead shot lit by one window. The frame leaves room for copy, for menus and social posts.",
    },
    topics: ["photography", "ai-image", "social-media", "instagram"],
    models: [MJ, FLUX, GPT, FIREFLY],
    purpose: {
      tr: "Menü tasarımı, sosyal medya gönderisi ya da tarif görseli için bir taslak kare. Flaşlı, her yeri parlak reklam görüntüsü yerine masada, pencere kenarında çekilmiş gibi duran bir fotoğraf hedefler.",
      en: "A draft frame for a menu layout, a social post or a recipe visual. It aims for a photograph that looks taken at a table by a window, not a flash-lit advertising image with shine everywhere.",
    },
    prompt:
      "Overhead food photograph of [DISH] served on [TABLEWARE], on [TABLE SURFACE]. Camera directly above, perfectly parallel to the table, the plate placed off-centre on the lower left third, with [SUPPORTING ITEMS] partly cut by the frame edges and the right side of the table kept clear. Shot on a 50mm lens at f/5.6, so everything on the table plane is sharp. Soft daylight from one window on the left side of the frame, no fill, so shadows fall to the right and give the food shape. The food looks freshly served: a little steam or gloss, a few crumbs, one spoonful already taken. Natural, slightly muted colours, with the dish as the strongest colour in the frame. No hands, no floating cutlery, no text, no artificial sheen.",
    explanation: {
      tr: [
        "Tepeden çekimde derinlik yoktur, bu yüzden her şey yerleşimle çözülür. Prompt tabağı sol alt üçte bire koyuyor, yan öğeleri kadraj kenarından kestiriyor ve masanın sağ tarafını boş bırakıyor. Kesilen öğeler karenin masanın yalnızca bir parçası olduğu hissini verir; boş alan ise başlık ya da fiyat için hazır durur.",
        "\"Masaya tam paralel\" ifadesi önemli: modeller tepeden çekimi çoğu zaman hafif eğik verir ve tabak oval görünür. 50mm ve f/5.6, masa düzlemindeki her şeyin net olmasını sağlar; tepeden çekimde bulanıklığın bir anlamı yoktur.",
        "Işık soldaki tek pencereden geliyor ve dolgu yok. Gölgelerin sağa düşmesi yemeğe hacim verir; her yönden aydınlatılmış yemek düz ve plastik görünür. \"Bir kaşık alınmış, birkaç kırıntı\" gibi küçük düzensizlikler de karenin kurulmuş değil yaşanmış görünmesi için.",
      ],
      en: [
        "An overhead shot has no depth, so everything is solved by placement. The prompt puts the plate on the lower left third, lets the supporting items be cut by the frame and keeps the right side of the table clear. Cropped items suggest the frame is only part of a larger table, and the empty area is ready for a headline or a price.",
        "\"Perfectly parallel to the table\" matters: models often give an overhead shot a slight tilt, and the plate turns oval. 50mm at f/5.6 keeps everything on the table plane sharp; blur has no purpose in a flat lay.",
        "The light comes from one window on the left, with no fill. Shadows falling to the right give the food volume, while food lit from every side looks flat and plastic. Small irregularities, a spoonful taken and a few crumbs, are there so the frame looks lived in and not arranged.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "4:5 gönderi için, 9:16 hikâye için, 1:1 menü kutuları için", en: "4:5 for a feed post, 9:16 for a story, 1:1 for menu tiles" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4; yemeğin en az \"mükemmel\" göründüğünü seç", en: "4; choose the one where the food looks least perfect" } },
      { label: { tr: "Referans görsel", en: "Reference image" }, value: { tr: "Kendi tabağını göstermek için yemeğin gerçek fotoğrafını ekle", en: "Add a real photo of the dish if you need your own plating" } },
      { label: { tr: "Stil ayarı", en: "Stylisation" }, value: { tr: "Düşük; yüksek değerler yemeği parlatır", en: "Low; high values make the food glossy" } },
    ],
    variables: [
      { name: "DISH", hint: { tr: "Yemeği görünüşüyle yaz: \"üzerinde nar taneleri ve nane olan közlenmiş patlıcan, yoğurt yatağında\".", en: "Describe how the dish looks: \"charred aubergine on a bed of yoghurt, with pomegranate seeds and mint\"." } },
      { name: "TABLEWARE", hint: { tr: "\"mat, kenarı düzensiz kum rengi seramik tabak\", \"emaye tava\".", en: "\"a matte sand-coloured ceramic plate with an uneven rim\", \"an enamel pan\"." } },
      { name: "TABLE SURFACE", hint: { tr: "\"eskimiş koyu ahşap masa\", \"açık gri keten örtü\", \"beyaz mermer tezgâh\".", en: "\"a worn dark wooden table\", \"a pale grey linen cloth\", \"a white marble counter\"." } },
      { name: "SUPPORTING ITEMS", hint: { tr: "İki üç yan öğe: \"bir dilim ekmek, küçük bir zeytinyağı kabı, buruşuk bir peçete\".", en: "Two or three side items: \"a slice of bread, a small bowl of olive oil, a crumpled napkin\"." } },
    ],
    tips: {
      tr: [
        "En sık hata: yemeğin cilalanmış gibi parlaması ve malzemelerin tanınmaz hale gelmesi. Yemeği malzeme malzeme tarif et ve \"yapay parlaklık yok\" satırını koru.",
        "Koyu ve dramatik bir hava için ışığı değiştirme, zemini değiştir: koyu ahşap ve koyu tabak aynı pencere ışığında bambaşka bir kare verir.",
        "Çatal bıçak istiyorsan \"masada duran\" diye yaz. Yalnızca \"çatal\" yazınca havada asılı ya da tabağa gömülü çıkabilir.",
        "Bir restoranın menüsünde kullanacaksan, görsel servis edilen gerçek tabağı temsil etmeli. Üretilen kareyi yerleşim ve ışık taslağı olarak kullan, son görseli gerçek yemekle çek.",
      ],
      en: [
        "The usual failure is food that shines as if varnished, with ingredients you can no longer identify. Describe the dish ingredient by ingredient and keep the \"no artificial sheen\" line.",
        "For a dark, moody look change the ground, not the light: dark wood and a dark plate give a completely different frame under the same window.",
        "If you want cutlery, write \"resting on the table\". With only \"a fork\" it may float in the air or sink into the plate.",
        "For a restaurant menu the picture should represent the plate that is actually served. Use the generated frame as a layout and lighting draft, and shoot the final image with the real dish.",
      ],
    },
    ...meta,
  },
  {
    key: "c-real-estate-interior-photo",
    category: "photography",
    kind: "image",
    slug: { tr: "emlak-ic-mekan-fotografi", en: "real-estate-interior-photograph" },
    title: {
      tr: "Emlak iç mekân fotoğrafı: düz düşeyler, dengeli pencere",
      en: "Real estate interior photograph: straight verticals, balanced window",
    },
    seoTitle: {
      tr: "Emlak iç mekân fotoğrafı promptu: dengeli pozlama",
      en: "Real estate interior photo prompt, balanced exposure",
    },
    description: {
      tr: "Düşey çizgileri düz, pencere manzarası patlamamış, döşenmiş ama yaşanmış duran bir iç mekân karesi üreten prompt. Konsept ve örnek daire görselleri için.",
      en: "A prompt for an interior frame with straight verticals, a window view that is not blown out and staging that looks lived in. For concept and show-flat visuals.",
    },
    topics: ["photography", "real-estate", "architecture", "ai-image"],
    models: [MJ, FLUX, NANO],
    purpose: {
      tr: "Henüz bitmemiş bir projenin iç mekân havasını anlatmak ya da bir döşeme fikrini göstermek için. İyi emlak fotoğrafının üç kuralını modele yazıyla öğretir: düz düşeyler, dengeli pencere, abartısız geniş açı.",
      en: "For conveying the feel of an interior that is not built yet, or for showing a furnishing idea. It writes out the three rules of good real estate photography: straight verticals, a balanced window and a wide angle that does not exaggerate.",
    },
    prompt:
      "Interior photograph of a [ROOM TYPE] in a [PROPERTY STYLE] home, about [ROOM SIZE]. Camera on a tripod in a corner of the room at chest height, 1.2 metres, perfectly level, so all vertical lines are straight and parallel. Shot on a 17mm rectilinear wide-angle lens at f/8, sharp from the nearest furniture to the far wall, without stretched edges. Daylight fills the room through [WINDOWS], and the exposure is balanced: the view outside, [VIEW], is visible and not blown out, while the interior stays bright with soft shadows. Staged but lived-in: [FURNITURE AND FINISHES], a throw on the sofa, an open book, one plant. Neutral white balance, true wall and floor colours. No people, no pets, no clutter, no orange lamp glow, no fisheye, no text.",
    explanation: {
      tr: [
        "Prompt önce odayı ölçüsüyle tanımlıyor. Metrekare vermek, modelin 20 metrekarelik bir salonu balo salonu gibi göstermesini sınırlar. Ardından kamera geliyor: köşede, tripodda, 1,2 metre yükseklikte ve tam terazide. Düşeylerin düz kalması kameranın eğilmemesine bağlıdır; emlak fotoğrafçıları bu yüzden göz hizasından değil göğüs hizasından çeker.",
        "17mm düz çizgili (rectilinear) geniş açı odanın üç duvarını gösterir ama balık gözü gibi bükmez. \"Kenarlar esnemeden\" ifadesi, geniş açının kenardaki mobilyayı uzatma eğilimine karşı.",
        "Pozlama cümlesi bu promptun en önemli kısmı. Gerçek çekimde pencere ile oda arasındaki ışık farkı birden çok pozun birleştirilmesiyle dengelenir; prompt aynı sonucu tarif ediyor: manzara görünür, iç mekân aydınlık. Döşeme bölümü \"örnek daire\" soğukluğunu kırmak için birkaç yaşam izi ekliyor, ama dağınıklığı açıkça yasaklıyor.",
      ],
      en: [
        "The prompt first defines the room with its size. Giving square metres limits the model's habit of turning a 20 square metre living room into a ballroom. Then the camera: in a corner, on a tripod, 1.2 metres high and perfectly level. Straight verticals depend on a camera that is not tilted, which is why real estate photographers shoot from chest height and not from eye level.",
        "A 17mm rectilinear wide angle shows three walls of the room without bending them like a fisheye. \"Without stretched edges\" pushes against the wide angle's tendency to elongate furniture at the sides of the frame.",
        "The exposure sentence is the most important part. On a real shoot the gap between window and room is balanced by blending several exposures, and the prompt describes that result: the view is visible, the interior is bright. The staging part adds a few signs of life to break the coldness of a show flat, and explicitly bans clutter.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "3:2 yatay; ilan siteleri için 4:3", en: "3:2 landscape; 4:3 for listing sites" } },
      { label: { tr: "Referans görsel", en: "Reference image" }, value: { tr: "Varsa boş odanın fotoğrafı ya da render; pencere ve duvar yerleri korunur", en: "A photo or render of the empty room if you have one; window and wall positions hold" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4; düşeyleri ve pencere detayını kontrol ederek seç", en: "4; choose after checking the verticals and the window detail" } },
      { label: { tr: "Sonradan düzeltme", en: "Afterwards" }, value: { tr: "Düşeyler hafif eğikse perspektif düzeltmesiyle dikleştir", en: "If the verticals lean slightly, straighten them with perspective correction" } },
    ],
    variables: [
      { name: "ROOM TYPE", hint: { tr: "\"açık mutfaklı salon\", \"ebeveyn yatak odası\", \"çalışma odası\".", en: "\"living room with an open kitchen\", \"main bedroom\", \"study\"." } },
      { name: "PROPERTY STYLE", hint: { tr: "\"yeni yapılmış, sade çizgili\", \"yüksek tavanlı eski bir apartman dairesi\", \"taş duvarlı köy evi\".", en: "\"newly built, with clean lines\", \"an old apartment with high ceilings\", \"a stone-walled village house\"." } },
      { name: "ROOM SIZE", hint: { tr: "Yaklaşık alan ve tavan: \"28 metrekare, 2,8 metre tavan\".", en: "Approximate area and ceiling: \"28 square metres with a 2.8 metre ceiling\"." } },
      { name: "WINDOWS", hint: { tr: "Sayı, biçim ve yer: \"sol duvarda yerden tavana iki pencere\".", en: "Number, shape and position: \"two floor-to-ceiling windows on the left wall\"." } },
      { name: "VIEW", hint: { tr: "Dışarıda görünen: \"ağaçlı bir sokak\", \"uzakta deniz\", \"karşı binanın cephesi\".", en: "What is seen outside: \"a tree-lined street\", \"the sea in the distance\", \"the facade across the road\"." } },
      { name: "FURNITURE AND FINISHES", hint: { tr: "Ana parçalar ve yüzeyler: \"açık gri keten kanepe, meşe sehpa, meşe parke, beyaz duvarlar\".", en: "Main pieces and surfaces: \"a pale grey linen sofa, an oak coffee table, oak flooring, white walls\"." } },
    ],
    tips: {
      tr: [
        "En sık hata: odanın olduğundan çok büyük görünmesi. Metrekareyi yaz, gerekirse odağı 17mm yerine 20mm ya da 24mm yap; açı daraldıkça oran gerçeğe yaklaşır.",
        "Satılık ya da kiralık gerçek bir mülkü, üretilmiş bir görselle olduğundan farklı gösterme. Bu prompt konsept, sanal döşeme fikri ve örnek daire tasarımı içindir; kullandığın yerde görselin üretilmiş olduğunu belirt.",
        "Pencere hâlâ bembeyaz çıkıyorsa manzarayı daha ayrıntılı tarif et. Model dışarıda ne olduğunu bilirse orayı boş bırakmaz.",
        "Lambaları yakmak istersen hepsini aynı renk sıcaklığında iste. Gün ışığıyla karışan turuncu lamba ışığı duvar renklerini kirletir.",
      ],
      en: [
        "The usual failure is a room that looks far larger than it is. State the square metres, and if needed change 17mm to 20mm or 24mm; the narrower the angle, the closer the proportions get to reality.",
        "Do not use a generated image to show a real property for sale or rent as something it is not. This prompt is for concepts, virtual staging ideas and show-flat design, and the image should be labelled as generated where you use it.",
        "If the window still comes out pure white, describe the view in more detail. When the model knows what is outside, it does not leave it empty.",
        "If you want the lamps on, ask for one colour temperature for all of them. Orange lamp light mixed with daylight muddies the wall colours.",
      ],
    },
    ...meta,
  },

  // ── graphic-design ───────────────────────────────────────────────────────
  {
    key: "c-typographic-poster-exact-text",
    category: "graphic-design",
    kind: "image",
    slug: { tr: "birebir-metinli-tipografik-poster", en: "typographic-poster-with-exact-text" },
    title: {
      tr: "Birebir metinli tipografik poster: üç satır, net hiyerarşi",
      en: "Typographic poster with exact text: three lines, clear hierarchy",
    },
    seoTitle: {
      tr: "Poster promptu: metni birebir yazan tipografik afiş",
      en: "Poster prompt with exact text and type hierarchy",
    },
    description: {
      tr: "Metni tırnak içinde, hiyerarşisi ve yeriyle veren poster promptu. Başlık, tarih ve imza satırı birebir yazılır; uydurma küçük yazılar çıkmaz.",
      en: "A poster prompt that gives the text in quotes with its hierarchy and placement. Headline, date and credit line come out as written, with no invented print.",
    },
    topics: ["graphic-design", "ai-image", "prompting", "marketing", "social-media"],
    models: [IDEO, GPT, NANO, FLUX],
    purpose: {
      tr: "Etkinlik, sergi ya da lansman için tipografi ağırlıklı bir afiş taslağı. Promptun işi iki şeyi birden tutturmak: metnin harfi harfine doğru yazılması ve satırların doğru boyutta, doğru yerde durması.",
      en: "A type-led poster draft for an event, an exhibition or a launch. The prompt has two jobs at once: the text spelled letter for letter, and each line at the right size in the right place.",
    },
    prompt:
      "A vertical typographic poster for [EVENT TYPE]. The poster contains exactly three pieces of text and nothing else. Headline, very large, filling the upper two thirds, set in a heavy condensed grotesque sans serif, all capitals, with tight line spacing: \"[HEADLINE]\". Below it, in a small regular-weight sans serif, sentence case, left aligned: \"[DATE AND PLACE]\". In the bottom right corner, very small: \"[ORGANISER LINE]\". Spell every word exactly as written, letter by letter. Flat background in [BACKGROUND COLOUR], type in [TYPE COLOUR], and one simple geometric shape in [ACCENT COLOUR] partly hidden behind the headline. Generous margins, one strict left alignment edge, the feel of a silkscreen print with slight ink texture. No extra words, no fake small print, no logos, no photographs, no mockup or frame.",
    explanation: {
      tr: [
        "Prompt daha ikinci cümlede sayıyı koyuyor: posterde tam üç metin var, başka hiçbir şey yok. Bu cümle olmadan modeller boş alanı uydurma küçük yazılarla doldurur. Ardından her metin kendi satırında, tırnak içinde ve üç bilgiyle veriliyor: boyutu, yeri ve yazı karakteri.",
        "Yazı tipi bir font adıyla değil, karakteriyle tarif ediliyor: \"kalın, dar, grotesk sans serif, tamamı büyük harf, sıkı satır aralığı\". Font adları ticari markadır ve model zaten adı yazılan fontu birebir üretmez; karakter tarifi hem daha dürüst hem daha tutarlı sonuç verir.",
        "Görsel taraf bilerek az: düz fon, tek yazı rengi ve başlığın arkasına kısmen gizlenen tek bir geometrik biçim. Ne kadar az öğe olursa metin o kadar temiz çıkar. \"Serigrafi baskı hissi\" yüzeye doku katar, dışlamalar ise posterin bir duvara asılmış maket olarak değil düz bir tasarım olarak gelmesini sağlar.",
      ],
      en: [
        "The prompt sets the count in its second sentence: exactly three pieces of text and nothing else. Without that, models fill empty areas with invented small print. Then each text gets its own line, in quotes, with three facts: its size, its place and the character of its typeface.",
        "The typeface is described by character and not by a font name: \"heavy condensed grotesque sans serif, all capitals, tight line spacing\". Font names are trademarks, and a model does not reproduce a named font faithfully anyway; a description of character is both more honest and more consistent.",
        "The visual side is deliberately small: a flat ground, one type colour and a single geometric shape partly hidden behind the headline. The fewer elements, the cleaner the text. \"The feel of a silkscreen print\" gives the surface texture, and the exclusions make sure the poster arrives as flat artwork and not as a mockup on a wall.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "2:3 ya da 3:4 dikey; sosyal medya için 4:5", en: "2:3 or 3:4 portrait; 4:5 for social media" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4 ile 8; her birinde metni harf harf oku", en: "4 to 8; read the text letter by letter in each" } },
      { label: { tr: "Başlık uzunluğu", en: "Headline length" }, value: { tr: "En fazla dört beş kelime; kısa metin daha doğru yazılır", en: "Four or five words at most; short text is spelled more reliably" } },
      { label: { tr: "Son üretim", en: "Final artwork" }, value: { tr: "Baskı için yazıları tasarım programında gerçek fontla yeniden diz", en: "For print, reset the type with a real font in a design application" } },
    ],
    variables: [
      { name: "EVENT TYPE", hint: { tr: "\"bir caz gecesi\", \"bir mezuniyet sergisi\", \"bir kitap lansmanı\".", en: "\"a jazz night\", \"a graduate exhibition\", \"a book launch\"." } },
      { name: "HEADLINE", hint: { tr: "Büyük harfle, yazılacağı gibi: \"SESSİZ ŞEHİR\". Tırnakları promptta bırak.", en: "In capitals, exactly as it should appear: \"QUIET CITY\". Leave the quotes in the prompt." } },
      { name: "DATE AND PLACE", hint: { tr: "Tek satır: \"14 Mart 2027, 20.30, Karaköy\".", en: "One line: \"14 March 2027, 8.30 pm, Karaköy\"." } },
      { name: "ORGANISER LINE", hint: { tr: "Kısa imza satırı: \"Giriş ücretsiz\" ya da düzenleyenin adı.", en: "A short credit line: \"Free entry\" or the organiser's name." } },
      { name: "BACKGROUND COLOUR", hint: { tr: "\"kırık beyaz\", \"koyu lacivert\", \"domates kırmızısı\".", en: "\"off-white\", \"deep navy\", \"tomato red\"." } },
      { name: "TYPE COLOUR", hint: { tr: "Fonla güçlü kontrast kuran tek renk: \"siyah\", \"krem\".", en: "One colour with strong contrast against the ground: \"black\", \"cream\"." } },
      { name: "ACCENT COLOUR", hint: { tr: "Geometrik biçimin rengi: \"elektrik mavisi\", \"sarı\".", en: "The colour of the geometric shape: \"electric blue\", \"yellow\"." } },
    ],
    tips: {
      tr: [
        "Bu prompt metni doğru yazabilen bir model ister ve bu yetenek modelden modele, sürümden sürüme değişir. Seçtiğin modelin güncel dokümantasyonunda metin üretimi desteğine bak.",
        "En sık hata: bir harfin eksik, fazla ya da yer değiştirmiş olması; küçük satırlarda daha sık görülür. Önce başlığı kontrol et, küçük satır bozuksa onu çıkarıp tasarım programında kendin ekle.",
        "Türkçe karakterler (ğ, ş, ı, İ, ö, ü, ç) ayrıca risklidir. Büyük harfli başlıkta İ ve I ayrımına özellikle bak; tutmuyorsa başlığı da sonradan kendin diz.",
        "Yazı karakterini değiştirmek için yalnızca tarifi değiştir: \"ince, yüksek kontrastlı serif\", \"yuvarlak hatlı geometrik sans\", \"daktilo karakterli sabit genişlik\". Font adı yazma.",
      ],
      en: [
        "This prompt needs a model that can render text accurately, and that ability differs between models and between versions. Check text rendering support in your model's current documentation.",
        "The usual failure is one letter missing, doubled or swapped, more often in the small lines. Check the headline first; if a small line is wrong, drop it from the prompt and add it yourself in a design application.",
        "Accented and non-English characters are a separate risk. In a Turkish headline, look closely at dotted İ and dotless I; if they fail, set the headline yourself afterwards as well.",
        "To change the type, change only the description: \"thin, high-contrast serif\", \"rounded geometric sans\", \"typewriter-like monospace\". Do not write a font name.",
      ],
    },
    ...meta,
  },
  {
    key: "c-logo-exploration-sheet",
    category: "graphic-design",
    kind: "image",
    slug: { tr: "logo-konsept-kesif-sayfasi", en: "logo-concept-exploration-sheet" },
    title: {
      tr: "Logo konsept keşif sayfası: ızgarada on iki siyah beyaz işaret",
      en: "Logo concept exploration sheet: twelve monochrome marks on a grid",
    },
    seoTitle: {
      tr: "Logo konsept promptu: ızgarada siyah beyaz işaretler",
      en: "Logo concept prompt: monochrome marks on a grid",
    },
    description: {
      tr: "Bir marka için on iki farklı sembol fikrini tek sayfada, siyah beyaz ve ızgara düzeninde üreten prompt. Çıkanlar eskizdir; vektör olarak yeniden çizilir.",
      en: "A prompt that puts twelve different symbol ideas for a brand on one monochrome grid sheet. The results are sketches to redraw as vectors, not finished logos.",
    },
    topics: ["graphic-design", "branding", "ai-image", "prompting"],
    models: [IDEO, MJ, GPT],
    purpose: {
      tr: "Logo sürecinin en başındaki yön arama aşaması için: kâğıda eskiz yapar gibi, kısa sürede çok sayıda farklı yaklaşımı yan yana görmek. Bu prompt bitmiş logo vermez, konuşulacak fikir verir.",
      en: "For the direction-finding stage at the very start of a logo process: seeing many different approaches side by side quickly, like sketching on paper. This prompt does not give a finished logo, it gives ideas to discuss.",
    },
    prompt:
      "A logo exploration sheet for [BRAND NAME], a [BUSINESS TYPE] whose character is [THREE BRAND ADJECTIVES]. Twelve different symbol concepts arranged on a 4 by 3 grid, each centred in its own equal cell with wide spacing between cells. Every mark is solid black on a white background, flat, drawn with simple geometric shapes and even stroke weights, and still readable when reduced to the size of an app icon. Explore clearly different routes across the grid: a monogram built from the letter [INITIAL], an abstract form based on [CORE IDEA], a pictorial mark, and marks that use negative space. Symbols only. No text, no wordmarks, no colour, no gradients, no shading, no 3D, no mockups, and nothing that resembles an existing well-known logo.",
    explanation: {
      tr: [
        "Prompt markayı üç bilgiyle tanıtıyor: adı, ne iş yaptığı ve karakterini anlatan üç sıfat. Sıfatlar biçim dilini belirler: \"sakin, kesin, sıcak\" ile \"hızlı, cesur, oyuncu\" aynı harften bambaşka işaretler çıkarır.",
        "Sayfa düzeni katı: 4'e 3 ızgara, eşit hücreler, geniş boşluk. Bu sayede işaretleri tek tek kesip karşılaştırabilirsin. Siyah beyaz ve düz çizim şartı bir tasarım disiplinidir: renksiz ve gölgesiz çalışmayan bir işaret, renkle de çalışmaz. \"Uygulama ikonu boyutunda okunur\" ifadesi modeli sade biçimlere iter.",
        "Ardından prompt dört ayrı yol sayıyor: monogram, soyut biçim, resimsel işaret ve negatif alan. Bunu yazmazsan on iki hücrenin hepsi aynı fikrin küçük farklarla tekrarı olur. Sondaki \"yalnızca semboller, yazı yok\" satırı da önemli: modellerin ürettiği logo yazıları çoğu zaman bozuktur ve dikkati işaretten uzaklaştırır.",
      ],
      en: [
        "The prompt introduces the brand with three facts: its name, what it does and three adjectives for its character. The adjectives set the formal language: \"calm, precise, warm\" and \"fast, bold, playful\" produce very different marks from the same letter.",
        "The layout is strict: a 4 by 3 grid, equal cells, wide spacing, so you can cut the marks apart and compare them. Black on white and flat drawing is a design discipline: a mark that does not work without colour and shading does not work with them either. \"Readable at the size of an app icon\" pushes the model toward simple forms.",
        "The prompt then names four separate routes: monogram, abstract form, pictorial mark and negative space. Leave that out and all twelve cells repeat one idea with small differences. The closing \"symbols only, no text\" matters as well: lettering generated inside logos is usually broken and pulls attention away from the mark.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "4:3 yatay; ızgaranın oranıyla aynı", en: "4:3 landscape, matching the grid" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "3 ya da 4 sayfa; elinde 40 civarı eskiz olur", en: "3 or 4 sheets, which gives you around 40 sketches" } },
      { label: { tr: "Stil ayarı", en: "Stylisation" }, value: { tr: "Düşük; yüksek değerler süs ve gölge ekler", en: "Low; high values add ornament and shading" } },
      { label: { tr: "Sonraki adım", en: "Next step" }, value: { tr: "Seçtiğin iki üç fikri vektör programında sıfırdan çiz", en: "Redraw the two or three ideas you choose from scratch in a vector application" } },
    ],
    variables: [
      { name: "BRAND NAME", hint: { tr: "Markanın adı. Modele bağlam verir; sayfada yazı olarak görünmemeli.", en: "The name of the brand. It gives context and should not appear as lettering on the sheet." } },
      { name: "BUSINESS TYPE", hint: { tr: "\"butik bir kahve kavurucusu\", \"bir mimarlık ofisi\", \"çocuklar için bir kodlama okulu\".", en: "\"a small-batch coffee roaster\", \"an architecture office\", \"a coding school for children\"." } },
      { name: "THREE BRAND ADJECTIVES", hint: { tr: "Karakteri anlatan üç kelime: \"sakin, kesin, sıcak\".", en: "Three words for the character: \"calm, precise, warm\"." } },
      { name: "INITIAL", hint: { tr: "Monogramda kullanılacak harf, büyük harfle: \"K\".", en: "The letter for the monogram, as a capital: \"K\"." } },
      { name: "CORE IDEA", hint: { tr: "Markanın arkasındaki somut fikir ya da nesne: \"bir tohumun filizlenmesi\", \"üst üste binen iki plan\".", en: "The concrete idea or object behind the brand: \"a seed sprouting\", \"two overlapping floor plans\"." } },
    ],
    tips: {
      tr: [
        "Yapay zekâ çıktısı bir başlangıç eskizidir, logo dosyası değildir. Kenarları titrek, oranları tutarsız ve piksel tabanlıdır. Seçtiğin fikir vektör olarak, ızgaraya oturtularak baştan çizilmelidir.",
        "Kullanmadan önce benzerlik kontrolü yap. Model, eğitildiği mevcut işaretlere yakın biçimler üretebilir. Seçtiğin işareti görsel aramayla tara ve tescil öncesinde marka sorgusu yaptır; gerekirse bir marka vekiline danış.",
        "En sık hata: on iki hücrenin birbirine çok benzemesi. Çözüm, yolları daha da ayırmak: bir turda yalnızca monogram, başka bir turda yalnızca soyut biçimler iste.",
        "Hücrelere yazı sızıyorsa marka adını prompttan çıkar ve yalnızca iş türüyle sıfatları bırak. Ad olmadan model yazı yazmaya daha az meyleder.",
      ],
      en: [
        "AI output is a starting sketch, not a logo file. The edges wobble, the proportions are inconsistent and it is made of pixels. The idea you choose has to be redrawn from scratch as a vector, on a grid.",
        "Check for similarity before you use anything. A model can produce shapes close to existing marks it was trained on. Run the chosen mark through a visual search and have a trademark search done before registration, with a trademark attorney where needed.",
        "The usual failure is twelve cells that look too alike. Separate the routes further: ask for monograms only in one pass and abstract forms only in another.",
        "If lettering leaks into the cells, take the brand name out of the prompt and keep only the business type and the adjectives. Without a name the model is less inclined to write.",
      ],
    },
    ...meta,
  },
  {
    key: "c-seamless-pattern-tile",
    category: "graphic-design",
    kind: "image",
    slug: { tr: "ambalaj-icin-kesintisiz-desen", en: "seamless-pattern-tile-for-packaging" },
    title: {
      tr: "Ambalaj ve arka plan için kesintisiz desen karosu",
      en: "Seamless pattern tile for packaging and backgrounds",
    },
    seoTitle: {
      tr: "Kesintisiz desen promptu: ambalaj ve arka plan için",
      en: "Seamless pattern prompt for packaging and backgrounds",
    },
    description: {
      tr: "Kenarları birbirine oturan, sınırlı paletli, düz renkli bir desen karosu üreten prompt. Ambalaj kâğıdı, etiket ve web arka planı için.",
      en: "A prompt for a square pattern tile with matching edges, a limited palette and flat colour. For wrapping paper, labels and web backgrounds.",
    },
    topics: ["graphic-design", "branding", "ai-image", "product", "color"],
    models: [MJ, IDEO, FIREFLY],
    purpose: {
      tr: "Bir markanın desen dilini kurmak için: ambalaj kâğıdı, kutu içi, etiket zemini ya da site arka planı. Tek bir kare karo üretir; karo yan yana ve alt alta dizildiğinde desen sonsuza kadar devam eder.",
      en: "For building a brand's pattern language: wrapping paper, box linings, label grounds or a site background. It produces a single square tile, and when the tile is repeated across and down, the pattern continues without end.",
    },
    prompt:
      "A seamless repeating pattern of [MOTIFS], drawn as [ILLUSTRATION STYLE]. The motifs are scattered in a tossed layout: varied in size, rotated in different directions and evenly distributed, with no obvious rows, columns or diagonal lines. The design is a square tile that repeats without visible seams: any motif cut by one edge continues exactly on the opposite edge. Limited palette of [NUMBER] flat colours, [PALETTE], on a [BACKGROUND COLOUR] ground. Medium density, with small filler elements such as dots and short strokes between the main motifs. Flat colour with crisp edges, suitable for printing on packaging. Viewed straight on as flat artwork. No shadows, no gradients, no perspective, no product mockup, no border, no text.",
    explanation: {
      tr: [
        "Prompt önce motifleri ve çizim dilini veriyor, sonra yerleşimi tarif ediyor. \"Tossed layout\" tekstil tasarımından gelen bir terim: motifler farklı boyutlarda, farklı yönlere dönük ve eşit dağılmış. \"Belirgin satır, sütun ya da çapraz çizgi yok\" şartı önemli, çünkü desen tekrarlandığında göz en küçük hizalanmayı bile bir şerit olarak görür.",
        "Kesintisizlik iki cümleyle anlatılıyor: karo kare ve bir kenardan kesilen motif karşı kenarda aynen devam ediyor. Yalnızca \"seamless\" yazmak çoğu zaman yetmez; kenar davranışını tarif etmek sonucu iyileştirir.",
        "Renk bölümü sayı veriyor: kaç düz renk ve hangileri. Baskıda her renk maliyettir ve sınırlı palet deseni daha markalı gösterir. Düz renk, keskin kenar ve gölgesizlik de baskıya uygunluk içindir. Dışlamalar, modelin deseni bir kutunun ya da kumaşın üzerinde maket olarak göstermesini engeller.",
      ],
      en: [
        "The prompt gives the motifs and the drawing style first, then the layout. \"Tossed layout\" is a term from textile design: motifs of varied size, turned in different directions and evenly spread. The condition \"no obvious rows, columns or diagonal lines\" matters because once a pattern repeats, the eye reads even the smallest alignment as a stripe.",
        "Seamlessness is explained in two statements: the tile is square, and a motif cut by one edge continues exactly on the opposite edge. Writing only \"seamless\" is often not enough; describing how the edges behave improves the result.",
        "The colour part gives numbers: how many flat colours, and which. In print every colour is a cost, and a limited palette makes a pattern look more like a brand. Flat colour, crisp edges and no shadows are there for printability. The exclusions stop the model from presenting the pattern as a mockup on a box or on fabric.",
      ],
    },
    settings: [
      { label: { tr: "En-boy oranı", en: "Aspect ratio" }, value: { tr: "1:1; karo kare olmalı", en: "1:1; the tile has to be square" } },
      { label: { tr: "Döşeme seçeneği", en: "Tiling option" }, value: { tr: "Modelinde kesintisiz döşeme ayarı varsa aç", en: "Turn on the seamless tiling setting if your model has one" } },
      { label: { tr: "Varyasyon sayısı", en: "Number of variations" }, value: { tr: "4; her birini 3'e 3 döşeyip tekrarına bak", en: "4; tile each one 3 by 3 and look at the repeat" } },
      { label: { tr: "Son üretim", en: "Final artwork" }, value: { tr: "Baskı için karoyu vektöre çevir ya da yüksek çözünürlükte yeniden çiz", en: "For print, vectorise the tile or redraw it at high resolution" } },
    ],
    variables: [
      { name: "MOTIFS", hint: { tr: "Üç dört ilişkili motif: \"zeytin dalları, tek zeytinler ve küçük yapraklar\", \"kahve çekirdekleri, fincanlar ve buhar kıvrımları\".", en: "Three or four related motifs: \"olive branches, single olives and small leaves\", \"coffee beans, cups and curls of steam\"." } },
      { name: "ILLUSTRATION STYLE", hint: { tr: "\"kâğıt kesiği gibi sade biçimler\", \"ince tek çizgi çizim\", \"linolyum baskı dokusu\".", en: "\"simple paper-cut shapes\", \"fine single-line drawing\", \"linocut print texture\"." } },
      { name: "NUMBER", hint: { tr: "Renk sayısı, yazıyla: \"three\", \"four\". İki ile dört arası en temiz sonucu verir.", en: "The number of colours, as a word: \"three\", \"four\". Two to four gives the cleanest result." } },
      { name: "PALETTE", hint: { tr: "Renkleri adıyla say: \"zeytin yeşili, koyu orman yeşili ve hardal\".", en: "Name the colours: \"olive green, deep forest green and mustard\"." } },
      { name: "BACKGROUND COLOUR", hint: { tr: "Zemin rengi: \"krem\", \"açık pembe\", \"gece mavisi\".", en: "The ground colour: \"cream\", \"pale pink\", \"midnight blue\"." } },
    ],
    tips: {
      tr: [
        "En sık hata: desenin güzel görünmesi ama kenarlarının tutmaması. Karoyu hemen 3'e 3 döşeyerek dene; birleşim çizgisi ya da yarım kalmış motif orada ortaya çıkar.",
        "Kesintisiz döşeme her modelde ayrı bir özellik olarak bulunmaz, olan modellerde de adı ve yeri değişir. Seçtiğin modelin güncel dokümantasyonuna bak; yoksa kenarları görsel düzenleme programında kaydırıp (offset) elle kapat.",
        "Döşediğinde belirgin bir motif göze batıyorsa (her tekrarda aynı büyük çiçek gibi) motif boyutlarını birbirine yaklaştır. Tekrarı ele veren hep en büyük ve en farklı öğedir.",
        "Aynı karoyu farklı zemin rengiyle yeniden üretmek yerine renkleri sonradan değiştir. Düz renkli desende renk değişimi kolaydır ve motif yerleşimi aynı kalır.",
      ],
      en: [
        "The usual failure is a pattern that looks good but whose edges do not match. Test the tile at once by repeating it 3 by 3; a seam line or a half-finished motif shows up there.",
        "Seamless tiling is not a separate feature in every model, and where it exists its name and place differ. Check your model's current documentation; without it, offset the tile in an image editor and close the seams by hand.",
        "If one motif stands out when tiled, such as the same large flower in every repeat, bring the motif sizes closer together. The largest and most distinct element is always what gives the repeat away.",
        "To get the same tile on a different ground, recolour it afterwards instead of generating again. Recolouring is easy with flat colour, and the motif placement stays the same.",
      ],
    },
    ...meta,
  },
];

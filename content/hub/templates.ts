import type { Locale } from "@/lib/i18n";
import type { Faq, L, TemplateCategory, TemplateEntry } from "@/content/hub/types";
import { pairAlternates, sectionPath } from "@/lib/hub/sections";

// Website templates (/tr/web-sitesi-sablonlari, /en/website-templates). Every
// demo brand is fictional. Sonora credits real performances in both locales.

export const templateCategories: Record<TemplateCategory, L<string>> = {
  "real-estate": { tr: "Gayrimenkul", en: "Real estate" },
  architecture: { tr: "Mimarlık", en: "Architecture" },
  food: { tr: "Restoran", en: "Restaurant" },
  music: { tr: "Müzik", en: "Music" },
  software: { tr: "Yazılım", en: "Software" },
  portfolio: { tr: "Portfolyo", en: "Portfolio" },
  shop: { tr: "E-ticaret", en: "Online shop" },
  textile: { tr: "Tekstil", en: "Textiles" },
  space: { tr: "Uzay", en: "Space" },
  health: { tr: "Sağlık", en: "Health" },
};

const list: TemplateEntry[] = [
  {
    key: "ares", openLive: true, slug: { tr: "3d-mars-kesfi-sablonu", en: "3d-mars-expedition-template" },
    category: "space", tone: "dark", brand: "ARES", accent: "#ff793f", swatches: ["#ff793f", "#79ffd9", "#ffd15a", "#ff526d", "#80c7ff"],
    name: { tr: "ARES · İlk Temas", en: "ARES · First Contact" },
    title: { tr: "3D Mars keşfi şablonu", en: "3D Mars expedition template" },
    seoTitle: { tr: "3D Mars Keşfi Web Sitesi Şablonu ve Tasarım Promptu", en: "3D Mars Expedition Website Template and Design Prompt" },
    description: { tr: "Mars vadisinde monoliti aç, iki uzaylının parçacıklarına dokun. Etkileşimli sesler içeren 3D web sitesi şablonunu markana uyarla ve HTML olarak indir.", en: "Open a Martian monolith and touch the particles of two alien life forms. Customise this 3D website with interactive audio and download a single HTML file." },
    lead: { tr: "Kurgusal ARES seferinin 184. gününde vadiden gelen bir sinyali takip et. Monolit açıldığında Vesper ortaya çıkıyor. Kamera yükseliyor, altı halkanın içinden geçiyor ve seni Nemora’nın kristal kozasına götürüyor.", en: "On day 184 of the fictional ARES expedition, follow a signal across the valley. The monolith opens to reveal Vesper. Rise above the chamber, pass through six rings and reach Nemora’s crystal chrysalis." },
    highlights: {
      tr: [{ name: "Blender’da bir Mars vadisi", desc: "Kaydırarak vadideki inişi yönet. Havalanan kayaların arasından geç ve monolitin ikiye ayrılışını izle." }, { name: "İki uzaylı", desc: "Parçacıklara dokunarak dalga gönder. Vesper ve Nemora’yı sürükleyerek döndür, küp düğmesiyle katı modellerini incele." }, { name: "Harekete tepki veren ses", desc: "Sesi aç. İndikçe rüzgâr yerini geçidin uğultusuna bırakır. Kaydırma hızın ve dönüş yönün sesin akışını değiştirir." }],
      en: [{ name: "A valley built in Blender", desc: "Scroll to steer the descent. Pass through floating rocks and watch the monolith split apart." }, { name: "Two alien life forms", desc: "Tap the particles to send a wave through them. Drag to turn Vesper and Nemora, or use the cube to see their solid forms." }, { name: "Responsive sound", desc: "Enable audio and hear the wind recede as you descend. Scrolling and turning change the movement of the sound." }],
    },
    adapt: { tr: ["Marka adını ve ışıkların vurgu rengini editörde seç.", "HTML dosyasındaki records bölümünde altı duraktaki gözlem notlarını düzenle.", "Kamera hareketleri için exterior ve vault, ses geçişleri için soundscape fonksiyonlarına bak."], en: ["Set your brand name and accent lights in the editor.", "Edit the six field notes in the records section of the HTML.", "Use exterior and vault for the camera paths, and soundscape to adjust audio transitions."] },
    fonts: ["Unbounded", "Onest"],
    prompt: `Design a cinematic Martian expedition for [BRAND NAME]. Use [ACCENT COLOR] for the emissive seams of a split monolith and quiet instrument markings. Frame an ochre basalt valley with low sunlight, atmospheric dust, a tiny surveyor and an ancient rotating halo.

Create original shapes in Blender. Use Three.js to move from an aerial wireframe survey down to the surface. Lift the slabs into the air and bring a crowned alien into focus as a dense cloud of animated points. Rise above the creature and look down through six turning gates. Approach a mineral cocoon and free a second alien with a pulsing mantle and luminous filaments.

Use surface sampling so both particle and solid views follow the same deformation. Add touch ripples, drag rotation, reversible scroll, chapter navigation and a pausable tour. Crossfade original field effects with the camera, pan on drag and play creature calls on contact. Keep sound off until requested. Include keyboard support, reduced motion and stills for devices without WebGL. Deliver one portable HTML file.`,
    faq: {
      tr: [{ q: "Ses neden kapalı başlıyor?", a: "Sesleri başlatmak için sağ üstteki Ses kapalı düğmesine bas. Aynı düğmeyle bütün efektleri kapatabilirsin." }, { q: "Modeller için Blender kurmalı mıyım?", a: "Hayır. HTML dosyası modelleri, efektleri ve sahne görsellerini içerir. WebGL 2 kullanılamazsa sabit görseller açılır. Yazı tipleri Google Fonts üzerinden yüklenir." }],
      en: [{ q: "How do I start the sound?", a: "Press Sound off in the top right to start the soundscape. The same button silences all effects." }, { q: "Do I need Blender?", a: "No. The HTML includes geometry, effects and scene images. Without WebGL 2, each chapter shows a still. Typefaces load from Google Fonts." }],
    },
    topics: ["web-design", "webgl", "motion", "3d"], cta: "web", featured: 0, published: "2026-12-24", updated: "2026-12-24", status: "published",
  },
  {
    key: "sonora", openLive: true, slug: { tr: "klasik-muzik-sitesi-sablonu", en: "classical-music-website-template" },
    category: "music", tone: "dark", brand: "Sonora", accent: "#ffc790", swatches: ["#ffc790", "#ffe9bc", "#93e2da", "#ffadc0", "#aebfff"],
    name: { tr: "Sonora · Gece Serenadı", en: "Sonora · Night Serenade" },
    title: { tr: "Klasik müzik sitesi şablonu", en: "Classical music website template" },
    seoTitle: { tr: "Klasik Müzik Sitesi Şablonu ve Tasarım Promptu", en: "Classical Music Website Template and Design Prompt" },
    description: { tr: "Üç farklı ışıkta pikabı keşfet, beş klasik müzik kaydını dinle ve konser videolarını izle. Şablonu markana uyarla ve tek HTML dosyası olarak indir.", en: "Explore a turntable in three lighting setups, play five classical recordings and watch the concerts. Customise the template and download a single HTML file." },
    lead: { tr: "3D odayı keşfet düğmesiyle içeri gir. Pikabı çevir, kapağı kaldır, iğneye yaklaş ve raftan bir plak seç. Dinlediğin eserin konser kaydını aynı saniyeden izleyebilirsin.", en: "Choose Explore in 3D to enter the room. Rotate the turntable, lift the lid, inspect the stylus and choose a record from the shelf. Switch to concert footage without losing your place." },
    highlights: {
      tr: [{ name: "Etkileşimli 3D oda", desc: "Gece mavisi, bordo ve zümrüt arasında geçiş yap. Blender’da modellenen pikaba kaydırarak yaklaş." }, { name: "Beş konser kesiti", desc: "Chopin, Beethoven, Liszt ve C. P. E. Bach’ın eserlerini dinle. Klibi açınca müzik aynı saniyeden devam eder." }, { name: "Kişisel plak arşivi", desc: "Favori plaklarını kalp simgesiyle kaydet. Seçimlerin tarayıcında kalır." }],
      en: [{ name: "Interactive 3D room", desc: "Switch between midnight blue, burgundy and emerald. Scroll closer to the turntable modelled in Blender." }, { name: "Five concert excerpts", desc: "Hear works by Chopin, Beethoven, Liszt and C. P. E. Bach. Open the video at the exact point you are listening to." }, { name: "Your record shelf", desc: "Use the heart to save favourite records in your browser." }],
    },
    adapt: { tr: ["Editörde marka adını ve vurgu rengini seç.", "Kendi seçkin için tracks dizisindeki eserleri, kapakları ve kayıtları güncelle.", "Konser kesitlerini kullanıyorsan sanatçı, kaynak, değişiklik ve CC BY 3.0 bilgilerini koru."], en: ["Choose a brand name and accent colour in the editor.", "Update the tracks array, sleeve artwork and performance clips for your collection.", "Keep artist names, sources, edit notes and CC BY 3.0 credits when using the concert excerpts."] },
    fonts: ["Cormorant Garamond", "Manrope"],
    prompt: `Create a responsive classical listening room for [BRAND NAME]. Use [ACCENT COLOR] for the italic serif title, record details and controls. Place a photoreal walnut turntable with a polished tonearm and an illuminated pleated lamp against a night skyline. Render the same camera path in midnight blue, burgundy and emerald lighting in Blender. Export the room, hinged lid, rotating platter and five record jackets as a GLB. Add orbit and zoom controls with presets for the room, turntable, stylus and record collection. Synchronize the needle and spinning record with playback. Map scroll to camera position and keep a still frame for reduced motion.

Make a keyboard and touch accessible record collection with public domain paintings on sleeves. Use a single media element so switching from listening to concert video preserves the playhead. Include playback, seek, volume, a queue, local favourites, source links and credits for each licensed recording. Start audio only on user interaction.`,
    faq: {
      tr: [{ q: "İndirme neden büyük?", a: "Tek HTML dosyasına 3D model, beş video, kapaklar ve Blender kamera kareleri eklenir. İndirme yaklaşık 96 MB yer kaplar." }, { q: "Konser kliplerini kullanabilir miyim?", a: "Klipler CC BY 3.0 lisanslıdır. Kaynaklar ve lisanslar bölümündeki atıfları koru ve kendi değişikliklerini belirt." }],
      en: [{ q: "Why is the download large?", a: "The single HTML file includes the 3D model, five videos, cover art and Blender camera frames. The download is about 96 MB." }, { q: "Can I reuse the concert clips?", a: "The clips are licensed under CC BY 3.0. Retain the credits under Sources and licences and describe any changes you make." }],
    },
    topics: ["web-design", "music", "motion", "3d"], cta: "web", featured: 0, published: "2026-12-22", updated: "2026-12-23", status: "published",
  },
  {
    key: "aera", openLive: true, slug: { tr: "3d-uzay-yolculugu-sablonu", en: "3d-space-journey-template" },
    category: "space", tone: "dark", brand: "AERA", accent: "#ff7136", swatches: ["#ff7136", "#46d7ff", "#fff1bd", "#ac91ff", "#ecfaff"],
    name: { tr: "AERA · Yörüngenin Ötesi", en: "AERA · Beyond Orbit" },
    title: { tr: "3D uzay yolculuğu şablonu", en: "3D space journey template" },
    seoTitle: { tr: "3D Uzay Yolculuğu Web Sitesi Şablonu ve Prompt", en: "3D Space Journey Website Template and Prompt" },
    description: { tr: "3D astronotla ışık halkalarından geç, buz uydusunu keşfet ve kendi uçuş kartını oluştur. Etkileşimli uzay sitesi şablonunu HTML olarak indir.", en: "Guide a 3D astronaut through glowing portals, explore an ice moon and make a personal flight pass. Download the interactive space website as HTML." },
    lead: { tr: "Dünya yörüngesinden ayrıl, Nival’in buz halkaları arasından geç ve Umbra’nın karanlık merkezine yaklaş. Uçuşu kaydırarak yönet veya otomatik pilota bırak.", en: "Leave Earth orbit, drift through Nival’s icy rings and approach the dark centre of Umbra. Scroll to steer the flight or switch on autopilot." },
    highlights: {
      tr: [{ name: "Hareketli astronot", desc: "Sürükleyerek astronotu çevir. Kaskın vizöründe her durağın ışığını ve manzarasını görebilirsin." }, { name: "Beş sahneli rota", desc: "Kamera ışık halkalarından geçerken çevren ve açtığında duyduğun sesler değişir. Menüden doğrudan istediğin durağa gidebilirsin." }, { name: "Kişisel uçuş kartı", desc: "Adını yaz, bir durak seç ve anı kartını PNG olarak indir. Adın tarayıcında kalır." }],
      en: [{ name: "Articulated astronaut", desc: "Drag to turn the astronaut. The visor reflects the changing light and landscape of each stop." }, { name: "Five scenes", desc: "Travel through glowing rings with optional ambient sound that changes along the way. Use the menu to jump to any stop." }, { name: "Personal flight pass", desc: "Enter a name, choose a destination and save a PNG keepsake. Your name stays in your browser." }],
    },
    adapt: { tr: ["Editörde marka adını ve vurgu rengini seç.", "Bölüm başlıklarını, rota adlarını ve açıklamaları kendi hikâyene göre değiştir.", "Kamera açılarını transit.js içinde, eklem hareketlerini eva.js içinde, kartı printPass işlevinde düzenle."], en: ["Choose a brand name and an accent colour in the editor.", "Rewrite chapter headings, destinations and descriptions for your story.", "Adjust camera paths in transit.js, joint movement in eva.js and the pass in printPass."] },
    fonts: ["Unbounded", "Onest", "Monospace"],
    prompt: `Build an immersive responsive single-file space journey website for [BRAND NAME]. Use [ACCENT COLOR] for active controls, fine monospace navigation markers, Unbounded headings and Onest body text. Set a huge silver wordmark behind an original floating astronaut above Earth's blue horizon at dawn. Compose a cinematic deep black field, a moving ring of amber light, a realistic star field and basalt fragments with parallax. Keep the type legible at phone sizes.

Use Three.js with articulated joints, pressure folds, finger joints, seals, hoses and a reflective visor. Animate a gentle weightless drift. Map scroll to five scenes, leaving Earth, arriving at an icy moon, passing a star, approaching a black hole and returning to Earth. Blend lighting, reflections and pose as the ring expands past the camera. Provide drag and keyboard rotation, chapter links, previous and next controls, an interruptible automatic tour, opt-in ambient sound, reduced motion and a fallback for unsupported graphics.

Create a downloadable PNG souvenir in the browser from the traveller's name and selected stop. Do not transmit the name. Embed the textures and runtime with its licence. Keep this a fictional expedition with no checkout.`,
    faq: {
      tr: [{ q: "Uçuşu nasıl yönetebilirim?", a: "Kaydır, menüden bir durak seç veya Uçuşu başlat düğmesine bas. Ses başlangıçta kapalıdır." }, { q: "Gerçek bir bilet alıyor muyum?", a: "AERA kurgusal bir deneyimdir. İndirdiğin görsel bir anı kartıdır." }],
      en: [{ q: "How do I fly?", a: "Scroll, choose a stop from the menu or press Begin flight. Sound is off by default." }, { q: "Is the pass a ticket?", a: "AERA is fictional. The downloadable image is a souvenir." }],
    },
    topics: ["web-design", "webgl", "motion", "3d"], cta: "web", featured: 0, published: "2026-12-22", updated: "2026-12-22", status: "published",
  },
  {
    key: "kord", openLive: true, slug: { tr: "tekstil-web-sitesi-sablonu", en: "textile-website-template" },
    category: "textile", tone: "dark", brand: "KORD", accent: "#d5ff51", swatches: ["#d5ff51", "#8cceff", "#ff7749", "#f7dafc", "#ffffff"],
    name: { tr: "KORD · Teknik Giyim", en: "KORD · Technical Apparel" },
    title: { tr: "Tekstil web sitesi şablonu", en: "Textile website template" },
    seoTitle: { tr: "3D Tekstil Web Sitesi Şablonu ve Ücretsiz Prompt", en: "3D Textile Website Template and Free Prompt" },
    description: { tr: "3D kargo pantolonu çevir, dört rengi karşılaştır ve kumaş katmanlarını incele. Beden seçimi ve örnek sepet içeren tekstil şablonunu ücretsiz indir.", en: "Spin 3D cargo trousers, compare four colours and explore the fabric layers. Download the free textile template with size selection and a demo bag." },
    lead: { tr: "Pantolonun yürürken nasıl şekil değiştirdiğini izle. İstediğin adımda duraklatıp modeli döndür. Kemere, cebe, diz paneline ve paçaya yaklaş. Rengini ve bedenini seç, ardından kumaşı dış kaplamadan file astara kadar katman katman keşfet.", en: "Watch the fabric move with each step. Pause mid-stride and turn the trousers to inspect the fit. Inspect the belt, pocket, knee and hem. Pick a finish and size, then explore the fabric from face coating to mesh lining." },
    highlights: {
      tr: [{ name: "Dört yakın plan", desc: "Pantolonu sürükleyerek döndür veya bir parça seç. Kamera o parçaya yönelir ve işaret, ürünü çevirdikçe dikişi takip eder." }, { name: "Kumaş kesiti", desc: "Kaydırdıkça dört yüzey birbirinden ayrılır. Katman adlarına dokunarak malzemeleri tek tek incele." }, { name: "Renk ve beden seçimi", desc: "Farklı renk ve bedenleri ayrı satırlarda topla, adetleri değiştir ve sepet listesini indir." }],
      en: [{ name: "Four close-ups", desc: "Drag to rotate the trousers or pick a feature. The camera moves to the selected part and a marker tracks it as you rotate." }, { name: "Textile cross-section", desc: "Four curved surfaces separate on scroll. Select a layer to inspect its material." }, { name: "Colours and sizing", desc: "Add colours and sizes as separate items, adjust quantities and download your list." }],
    },
    adapt: { tr: ["Marka adını, toka ve kontrol renklerini editörden değiştir.", "dyes, names, sizes ve money içinde renkleri, bedenleri ve örnek fiyatları düzenle. Ürün görsellerini renklerle eşleştir.", "Kendi ürünün için 3D modeli, yakın plan noktalarını, malzeme ve bakım bilgilerini güncelle."], en: ["Use the editor to change the name and accent on the buckle and controls.", "Edit dyes, names, sizes and money to set finishes, sizing and sample prices. Match the product images to the finishes.", "Update the mesh, feature anchors, fabric descriptions and care instructions for your garment."] },
    fonts: ["Unbounded", "Onest", "Monospace"],
    prompt: `Create a responsive, single-file technical apparel store for [BRAND NAME]. Feature a pair of wide parachute cargo trousers with bellows pockets, adjustable webbing and gathered hems. Set a black microgrid behind the scene. Illuminate small square cells briefly under the pointer. Draw symmetrical fine threads behind the garment, a slashed wordmark, centred navigation, a bag count, small monospaced captions and an outlined product button. Use Unbounded headings, Onest text and [ACCENT COLOR] on toggles and hardware.

Build the garment in Blender with continuous curved leg panels, tension folds, reinforced knees, zip pulls, sewn flaps and a belt buckle. Export indexed geometry and ambient occlusion. Shade the nylon in WebGL with cool and warm rim lights, ripstop texture, angle-dependent highlights and a custom brand patch. Animate a continuous walk cycle with alternating hip and knee flexion, weight transfer and loose straps trailing the thighs. With each footfall send a travelling crest of light through the threads on that side. Share a single clock between fabric and background. Offer pause and resume, respect reduced motion and blend to a neutral pose before close-ups. Let visitors drag or use arrow keys to rotate it. Turn the same garment into the next section as the page scrolls. Frame the selected belt, pocket, knee or cuff with a projected marker and provide a full-view reset.

Present four colourways in product cards. Open a product dialog with a rotatable preview, colour swatches, a size chart and sizes XS through XL. Keep a local shopping bag keyed by colour and size, support quantity controls and a downloadable text list, and identify the shop as a demo without checkout. Follow with a second 3D model. Separate the coated face, ripstop weave, channel layer and mesh lining as the visitor scrolls, linking each surface to its caption. End with a close product view and expandable care and sizing answers. Include keyboard interaction, reduced motion, phone layouts and image fallbacks. Embed all model and image data.`,
    faq: {
      tr: [{ q: "Gerçek sipariş verilebilir mi?", a: "Sepet bir demodur. Listeyi indirebilirsin. Satış için kendi stok ve ödeme sistemini bağlaman gerekir." }, { q: "3D desteklenmiyorsa ne olur?", a: "Ürün ve kumaş kesiti görsel olarak gösterilir. Renk seçimi, beden tablosu ve sepet kullanılabilir." }],
      en: [{ q: "Can customers order?", a: "The demo lets visitors download a list. Connect inventory and payments to accept real orders." }, { q: "What if 3D is unavailable?", a: "The garment and fabric appear as still images. The swatches, size chart and shopping bag remain available." }],
    },
    topics: ["web-design", "webgl", "3d", "ui-ux"], cta: "web", featured: 0, published: "2026-12-22", updated: "2026-12-22", status: "published",
  },
  {
    key: "stoa", openLive: true, slug: { tr: "sanal-muze-web-sitesi-sablonu", en: "virtual-museum-website-template" },
    category: "portfolio", tone: "dark", brand: "Stoa", accent: "#e9c687", swatches: ["#e9c687", "#fff5db", "#e88b66", "#abded5", "#c4b4ec"],
    name: { tr: "Stoa · Sanal Müze", en: "Stoa · Virtual Museum" },
    title: { tr: "Sanal müze web sitesi şablonu", en: "Virtual museum website template" },
    seoTitle: { tr: "Sanal Müze Web Sitesi Şablonu ve Ücretsiz Prompt", en: "Virtual Museum Website Template and Free Prompt" },
    description: { tr: "Atina Okulu ve Sokrates’in Ölümü’nün içine gir. İki tabloyu 10 durakta gez, sanal müze şablonunu tek HTML dosyası olarak indir veya promptu kopyala.", en: "Step inside The School of Athens and The Death of Socrates on a ten-stop museum tour. Try the template, download one HTML file or copy the free prompt." },
    lead: { tr: "Platon göğü işaret ediyor. Neredeyse üç yüzyıl sonra David, Sokrates’i aynı hareketle resmediyor. İki ressamın izini gün ışığından geceye uzanan bir müze turunda sür.", en: "Plato points to the sky. Nearly three centuries later, David paints Socrates making the same gesture. Follow their hands on a museum walk from afternoon light to nightfall." },
    highlights: {
      tr: [
        { name: "Freskin içinde", desc: "Raffaello’nun Atina Okulu’na yaklaş. Platon ve Aristoteles’in yanından geçerken resimdeki figürler 3D koridorda farklı derinliklere yerleşir." },
        { name: "İkinci tablo", desc: "Kâsenin kenarından Sokrates’in yukarı uzanan eline, oradan Platon’a geç. Soldaki kemerden girip ışığın düştüğü merdivenlere çık." },
        { name: "Tur kontrolü", desc: "Kaydırarak veya ok tuşlarıyla on durakta ilerle. 66 saniyelik otomatik turu başlatabilir, geçiş seslerini açabilirsin." },
      ],
      en: [
        { name: "Inside the fresco", desc: "Approach Raphael’s School of Athens. Figures from the painting stand at different depths in the 3D arcade as you pass Plato and Aristotle." },
        { name: "The second painting", desc: "Follow the rim of the cup to Socrates’s raised hand. Pass Plato and enter the arch on the left to find a last farewell on the steps." },
        { name: "Tour controls", desc: "Scroll, drag or use the arrow keys to move between ten stops. Play the 66-second tour and switch on sound to hear each transition." },
      ],
    },
    adapt: {
      tr: ["Başlık ve açıklamaları chapters dizisinde, sergi metnini dialog içinde değiştir.", "Eserleri değiştirirken athens ve david görsellerini, kaynak bağlantılarını ve portico ile hemlock içindeki figür konturlarını birlikte güncelle. Her sahne kendi resmine göre hizalanmıştır."],
      en: ["Edit the captions in chapters and the curatorial text in dialog.", "When replacing the paintings, update the athens and david images, the credit links and the figure paths in portico and hemlock. Each scene is registered to its own painting."],
    },
    fonts: ["Cormorant Garamond", "Figtree"],
    prompt: `Build an immersive single-file art exhibition for [BRAND NAME] about a raised hand shared by two paintings. Place a small centred museum name, an About button and an opt-in sound control over a full-viewport gallery. Set large, tightly spaced Cormorant Garamond titles at lower left, compact Figtree notes on the right and [ACCENT COLOR] for the progress line, chapter markers and controls.

Draw a thin golden arch around the museum name and open it into the gallery. When the viewer enters a painting, keep the centre sharp as the edges streak with light, dust and a broken double arc. Set Raphael's School of Athens on an arched wall between marble busts, with afternoon light from tall windows, brass posts, velvet ropes and drifting dust. Use native scroll to approach Plato and Aristotle. Match their positions as the flat fresco opens into a WebGL arcade with a vaulted ceiling, inlaid marble floor, open arches and figures traced from the original fresco at different depths. Pass between them and bank left through an arch into a shadowed chamber. Enter Jacques-Louis David's The Death of Socrates. Trace the figures on separate planes registered from the entry viewpoint. Glide from the cup to the raised hand, cross to Plato and pass through the arch behind him. Build stone jambs, six steps and warm window light around the small figures on the landing. Mark each detail on a thumbnail and pull back to the original gallery at night. Pace ten stops over 66 seconds.

Let visitors scrub in either direction, use arrow keys, choose a work, or play and pause a guided tour. Include artwork credits and a short interpretation in a native dialog. Make ambient sound optional. Embed the paintings and architectural textures, reframe for phones, provide still compositions for reduced motion and keep the paintings accessible without WebGL.`,
    faq: {
      tr: [{ q: "Müze turu video mu?", a: "Kamera tarayıcıda hareket eder. Geçişleri sen kontrol edersin. WebGL 2 yoksa iki eseri ve anlatımı yine görebilirsin." }],
      en: [{ q: "Is the tour a video?", a: "The browser moves the camera as you scroll. Both paintings and the story remain available without WebGL 2." }],
    },
    topics: ["web-design", "webgl", "motion", "3d"], cta: "web", featured: 0, published: "2026-12-22", updated: "2026-12-22", status: "published",
  },
  {
    key: "vigil", openLive: true, slug: { tr: "etkilesimli-3d-robot-sablonu", en: "interactive-3d-robot-template" },
    category: "portfolio", tone: "dark", brand: "VIGIL", accent: "#ffa638", swatches: ["#ffa638", "#71eaff", "#95ffb5", "#fc728c", "#bf98ff"],
    name: { tr: "VIGIL · 3D Robot", en: "VIGIL · 3D Robot" },
    title: { tr: "Etkileşimli 3D robot şablonu", en: "Interactive 3D robot template" },
    seoTitle: { tr: "Etkileşimli 3D Robot Şablonu ve Ücretsiz Prompt", en: "Interactive 3D Robot Template and Free Prompt" },
    description: { tr: "Eski bir ring robotuyla terk edilmiş bir istasyondan gelen sinyali bul. Etkileşimli 3D robot, telsiz ve dört bölümlük hikâye tek HTML dosyasında.", en: "Find a signal with a retired boxing robot at an abandoned radio station. An interactive 3D character, a radio dial and four chapters in one HTML file." },
    lead: { tr: "Yedi yıllık sessizliği üç kısa sinyal bozdu. Eski ring şampiyonu VIGIL ile frekansı bul, göğsündeki türbine güç ver ve vadiye yanıt gönder.", en: "Three short tones break seven years of silence. Join VIGIL, a retired boxing champion, to find the frequency, power the chest turbine and send a reply across the valley." },
    highlights: {
      tr: [{ name: "Eski şampiyon", desc: "Blender’da modellenen robot gard alır, gözleriyle seni izler ve el sallar. Kaşları, çenesi ve antenleri ayrı hareket eder." }, { name: "Son Frekans", desc: "Kadranı kaydır ya da otomatik taramayı başlat. Parazitin arasındaki sinyali yakala, vericiyi çalıştır ve yanıtı oku." }, { name: "İstasyon 07", desc: "Blender’da modellenen vadide günün saatini ve mevsimi seç. Yanıt gönderdiğinde çanak sinyale doğru döner." }],
      en: [{ name: "Old champ", desc: "The Blender robot raises his guard, follows your gaze and waves. Brows, jaw and antennae move independently." }, { name: "The Last Frequency", desc: "Slide the dial or run an automatic scan. Find a signal in the static, start the transmitter and read the reply." }, { name: "Station 07", desc: "Choose the time and season in a valley modeled in Blender. The dish tilts toward the signal as you send a reply." }],
    },
    adapt: { tr: ["Kapak ve günlük metinlerini HTML içinde, görev ve yanıt metinlerini mission ve tune fonksiyonlarında düzenle.", "Hedef frekansı channel değerinde, kadran sınırlarını dial alanında ve günlükteki ipucunu birlikte güncelle. Değerler MHz’in onda biri cinsinden."], en: ["Edit the cover and field notes in HTML. Change the mission and response text in mission and tune.", "Keep the channel value, dial limits, frequency references and journal clue in sync. The dial uses tenths of a MHz."] },
    fonts: ["Onest", "Unbounded"],
    prompt: `Build a single scrolling story called [BRAND NAME] about a retired boxing robot who hears three signals in a deserted valley after seven years of silence. Place a custom ivory geometric wordmark on the left and an expressive robot on the right. Pair Unbounded chapter headings with Onest body text. Use a waveform beside the title, a warm [ACCENT COLOR] action button, labeled time and season selectors, and a frequency dial with a signal meter. In Blender, build a quiet valley with three distant ridges, a concrete apron and one parabolic radio telescope on a steel mount. Render the geometry with perspective, atmospheric haze, subtle ground shadows and shifting light. Tilt the dish around its elevation bearing and project a signal light at the feed.

Model a full-length biped in Blender with chipped petrol enamel, ochre shoulder armour, an asymmetric aerial, a receiver pack, jaw grille, independent brows, shuttered [ACCENT COLOR] camera eyes, neck pistons, a turbine and articulated hands. Export a joint hierarchy, ambient occlusion and normals. Animate the eyes before the head and let the robot blink, raise its guard and wave.

Use native scroll to move between a portrait, a full-body orbit, the radio dial beside a close-up of the face, the turbine and the final transmission. Let the reader tune manually or scan to find three tones at 101.7 MHz. Display signal strength and a waveform. Only enable sound on request. Require a tuned receiver and a charged transmitter for the final reply. Light the dish when the message arrives.

Add time of day, seasons, nine lighting presets, field notes and chapter navigation. Embed the assets in a single HTML file. Include mobile framing, keyboard controls, reduced motion and static WebGL fallbacks.`,
    faq: {
      tr: [{ q: "Robotu göstermek için Blender kurmam gerekiyor mu?", a: "Hayır. Model ve dokular HTML dosyasının içinde. WebGL 2 desteklenmeyen cihazlarda her bölüm için ayrı bir görsel açılır." }],
      en: [{ q: "Do I need Blender to view the robot?", a: "The model and textures are inside the HTML file. Devices without WebGL 2 display a still image for each chapter." }],
    },
    topics: ["web-design", "ui-ux", "web-dev"], cta: "web", featured: 0, published: "2026-12-21", updated: "2026-12-22", status: "published",
  },
  {
    key: "soda", slug: { tr: "icecek-markasi-web-sitesi-sablonu", en: "beverage-website-template" },
    category: "shop", tone: "colour", brand: "Zesto", accent: "#ff5a23", swatches: ["#ff5a23", "#d8ff42", "#ffacbb", "#75ffe2", "#cfc0ff"],
    name: { tr: "Zesto · İçecek Markası", en: "Zesto · Beverage Brand" },
    title: { tr: "İçecek markası web sitesi şablonu", en: "Beverage website template" },
    seoTitle: { tr: "İçecek Markası Web Sitesi Şablonu ve Ücretsiz Prompt", en: "Beverage Website Template and Free Prompt" },
    description: { tr: "Akdeniz kıyısında başlayan 3D içecek sitesi. Kutuyu döndür, suyun altına dal ve sekiz aromadan kendi paketini oluştur. Ücretsiz HTML dosyasını indir.", en: "A 3D drink website set on the Mediterranean coast. Spin the can, dive underwater and mix a six-pack from eight flavours. Download the free HTML." },
    lead: { tr: "Meyve dilimlerinin arasından geçen kutuyu sürükleyerek çevir. Kaydırdığında kamera kutuyla birlikte suya dalar. Kıyıdaki tadım menüsünde sekiz aromayı incele ve altılı paketini hazırla.", en: "Drag the can to turn it among slices of fresh fruit. Scroll to follow it under the waves. Explore eight flavours at the beach club and mix a six-pack." },
    highlights: {
      tr: [{ name: "Kıyıdan su altına", desc: "Kamera su çizgisini geçerken ışık kutunun üzerinde kırılır. Blender’da modellenen alüminyum gövdeyi sürükleyerek döndürebilirsin." }, { name: "Gün batımı etiketi", desc: "Meyve dilimi dalgaların arasından yükselir. Aroma seçimin kutunun renklerini, marka adın etiketin baskısını değiştirir." }, { name: "Tadım menüsü", desc: "Sekiz aromayı yan yana incele. Altı kutu seçtiğinde paket listesini metin dosyası olarak kaydet." }],
      en: [{ name: "Above and below", desc: "Light ripples over the aluminium as the camera dips below the surface. Drag to turn the Blender model." }, { name: "Sunset label", desc: "A sliced fruit rises over waves of colour. Changing the flavour shifts the palette and your brand name appears on the printed wrap." }, { name: "Tasting menu", desc: "Compare eight flavours, pick any six cans and download a text list of the mix." }],
    },
    adapt: { tr: ["Marka adı gökyüzünde, kutunun etiketinde ve paket üzerinde görünür. Vurgu rengi ekleme ve indirme düğmelerini değiştirir.", "flavours dizisindeki meyve isimlerini, baskı renklerini, tadım notlarını ve örnek içerikleri ürününe göre düzenle.", "Kıyı ve teras görsellerini, meyve dokularını ve servis önerisini kendi markana uyarla."], en: ["The brand name appears in the sky, on the label and on the pack. The accent colour controls the add and save buttons.", "Edit the names, ink colours, tasting notes and sample ingredients in the flavours array.", "Adapt the coastline and terrace photos, fruit textures and serving suggestion to your brand."] },
    fonts: ["Anybody", "Onest"],
    prompt: `Create a self-contained product site for [BRAND NAME], a sparkling fruit soda in eight flavours. Art direct it like an Italian summer campaign with cobalt water, warm cream, citrus inks, heavy Anybody headlines, Onest text and [ACCENT COLOR] for pack actions. Use a dedicated portrait photograph on phones. Place a sun and wave emblem at the centre of a light navigation bar with menu and pack controls on opposite sides.

Open at water level on the Mediterranean coast. Set a giant fitted brand name in the sky behind a tilted model of a chilled 330 ml can. Frame it with a transparent splash, cut fruit, leaves and sparkling droplets. Include previous and next arrows, eight fruit selectors, the flavour name, a sample ingredients dialog and an add button. Synchronise the spinning can, label, fruit and colour changes.

Build a real aluminium can with a rolled rim, scored lid and pull tab in Blender. Bake normals, occlusion and a daylight panorama. Draw a wraparound print on canvas with the editable wordmark, a citrus sun, layered waves and flavour-specific inks. Support drag rotation and the arrow keys. On scroll, follow the can through the surface, project rippling light onto the print, let bubbles rise and reveal a serving suggestion. Transition into an eight-can collection. Selecting a can opens its tasting notes on a sunny terrace. Finish with an orange striped six-pack, quantity controls, a two-each shortcut, reset and a text download when full. No checkout. Provide visible focus, reduced motion, a non-WebGL fallback, responsive type and no external JavaScript libraries.`,
    faq: {
      tr: [{ q: "Paket siparişe dönüşür mü?", a: "Hayır. Seçimler sayfada kalır. Satış için adetleri mağazanın sepetine bağla." }],
      en: [{ q: "Can visitors place an order?", a: "Selections stay on the page. Connect the quantities to your store cart to take orders." }],
    },
    topics: ["web-design", "ui-ux", "marketing"], cta: "web", featured: 0, published: "2026-12-20", updated: "2026-12-22", status: "published",
  },
  {
    key: "form", slug: { tr: "hareket-tasarimi-portfolyo-sablonu", en: "motion-design-portfolio-template" },
    category: "portfolio", tone: "light", brand: "Forma", accent: "#c0fa2e", swatches: ["#c0fa2e", "#ff6633", "#8371ff", "#ff9cce", "#75ddfa"],
    name: { tr: "Forma · Film Stüdyosu", en: "Forma · Film Studio" },
    title: { tr: "Film ve hareket tasarımı portfolyo şablonu", en: "Film and motion design portfolio template" },
    seoTitle: { tr: "Film ve Tasarım Stüdyosu Şablonu ve Ücretsiz Prompt", en: "Film Studio Portfolio Template and Free Prompt" },
    description: { tr: "Lensinden projelere geçilen 3D sinema kameralı film stüdyosu portfolyosu. Ücretsiz HTML dosyasını indir veya promptu kopyala.", en: "A film studio portfolio where you scroll through a 3D cinema camera’s lens into the work. Download the free HTML or copy the prompt." },
    lead: { tr: "Diyafram açılır, monitöründe aktif projeyi oynatan sinema kamerası karşılar. Kaydırdıkça kamera döner, parçaları etiketlenir ve lensin camından ilk projeye geçilir.", en: "An iris opens on a cinema camera whose monitor plays the current project. Scroll and it turns, its parts get labelled, and you pass through the lens into the first project." },
    highlights: {
      tr: [{ name: "Kamera sahnesi", desc: "Blender’da modellenen kamera kaydırmayla döner; matte box, lens ve monitör modele bağlı çizgilerle etiketlenir. Sürükleyerek de çevrilir." }, { name: "Lensten geçiş", desc: "Kamera yüzünü döner, lense yaklaşılır ve proje görseli camın içinden açılıp ekranı doldurur." }, { name: "İşler ve stüdyo", desc: "Üst üste binen tam ekran proje kartları, kelime kelime yanan stüdyo metni ve imleci izleyen görselli hizmet listesi." }],
      en: [{ name: "Camera stage", desc: "The Blender camera turns as you scroll, with the matte box, lens and monitor labelled by lines tied to the model. Drag to rotate it." }, { name: "Through the lens", desc: "The camera turns to face you, you push into the lens and the project opens inside the glass until it fills the screen." }, { name: "Work and studio", desc: "Stacked full-screen project cards, a studio statement that lights up word by word and services with a photo that follows the cursor." }],
    },
    adapt: { tr: ["projects dizisini ve backdrop içindeki üç görseli aynı sırayla değiştir.", "Hizmetleri düzenle ve studio@example.com adresini hem bağlantıda hem metinde değiştir."], en: ["Replace projects and the three images inside backdrop in matching order.", "Edit the services and replace studio@example.com in both the link and text."] },
    fonts: ["Schibsted Grotesk"],
    prompt: `Build a film and design studio portfolio for [BRAND NAME] in one HTML file with vanilla JavaScript and Schibsted Grotesk: near-black ink, warm paper text and [ACCENT COLOR] for the contact pill, progress line and label dots. Keep a fixed header with a difference blend.

Open with an eight-blade iris that rotates open from a pinhole over the wordmark. The hero is a pinned stage: the active project still fills the back, heavily blurred like a defocused set, with a soft floor shadow and a large cinema camera in WebGL 2. Model the camera in Blender: machined chassis with panel seams and socket head screws, PL mount, geared 35 mm prime with engraved legend, clip-on matte box with filter trays and three flags on hinges, top handle, side monitor on an arm, BNC cable, rods, follow focus and V-mount battery. Bake ambient occlusion, a rounded-edge object-space normal map and edge-wear and cavity masks; shade with image-based light, worn anodising, fine roughness grain and specular anti-aliasing. Paint the current still with frame lines and REC onto the monitor. A huge project title sits low left above a rule that fills over seven seconds before the next project; view-project, previous and next controls.

Pose the camera from scroll: it turns to profile while the backdrop goes dark and three labels connect to projected points on the matte box, focus ring and monitor with lines that draw themselves. Then it turns to face the viewer and the page pushes into the lens; the first project opens as a circle inside the front glass and grows to fill the screen, handing over to full-screen project cards that stack, each one shrinking and darkening under the next. Follow with a studio statement whose words light up with scroll, services that expand in place with a still that follows the cursor, and a [ACCENT COLOR] contact block with a giant wordmark. A native dialog shows each project's still, discipline, year and treatment. Drag to rotate, keyboard arrows, reduced motion, phone layout. No invented clients or awards.`,
    faq: {
      tr: [{ q: "Film dosyası gerekiyor mu?", a: "Hayır. Üç proje, HTML dosyasına gömülü yapay zekâ ile üretilmiş görseller ve çekim fikirleri içeriyor." }],
      en: [{ q: "Do I need video files?", a: "No. The three projects use AI-generated stills embedded in the HTML and short treatments." }],
    },
    topics: ["web-design", "ui-ux", "web-dev"], cta: "web", featured: 0, published: "2026-12-20", updated: "2026-12-20", status: "published",
  },
  {
    key: "orbit", slug: { tr: "etkilesimli-gezegen-atlasi-sablonu", en: "interactive-planet-atlas-template" },
    category: "portfolio", tone: "dark", brand: "Perihelion", accent: "#efad71", swatches: ["#efad71", "#8abdef", "#e1a8fc", "#84e6d0", "#fe917c"],
    name: { tr: "Perihelion · Gezegen Atlası", en: "Perihelion · Planet Atlas" },
    title: { tr: "Etkileşimli gezegen atlası şablonu", en: "Interactive planet atlas template" },
    seoTitle: { tr: "Etkileşimli Gezegen Atlası Şablonu ve Ücretsiz Prompt", en: "Interactive Planet Atlas Template and Free Prompt" },
    description: { tr: "Yörüngedeki 3D uydudan üç hayalî dünyaya inen sinematik sefer günlüğü. Ücretsiz HTML dosyasını indir veya promptu kopyala.", en: "A cinematic expedition log that descends from a 3D satellite in orbit to three imagined worlds. Download the free HTML or copy the prompt." },
    lead: { tr: "Yıldızlar ışık hızından yavaşlar, gezegen ufkunun üstünde Scout uydusu belirir. Kaydırdıkça uydu parçalarını gösterir, gezegene düşer ve atmosferden geçip üç dünyaya inersin.", en: "Stars slow out of light speed and Scout appears above a planet’s horizon. Scroll and the satellite shows its parts, falls towards the planet and you pass through the atmosphere onto three worlds." },
    highlights: {
      tr: [{ name: "Yörünge sahnesi", desc: "Blender’da modellenen uydu kaydırmayla döner; teleskop, anten ve güneş kanatları modele bağlı çizgilerle etiketlenir, sonra gezegene doğru küçülür." }, { name: "Üç dünya", desc: "Her dünya kavisli bir ufukla yükselir, kendi parçacıklarıyla canlanır, saha verileri sayarak gelir. Yörünge haritası nerede olduğunu gösterir." }, { name: "Saha günlüğü ve ses", desc: "Günlükte gezegeni 3D küre olarak çevir. İsteğe bağlı ortam sesinin tonu dünyaya göre değişir." }],
      en: [{ name: "Orbit stage", desc: "The Blender satellite turns as you scroll, with the telescope, dish and solar wings labelled by lines tied to the model, then shrinks towards the planet." }, { name: "Three worlds", desc: "Each world rises behind a curved horizon with its own drifting particles and counting field data. An orbit map shows where you are." }, { name: "Field log and sound", desc: "Spin each planet as a 3D globe in its log. Optional ambient tones change with each world." }],
    },
    adapt: { tr: ["Dünya bölümlerinin metinlerini ve data dizisindeki kayıtları birlikte düzenle.", "Her dünya bölümündeki görseli kendi geniş açılı görselinle değiştir."], en: ["Edit the world chapters and the data array together.", "Replace the image in each world chapter with your own widescreen picture."] },
    fonts: ["Onest", "Georgia"],
    prompt: `Create a fictional expedition journal called [BRAND NAME] in one responsive HTML file with Onest for text, Georgia for place names and [ACCENT COLOR] for full stops, buttons and the active world. No letter-spaced monospace labels.

Open on a pinned orbital stage: a 2D canvas starfield at three depths that streaks in like a jump out of light speed, a planet limb drawn in CSS with a glowing atmosphere, a soft sun flare that follows the pointer, and a survey satellite in WebGL 2. Model it in Blender: crinkled gold foil bus with taped edges, mirror radiator deck with fasteners, six-panel solar wings on drive yokes with cable harnesses and ties, telescope with an angled sun shade and baffles, gimballed dish, star trackers, thrusters and a launch adapter ring. Bake ambient occlusion, a rounded-edge normal map and wear and cavity masks; light it with a prefiltered studio panorama and a hard sun. Pose it from scroll: it turns while three labels connect to projected points on the telescope, dish and wings next to a short spec list, then it tumbles and shrinks towards the planet as the limb rises and fills the screen with a warm atmospheric glow and the first world's name.

Three original widescreen photographs with a lone explorer for scale: Vela, a ringed giant over volcanic ridges; Mir, an icy basalt shore under two moons; Oru, red dunes, a stone arch and a dust storm. Each world is a pinned chapter that rises behind a curved horizon, pushes slowly into its photo, sets its name letter by letter, counts up day length, temperature and gravity, and drifts its own particles. A small orbit map with the three worlds orbiting a sun marks the active one and links to each. Close with three log cards and a giant wordmark. A side dialog holds each longer diary entry with a WebGL 2 globe shaded per world, and an atlas index. Optional ambient drone tuned to each world, muted by default. Reduced motion, phone layout, photo fallback without WebGL.`,
    faq: {
      tr: [{ q: "Gezegenler gerçek mi?", a: "Vela, Mir ve Oru bu görsel hikâye için tasarlanmış hayalî dünyalar." }],
      en: [{ q: "Are the planets real?", a: "Vela, Mir and Oru are imaginary worlds created for this story." }],
    },
    topics: ["web-design", "web-dev"], cta: "web", featured: 0, published: "2026-12-20", updated: "2026-12-20", status: "published",
  },
];

export const templates = list.filter((t) => t.status === "published").sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));
export const getTemplate = (locale: Locale, slug: string) => templates.find((t) => t.slug[locale] === slug);
export const templatePath = (locale: Locale, t?: TemplateEntry) => sectionPath("templates", locale, t?.slug[locale]);
export const templateAlternates = (t: TemplateEntry) => pairAlternates(templatePath("tr", t), templatePath("en", t));
export const templateLive = (locale: Locale, t: { key: string }) => `/templates/${t.key}/${locale}.html`;
export const templatePoster = (locale: Locale, t: { key: string }) => `/templates/${t.key}/${locale}.jpg`;

export const templateTones: Record<TemplateEntry["tone"], L<string>> = {
  dark: { tr: "Koyu", en: "Dark" },
  light: { tr: "Açık", en: "Light" },
  colour: { tr: "Renkli", en: "Colourful" },
};

// Asked about every template, answered once on the hub.
export const templatesFaq: L<Faq[]> = {
  tr: [
    { q: "Şablonlar gerçekten ücretsiz mi?", a: "Evet. Kendi işinde ya da müşteri projesinde kullanabilirsin, üyelik gerekmez. Sonora’nın konser kliplerini kullanıyorsan kayıtların kaynak ve lisans bilgilerini koru. Tek sınır: şablonu olduğu gibi şablon olarak yeniden satma." },
    { q: "İndirdiğim dosyayı nasıl yayınlarım?", a: "Dosya tek bir HTML sayfasıdır. Adını index.html yapıp Vercel, Netlify ya da kendi barındırma hesabına yüklemen yeterli. Kurulum gerekmez." },
    { q: "WordPress'te çalışır mı?", a: "WordPress teması değildir. Barındırma hesabında ayrı bir klasöre koyup tek sayfa olarak açabilirsin." },
    { q: "Claude Code ya da başka bir araçla düzenleyebilir miyim?", a: "Evet. Dosyayı araca verip ne istediğini yazabilirsin. Her şablonun sayfasında, aynı türde bir siteyi baştan kurduran hazır bir prompt da var." },
    { q: "Sayfalardaki marka ve fiyatlar gerçek mi?", a: "Hayır. Adlar, adresler, fiyatlar ve metinler örnektir. Yayınlamadan önce hepsini kendi bilgilerinle değiştir." },
  ],
  en: [
    { q: "Are the templates really free?", a: "Yes. Use them for your own business or a client project, without signing up. If you use the concert clips in Sonora, keep their credits and licence information. The one limit: do not resell a template as a template." },
    { q: "How do I publish the file I download?", a: "It is a single HTML page. Rename it index.html and upload it to Vercel, Netlify or your own hosting. There is nothing to install." },
    { q: "Does it work in WordPress?", a: "It is not a WordPress theme. You can place it in its own folder on your hosting and open it as a single page." },
    { q: "Can I edit it with Claude Code or another tool?", a: "Yes. Give the tool the file and say what you want. Every template page also has a ready prompt that builds a site of the same kind from scratch." },
    { q: "Are the brands and prices on the pages real?", a: "No. Names, addresses, prices and texts are samples. Replace all of them with your own before you publish." },
  ],
};

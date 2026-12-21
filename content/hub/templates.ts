import type { Locale } from "@/lib/i18n";
import type { Faq, L, TemplateCategory, TemplateEntry } from "@/content/hub/types";
import { pairAlternates, sectionPath } from "@/lib/hub/sections";

// Website templates (/tr/web-sitesi-sablonlari, /en/website-templates). Every
// brand, person, price and address on the sample pages is made up, and the
// pages say so where it could be mistaken for a real offer.

const DAY = "2026-12-19";

export const templateCategories: Record<TemplateCategory, L<string>> = {
  "real-estate": { tr: "Gayrimenkul", en: "Real estate" },
  architecture: { tr: "Mimarlık", en: "Architecture" },
  food: { tr: "Restoran", en: "Restaurant" },
  music: { tr: "Müzik", en: "Music" },
  software: { tr: "Yazılım", en: "Software" },
  portfolio: { tr: "Portfolyo", en: "Portfolio" },
  shop: { tr: "E-ticaret", en: "Online shop" },
  health: { tr: "Sağlık", en: "Health" },
};

const list: TemplateEntry[] = [
  {
    key: "soda", slug: { tr: "icecek-markasi-web-sitesi-sablonu", en: "beverage-website-template" },
    category: "shop", tone: "colour", brand: "Zesto", accent: "#ff5a23", swatches: ["#ff5a23", "#dfff51", "#ff9dc4", "#452dc9", "#fff5c9"],
    name: { tr: "İçecek markası", en: "Beverage brand" },
    title: { tr: "İçecek markası web sitesi şablonu", en: "Beverage website template" },
    seoTitle: { tr: "İçecek Markası Web Sitesi Şablonu ve Ücretsiz Prompt", en: "Beverage Website Template and Free Prompt" },
    description: { tr: "Kaydırdıkça dönen 3D kutu, aroma seçildikçe renk değiştiren sahne ve dolan altılı kasa ile içecek sitesi. Ücretsiz HTML dosyasını indir veya promptu kopyala.", en: "A soda website where a 3D can turns as you scroll, the stage recolours with each flavour and a six-can crate fills up. Download the free HTML or copy the prompt." },
    lead: { tr: "Aroma seçince sahne yeni renge dalgayla geçer, kutu döner ve etiketi değişir. Kaydırdıkça kutu hikâyeyi anlatır, parçalarını gösterir. Altı kutuluk kasanı doldurup listeni kaydet.", en: "Pick a flavour and the stage washes into its colour while the can spins to a new label. Scroll and the can tells the story and shows its parts. Fill a six-can crate and save the list." },
    highlights: {
      tr: [{ name: "Kaydırmalı 3D sahne", desc: "Blender’da modellenen kutu kaydırmayla döner, yana geçer ve parça etiketleri çizgilerle üstüne bağlanır. Sürükleyerek de çevrilir." }, { name: "Aroma galerisi", desc: "Üç aroma yatay kayan büyük panellerde; her birinden pakete ekle veya içindekileri aç." }, { name: "Kasa", desc: "Eklediğin kutular kasaya düşer. Altı olunca listeyi metin dosyası olarak indir." }],
      en: [{ name: "Scroll-driven 3D stage", desc: "The Blender can turns and moves as you scroll, with part labels drawn onto it. Drag to rotate it yourself." }, { name: "Flavour gallery", desc: "Three flavours on large panels that slide sideways; add to the pack or open the ingredients from each." }, { name: "Crate", desc: "Each can you add drops into the crate. At six, download the list as a text file." }],
    },
    adapt: { tr: ["flavours dizisinde ürünleri, renkleri, tadım notlarını ve örnek içerikleri düzenle.", "Hikâye bölümlerindeki metin ve rakamları kendi ürününe göre değiştir.", "Aroma panellerindeki üç görseli kendi ürün fotoğraflarınla değiştir."], en: ["Edit products, colours, tasting notes and sample ingredients in flavours.", "Rewrite the story chapters and figures for your own product.", "Replace the three images in the flavour panels with your own product photos."] },
    fonts: ["Anybody", "Onest"],
    prompt: `Design and implement a single HTML page for [BRAND NAME], a cold-pressed citrus soda, built like a studio product launch rather than a shop grid. Type: heavy italic condensed Anybody for the wordmark and headlines, Onest for text. Palette: warm ivory paper, deep ink, one saturated tone per flavour, and [ACCENT COLOR] for the pack counter, the cart and the save action.

Open with a short intro: the wordmark rises letter by letter over the flavour colour while a counter runs to 100, then the panel lifts away. The hero is a pinned full-screen stage: three rows of oversized wordmark slide in opposite directions behind a WebGL 2 can, outlined and filled rows alternating, with carbonation bubbles rising at three depths on a 2D canvas. Bottom left: the flavour name in two lines that rise when it changes, and a tasting note. Bottom right: a flavour picker and an add-to-pack button. Picking a flavour sends a circular colour wash out from the button and spins the can a full turn, swapping its label as it passes edge-on.

In Blender, model a slim aluminium can with rolled rims, a stamped lid and a pull tab, bake ambient occlusion and export indexed triangles with normals, UVs and material IDs plus a prefiltered studio panorama for image-based lighting. Draw the label procedurally with [BRAND NAME] and the flavour so it updates live. Pose the can from scroll: it moves to the right while the stage fades to paper, turns through two story chapters with one large figure each, then returns to the centre for an anatomy view where three labels connect to projected points on the tab, body and base with lines that draw themselves. Allow dragging to rotate on top of the scroll pose. Fall back to the product photo without WebGL.

Next, a pinned horizontal gallery: three large rounded photo panels slide sideways as the page scrolls, each photo drifting inside its frame, each with the flavour name, a note, add-to-pack and an ingredients dialog. Then two crossing tilted ribbons of words that speed up with scroll velocity. The pack section shows a cardboard crate with six slots: each can added drops in with a bounce. Steppers per flavour, two-of-each and reset, a running total, and a plain text list download enabled only at six. No checkout; say it is a sample. Close with a dark footer whose giant wordmark rises letter by letter.

Phones: the can sits above the copy, chapters move to the bottom, the gallery stacks vertically. Native buttons, visible focus, live totals, prefers-reduced-motion turns off the intro, washes and drift. No dependencies; embed images as compressed WebP.`,
    faq: {
      tr: [{ q: "Paket siparişe dönüşür mü?", a: "Hayır. Seçimler sayfada kalır. Satış için adetleri mağazanın sepetine bağla." }],
      en: [{ q: "Can visitors place an order?", a: "Selections stay on the page. Connect the quantities to your store cart to take orders." }],
    },
    topics: ["web-design", "ui-ux", "marketing"], cta: "web", featured: 0, published: "2026-12-20", updated: "2026-12-20", status: "published",
  },
  {
    key: "form", slug: { tr: "hareket-tasarimi-portfolyo-sablonu", en: "motion-design-portfolio-template" },
    category: "portfolio", tone: "light", brand: "Forma", accent: "#c0fa2e", swatches: ["#c0fa2e", "#ff6633", "#8371ff", "#ff9cce", "#75ddfa"],
    name: { tr: "Film ve tasarım stüdyosu", en: "Film and design studio" },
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
    name: { tr: "Gezegen atlası", en: "Planet atlas" },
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
    { q: "Şablonlar gerçekten ücretsiz mi?", a: "Evet. Kendi işinde ya da müşteri projesinde kullanabilirsin, üyelik ve kaynak gösterme zorunluluğu yok. Tek sınır: şablonu olduğu gibi şablon olarak yeniden satma." },
    { q: "İndirdiğim dosyayı nasıl yayınlarım?", a: "Dosya tek bir HTML sayfasıdır. Adını index.html yapıp Vercel, Netlify ya da kendi barındırma hesabına yüklemen yeterli. Kurulum gerekmez." },
    { q: "WordPress'te çalışır mı?", a: "WordPress teması değildir. Barındırma hesabında ayrı bir klasöre koyup tek sayfa olarak açabilirsin." },
    { q: "Claude Code ya da başka bir araçla düzenleyebilir miyim?", a: "Evet. Dosyayı araca verip ne istediğini yazabilirsin. Her şablonun sayfasında, aynı türde bir siteyi baştan kurduran hazır bir prompt da var." },
    { q: "Sayfalardaki marka ve fiyatlar gerçek mi?", a: "Hayır. Adlar, adresler, fiyatlar ve metinler örnektir. Yayınlamadan önce hepsini kendi bilgilerinle değiştir." },
  ],
  en: [
    { q: "Are the templates really free?", a: "Yes. Use them for your own business or a client project, with no sign-up and no credit required. The one limit: do not resell a template as a template." },
    { q: "How do I publish the file I download?", a: "It is a single HTML page. Rename it index.html and upload it to Vercel, Netlify or your own hosting. There is nothing to install." },
    { q: "Does it work in WordPress?", a: "It is not a WordPress theme. You can place it in its own folder on your hosting and open it as a single page." },
    { q: "Can I edit it with Claude Code or another tool?", a: "Yes. Give the tool the file and say what you want. Every template page also has a ready prompt that builds a site of the same kind from scratch." },
    { q: "Are the brands and prices on the pages real?", a: "No. Names, addresses, prices and texts are samples. Replace all of them with your own before you publish." },
  ],
};

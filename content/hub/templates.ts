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
    description: { tr: "Aroma seçildikçe renk değiştiren, altılı paket oluşturuculu içecek sitesi. Ücretsiz HTML dosyasını indir veya tasarım promptunu kopyala.", en: "Try a soda website that changes colour with each flavour and lets you mix a six-pack. Download the free HTML file or copy the design prompt." },
    lead: { tr: "Portakaldan greyfurda geçince meyve dilimleri kutunun çevresinde yeniden diziliyor. Aşağıda kendi altılı paketini oluşturabilirsin.", en: "Switch from orange to grapefruit to watch the slices swing around the can. Scroll down to mix your own six-pack." },
    highlights: {
      tr: [{ name: "Kutu", desc: "Metalik kenarlar ve su damlaları CSS ile çizilir." }, { name: "Aroma seçimi", desc: "Başlık, etiket ve meyve dilimleri birlikte değişir." }, { name: "Karışım", desc: "Altıncı kutuda ekleme durur. Birini çıkarıp başka bir aroma seçebilirsin." }],
      en: [{ name: "Can", desc: "CSS draws the metal rims and condensation." }, { name: "Flavours", desc: "The headline, label and slices change together." }, { name: "Mix", desc: "Adding stops at six cans. Remove one to swap flavours." }],
    },
    adapt: { tr: ["flavours ve colours dizilerindeki adları ve renkleri birlikte düzenle.", "Kutu üzerindeki hacmi ve ürün açıklamasını değiştir."], en: ["Edit the names and colours together in flavours and colours.", "Replace the printed volume and product description."] },
    fonts: ["Unbounded", "Onest"],
    prompt: `Create a single responsive HTML file for [BRAND NAME], a citrus soda brand. Draw the entire product in CSS. Shape a tall [ACCENT COLOR] can with rolled silver rims, translucent condensation beads, vertical branding and a citrus seal. Float it above a huge cream flavour name tilted eight degrees. Use four foreshortened citrus wheels at different depths against a warm radial glow.

Place a three-button flavour switcher near the bottom of the first viewport. Orange, lime and grapefruit each update the label, backdrop and wheels in one 660ms rotation and scale transition. Keep the can colour independent from the flavour. Link the header to a six-pack mixer with three quantity steppers, an announced total, a reset button and strict zero and six limits. State that no order is submitted.

Use Unbounded and Onest, keyboard-operable buttons and aria-pressed. Disable float and scroll effects for reduced motion. At 390px keep every flavour reachable without horizontal scrolling. Use vanilla JavaScript, no photos or external scripts.`,
    faq: {
      tr: [{ q: "Paket siparişe dönüşür mü?", a: "Hayır. Seçimler sayfada kalır. Satış için adetleri mağazanın sepetine bağla." }],
      en: [{ q: "Can visitors place an order?", a: "Selections stay on the page. Connect the quantities to your store cart to take orders." }],
    },
    topics: ["web-design", "ui-ux", "marketing"], cta: "web", featured: 0, published: "2026-12-20", updated: "2026-12-20", status: "published",
  },
  {
    key: "form", slug: { tr: "hareket-tasarimi-portfolyo-sablonu", en: "motion-design-portfolio-template" },
    category: "portfolio", tone: "light", brand: "Forma", accent: "#c0fa2e", swatches: ["#c0fa2e", "#ff6633", "#8371ff", "#ff9cce", "#75ddfa"],
    name: { tr: "Hareket tasarımı", en: "Motion design" },
    title: { tr: "Hareket tasarımı portfolyo şablonu", en: "Motion design portfolio template" },
    seoTitle: { tr: "Hareket Tasarımı Portfolyo Şablonu ve Ücretsiz Prompt", en: "Motion Design Portfolio Template and Free Prompt" },
    description: { tr: "Sürükleyerek döndürebildiğin üç metalik heykelle çalışan portfolyo şablonu. Rengini değiştir, ücretsiz HTML dosyasını indir ya da promptu kopyala.", en: "A motion portfolio with three rotating metallic sculptures. Drag to turn, customise the accent, download the free HTML or copy the prompt." },
    lead: { tr: "Hareketli bir heykelin arkasında dev bir başlık var. Heykeli sürükleyerek döndür, durdur veya dizinden başka bir çalışma aç.", en: "A moving sculpture crosses a giant headline. Drag it to turn it, pause the motion or pick a different study from the index." },
    highlights: {
      tr: [{ name: "Üç biçim", desc: "Düğüm, yörünge ve dalga aynı çizim motorunu kullanır." }, { name: "Yansıma", desc: "Seçtiğin renk metal yüzeyin içinde görünür." }, { name: "Dizin", desc: "Çalışma adına dokununca sahneye dönersin." }],
      en: [{ name: "Three forms", desc: "One renderer draws a knot, an orbit and a wave." }, { name: "Reflection", desc: "Your chosen colour appears in the metal." }, { name: "Index", desc: "Select a title to return to the stage." }],
    },
    adapt: { tr: ["Dizindeki çalışma adlarını ve yılları değiştir.", "Stüdyo metnini yaz ve örnek e-posta adresini iki yerde güncelle."], en: ["Change the project titles and years in the index.", "Write your studio bio and replace both instances of the sample email."] },
    fonts: ["Schibsted Grotesk"],
    prompt: `Build a one-file motion design portfolio for [BRAND NAME]. Use Schibsted Grotesk, a narrow [ACCENT COLOR] masthead, grey paper, a huge tightly spaced black Motion headline and a metallic moving sculpture layered in front. Keep the bottom corners clear for the study number and circular previous, pause and next controls.

In Canvas 2D, sample 320 points along a trefoil, figure eight or wavy loop. Rotate them in three dimensions, sort by depth and draw overlapping ribbed discs with alternating black, silver, white and accent reflections. Drag horizontally with pointer capture to turn the sculpture. Keep vertical touch scrolling available. Stop rendering offscreen and start paused when reduced motion is preferred.

Below, invert to black for three large numbered project rows. Each loads its geometry, updates the announced caption and returns to the stage. Finish with a two-column studio bio and an editable example email link. Stack on mobile. No libraries, video or model downloads.`,
    faq: {
      tr: [{ q: "Model dosyası gerekiyor mu?", a: "Hayır. Üç biçim de draw fonksiyonundaki eğrilerden üretilir." }],
      en: [{ q: "Do I need a model file?", a: "No. All three forms come from the curves in the draw function." }],
    },
    topics: ["web-design", "ui-ux", "web-dev"], cta: "web", featured: 0, published: "2026-12-20", updated: "2026-12-20", status: "published",
  },
  {
    key: "orbit", slug: { tr: "etkilesimli-gezegen-atlasi-sablonu", en: "interactive-planet-atlas-template" },
    category: "portfolio", tone: "dark", brand: "Perihelion", accent: "#efad71", swatches: ["#efad71", "#8abdef", "#e1a8fc", "#84e6d0", "#fe917c"],
    name: { tr: "Gezegen atlası", en: "Planet atlas" },
    title: { tr: "Etkileşimli gezegen atlası şablonu", en: "Interactive planet atlas template" },
    seoTitle: { tr: "Etkileşimli Gezegen Atlası Şablonu ve Ücretsiz Prompt", en: "Interactive Planet Atlas Template and Free Prompt" },
    description: { tr: "Kaydırdıkça halkalı bir gezegene yaklaş. Üç kurgusal dünyayı keşfet, sinematik web sitesi şablonunu ücretsiz indir veya promptunu kopyala.", en: "Scroll towards a ringed planet and explore three fictional worlds. Download a free cinematic storytelling website template or copy its prompt." },
    lead: { tr: "Sayfayı kaydırınca gezegen büyüyerek kadrajın soluna geçiyor. Son bölümde üç dünyanın alan notları arasında geçiş yapabilirsin.", en: "Scroll to move the planet across the frame and bring its rings closer. Switch between field notes for three worlds in the final section." },
    highlights: {
      tr: [{ name: "Atmosfer", desc: "Bulut kuşakları ve gölgeler piksel piksel çizilir." }, { name: "Kamera", desc: "Kaydırma mesafesi halkaların eğimini ve gezegenin büyüklüğünü belirler." }, { name: "Alan notları", desc: "Gezegen seçimi gün uzunluğunu ve yüzey anlatımını değiştirir." }],
      en: [{ name: "Atmosphere", desc: "Cloud bands and shadows are drawn pixel by pixel." }, { name: "Camera", desc: "Scrolling sets ring tilt and planet size." }, { name: "Field notes", desc: "Select a planet to read its day length and landscape notes." }],
    },
    adapt: { tr: ["İlk iki bölümdeki anlatıyı kendi hikâyene göre yaz.", "Atlas düğmelerini ve notes dizisindeki karşılıklarını beraber değiştir."], en: ["Rewrite the opening two chapters for your story.", "Edit the atlas buttons and their matching notes array together."] },
    fonts: ["Onest", "Georgia"],
    prompt: `Design a cinematic fictional planet atlas for [BRAND NAME] as one HTML file with vanilla JavaScript. Open on near-black space with sparse stars, a huge ivory Georgia heading with an italic second line in [ACCENT COLOR], small monospace coordinates and a glowing ringed gas giant on the right. Use Onest for short field notes.

Generate a shaded spherical texture on an offscreen canvas with banded sine noise, a directional light and a thin rim. Draw hundreds of tilted elliptical arcs behind and in front of the sphere with gaps between the rings. Cache the texture. Tie a sticky canvas to two viewport-height chapters. Scroll from a distant view to a close-up on the left, moving the copy to the right. Use requestAnimationFrame only for changes. Stack text above the planet on phones and switch directly between compositions for reduced motion.

End with a keyboard-accessible three-planet selector. Each button shows a different miniature planet and replaces an aria-live paragraph about its rotation and terrain. Explicitly identify the worlds as fictional. Include chapter links and a return to the top. No external imagery.`,
    faq: {
      tr: [{ q: "Gezegenler gerçek mi?", a: "Vela, Mir ve Oru bu görsel hikâye için tasarlanmış hayalî dünyalar." }],
      en: [{ q: "Are the planets real?", a: "Vela, Mir and Oru are imaginary worlds created for this story." }],
    },
    topics: ["web-design", "web-dev"], cta: "web", featured: 0, published: "2026-12-20", updated: "2026-12-20", status: "published",
  },
  {
    key: "real-estate",
    slug: { tr: "gayrimenkul-web-sitesi-sablonu", en: "real-estate-website-template" },
    category: "real-estate", tone: "light", brand: "Kordon", accent: "#ff7a45", swatches: ["#ff7a45", "#e4b363", "#2a9d8f", "#3d6bff", "#d6456b"],
    name: { tr: "Konut projesi", en: "Residential project" },
    title: { tr: "Gayrimenkul web sitesi şablonu", en: "Real estate website template" },
    seoTitle: { tr: "Gayrimenkul Web Sitesi Şablonu: Ücretsiz HTML", en: "Real Estate Website Template: Free HTML" },
    description: {
      tr: "Konut projesi için ücretsiz web sitesi şablonu: günün saatine göre değişen bina, kat seçimi ve daire planları. Canlı dene, HTML olarak indir.",
      en: "A free website template for a residential project: a building that changes with the hour, floor selection and flat plans. Try it live, download the HTML.",
    },
    lead: {
      tr: "Saati kaydırınca gökyüzü ve pencere ışıkları değişir. Ziyaretçi binadan kat seçer, altında daire planını görür.",
      en: "Slide the hour and the sky and window lights change. Visitors pick a floor on the building and see the flat plan below.",
    },
    highlights: {
      tr: [
        { name: "Saat çubuğu", desc: "Sabahtan geceye gökyüzü, cephe ve yanan daireler birlikte değişir." },
        { name: "Kat seçimi", desc: "Binada bir kata gelince o kattaki daire tipi ve müsait daire sayısı görünür." },
        { name: "Daire planları", desc: "1+1'den 3+1'e planlar birbirine dönüşür, oda ölçüleri yazılıdır." },
      ],
      en: [
        { name: "Hour slider", desc: "Sky, facade and lit windows change together from morning to night." },
        { name: "Floor selection", desc: "Point at a floor and see its flat type and how many are available." },
        { name: "Flat plans", desc: "Plans morph from one type to the next, with room sizes written in." },
      ],
    },
    adapt: {
      tr: ["Kat ve daire bilgilerini dosyanın altındaki listelerden değiştir. Bina bu listeden çizilir.", "Yürüme sürelerini kendi konumuna göre yaz.", "Ziyaret formunu kendi e-posta ya da CRM adresine bağla. Şablonda form bir yere gönderilmez."],
      en: ["Change floors and flats in the lists at the bottom of the file. The building is drawn from them.", "Write the walking times for your own location.", "Connect the visit form to your own e-mail or CRM address. In the template it is not sent anywhere."],
    },
    fonts: ["Schibsted Grotesk"],
    prompt: `Build a one-page website for a residential project called [BRAND NAME]. One HTML file, no framework, no images.

Hero: an SVG apartment tower drawn by code, 12 floors, with balconies. A slider sets the hour from 06:00 to 24:00. The hour drives everything: the sky gradient, the colour of the facade and how many windows are lit. Pointing at a floor highlights it and shows its flat type and how many are available.

Then: a short paragraph on the plan idea, a floor plan section where 1+1, 2+1 and 3+1 plans morph into each other with room sizes, walking distances to nearby places drawn as lines of matching length, and a visit request form.

Style: one grotesque typeface, large tight headlines, plenty of air. Accent colour [ACCENT COLOR], used only for actions and the selected floor. Keep floors and flats in one data array so they are easy to edit. Support keyboard use, reduced motion and 390px phones. Do not invent awards, numbers of happy customers or reviews.`,
    faq: {
      tr: [
        { q: "Kendi projemin kat sayısını girebilir miyim?", a: "Evet. Bina bir fotoğraf değil, dosyadaki kat listesinden çizilir. 12 kata kadar sayıyı değiştirmen yeterli. Daha yüksek bir bina için çizim alanını da büyütmen gerekir." },
        { q: "Gerçek render ekleyebilir miyim?", a: "Evet. Plan bölümünün üstüne görsel alanı eklemek yeterli. Görselleri WebP olarak, 300 KB altında tutmanı öneririm." },
      ],
      en: [
        { q: "Can I use my own number of floors?", a: "Yes. The building is not a photo, it is drawn from the list of floors in the file. Up to 12 floors, changing the number is enough. For a taller building, enlarge the drawing area too." },
        { q: "Can I add real renders?", a: "Yes. Add an image area above the plans section. Keep the files in WebP and under 300 KB." },
      ],
    },
    topics: ["real-estate", "web-design", "architecture", "web-dev"], cta: "web", featured: 1, published: DAY, updated: DAY, status: "published",
  },
  {
    key: "restaurant",
    slug: { tr: "restoran-web-sitesi-sablonu", en: "restaurant-website-template" },
    category: "food", tone: "dark", brand: "Mercan", accent: "#ff6a4d", swatches: ["#ff6a4d", "#f2c14e", "#8ad6c4", "#f4a6b7", "#e9e2d0"],
    name: { tr: "Balık lokantası", en: "Seafood restaurant" },
    title: { tr: "Restoran web sitesi şablonu", en: "Restaurant website template" },
    seoTitle: { tr: "Restoran Web Sitesi Şablonu: Ücretsiz HTML", en: "Restaurant Website Template: Free HTML" },
    description: {
      tr: "Restoran ve lokantalar için ücretsiz web sitesi şablonu: hareketli su yüzeyi, güne göre menü ve masa ayırma. Canlı dene, HTML olarak indir.",
      en: "A free website template for restaurants: a moving water surface, a menu that follows the day and table booking. Try it live, download the HTML.",
    },
    lead: {
      tr: "Açılışta ışığın suda kırılması var ve imleci takip ediyor. Altında haftanın gününe göre değişen menü ve masa seçimi duruyor.",
      en: "It opens on light breaking through water that follows the pointer. Below it sit a menu that changes with the weekday and a table picker.",
    },
    highlights: {
      tr: [
        { name: "Su yüzeyi", desc: "Video değil, tarayıcıda çizilen bir efekt. İndirilecek ağır bir dosya yok." },
        { name: "Günün menüsü", desc: "Gün seçilince yemekler ve fiyatlar değişir." },
        { name: "Masa kurma", desc: "Kişi sayısı arttıkça masadaki sandalyeler çoğalır, saat altından seçilir." },
      ],
      en: [
        { name: "Water surface", desc: "Not a video but an effect drawn in the browser. There is no heavy file to load." },
        { name: "Menu of the day", desc: "Pick a day and the dishes and prices change." },
        { name: "Set your table", desc: "Chairs appear round the table as the party grows, with the time picked below." },
      ],
    },
    adapt: {
      tr: ["Salıdan hafta sonuna beş menü, dosyada tek bir listede durur. Yemek, açıklama ve fiyatı oradan değiştir.", "Adres, telefon ve alerji notunu kendi bilgilerinle doldur.", "Masa formunu kullandığın rezervasyon sistemine ya da WhatsApp hattına bağla."],
      en: ["Five menus, Tuesday to the weekend, sit in one list in the file. Change dishes, notes and prices there.", "Fill in your own address, phone number and allergy note.", "Connect the table form to your booking system or your WhatsApp line."],
    },
    fonts: ["Yeseva One", "Figtree"],
    prompt: `Build a one-page website for a seafood restaurant called [BRAND NAME]. One HTML file, no framework, no images.

Hero: a full-screen WebGL fragment shader of light caustics under deep green water. The light bends gently toward the pointer. The headline sits in the centre in a high-contrast display serif.

Then: a daily menu where five buttons, Tuesday to the weekend, change the dishes, and a booking section with a round table drawn in SVG. Choosing the number of guests adds chairs around the table, then the visitor picks a time. Finish with address, phone and an allergy note.

Style: deep sea green background, pale text, accent colour [ACCENT COLOR] only for booking actions. Pair a display serif for headlines with a plain sans for the menu. Fall back to a still gradient when WebGL or motion is not available. Keep the menu in one data array. The form must say it is not connected until it really is. Do not invent reviews or stars.`,
    faq: {
      tr: [
        { q: "Menüyü telefondan güncelleyebilir miyim?", a: "Bu haliyle menü dosyanın içinde yazılı, yani değişiklik için dosyayı düzenlemen gerekir. Telefondan güncellemek istersen menüyü bir yönetim paneline ya da tabloya bağlamak gerekir." },
        { q: "Su efekti telefonu yavaşlatır mı?", a: "Efektin çözünürlüğü sınırlı tutulur ve ekrandan çıkınca durur. Hareketi azaltmayı seçen ziyaretçi sabit bir kare görür." },
      ],
      en: [
        { q: "Can I update the menu from my phone?", a: "As it is, the menu is written in the file, so changing it means editing the file. To update it from a phone you would connect the menu to an admin panel or a spreadsheet." },
        { q: "Does the water effect slow phones down?", a: "Its resolution is capped and it stops when it leaves the screen. Visitors who ask for less motion see a still frame." },
      ],
    },
    topics: ["web-design", "webgl", "marketing", "branding"], cta: "web", featured: 2, published: DAY, updated: DAY, status: "published",
  },
  {
    key: "portfolio",
    slug: { tr: "portfolyo-web-sitesi-sablonu", en: "portfolio-website-template" },
    category: "portfolio", tone: "dark", brand: "Deniz Ar", accent: "#ff4b2b", swatches: ["#ff4b2b", "#d7ff3e", "#7b8cff", "#ffb01f", "#4be0b0"],
    name: { tr: "Tasarımcı portfolyosu", en: "Designer portfolio" },
    title: { tr: "Portfolyo web sitesi şablonu", en: "Portfolio website template" },
    seoTitle: { tr: "Portfolyo Web Sitesi Şablonu: Ücretsiz HTML", en: "Portfolio Website Template: Free HTML" },
    description: {
      tr: "Tasarımcı, yazar ve sanatçılar için ücretsiz portfolyo şablonu: adın ekranı doldurur, harfler imleçle genişler. Canlı dene, HTML olarak indir.",
      en: "A free portfolio template for designers, writers and artists: your name fills the screen and its letters widen under the pointer. Try it, download the HTML.",
    },
    lead: {
      tr: "Adın bütün ekranı kaplar ve imlecin yaklaştığı harf genişler. Aşağıdaki alana kendi adını yazınca hemen görürsün.",
      en: "Your name takes the whole screen and the letter nearest the pointer grows wide. Type your own name below and see it at once.",
    },
    highlights: {
      tr: [
        { name: "Esneyen isim", desc: "Her uzunlukta ad ekrana sığar. Tek kelime tek satır, iki kelime iki satır olur." },
        { name: "Açılan işler", desc: "İş listesinde bir satıra basınca başlık genişler, görsel ve açıklama açılır." },
        { name: "Koda çizilmiş görseller", desc: "Örnek iş görselleri vurgu rengini kullanır. Kendi görsellerinle değiştirirsin." },
      ],
      en: [
        { name: "Stretching name", desc: "Names of any length fit the screen. One word takes one line, two words take two." },
        { name: "Work that opens", desc: "Press a row in the list and its title widens, then the picture and text open." },
        { name: "Pictures drawn in code", desc: "The sample work uses your accent colour. Replace it with your own images." },
      ],
    },
    adapt: {
      tr: ["İşlerini dosyadaki listeye yaz: başlık, tür, açıklama ve yıl.", "Örnek çizimlerin yerine kendi görsellerini koy.", "E-posta adresini ve sosyal medya bağlantılarını değiştir."],
      en: ["Write your projects in the list in the file: title, kind, text and year.", "Put your own images where the sample drawings are.", "Change the e-mail address and the social links."],
    },
    fonts: ["Anybody"],
    prompt: `Build a one-page portfolio for [BRAND NAME]. One HTML file, no framework.

Hero: the name in capitals fills the whole first screen, one line per word. Each letter sits in its own flexible cell and is stretched to fill it. The closer the pointer is to a letter, the wider that letter grows while its neighbours give way. When nobody touches it, an invisible pointer drifts slowly across.

Then: a work list of large condensed titles separated by lines. Pressing a row widens its title and opens a panel with a picture, a short text and the year. One open at a time. A single large paragraph about the person follows, then a full-width contact block with the e-mail address as the biggest thing on it.

Style: deep burgundy background, pale pink text, accent colour [ACCENT COLOR] for the active letter, open row and contact block. Use one variable font with a width axis. Any name length must fit. Keep real text in an aria-label for screen readers, and respect reduced motion. Do not invent clients or awards.`,
    faq: {
      tr: [
        { q: "Uzun isimler sığar mı?", a: "Evet. Harfler satırın genişliğini paylaşır, bu yüzden isim uzadıkça harfler daralır. On harfin üstünde ad ve soyadı ayrı kelimeler olarak yazmak daha iyi görünür." },
        { q: "Proje detay sayfası var mı?", a: "Her iş aynı sayfada açılır. Ayrı sayfa istersen aynı dosyayı çoğaltıp satırlardan oraya bağlantı verebilirsin." },
      ],
      en: [
        { q: "Do long names fit?", a: "Yes. Letters share the width of the line, so they get narrower as the name grows. Above ten letters it looks better to keep first and last name as separate words." },
        { q: "Are there project detail pages?", a: "Each project opens on the same page. For separate pages, copy the file and link to it from the rows." },
      ],
    },
    topics: ["web-design", "graphic-design", "branding", "motion"], cta: "web", featured: 3, published: DAY, updated: DAY, status: "published",
  },
  {
    key: "ai-product",
    slug: { tr: "yapay-zeka-urunu-web-sitesi-sablonu", en: "ai-saas-website-template" },
    category: "software", tone: "light", brand: "Devir", accent: "#2f5bff", swatches: ["#2f5bff", "#ff5a36", "#0f9d74", "#8a4dff", "#e0a100"],
    name: { tr: "Yapay zekâ ürünü", en: "AI product" },
    title: { tr: "Yapay zekâ ürünü web sitesi şablonu", en: "AI SaaS website template" },
    seoTitle: { tr: "Yapay Zekâ ve SaaS Web Sitesi Şablonu: Ücretsiz", en: "AI SaaS Website Template: Free HTML" },
    description: {
      tr: "Yapay zekâ ürünleri ve SaaS girişimleri için ücretsiz şablon: kaydırdıkça biçim değiştiren noktalar ve çalışan bir ürün anlatımı. HTML indir.",
      en: "A free landing page template for AI products and SaaS: a swarm of points that changes shape as you scroll and a working product story. Download the HTML.",
    },
    lead: {
      tr: "Yaklaşık iki bin nokta, sayfa kaydıkça ürünün anlattığı adıma göre biçim değiştirir. Ziyaretçi bir talep seçip işin nasıl ilerlediğini izler.",
      en: "About two thousand points change shape to match each step of the story as the page scrolls. Visitors pick a request and watch the work move along.",
    },
    highlights: {
      tr: [
        { name: "Biçim değiştiren noktalar", desc: "Küre, dalga, belge ve onay işareti aynı noktalardan oluşur." },
        { name: "İzlenebilir örnek", desc: "Seçilen talep adım adım işlenir ve sonunda onay bekler." },
        { name: "Sade plan tablosu", desc: "Planlar kartlara bölünmez, tek tabloda yan yana okunur." },
      ],
      en: [
        { name: "Points that change shape", desc: "The sphere, the waves, the page and the tick are all made of the same points." },
        { name: "An example to watch", desc: "The chosen request is worked through step by step, then waits for approval." },
        { name: "Plain plan table", desc: "Plans are not split into cards. They read side by side in one table." },
      ],
    },
    adapt: {
      tr: ["Üç adımın metnini kendi ürününe göre yaz. Noktaların sırası metinle birlikte ilerler.", "Örnek talepleri müşterilerinin gerçekten sorduğu işlerle değiştir.", "Plan tablosunu ve kayıt formunu kendi sistemine bağla."],
      en: ["Write the three steps for your own product. The points move along with the text.", "Swap the sample requests for work your customers really ask for.", "Fill in the plan table and connect the sign-up form to your own system."],
    },
    fonts: ["Geologica"],
    prompt: `Build a landing page for an AI product for teams called [BRAND NAME]. One HTML file, no framework, no images.

Background: one fixed canvas with a few thousand points. They form a sphere in the hero, then rearrange for each scroll section: waves for incoming messages, a page with lines of text for the draft, and a tick in a ring for the approval. Ease each point to its new place, and push points gently away from the pointer.

Sections: hero with one sentence and one action, three full-height scenes (it listens, it prepares, it asks you), an interactive example where the visitor picks one of three requests and watches it pass through four columns, a plain comparison table for plans, and an early access form.

Style: pale cool background, near-black text, accent colour [ACCENT COLOR] on a fifth of the points and on actions. No gradient text, no glowing cards, no invented logos, user counts or quotes. Reduced motion shows the shapes without drifting. Must work at 390px wide.`,
    faq: {
      tr: [
        { q: "Şablonun içinde yapay zekâ çalışıyor mu?", a: "Hayır. Örnek akış önceden yazılmış metinlerle ilerler. Gerçek ürününü bağladığında aynı alanı canlı sonuçlar için kullanabilirsin." },
        { q: "Noktaların sayısını değiştirebilir miyim?", a: "Evet, dosyada tek bir sayı. Telefonlar için daha düşük bir değer ayrıca tanımlı." },
      ],
      en: [
        { q: "Is there an AI running in the template?", a: "No. The example moves through texts written in advance. Once your product is connected, the same area can show live results." },
        { q: "Can I change the number of points?", a: "Yes, it is a single number in the file. Phones have their own lower value." },
      ],
    },
    topics: ["web-design", "ai-agents", "webgl", "web-dev"], cta: "web", featured: 4, published: DAY, updated: DAY, status: "published",
  },
  {
    key: "coffee-shop",
    slug: { tr: "kahve-e-ticaret-sitesi-sablonu", en: "coffee-shop-website-template" },
    category: "shop", tone: "colour", brand: "Çekirdek", accent: "#f2542d", swatches: ["#f2542d", "#1f7a5c", "#5b3df0", "#d81e5b", "#2a1408"],
    name: { tr: "Kahve mağazası", en: "Coffee shop" },
    title: { tr: "Kahve mağazası web sitesi şablonu", en: "Coffee shop website template" },
    seoTitle: { tr: "Kahve ve E-ticaret Sitesi Şablonu: Ücretsiz HTML", en: "Coffee Shop Website Template: Free HTML" },
    description: {
      tr: "Kahve markaları ve küçük mağazalar için ücretsiz şablon: ürün değişince renklenen sayfa, sepet ve demleme hesabı. Canlı dene, HTML indir.",
      en: "A free template for coffee brands and small shops: a page that changes colour with the product, a basket and a brew calculator. Try it, download the HTML.",
    },
    lead: {
      tr: "Her kahve kendi rengiyle gelir: ürün değişince paket, arka plan ve arkadaki kelime birlikte değişir.",
      en: "Every coffee brings its own colour: change the product and the bag, the background and the word behind it change together.",
    },
    highlights: {
      tr: [
        { name: "Ürünle değişen sayfa", desc: "Dört kahve, dört renk. Paketin üstünde senin marka adın yazar." },
        { name: "Sepet sayacı", desc: "Sepete atınca sayı artar. Ödeme kısmını kendi altyapına bağlarsın." },
        { name: "Demleme hesabı", desc: "Yöntem ve fincan sayısı seçilir, gram ve su miktarı hesaplanır." },
      ],
      en: [
        { name: "A page that follows the product", desc: "Four coffees, four colours, with your brand name printed on the bag." },
        { name: "Basket counter", desc: "Adding a bag raises the count. You connect the checkout to your own system." },
        { name: "Brew calculator", desc: "Pick a method and the number of cups, and get grams and water." },
      ],
    },
    adapt: {
      tr: ["Ürünleri dosyadaki listeden değiştir: kelime, ad, tat notları, fiyat ve iki renk.", "Paketin ortasındaki çizimi kendi etiketinle değiştir.", "Sepet düğmesini kullandığın ödeme ya da mağaza altyapısına bağla."],
      en: ["Change products in the list in the file: word, name, tasting notes, price and two colours.", "Replace the drawing on the bag with your own label.", "Connect the basket button to your shop or payment system."],
    },
    fonts: ["Baloo 2"],
    prompt: `Build a one-page shop front for a small coffee roaster called [BRAND NAME]. One HTML file, no framework, no images.

Hero: one coffee bag drawn in SVG stands in the centre with the brand name on its label. A huge one-word mood for the coffee runs behind it, split to the left and right of the bag. Four round buttons switch between coffees, and each one changes the background colour, bag colour, label drawing, word, tasting notes and price with a soft transition. The bag leans slightly toward the pointer.

Then: a brew guide with four methods and a cup slider that calculates grams of coffee, millilitres of water and the grind. Close with a short subscription section. The header has a basket counter that bounces when something is added.

Style: rounded heavy typeface, flat bright colours, cream panels with large round corners. Accent colour [ACCENT COLOR] for the first bag, the basket count and the calculator. Keep products in one data array. Do not invent reviews, discounts or countdowns.`,
    faq: {
      tr: [
        { q: "Bu şablonla satış yapabilir miyim?", a: "Şablon vitrini ve sepet sayacını içerir, ödeme almaz. Satış için Shopify, iyzico ya da kendi altyapının ödeme bağlantısını eklemen gerekir." },
        { q: "Kahve dışında bir ürün için olur mu?", a: "Evet. Çay, baharat ya da mum gibi paketli ürünlere uyar. Paket çizimini ve demleme bölümünü değiştirmen yeterli." },
      ],
      en: [
        { q: "Can I sell with this template?", a: "It includes the shop front and a basket counter, not payments. To sell, add a checkout link from Shopify, Stripe or your own system." },
        { q: "Does it work for something other than coffee?", a: "Yes. It suits packaged goods such as tea, spices or candles. Change the bag drawing and the brew section." },
      ],
    },
    topics: ["web-design", "product", "marketing", "branding"], cta: "web", featured: 5, published: DAY, updated: DAY, status: "published",
  },
  {
    key: "architecture",
    slug: { tr: "mimarlik-ofisi-web-sitesi-sablonu", en: "architecture-website-template" },
    category: "architecture", tone: "light", brand: "Pergel", accent: "#1f6f4a", swatches: ["#1f6f4a", "#c8452d", "#2746a6", "#a8741a", "#3a3a3a"],
    name: { tr: "Mimarlık ofisi", en: "Architecture practice" },
    title: { tr: "Mimarlık ofisi web sitesi şablonu", en: "Architecture website template" },
    seoTitle: { tr: "Mimarlık Ofisi Web Sitesi Şablonu: Ücretsiz HTML", en: "Architecture Website Template: Free HTML" },
    description: {
      tr: "Mimarlık ve iç mimarlık ofisleri için ücretsiz şablon: döndürülebilen çizim, yapı künyeleri ve kaydırdıkça çizilen kesit. HTML olarak indir.",
      en: "A free template for architecture and interior practices: a drawing you can turn, project data sheets and a section drawn as you scroll. Download the HTML.",
    },
    lead: {
      tr: "Yapılar fotoğraf yerine döndürülebilen çizimlerle anlatılır. Alttaki kesit, sayfa kaydıkça çizgi çizgi tamamlanır.",
      en: "Buildings are shown as drawings you can turn instead of photos. The section below is completed line by line as the page scrolls.",
    },
    highlights: {
      tr: [
        { name: "Döndürülebilen yapı", desc: "Ziyaretçi çizimi sürükleyip çevirir. Beş yapı arasında geçiş yapılır." },
        { name: "Yapı künyesi", desc: "Seçilen yapının alanı, yeri, yılı ve fikri birlikte değişir." },
        { name: "Çizilen kesit", desc: "Dört tasarım kararı, kaydırdıkça ortaya çıkan tek bir kesitte anlatılır." },
      ],
      en: [
        { name: "A building you can turn", desc: "Visitors drag the drawing to turn it and move between five buildings." },
        { name: "Project sheet", desc: "Area, place, year and idea change with the building you pick." },
        { name: "A section that draws itself", desc: "Four design decisions are told on one section that appears as you scroll." },
      ],
    },
    adapt: {
      tr: ["Yapılar dosyada basit kutular olarak tanımlı: konum, genişlik, derinlik ve yükseklik. Kendi kütlelerini böyle girebilirsin.", "Künyedeki alan, yıl ve açıklamaları değiştir.", "Çizim yerine fotoğraf istersen künyenin yanına görsel alanı ekle."],
      en: ["Buildings are simple boxes in the file: position, width, depth and height. Enter your own volumes the same way.", "Change the area, year and text in the project sheet.", "If you prefer photos, add an image area beside the sheet."],
    },
    fonts: ["Familjen Grotesk"],
    prompt: `Build a one-page website for an architecture practice called [BRAND NAME]. One HTML file, no framework, no images.

Hero: an isometric line drawing on a canvas, on a faint grid. Five buildings are stored as arrays of boxes (position, width, depth, height, accent or not). The visitor drags to rotate, and it turns slowly on its own. A row of project names at the bottom switches buildings, and their volumes rise into place.

Then: a project sheet whose area, place, year and idea change with the selected building. After that a wide architectural section in SVG whose lines are drawn by scroll position, with four short notes: ground, void, light, material. End with contact details.

Style: pale grey-green paper, dark green-black ink, accent colour [ACCENT COLOR] on one volume per building and on the selected project. One grotesque typeface. Sort faces back to front so nothing overlaps wrongly. Support keyboard and reduced motion. Do not invent awards or real client names.`,
    faq: {
      tr: [
        { q: "Kendi 3D modelimi koyabilir miyim?", a: "Bu çizim kutulardan oluşur, hazır model dosyası okumaz. GLB modeli göstermek için three.js eklemek gerekir. Basit kütleler için kutular yeterli olur." },
        { q: "İç mimarlık ofisi için de uygun mu?", a: "Evet. Kesit bölümü malzeme ve ışık anlatımına zaten uygun. Çizim yerine oda fotoğrafları kullanmak isteyebilirsin." },
      ],
      en: [
        { q: "Can I use my own 3D model?", a: "The drawing is made of boxes and does not read model files. Showing a GLB model means adding three.js. For simple volumes the boxes are enough." },
        { q: "Does it suit an interior design practice?", a: "Yes. The section already talks about material and light. You may want room photos in place of the drawing." },
      ],
    },
    topics: ["architecture", "web-design", "3d", "web-dev"], cta: "web", featured: 6, published: DAY, updated: DAY, status: "published",
  },
  {
    key: "music-label",
    slug: { tr: "muzik-web-sitesi-sablonu", en: "music-website-template" },
    category: "music", tone: "colour", brand: "Tını", accent: "#ffd21f", swatches: ["#ffd21f", "#ff7bac", "#7de2b8", "#8f9bff", "#ff6b3d"],
    name: { tr: "Plak şirketi", en: "Record label" },
    title: { tr: "Müzik web sitesi şablonu", en: "Music website template" },
    seoTitle: { tr: "Müzik ve Plak Şirketi Sitesi Şablonu: Ücretsiz HTML", en: "Music and Record Label Website Template: Free" },
    description: {
      tr: "Plak şirketi, müzik grubu ve DJ'ler için ücretsiz şablon: sitede çalınan ritim makinesi, çizilen kapaklar ve konser listesi. HTML olarak indir.",
      en: "A free template for labels, bands and DJs: a drum machine you can play on the page, covers drawn in code and a tour list. Download the HTML.",
    },
    lead: {
      tr: "Sitenin girişi bir ritim makinesi. Ziyaretçi kutulara basıp kendi ritmini kurar, ses doğrudan tarayıcıda üretilir.",
      en: "The site opens on a drum machine. Visitors press the pads to build their own beat, and the sound is made right in the browser.",
    },
    highlights: {
      tr: [
        { name: "Çalan ritim makinesi", desc: "Dört ses, on altı adım (telefonda sekiz) ve tempo ayarı. Ses dosyası indirilmez." },
        { name: "Çizilen kapaklar", desc: "Albüm kapakları kodla çizilir. Kapağa basınca o albümün ritmi yüklenir." },
        { name: "Konser listesi", desc: "Tarih, şehir ve mekân telefonda da tek bakışta okunur." },
      ],
      en: [
        { name: "A drum machine that plays", desc: "Four sounds, sixteen steps (eight on phones) and a tempo control. No audio files to download." },
        { name: "Covers drawn in code", desc: "Album covers are drawn by the page. Press one to load its beat." },
        { name: "Tour list", desc: "Date, city and venue read at a glance, on phones too." },
      ],
    },
    adapt: {
      tr: ["Albümleri ve konserleri dosyadaki iki listeden değiştir.", "Başlangıç ritmini kendi parçana yakın kur. Desen, dosyada açık ve kapalı kutular olarak yazılı.", "Demo bölümündeki e-posta adresini kendi adresinle değiştir."],
      en: ["Change releases and concerts in the two lists in the file.", "Set the opening beat close to one of your own tracks. The pattern is written as pads that are on or off.", "Replace the e-mail address in the demo section with your own."],
    },
    fonts: ["Unbounded", "Figtree"],
    prompt: `Build a one-page website for an independent record label called [BRAND NAME]. One HTML file, no framework, no images, no audio files.

Hero: a playable step sequencer. Four rows (hat, clap, bass, kick) by sixteen steps, eight on phones, with play, shuffle, clear and a tempo slider. Make every sound with the Web Audio API and schedule steps ahead of time so the beat never drifts. Start only after the visitor presses play.

Then: a grid of releases whose covers are generated on canvas, each from its own seed. Clicking one loads its beat into the sequencer. Follow with a tour list as plain rows and a short demo call.

Style: flat full-bleed background in [ACCENT COLOR], black panels, wide heavy display type for names and a plain sans for details. Pads must be real buttons with labels and pressed states. Stop the sound when the tab is hidden. Do not invent chart positions or press quotes.`,
    faq: {
      tr: [
        { q: "Kendi şarkımı çalabilir mi?", a: "Ritim makinesi sesleri kendi üretir. Şarkını eklemek için Spotify ya da SoundCloud oynatıcısını albümlerin altına yerleştirebilirsin." },
        { q: "Site açılınca kendiliğinden ses çalar mı?", a: "Hayır. Ses yalnızca ziyaretçi Çal düğmesine basınca başlar. Tarayıcılar da zaten izinsiz sese izin vermez." },
      ],
      en: [
        { q: "Can it play my own song?", a: "The drum machine makes its own sounds. To add your song, place a Spotify or SoundCloud player under the releases." },
        { q: "Does sound start on its own?", a: "No. Sound starts only when a visitor presses Play. Browsers would block it otherwise." },
      ],
    },
    topics: ["music", "web-design", "audio", "web-dev"], cta: "web", featured: 7, published: DAY, updated: DAY, status: "published",
  },
  {
    key: "clinic",
    slug: { tr: "klinik-web-sitesi-sablonu", en: "dental-clinic-website-template" },
    category: "health", tone: "light", brand: "Ada", accent: "#0b7a75", swatches: ["#0b7a75", "#2c62d6", "#7a4fc2", "#c2553a", "#25513f"],
    name: { tr: "Diş kliniği", en: "Dental clinic" },
    title: { tr: "Klinik web sitesi şablonu", en: "Dental clinic website template" },
    seoTitle: { tr: "Klinik ve Diş Hekimi Web Sitesi Şablonu: Ücretsiz", en: "Dental Clinic Website Template: Free HTML" },
    description: {
      tr: "Diş hekimi, klinik ve muayenehaneler için ücretsiz şablon: ilk ekranda üç adımda randevu, tedaviler ve ilk ziyaret anlatımı. HTML olarak indir.",
      en: "A free template for dentists and clinics: booking in three steps on the first screen, treatments and what happens on a first visit. Download the HTML.",
    },
    lead: {
      tr: "Randevu ilk ekranda: ziyaretçi sebebini, gününü ve saatini üç adımda seçer. Yanındaki çizgi sakin bir nefes ritmiyle gülümser.",
      en: "Booking sits on the first screen: visitors choose a reason, a day and a time in three steps. Beside it, a line smiles at the pace of a calm breath.",
    },
    highlights: {
      tr: [
        { name: "Üç adımda randevu", desc: "Sebep, gün ve saat. Takvim geçmiş günleri ve pazarları kapatır." },
        { name: "Nefes alan çizgi", desc: "Dört saniyede alınan, altı saniyede verilen bir nefes gibi hareket eder." },
        { name: "İlk ziyaret", desc: "Kırk dakikanın nasıl geçeceği üç kutuda anlatılır." },
      ],
      en: [
        { name: "Booking in three steps", desc: "Reason, day and time. The calendar closes past days and Sundays." },
        { name: "A breathing line", desc: "It moves like a breath, four seconds in and six seconds out." },
        { name: "First visit", desc: "Three panels explain how the forty minutes will go." },
      ],
    },
    adapt: {
      tr: ["Randevu sebeplerini, sürelerini ve saatleri dosyanın altındaki listelerden değiştir.", "Boş saatleri kendi takviminden getir. Şablondaki saatler örnektir.", "Tedavi metinlerini hekimin onayından geçir. Sonuç garantisi veren ifadeler kullanma."],
      en: ["Change reasons, durations and times in the lists at the bottom of the file.", "Bring free times from your own calendar. The ones in the template are samples.", "Have a clinician approve the treatment texts, and avoid wording that promises results."],
    },
    fonts: ["Onest"],
    prompt: `Build a one-page website for a dental clinic called [BRAND NAME]. One HTML file, no framework, no images.

Hero: a calm headline on the left and a working booking card on the right. The card has three steps: reason for the visit with its duration, a three-week calendar with free times, and a summary to confirm. Past days and Sundays are closed. Moving back keeps earlier choices. Under the headline, a single thick line slowly curves into a smile at breathing pace, four seconds in and six seconds out.

Then: treatments as a large accordion on a full-colour panel, three cards explaining the first visit minute by minute, and the address.

Style: very light mint background, deep green-black text, accent colour [ACCENT COLOR] for actions and the treatments panel, soft round corners. Plain, kind wording with no medical promises. Announce step changes to screen readers and keep all targets above 44px. The confirm step must say the calendar is not connected until it is. Do not invent doctors, reviews or success rates.`,
    faq: {
      tr: [
        { q: "Randevular bana nasıl ulaşır?", a: "Şablonda son adım bir yere gönderilmez. Bir form servisine, Google Takvim'e ya da kullandığın klinik yazılımına bağlaman gerekir." },
        { q: "Veteriner ya da psikolog için kullanabilir miyim?", a: "Evet. Randevu akışı her muayenehaneye uyar. Sebepleri ve tedavi bölümünü değiştirmen yeterli." },
      ],
      en: [
        { q: "How do bookings reach me?", a: "In the template the last step is not sent anywhere. Connect it to a form service, Google Calendar or your clinic software." },
        { q: "Can a vet or a therapist use it?", a: "Yes. The booking flow suits any practice. Change the reasons and the treatments section." },
      ],
    },
    topics: ["web-design", "ui-ux", "marketing"], cta: "web", featured: 8, published: DAY, updated: DAY, status: "published",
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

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
    lead: { tr: "Aromayı seç, 3D kutuyu çevir ve etiketinde kendi markanı gör. Altı kutuluk karışımını oluşturup alışveriş listeni kaydet.", en: "Pick a flavour and rotate the 3D can to see your own brand on the label. Mix a six-pack and save the list." },
    highlights: {
      tr: [{ name: "Ürün vitrini", desc: "Blender’da modellenen kutuyu sürükleyerek veya ok tuşlarıyla döndür. Ürün fotoğrafına tek tuşla geç." }, { name: "İçindekiler", desc: "Her aromanın içerik listesi ayrı açılır." }, { name: "Paket", desc: "Altı kutu seçtiğinde listeyi metin dosyası olarak indirebilirsin." }],
      en: [{ name: "Product showcase", desc: "Rotate the Blender can by dragging or using arrow keys, then switch to the product photo." }, { name: "Ingredients", desc: "Each flavour has its own ingredient sheet." }, { name: "Pack", desc: "Select six cans to download a shopping list as a text file." }],
    },
    adapt: { tr: ["flavours dizisinde ürünleri, tadım notlarını ve örnek içerikleri düzenle.", "figure içindeki üç görseli kendi ürün fotoğraflarınla değiştir."], en: ["Edit products, tasting notes and sample ingredients in flavours.", "Replace the three images in figure with your own product photos."] },
    fonts: ["Anybody", "Onest"],
    prompt: `Design and implement a single HTML page for [BRAND NAME], a sparkling citrus drink. Use a warm ivory background, ink-black navigation and [ACCENT COLOR] for the pack count and save action. Place a tightly typeset italic wordmark at left and a live pack counter at right. Below the header split the viewport 44/56. Set each flavour in two lines of bold, condensed Anybody, with an Onest tasting note below. Keep the title and drink photography coordinated.

Create three distinct editorial product photographs: a cold slim can with an abstract ivory sun mark, water beads, flying fresh citrus and sharp flash shadows. Shoot blood orange against vermilion, lime against deep green and pink grapefruit against raspberry. Keep the can inside the central crop. Embed compressed WebP assets. Wipe between shots with a circular reveal using labelled swatches or arrows and update the ingredients dialog and copy together.

In Blender, model a slim aluminium can with rolled rims, a concave base, stamped lid, rivet and pull tab. Unwrap the cylinder and export indexed triangles with normals, UVs and material IDs. Embed the mesh in the HTML and show it first with WebGL 2 over three oversized rows of brand lettering. Add a button to switch to product photography. Map a procedural label using [BRAND NAME], the selected flavour and condensation beads. Update the label live and support pointer rotation and keyboard control. Fall back to photography without WebGL.

Let users add a can from the hero or use three quantity steppers below. Cap the total at six, provide reset and two-of-each actions and enable a plain text shopping list download only at six. This is a sample, with no checkout. Put the photo above the copy on phones. Use native buttons, live totals, visible focus and reduced motion. No dependencies.`,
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
    description: { tr: "Moda, parfüm ve dans projeleriyle tam ekran stüdyo portfolyosu. Proje detaylarını incele, ücretsiz HTML dosyasını indir veya promptu kopyala.", en: "A full-screen studio portfolio with fashion, fragrance and dance projects. Explore each treatment, download the free HTML or copy the prompt." },
    lead: { tr: "Blender’da modellenen sinema kamerasını döndür. Proje değiştikçe yan ekrandaki görüntü de değişir. Film karesini tam boy görmek için görünümü değiştir.", en: "Turn the cinema camera modelled in Blender. Change projects to update its monitor or switch to a full-size film still." },
    highlights: {
      tr: [{ name: "Tam ekran vitrin", desc: "Dönen panellerle projeler arasında geç. Oynatmayı durdurabilir veya yana kaydırabilirsin." }, { name: "Proje dosyası", desc: "Görsel, yıl, tür ve çekim fikri aynı pencerede açılır." }, { name: "Stüdyo", desc: "Sanat yönetiminden kurguya kadar hizmetleri ayrı ayrı incele." }],
      en: [{ name: "Full-screen showcase", desc: "Watch panels rotate between campaigns. Pause the sequence or swipe to navigate." }, { name: "Project detail", desc: "See the still, year, category and treatment in one dialog." }, { name: "Studio", desc: "Expand each service from art direction to editing." }],
    },
    adapt: { tr: ["projects dizisini ve main içindeki görselleri aynı sırayla değiştir.", "Hizmetleri düzenle ve studio@example.com adresini hem bağlantıda hem metinde değiştir."], en: ["Replace projects and the images inside main in matching order.", "Edit the services and replace studio@example.com in both the link and text."] },
    fonts: ["Schibsted Grotesk"],
    prompt: `Build a full-screen creative studio portfolio for [BRAND NAME] using one HTML document, vanilla JavaScript and Schibsted Grotesk. Model a professional cinema camera in Blender with a machined chassis, focus gears, lens, rig rails, handle and side monitor. Export an indexed mesh and embed it in the HTML. Render it using WebGL 2 over a defocused campaign still, and map the current project photo and recording marks onto its monitor. Support pointer and keyboard rotation. Let the user switch to a full-bleed film still, which is also the fallback without WebGL. Start with a runner in a red technical jacket and black sunglasses against a grey sky. Follow with fluted glass perfume on wet basalt in amber light, then a suspended dancer in a deep cobalt stage shot. Use original embedded WebP files and tune the focal point of each image for phone crops.

Overlay a white studio wordmark, work and studio anchors, a [ACCENT COLOR] contact pill and a short Istanbul studio description. Place a very large white project title low on the left above a fine rule. Include a view-project action, progress count and previous/next controls. In film-still mode build a rotating display with ten vertical CSS 3D prisms on desktop and six on phones. Clip one continuous photo across the front faces and the next across perpendicular faces. Stagger quarter turns, reveal the title with a mask and include a progress line. Advance every 7.2 seconds with pause and play controls. Stop on manual selection, hide, reduced motion or when offscreen. Support touch swipes, arrow keys and reduced motion.

Follow with an editorial index of one wide and two half-width stills. Open a native accessible project dialog from either the hero or index. Include year, discipline, a concise director’s treatment and next-project action. Finish with a dark studio section, expandable services and editable contact email. Make no invented client or award claims.`,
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
    description: { tr: "Üç hayalî dünyaya uzanan etkileşimli bir sefer günlüğü. Sesli atmosferi dene, ücretsiz HTML dosyasını indir veya promptu kopyala.", en: "Explore three fictional worlds in a cinematic expedition log with optional ambient sound. Download the free HTML or copy the prompt." },
    lead: { tr: "Scout uydusunu yörüngede döndür, ardından üç dünyaya yolculuk et. Saha günlüklerinde gezegen modellerini ve ekibin ölçümlerini incele.", en: "Rotate Scout in orbit before visiting three worlds. Open each field log to spin the planet and compare measurements." },
    highlights: {
      tr: [{ name: "Üç sahne", desc: "Kaydırdıkça manzara değişir. Alt menüden doğrudan bir bölüme geçebilirsin." }, { name: "Saha günlüğü", desc: "Vela’nın halkalarını, Mir’in okyanuslarını ve Oru’nun çöllerini 3D küre üzerinde incele." }, { name: "Ses", desc: "İsteğe bağlı ortam sesinin tonu gezegene göre değişir." }],
      en: [{ name: "Three scenes", desc: "Scroll through the landscapes or jump directly using the lower navigation." }, { name: "Field log", desc: "Rotate the globes to see the rings of Vela, oceans of Mir and deserts of Oru." }, { name: "Sound", desc: "Optional ambient tones change with each world." }],
    },
    adapt: { tr: ["Bölüm metinlerini, alt menüyü ve data dizisindeki kayıtları birlikte düzenle.", "scenes içindeki üç görseli kendi geniş açılı görsellerinle değiştir."], en: ["Edit chapter text, lower navigation and the data array together.", "Replace the three pictures inside scenes with your own widescreen images."] },
    fonts: ["Onest", "Georgia"],
    prompt: `Create a three-chapter fictional expedition journal called [BRAND NAME] in one responsive HTML file. Use three original widescreen photographs with consistent cinematic grain and a lone explorer for scale. Vela shows a giant ringed planet over black volcanic ridges in amber mist. Mir is an icy blue basalt shore under two moons. Oru is a red dune field near a stone arch and an incoming dust storm. Embed compressed WebPs, preserve the explorer in mobile crops and leave room for readable type.

Open on a dark orbital horizon with a rotatable Scout probe. Model the probe in Blender with panel hinges, six gridded solar wings, gold thermal foil, a dish and optical module. Also model a UV sphere and a separate ice ring. Embed the indexed meshes with normals and UVs. Render in WebGL 2 with subtle drift, reduced motion support and an expedition link. Skip the orbit intro without WebGL.

Build a sticky full-viewport image stage behind three scrolling chapters. Crossfade when the viewport midpoint enters a new chapter. Alternate text alignment on desktop. Use large Georgia place names, a [ACCENT COLOR] full stop, monospace coordinates and concise first-person Onest observations. Keep a fixed chapter rail with active indicators and a thumbnail atlas for direct navigation.

Provide a native field log dialog with a longer diary entry, day length, temperature, gravity and a next-entry control. Render a WebGL 2 globe inside the log. Shade the Blender sphere with directional lighting, procedural cloud bands, ice rings for Vela, ocean patterns for Mir and rusty terrain for Oru. Allow pointer and keyboard rotation. Fall back to the embedded landscape if WebGL is unavailable. Drift fine atmospheric particles across the main scenes when motion is allowed. Offer a muted-by-default Web Audio drone that changes pitch between worlds, activated only by the user. Respect reduced motion, support the keyboard and label the expedition as fiction. No external scripts.`,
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

import type { ToolEntry } from "@/content/hub/types";

export const palette: ToolEntry = {
  key: "palette",
  slug: { tr: "renk-paleti-olusturucu", en: "color-palette-generator" },
  category: "design",
  title: { tr: "Renk paleti oluşturucu", en: "Color palette generator" },
  seoTitle: { tr: "Renk Paleti Oluşturucu: Uyum, Kontrast, Dışa Aktarma", en: "Color Palette Generator: Harmonies, Contrast, Export" },
  description: {
    tr: "Tek bir renkten uyumlu palet, 50-950 ton skalası ve WCAG kontrast oranları. HEX, CSS, Tailwind v4, JSON ve SVG olarak dışa aktar. Tarayıcında çalışır.",
    en: "Build a harmonious palette, a 50-950 ramp and WCAG contrast ratios from one color. Export as HEX, CSS, Tailwind v4, JSON or SVG. Runs in your browser.",
  },
  lead: {
    tr: "Bir ana renk ver; tamamlayıcı, analog, üçlü ya da tek renk uyumunu, açık ve koyu tonlarını ve her rengin okunabilirliğini aynı ekranda gör. İstersen paleti bir görselden çıkar.",
    en: "Start from one base color and get its complementary, analogous, triadic or monochrome harmony, its tints and shades, and how readable each color is. Or pull the palette out of an image.",
  },
  engine: "rules",
  engineNote: {
    tr: "Bu araç yapay zekâ kullanmaz, hesap yapar. Renkler OKLCH uzayına çevrilir, ton açısı uyum kuralına göre döndürülür ve sRGB dışına taşan renklerin doygunluğu azaltılır. Kontrast, WCAG 2'nin bağıl parlaklık formülüyle ölçülür. Görselden palet, küçültülmüş piksellerde medyan kesim yöntemiyle tarayıcında çıkarılır; görsel hiçbir yere yüklenmez.",
    en: "This tool does not use AI; it does maths. Colors are converted to OKLCH, the hue is rotated by the harmony rule, and anything outside sRGB gives up chroma until it fits. Contrast uses the WCAG 2 relative luminance formula. Image palettes come from a median cut over downscaled pixels, in your browser; the image is not uploaded anywhere.",
  },
  steps: {
    tr: [
      "Ana rengini seç: HEX kodunu yaz, renk seçiciyi kullan ya da bir görsel yükle.",
      "Bir uyum türü seç. Beğenmediğin renkler için Yeniden oluştur'a bas; saklamak istediklerini kilitle.",
      "Arka plan rengini gir ve her rengin kontrast oranına bak: AA ya da AAA yazanlar metin için güvenlidir.",
      "Biçimi seç (HEX, CSS, Tailwind v4, JSON, SVG) ve kopyala ya da indir.",
      "Tek bir rengi almak için üstüne tıkla; bağlantıyı paylaşırsan palet aynen açılır.",
    ],
    en: [
      "Set the base color: type a HEX code, use the color picker or upload an image.",
      "Choose a harmony. Hit Regenerate for the colors you do not like and lock the ones you want to keep.",
      "Enter your background color and read each contrast ratio: AA or AAA means it is safe for text.",
      "Pick a format (HEX, CSS, Tailwind v4, JSON, SVG) and copy or download it.",
      "Click any swatch to copy that one color. A shared link opens the same palette.",
    ],
  },
  useCases: {
    tr: [
      { name: "Marka kimliği", desc: "Logodaki tek renkten ikincil ve vurgu renklerini türetmek, sunuma koymak için SVG renk kartı almak." },
      { name: "Web ve arayüz tasarımı", desc: "Ana renkten 50-950 skalasını çıkarıp Tailwind v4 temasına ya da CSS değişkenlerine yapıştırmak." },
      { name: "Erişilebilirlik kontrolü", desc: "Buton, etiket ve metin renklerinin arka plana karşı AA ya da AAA'yı geçip geçmediğini görmek." },
      { name: "Görselden renk almak", desc: "Bir fotoğrafın, render'ın ya da moodboard'un baskın renklerini çıkarıp projeye taşımak." },
    ],
    en: [
      { name: "Brand identity", desc: "Deriving secondary and accent colors from the one color in a logo, with an SVG swatch sheet for the deck." },
      { name: "Web and interface design", desc: "Turning a brand color into a 50-950 scale and pasting it into a Tailwind v4 theme or CSS variables." },
      { name: "Accessibility checks", desc: "Seeing whether button, label and text colors pass AA or AAA against the background they sit on." },
      { name: "Colors from an image", desc: "Pulling the dominant colors out of a photo, a render or a moodboard and carrying them into a project." },
    ],
  },
  faq: {
    tr: [
      { q: "Tamamlayıcı renk nedir?", a: "Renk çemberinde bir rengin tam karşısındaki renktir, yani ton açısı 180 derece döndürülmüş hâli. Yan yana geldiklerinde en güçlü karşıtlığı verirler; bu yüzden biri ana renk, diğeri küçük vurgular için kullanılır." },
      { q: "Analog, üçlü ve dörtlü uyum arasındaki fark ne?", a: "Analog uyum çemberde yan yana duran tonları kullanır ve sakin görünür. Üçlü uyum 120 derece aralıklı üç ton, dörtlü uyum 90 derece aralıklı dört ton kullanır; ikisi de daha renkli ve dengelemesi daha zordur." },
      { q: "WCAG kontrast oranı kaç olmalı?", a: "WCAG 2'ye göre normal metin için AA düzeyi en az 4,5:1, AAA düzeyi 7:1 ister. Büyük metin ve arayüz bileşenleri için AA sınırı 3:1'dir. Oran 1:1 ile 21:1 arasında değişir." },
      { q: "Neden HSL yerine OKLCH kullanılıyor?", a: "HSL'de aynı açıklık değerine sahip sarı ile mavi göze çok farklı parlaklıkta görünür. OKLCH algıya göre kurulmuş bir uzaydır: açıklık ve ton adımları daha eşit görünür, bu yüzden uyumlar ve ton skalası daha dengeli çıkar." },
      { q: "Yüklediğim görsel bir sunucuya gidiyor mu?", a: "Hayır. Görsel tarayıcında küçültülür ve renkleri bir canvas üzerinde hesaplanır; dosya cihazından çıkmaz. Paylaşım bağlantısı yalnızca renk kodlarını taşır." },
    ],
    en: [
      { q: "What is a complementary color?", a: "It is the color directly opposite on the color wheel, the same color with its hue rotated by 180 degrees. Side by side the two give the strongest contrast, which is why one usually carries the design and the other is kept for small accents." },
      { q: "What is the difference between analogous, triadic and tetradic?", a: "An analogous scheme uses neighbouring hues and looks calm. A triadic scheme uses three hues 120 degrees apart and a tetradic one four hues 90 degrees apart; both are more colorful and harder to balance." },
      { q: "What contrast ratio does WCAG require?", a: "Under WCAG 2, normal text needs at least 4.5:1 for level AA and 7:1 for AAA. Large text and interface components need 3:1 for AA. The ratio runs from 1:1 to 21:1." },
      { q: "Why OKLCH instead of HSL?", a: "In HSL a yellow and a blue with the same lightness value look very different in brightness. OKLCH is built around perception: lightness and hue steps look more even, so the harmonies and the tint scale come out better balanced." },
      { q: "Is my image uploaded to a server?", a: "No. The image is downscaled in your browser and its colors are worked out on a canvas; the file does not leave your device. A shared link carries only the color codes." },
    ],
  },
  related: ["image-prompt", "image-to-prompt", "aspect-ratio", "website-cost"],
  promptCategories: ["graphic-design", "web-design", "ui-ux"],
  topics: ["color", "branding", "graphic-design", "web-design", "ui-ux"],
  cta: "brand",
  featured: 7,
  embeddable: true,
  applicationCategory: "DesignApplication",
  sources: [
    { label: "W3C: WCAG 2.2, contrast (minimum) and relative luminance", url: "https://www.w3.org/TR/WCAG22/#contrast-minimum" },
    { label: "Björn Ottosson: A perceptual color space for image processing (OKLab)", url: "https://bottosson.github.io/posts/oklab/" },
    { label: "Tailwind CSS: theme variables", url: "https://tailwindcss.com/docs/theme" },
  ],
  published: "2026-12-18",
  updated: "2026-12-18",
  status: "published",
};

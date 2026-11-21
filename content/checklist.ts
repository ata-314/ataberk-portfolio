import type { Locale } from "@/lib/i18n";
import { BASE_URL } from "@/lib/url";

// The real estate launch-site checklist a visitor can have emailed
// (components/contact/ChecklistOffer.tsx → /api/contact, kind "checklist"). The
// fuller, printable version of the list closing the launch guide in
// content/guides.ts: practice only, no invented figures. The offer's copy lives here too.

export const CHECKLIST_INTENT = "Lansman kontrol listesi";

type Group = { h: string; items: string[] };

const groups: Record<Locale, Group[]> = {
  tr: [
    { h: "İlk ekran", items: [
      "Projenin adı, yeri ve fikri ilk bakışta, kaydırmadan anlaşılıyor.",
      "Açılış görseli ya da filmi telefonda da hızlı yükleniyor.",
      "İlk ekranda bilgi formuna ya da satış ofisine giden bir buton var.",
    ] },
    { h: "Proje bilgisi", items: [
      "Arazi büyüklüğü, blok ve konut sayısı, sosyal alanlar sayfada yazılı (PDF'e gömülü değil).",
      "Her plan tipi için oda sayısı, brüt/net m² ve kat planı görseli ayrı ayrı var.",
      "Teslim tarihi ve projenin bugünkü durumu açıkça yazıyor.",
      "E-katalog ya da broşür indirilebiliyor ama asıl bilgi sayfada da okunuyor.",
    ] },
    { h: "Konum", items: [
      "Harita çalışıyor; yol tarifi bir dokunuşla açılıyor.",
      "Ulaşım, okul, hastane, alışveriş gibi noktalar verilmiş; süre ve mesafeler doğrulanmış.",
    ] },
    { h: "Bilgi formu", items: [
      "Form telefonda sabit bir butonla her an bir dokunuş uzaklıkta.",
      "Form kısa: ad, telefon, e-posta ve ilgilenilen daire tipi.",
      "KVKK aydınlatma metni ve açık rıza onayı formda.",
      "Talep satış ekibine anında ulaşıyor (e-posta, CRM ya da WhatsApp) ve test edildi.",
      "Talebin hangi kaynaktan geldiği (reklam, sosyal medya, arama) görülebiliyor.",
      "Formdan sonra ne olacağı yazıyor: kim, ne zaman dönecek.",
    ] },
    { h: "Telefon ve hız", items: [
      "Site, reklamdan gelen ziyaretçinin açtığı telefonda hızlı açılıyor.",
      "Video ve hareket zayıf cihazlarda hafifliyor, takılmıyor.",
      "Yazılar telefonda okunur boyutta, butonlar parmakla rahat basılıyor.",
    ] },
    { h: "Film, görsel ve hareket", items: [
      "Her efektin bir görevi var: projeyi anlatmayan hareket yalnızca yükleme süresi ekliyor.",
      "İnşaat başlamadıysa render, plan ve tanıtım filmiyle anlatım kurulmuş; site ilerledikçe gerçek fotoğrafla güncellenecek.",
    ] },
    { h: "Yabancı alıcı", items: [
      "Hedefleniyorsa diğer diller eksiksiz; fiyat, konum ve süreç her dilde aynı netlikte.",
      "Vatandaşlık gibi konular ayrı ve anlaşılır bölümlerde.",
    ] },
    { h: "Arama motoru ve paylaşım", items: [
      "Sayfa başlığı ve açıklaması “proje adı + semt” aramalarına göre yazılmış.",
      "Görsellerin alternatif metinleri ve yapısal veri var.",
      "Site haritası Google Search Console'a gönderildi.",
      "WhatsApp ve sosyal medyada paylaşıldığında doğru görsel ve başlık çıkıyor.",
    ] },
    { h: "Yayın günü", items: [
      "Alan adı ve barındırma firmanın kendi hesabında.",
      "Form, telefon ve WhatsApp bağlantıları canlı sitede bir kez daha denendi.",
      "Ziyaretçi istatistikleri ve reklam ölçümü çalışıyor.",
    ] },
  ],
  en: [
    { h: "First screen", items: [
      "The project's name, place and idea read at a glance, without scrolling.",
      "The opening image or film loads fast on a phone too.",
      "The first screen has a button to the enquiry form or the sales office.",
    ] },
    { h: "Project facts", items: [
      "Land area, blocks, number of homes and amenities are written on the page (not buried in a PDF).",
      "Each floor plan type has its rooms, gross/net m² and plan image.",
      "The delivery date and where the project stands today are stated plainly.",
      "The e-catalogue or brochure can be downloaded, but the key facts read on the page as well.",
    ] },
    { h: "Location", items: [
      "The map works; directions open in one tap.",
      "Transport, schools, hospitals and shopping are listed; times and distances are verified.",
    ] },
    { h: "Enquiry form", items: [
      "On phones a fixed button keeps the form one tap away.",
      "The form is short: name, phone, email and the home type of interest.",
      "The privacy notice and consent are on the form.",
      "Enquiries reach the sales team at once (email, CRM or WhatsApp), and this was tested.",
      "The source of each enquiry (ads, social, search) can be seen.",
      "The form says what happens next: who replies, and when.",
    ] },
    { h: "Phones and speed", items: [
      "The site opens fast on the phone an ad visitor uses.",
      "Video and motion lighten on weaker devices instead of stuttering.",
      "Text is readable on a phone and buttons are easy to tap.",
    ] },
    { h: "Film, imagery and motion", items: [
      "Every effect has a job: motion that doesn't tell the project only adds load time.",
      "Before construction, the story is built from renders, plans and a launch film; real photos replace them as the project rises.",
    ] },
    { h: "Foreign buyers", items: [
      "If they are targeted, every language is complete; price, location and process are equally clear in each.",
      "Topics such as citizenship have their own clear sections.",
    ] },
    { h: "Search and sharing", items: [
      "Page title and description are written for “project name + district” searches.",
      "Images have alt text and the page carries structured data.",
      "The sitemap is submitted to Google Search Console.",
      "Shared on WhatsApp or social media, the right image and title appear.",
    ] },
    { h: "Launch day", items: [
      "The domain and hosting sit in the company's own accounts.",
      "Form, phone and WhatsApp links were tried once more on the live site.",
      "Visitor statistics and ad tracking work.",
    ] },
  ],
};

// The offer on the real estate service page and the real estate guides.
export const checklistOffer: Record<Locale, {
  title: string; body: string; email: string; send: string; sending: string; sent: string; error: string; count: string;
}> = {
  tr: {
    title: "Lansman sitesi kontrol listesi",
    body: "Bir konut projesinin sitesi yayına çıkmadan bakılması gerekenler: ilk ekrandan bilgi formuna, telefondan yayın gününe. E-postanı bırak, listeyi hemen göndereyim.",
    email: "E-posta adresin",
    send: "Listeyi gönder",
    sending: "Gönderiliyor",
    sent: "Gönderildi. Birkaç dakika içinde gelen kutunda olur; görmezsen spam klasörüne bak.",
    error: "Gönderilemedi. E-posta adresini kontrol edip tekrar dene.",
    count: "maddelik liste",
  },
  en: {
    title: "Launch website checklist",
    body: "What to check before a residential project's site goes live: from the first screen to the enquiry form, from phones to launch day. Leave your email and I'll send it right away.",
    email: "Your email",
    send: "Send me the list",
    sending: "Sending",
    sent: "Sent. It should be in your inbox in a few minutes; if not, check spam.",
    error: "It didn't go through. Check the address and try again.",
    count: "point checklist",
  },
};

export const checklistCount = (locale: Locale) => groups[locale].reduce((n, g) => n + g.items.length, 0);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function checklistMail(locale: Locale) {
  const tr = locale === "tr";
  const guide = `${BASE_URL}${tr ? "/tr/rehber/konut-projesi-lansman-sitesi" : "/en/guides/real-estate-launch-website"}`;
  const contact = `${BASE_URL}${tr ? "/tr/iletisim" : "/en/contact"}`;
  const subject = tr ? "Lansman sitesi kontrol listesi" : "Launch website checklist";
  const intro = tr
    ? "Merhaba, istediğin kontrol listesi aşağıda. Bir konut projesinin sitesini yayına almadan önce maddelerin üzerinden geçebilirsin."
    : "Hi, here is the checklist you asked for. Go through it before a residential project's site goes live.";
  const outro = tr
    ? ["Her maddenin neden önemli olduğu, örnek projelerle birlikte rehberde:", guide, "", "Kendi projen için bakmamı istersen bu e-postayı yanıtlaman yeterli ya da:", contact]
    : ["Why each point matters, with example projects, is in the guide:", guide, "", "If you'd like me to look at your project, just reply to this email, or:", contact];
  const sign = "Ataberk Soylu · ataberksoylu.com";

  const text = [intro, "", ...groups[locale].flatMap((g) => [g.h.toUpperCase(), ...g.items.map((i) => `[ ] ${i}`), ""]), ...outro, "", sign].join("\n");
  const html = `<div style="font-family:Helvetica,Arial,sans-serif;max-width:600px;margin:0 auto;color:#111;line-height:1.5">
<h1 style="font-size:22px;margin:0 0 12px">${esc(subject)}</h1>
<p>${esc(intro)}</p>
${groups[locale]
  .map((g) => `<h2 style="font-size:16px;margin:24px 0 8px">${esc(g.h)}</h2><ul style="list-style:none;padding:0;margin:0">${g.items
    .map((i) => `<li style="margin:6px 0;padding-left:26px;text-indent:-26px">☐&nbsp;&nbsp;${esc(i)}</li>`)
    .join("")}</ul>`)
  .join("\n")}
<p style="margin-top:28px">${esc(outro[0])}<br><a href="${guide}">${guide}</a></p>
<p>${esc(outro[3])}<br><a href="${contact}">${contact}</a></p>
<p style="color:#666;font-size:13px;margin-top:28px">${esc(sign)}</p>
</div>`;
  return { subject, text, html };
}

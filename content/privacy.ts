import type { Locale } from "@/lib/i18n";

// Privacy notice (KVKK m.10 aydınlatma, GDPR Art. 13), the consent banner and the
// legal lines in the footer and under the contact form. Statistics are on by
// default with an opt-out (owner decision 2026-11-01). The site is run by a real
// person, not a company. Keep every statement true to the code: what Tracker.tsx,
// /api/t and /api/contact collect, and the retention in app/api/cron/purge.

export const privacyBase: Record<Locale, string> = { tr: "gizlilik", en: "privacy" };
export const privacyPath = (locale: Locale) => `/${locale}/${privacyBase[locale]}`;

export const OWNER = { name: "Ataberk Soylu", city: { tr: "İstanbul, Türkiye", en: "Istanbul, Türkiye" } };
export const UPDATED = "2026-12-18";

type Section = { heading: string; body?: string[]; items?: string[] };
type Row = { key: string; what: string; kind: string; keep: string };

export type PrivacyContent = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  updated: string;
  sections: Section[];
  storage: { heading: string; cols: [string, string, string, string]; rows: Row[] };
  manage: { heading: string; body: string; button: string };
  banner: { title: string; body: string; more: string; accept: string; reject: string };
  footer: { privacy: string; cookies: string };
  formNote: { before: string; link: string; after: string };
};

const tr: PrivacyContent = {
  title: "Gizlilik ve KVKK Aydınlatma Metni",
  description: "ataberksoylu.com hangi kişisel verileri, neden ve ne kadar süreyle işler; çerez tercihleri ve KVKK kapsamındaki hakların.",
  h1: "Gizlilik ve KVKK Aydınlatma Metni",
  lead:
    "Bu site bir şirketin değil, benim, Ataberk Soylu'nun kişisel sitesi. 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) m.10 uyarınca hangi verini neden işlediğimi aşağıda açıkça yazıyorum. Avrupa Birliği'nden ziyaret ediyorsan aynı bilgiler GDPR m.13 için de geçerli.",
  updated: "Son güncelleme: 18 Aralık 2026",
  sections: [
    {
      heading: "Veri sorumlusu",
      body: ["Ataberk Soylu (gerçek kişi), İstanbul, Türkiye. İletişim: ataberk@ataberksoylu.com"],
    },
    {
      heading: "Araçlar ve e-posta aboneliği",
      body: [
        "Araç alanları, favoriler ve kayıtlı sonuçlar bu tarayıcıda tutulur. Bir sonuç bağlantısını paylaşırsan bağlantıyı alan kişi içindeki alanları okuyabilir.",
        "Abonelik istediğinde e-posta adresin, dil, kayıt kaynağı, işlem tarihleri, doğrulama kodunun özeti ve kötüye kullanımı sınırlamak için ağ adresinin tuzlanmış özeti kaydedilir. E-posta bağlantısını açınca aboneliğin başlar. Aboneliği sonlandırmak veya kaydını sildirmek için ataberk@ataberksoylu.com adresine yazabilirsin.",
      ],
    },
    {
      heading: "İletişim formu",
      body: [
        "Formu gönderdiğinde adın, e-posta adresin, mesajın, seçtiğin konu ve sayfanın dili; yazarsan şirket/site adın ve telefonun kaydedilir. Site değerlendirmesi istediğinde site adresin ve telefonun ya da e-postan, kontrol listesini istediğinde e-posta adresin aynı şekilde kaydedilir; liste bu adrese bir kez gönderilir, başka bir e-posta listesine eklenmez. Formu kötüye kullanımdan (spam, aşırı gönderim) korumak için IP adresinin tuzlanmış, geri çevrilemeyen bir özeti de saklanır; ham IP adresin saklanmaz.",
        "Amaç: talebine dönüş yapmak, proje ve teklif görüşmesini yürütmek. Hukuki sebep: bir sözleşmenin kurulmasıyla doğrudan ilgili olması (KVKK m.5/2-c) ve formu güvende tutmaktaki meşru menfaatim (m.5/2-f).",
        "Mesajın bu tarayıcıdaki ziyaret kaydına bağlanır; IP adresinden çıkarılan yaklaşık şehir/ülke ve cihaz türü (ör. “Mobil · iOS · Safari”) mesaja eklenir. İstatistikleri kapattıysan bu bağlantı kurulmaz.",
      ],
    },
    {
      heading: "Ziyaret istatistikleri",
      body: [
        "Sitede Google Analytics, reklam pikseli veya başka bir üçüncü taraf takip aracı yok. Kendi yazdığım bir istatistik sistemi var; sitenin nasıl kullanıldığını ve gönderdiğim tanıtımların ilgi görüp görmediğini anlamak için şunları kaydeder. Hukuki sebep: meşru menfaatim (KVKK m.5/2-f). Footer'daki “Çerez tercihleri” ile istediğin an kapatabilirsin.",
      ],
      items: [
        "Tarayıcında saklanan rastgele bir ziyaretçi kimliği ve oturum sayısı",
        "Gezdiğin sayfalar, sayfada geçen süre, ne kadar aşağı kaydırdığın, sayfanın hangi kısmında ne kadar durduğun, görünen bölümler",
        "Tıkladığın bağlantı ve butonlar, tıklamaların sayfadaki konumu (tıklama haritası için); bir form alanına odaklandığın (yazdığın içerik değil); bir şey kopyaladığın (metnin kendisi değil, yalnızca uzunluğu); sayfa hataları",
        "Nereden geldiğin: önceki sayfa adresi, kampanya etiketleri (UTM), reklam tıklamasının türü (ör. “Google Ads”)",
        "Ana sayfa girişinin hangi sürümünü gördüğün (A/B testi: iki metinden biri rastgele seçilir ve bu tarayıcıda saklanır, hangisinin daha anlaşılır olduğunu ölçmek için)",
        "Dil, saat dilimi, ekran ve pencere boyutu, cihaz/tarayıcı/işletim sistemi türü, açık/koyu tema, bağlantı hızı türü, sayfa yüklenme süresi",
        "IP adresinden çıkarılan yaklaşık ülke, bölge, şehir, posta kodu ve şehir düzeyinde koordinat; IP adresinin tuzlanmış özeti (aynı ağdan gelen ziyaretleri gruplamak için)",
      ],
    },
    {
      heading: "Kişiye özel bağlantılar",
      body: [
        "Bazı kişilere portfolyomu ataberksoylu.com/isim biçiminde, o kişiye özel bir bağlantıyla gönderiyorum. Böyle bir bağlantıyla geldiysen ziyaretin o bağlantıyla eşleşir: bağlantıyı gönderdiğim kişinin siteyi açıp açmadığını, hangi sayfalara baktığını ve bağlantının başka bir ağdan ya da şehirden açılıp açılmadığını görebilirim. İstatistikleri kapatırsan bu eşleşme silinir ve kayıt durur.",
        "Amaç: gönderdiğim tanıtımın ilgi görüp görmediğini anlamak. Hukuki sebep: meşru menfaatim (m.5/2-f).",
      ],
    },
    {
      heading: "Toplamadıklarım",
      items: [
        "Parmak izi (canvas, ses, font taraması) yok; tarayıcını gizlice tanımlayan bir kimlik üretilmiyor",
        "Formu doldururken yazdıkların, gönder'e basmadan hiçbir yere gitmiyor",
        "Ham IP adresi ve cihazın gerçek (GPS) konumu saklanmıyor",
        "Verilerin satılmıyor, reklam için kullanılmıyor, kimseyle paylaşılmıyor (aşağıdaki hizmet sağlayıcılar dışında)",
      ],
    },
    {
      heading: "Verilerin kime ve nereye aktarılır",
      body: [
        "Site ve veriler şu hizmet sağlayıcıların altyapısında çalışır: Vercel Inc. (barındırma ve sunucu, ABD), Neon (veritabanı, sunucular Frankfurt/Almanya), Google LLC (Google Workspace e-postası; form mesajları e-posta olarak bana iletilir). Sunucular Türkiye dışında olduğu için verilerin yurt dışına aktarılır (KVKK m.9).",
        "Form mesajlarının aktarımı, talebini yanıtlayabilmem için zorunludur.",
        "Kanunen yetkili bir kamu kurumu talep ederse veriler yalnızca bu talep kapsamında paylaşılır.",
      ],
    },
    {
      heading: "Saklama süresi",
      items: [
        "Form mesajları: 2 yıl, sonra otomatik silinir",
        "Ziyaret ve etkileşim kayıtları: 12 ay, sonra otomatik silinir",
        "Tarayıcındaki istatistik verileri: istatistikleri kapattığında hemen silinir",
        "Daha erken silinmesini istersen yazman yeterli",
      ],
    },
    {
      heading: "KVKK m.11 kapsamındaki hakların",
      body: ["Bana başvurarak şunları isteyebilirsin:"],
      items: [
        "Kişisel verinin işlenip işlenmediğini ve işlendiyse bilgisini öğrenmek",
        "İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenmek",
        "Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilmek",
        "Eksik veya yanlış işlenmişse düzeltilmesini, silinmesini ya da yok edilmesini ve bunun aktarılan kişilere bildirilmesini istemek",
        "Yalnızca otomatik sistemlerle analiz edilmesi sonucu aleyhine bir sonuç çıkmasına itiraz etmek",
        "Kanuna aykırı işleme nedeniyle zarara uğradıysan zararın giderilmesini talep etmek",
      ],
    },
    {
      heading: "Nasıl başvurursun",
      body: [
        "ataberk@ataberksoylu.com adresine adını ve talebini yazman yeterli. Başvurunu en geç 30 gün içinde, ücretsiz yanıtlarım. Yanıtımı yeterli bulmazsan Kişisel Verileri Koruma Kurulu'na (kvkk.gov.tr) şikâyette bulunabilirsin. AB'de yaşıyorsan kendi ülkendeki veri koruma otoritesine de başvurabilirsin.",
      ],
    },
  ],
  storage: {
    heading: "Tarayıcında sakladıklarım",
    cols: ["Anahtar", "Ne için", "Tür", "Süre"],
    rows: [
      { key: "ax:*", what: "Araç alanları, favoriler ve geçmiş", kind: "İşlevsel", keep: "Sen silene kadar" },
      { key: "ab_consent", what: "İstatistikleri kapattıysan bu tercihin", kind: "Zorunlu", keep: "Sen silene kadar" },
      { key: "ab_fab", what: "Köşedeki iletişim butonunun açıklamasını bir kez göstermek", kind: "İşlevsel", keep: "Sekme kapanınca" },
      { key: "ab_visitor, ab_session, ab_seen", what: "Rastgele ziyaretçi kimliği ve oturum sayımı", kind: "İstatistik", keep: "Kapatana kadar" },
      { key: "ab_ref", what: "Kişiye özel bağlantının adı", kind: "İstatistik", keep: "Kapatana kadar" },
    ],
  },
  manage: {
    heading: "Tercihini değiştir",
    body: "İstatistikleri istediğin zaman kapatabilir ya da yeniden açabilirsin. Kapattığında tarayıcındaki istatistik verileri silinir ve kayıt durur.",
    button: "Çerez tercihlerini aç",
  },
  banner: {
    title: "Ziyaret istatistikleri",
    body: "Hangi sayfalara baktığın, nereden geldiğin ve yaklaşık konumun kendi istatistik sistemimde (sunucular yurt dışında) kaydedilir. Kapatırsan kayıt durur ve tarayıcındaki istatistik verileri silinir; site aynen çalışır.",
    more: "Ayrıntılar",
    accept: "Açık kalsın",
    reject: "Kapat",
  },
  footer: { privacy: "Gizlilik ve KVKK", cookies: "Çerez tercihleri" },
  formNote: {
    before: "Bilgilerin yalnızca sana dönüş yapmak için kullanılır. ",
    link: "Aydınlatma metni",
    after: "",
  },
};

const en: PrivacyContent = {
  title: "Privacy Notice",
  description: "What personal data ataberksoylu.com processes, why and for how long; cookie settings and your rights under KVKK and GDPR.",
  h1: "Privacy Notice",
  lead:
    "This is my personal site, Ataberk Soylu's, not a company's. Below is what personal data I process and why, as Türkiye's data protection law (KVKK, Law No. 6698, Art. 10) and, for visitors from the EU, the GDPR (Art. 13) require.",
  updated: "Last updated: 18 December 2026",
  sections: [
    {
      heading: "Controller",
      body: ["Ataberk Soylu (a private individual), Istanbul, Türkiye. Contact: ataberk@ataberksoylu.com"],
    },
    {
      heading: "Tools and email updates",
      body: [
        "Tool inputs, favourites and saved results stay in this browser. Anyone who receives a shared result link can read the fields encoded in the link.",
        "When you sign up, I store your email, language, signup source, timestamps, a hash of the confirmation token and a salted network address hash to limit abuse. Your subscription starts when you open the confirmation link. To unsubscribe or request deletion, email ataberk@ataberksoylu.com.",
      ],
    },
    {
      heading: "Contact form",
      body: [
        "When you send the form, your name, email address, message, the topic you picked and the page language are stored; your company/site and phone too, if you fill them in. When you ask for a site review, your site address and your phone or email are stored the same way; when you ask for the checklist, your email address is, and the list is sent to it once, without adding you to any mailing list. To protect the form from abuse (spam, flooding), a salted, irreversible hash of your IP address is kept; your raw IP address is not stored.",
        "Purpose: to reply to you and run the project and quote conversation. Legal basis: steps prior to entering a contract (KVKK Art. 5/2-c; GDPR Art. 6(1)(b)) and my legitimate interest in keeping the form safe (KVKK Art. 5/2-f; GDPR Art. 6(1)(f)).",
        "Your message is linked to this browser's visit record, and the approximate city/country derived from your IP and your device type (e.g. “Mobile · iOS · Safari”) are added to it. If you turned statistics off, no such link is made.",
      ],
    },
    {
      heading: "Visit statistics",
      body: [
        "The site has no Google Analytics, ad pixels or other third-party trackers. It has a statistics system I wrote myself, which records the following to understand how the site is used and whether what I send is of interest. Legal basis: my legitimate interest (KVKK Art. 5/2-f; GDPR Art. 6(1)(f)). You can turn it off at any time with “Cookie settings” in the footer.",
      ],
      items: [
        "A random visitor ID stored in your browser, and a session count",
        "The pages you view, time on page, how far you scroll, how long you stay on each part of the page, the sections you see",
        "The links and buttons you click, and where on the page your clicks land (for a click map); that you focused a form field (not what you typed); that you copied something (only its length, never the text); page errors",
        "Where you came from: the previous page address, campaign tags (UTM), the type of ad click (e.g. “Google Ads”)",
        "Which version of the home page opening you saw (A/B test: one of two texts is picked at random and kept in this browser, to measure which one reads better)",
        "Language, time zone, screen and window size, device/browser/OS type, light/dark theme, connection speed type, page load time",
        "The approximate country, region, city, postal code and city-level coordinates derived from your IP address; a salted hash of your IP address (to group visits from the same network)",
      ],
    },
    {
      heading: "Personal links",
      body: [
        "I send my portfolio to some people with a link made for them, like ataberksoylu.com/name. If you came through such a link, your visit is matched to it: I can see whether the person I sent it to opened the site, which pages they viewed, and whether the link was opened from another network or city. Turning statistics off deletes this match and stops recording.",
        "Purpose: to learn whether what I sent was of interest. Legal basis: my legitimate interest (KVKK Art. 5/2-f; GDPR Art. 6(1)(f)).",
      ],
    },
    {
      heading: "What I don't collect",
      items: [
        "No fingerprinting (canvas, audio, font probing); no hidden ID is built from your browser",
        "Nothing you type in the form goes anywhere until you press send",
        "No raw IP address or device (GPS) location is stored",
        "Your data is not sold, used for advertising or shared (except with the providers below)",
      ],
    },
    {
      heading: "Who receives your data, and where",
      body: [
        "The site and its data run on these providers: Vercel Inc. (hosting and servers, USA), Neon (database, servers in Frankfurt, Germany), Google LLC (Google Workspace email; form messages are forwarded to me by email). As the servers are outside Türkiye, your data is transferred abroad (KVKK Art. 9).",
        "Transferring form messages is necessary to answer your request.",
        "Data is disclosed to a public authority only when the law requires it, and only within that request.",
      ],
    },
    {
      heading: "How long it is kept",
      items: [
        "Form messages: 2 years, then deleted automatically",
        "Visit and interaction records: 12 months, then deleted automatically",
        "Statistics data in your browser: deleted as soon as you turn statistics off",
        "Write to me if you want anything deleted sooner",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "Under KVKK Art. 11 and the GDPR you can ask to know whether and how your data is processed, its purpose and who receives it; to have it corrected, deleted or restricted; to object to processing; to receive it in a portable form (GDPR); to turn statistics off at any time; and to be compensated for damage from unlawful processing.",
      ],
    },
    {
      heading: "How to make a request",
      body: [
        "Email ataberk@ataberksoylu.com with your name and request. I answer within 30 days, free of charge. If you're not satisfied, you can complain to Türkiye's Personal Data Protection Authority (kvkk.gov.tr) or, in the EU, to your local data protection authority.",
      ],
    },
  ],
  storage: {
    heading: "What I store in your browser",
    cols: ["Key", "Purpose", "Type", "Kept"],
    rows: [
      { key: "ax:*", what: "Tool fields, favourites and history", kind: "Functional", keep: "Until cleared" },
      { key: "ab_consent", what: "Your choice, if you turned statistics off", kind: "Necessary", keep: "Until you clear it" },
      { key: "ab_fab", what: "Showing the corner contact button's label once", kind: "Functional", keep: "Until the tab closes" },
      { key: "ab_visitor, ab_session, ab_seen", what: "Random visitor ID and session count", kind: "Statistics", keep: "Until you turn it off" },
      { key: "ab_ref", what: "The name of a personal link", kind: "Statistics", keep: "Until you turn it off" },
    ],
  },
  manage: {
    heading: "Change your choice",
    body: "You can turn statistics off or on again at any time. Turning off deletes the statistics data in your browser and stops recording.",
    button: "Open cookie settings",
  },
  banner: {
    title: "Visit statistics",
    body: "The pages you view, where you came from and your approximate location are recorded in my own statistics system (servers outside Türkiye). Turn it off to stop recording and delete the statistics data in your browser; the site works the same.",
    more: "Details",
    accept: "Keep on",
    reject: "Turn off",
  },
  footer: { privacy: "Privacy", cookies: "Cookie settings" },
  formNote: {
    before: "Your details are used only to reply to you. ",
    link: "Privacy notice",
    after: "",
  },
};

export const privacy: Record<Locale, PrivacyContent> = { tr, en };

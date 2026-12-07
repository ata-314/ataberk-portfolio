import type { Locale } from "@/lib/i18n";
import type { Guide } from "@/content/guides";

// Two more real estate guides (2026-11-21), for the searches of the real estate
// niche page: a construction / developer company's own website, and a property site
// for foreign buyers. Same rules as content/guides.ts: no invented figures, prices,
// legal thresholds or outcomes; examples are the projects in content/work.ts.
// Joined into `guides` at the end of that file.

const tr: Guide[] = [
  {
    key: "construction-website",
    slug: "insaat-firmasi-web-sitesi",
    title: "İnşaat Firması Web Sitesi Nasıl Olmalı?",
    description:
      "İnşaat ve gayrimenkul geliştirme firması web sitesinde neler olmalı: projeler, güven, kurumsal bilgi, proje sayfaları, form, hız ve arama. Örneklerle.",
    h1: "İnşaat firması web sitesi nasıl olmalı?",
    lead: "Bir inşaat firmasının sitesi iki kişiye birden konuşur: daire almayı düşünen alıcıya ve firmayla iş yapmayı düşünen yatırımcıya, tedarikçiye, ortağa. İkisinin de sorduğu soru aynı: bu firmaya güvenebilir miyim? Aşağıda böyle bir sitenin parçaları ve yaptığım projelerden örnekler var.",
    published: "2026-11-21",
    updated: "2026-12-07",
    service: "real-estate",
    work: ["dbh-group", "the-lock", "ala-cekmekoy"],
    sources: [{ label: "Core Web Vitals: sayfa deneyimi ölçütleri (web.dev, Google)", url: "https://web.dev/articles/vitals" }, { label: "Yapılandırılmış veriye giriş (Google Search Central)", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" }],
    keywords: [
      "inşaat firması web sitesi", "inşaat şirketi web sitesi", "müteahhit web sitesi", "yapı firması web tasarım",
      "gayrimenkul geliştirme firması web sitesi", "inşaat web sitesi örnekleri",
    ],
    faq: [
      { q: "Kurumsal site mi, her proje için ayrı site mi?", a: "Çoğu firma için ikisi birlikte: kurumsal site firmayı ve bütün projeleri anlatır, satıştaki her büyük proje ise kendi lansman sayfasını ya da sitesini alır. Kurumsal sitedeki proje sayfası lansman sitesine bağlanır." },
      { q: "Tamamlanmış projeler neden önemli?", a: "Alıcının ve yatırımcının en büyük sorusu firmanın sözünü tutup tutmadığıdır. Teslim edilmiş projeler, gerçek fotoğrafları ve teslim yıllarıyla, bu sorunun en net cevabıdır." },
      { q: "Sitede fiyat yazmalı mı?", a: "Bu firmanın satış politikasına bağlı. Fiyat yazılmıyorsa, fiyat bilgisi için formun ya da telefonun her proje sayfasında görünür olması gerekir." },
    ],
    sections: [
      {
        h2: "Sitenin işi: güven vermek",
        body: [
          "Konut, insanların hayatlarında verdikleri en büyük satın alma kararlarından biri. Ziyaretçi siteye çoğu zaman bir reklamdan, bir tabeladan ya da bir tavsiyeden gelir ve ilk birkaç saniyede firmanın ciddi olup olmadığına karar verir.",
          "Bu yüzden her bölüm aynı soruya göre değerlendirilmeli: bu ekran firmaya duyulan güveni artırıyor mu? Ölçülü bir tasarım, net bilgi ve gerçek projeler, abartılı sloganlardan daha çok güven verir.",
        ],
      },
      {
        h2: "İlk ekran: firma kim, ne yapıyor",
        body: [
          "Ana sayfanın ilk ekranı firmanın kim olduğunu ve ne yaptığını tek bakışta anlatmalı. Birden fazla alanda çalışan gruplar için bu daha da önemli: ziyaretçi grubun genişliğini kaybolmadan görebilmeli.",
          "DBH Group'un ana sayfasında açılışta grubun logosu bir mozaikten kurulup sahneye dönüşüyor; ardından grubun altı alanı (inşaat, gayrimenkul, maden, teknoloji, enerji ve turizm) kaydırdıkça tam ekran bölümler halinde akıyor. Ziyaretçi menüye girmeden grubun neler yaptığını görüyor.",
        ],
        links: [{ label: "DBH Group vaka çalışması", href: "/tr/work/dbh-group" }],
      },
      {
        h2: "Projeler: devam eden ve teslim edilen",
        body: [
          "Projeler sayfası sitenin kalbi. Satıştaki projeler, devam edenler ve teslim edilenler ayrı ayrı görülebilmeli. Teslim edilmiş projeler gerçek fotoğraflarla gösterilmeli; render yalnızca henüz yapılmamış projeler için kullanılmalı.",
          "Her projenin kendi sayfası olmalı: konum, konut ve blok sayısı, plan tipleri, durum ve teslim tarihi. Büyük bir proje için ayrı bir lansman sitesi varsa, proje sayfası oraya bağlanmalı.",
        ],
      },
      {
        h2: "Proje sayfası bir tanıtım sitesi gibi çalışmalı",
        body: [
          "The Lock Adres Barbarossa için yapılan kurumsal tanıtım sitesinde projenin taş, ışık ve suyla kurulan mimari dili sitenin tonunu belirliyor: gün batımında bir açılış, ölçülü tipografi ve projeyi, konumu, tanıtım filmlerini ve e-kataloğu taşıyan sade bir akış. 4 blok, 286 konut ve 100 ticari alan ilk anlatımın parçası.",
          "A'lâ Çekmeköy Nefes'te ise proje videosu kaydırdıkça ilerliyor; 14.300 m² arazi, 9 blok ve 72 konut cam paneller üzerinde görünüyor ve bilgi formu her an elinizin altında. İki örnekte de ortak nokta: rakamlar bir PDF'te değil, sayfada.",
        ],
        links: [{ label: "Konut projesi lansman sitesi rehberi", href: "/tr/rehber/konut-projesi-lansman-sitesi" }, { label: "The Lock Adres Barbarossa vaka çalışması", href: "/tr/work/the-lock" }],
      },
      {
        h2: "Kurumsal bilgi: kim olduğunuzu gösterin",
        body: [
          "Hakkımızda sayfası firmanın geçmişini, yönetimini, çalıştığı alanları ve değerlerini anlatır. Sertifikalar, üyelikler ve iş ortakları varsa doğrulanabilir biçimde yer almalı.",
          "Adres, telefon ve harita her sayfadan bir tık uzaklıkta olmalı. Gerçek bir ofis adresi ve ulaşılabilir bir telefon, alıcı için güvenin en basit işaretidir.",
        ],
      },
      {
        h2: "İletişim ve satış ofisine giden yol",
        body: [
          "Her proje sayfasında bilgi formu, telefon ve WhatsApp görünür olmalı. Form kısa tutulmalı: ad, telefon, e-posta ve ilgilenilen proje ya da daire tipi çoğu zaman yeterli.",
          "Talebin hangi projeden ve hangi kaynaktan (reklam, sosyal medya, arama) geldiği satış ekibine ulaşmalı. Böylece hangi projenin ve hangi kanalın talep getirdiği görülür.",
        ],
      },
      {
        h2: "Telefonda hızlı, sinematik ama ağır değil",
        body: [
          "Ziyaretçilerin önemli bir kısmı siteyi reklamlardan ve sosyal medyadan, telefonla açar. Film ve hareket bir projeyi gerçekten hissettirebilir, ama telefonda akıcı çalışacak şekilde hazırlanmalı ve zayıf cihazlarda hafiflemeli.",
          "Güzel ama geç açılan bir site, ziyaretçiyi ilk ekrandan önce kaybeder.",
        ],
      },
      {
        h2: "Arama motorunda bulunmak",
        body: [
          "İnsanlar firmayı adıyla, projeleri ise “proje adı + semt” ya da “semt + satılık konut” gibi aramalarla bulur. Her proje sayfasının kendi başlığı, açıklaması ve yapısal verisi olmalı; görsellerin alternatif metinleri yazılmalı ve site haritası Google Search Console'a gönderilmeli.",
        ],
      },
      {
        h2: "Kontrol listesi",
        body: ["Bir inşaat firması sitesi yayına çıkmadan:"],
        list: [
          "İlk ekran firmanın kim olduğunu ve ne yaptığını anlatıyor.",
          "Satıştaki, devam eden ve teslim edilen projeler ayrı ayrı görülüyor.",
          "Teslim edilen projelerde gerçek fotoğraflar var.",
          "Her projenin rakamları, durumu ve teslim tarihi sayfada yazılı.",
          "Adres, telefon ve harita her sayfadan bir tık uzaklıkta.",
          "Her proje sayfasında kısa bir form, telefon ve WhatsApp var.",
          "Site telefonda hızlı açılıyor.",
          "Her proje sayfasının başlığı ve açıklaması aramaya göre yazılmış.",
        ],
        links: [{ label: "Gayrimenkul web sitesi hizmeti", href: "/tr/hizmetler/gayrimenkul-web-sitesi" }],
      },
    ],
  },
  {
    key: "foreign-buyer-website",
    slug: "yabanci-aliciya-gayrimenkul-sitesi",
    title: "Yabancı Alıcıya Gayrimenkul Sitesi Nasıl Olmalı?",
    description:
      "Yabancı yatırımcıya konut satan gayrimenkul sitesinde neler olmalı: çok dilli içerik, proje araması, bölge rehberleri, güven ve iletişim. Örnekle.",
    h1: "Yabancı alıcıya gayrimenkul sitesi nasıl olmalı?",
    lead: "Yabancı bir alıcı Türkiye'de konut ararken çoğu zaman şehri, semti ve süreci uzaktan, sitelerden öğrenir. Bu yüzden böyle bir sitenin işi projeleri göstermekten fazlası: alıcının dilinde, onun sorularına cevap vermek. Aşağıda böyle bir sitenin parçaları var.",
    published: "2026-11-21",
    updated: "2026-12-07",
    service: "real-estate",
    work: ["fidan-property"],
    sources: [{ label: "Sayfanın yerelleştirilmiş sürümlerini Google'a bildirme (hreflang)", url: "https://developers.google.com/search/docs/specialty/international/localized-versions" }],
    keywords: [
      "yabancıya konut satışı web sitesi", "çok dilli gayrimenkul sitesi", "yabancı yatırımcı gayrimenkul sitesi",
      "gayrimenkul portföy sitesi", "emlak sitesi yaptırmak", "gayrimenkul yoluyla vatandaşlık sitesi",
    ],
    faq: [
      { q: "Hangi dillerde olmalı?", a: "Hedeflenen alıcıların konuştuğu dillerde. Her dil eksiksiz olmalı: bir sayfanın yalnızca Türkçe kalması, yabancı alıcı için o bilginin olmaması demek." },
      { q: "Otomatik çeviri yeterli mi?", a: "Taslak için işe yarar, ama yayına çıkmadan o dili bilen biri okumalı. Fiyat, süreç ve hukuki konulardaki bir çeviri hatası güveni doğrudan zedeler." },
      { q: "Vatandaşlık bilgisi sitede nasıl verilmeli?", a: "Ayrı ve anlaşılır bir bölümde, güncel tarihiyle. Koşullar zaman içinde değişebildiği için resmi kaynağa bağlantı verilmeli ve bölüm düzenli olarak güncellenmeli." },
    ],
    sections: [
      {
        h2: "Alıcı uzaktan karar veriyor",
        body: [
          "Yerli alıcı şantiyeyi ya da satış ofisini ziyaret edebilir; yabancı alıcı çoğu zaman ilk elemeyi siteden yapar. Semti tanımaz, süreci bilmez, fiyatları kendi para birimiyle düşünür.",
          "Site bu boşluğu doldurmalı: bölgeyi, projeyi ve satın alma sürecini, alıcı hiç gelmeden anlayabileceği kadar net anlatmalı.",
        ],
      },
      {
        h2: "Çok dilli içerik, eksiksiz",
        body: [
          "Her dil, sitenin tam bir kopyası olmalı: proje sayfaları, bölge bilgisi, süreç ve iletişim. Dil seçici her sayfada görünür olmalı ve ziyaretçiyi aynı sayfanın diğer diline götürmeli.",
          "Arama motorları için her dilin ayrı adresi ve hreflang etiketleri olmalı; böylece İngilizce arayan alıcı İngilizce sayfayı bulur.",
        ],
      },
      {
        h2: "Proje araması ve filtreler",
        body: [
          "Portföy büyüdükçe alıcının kendine uygun konutu bulması zorlaşır. Konum, durum, tür ve fiyat gibi filtreler, alıcının aradığına hızla ulaşmasını sağlar.",
          "Fidan Property, İstanbul ve Bodrum'da gayrimenkul arayan yabancı yatırımcılar için kuruldu: konum, durum, tür ve fiyatla filtrelenen proje araması, bölge rehberleri, blog ve yatırım odaklı bir anlatım bu yüzden var.",
        ],
        links: [{ label: "Fidan Property vaka çalışması", href: "/tr/work/fidan-property" }],
      },
      {
        h2: "Bölge rehberleri",
        body: [
          "Yabancı alıcının ilk sorusu çoğu zaman “neresi?”dir. Her bölge için kısa bir rehber (ulaşım, yaşam, okullar, sahil ya da şehir merkezine yakınlık) alıcının kararını kolaylaştırır ve arama motorlarında bölge aramalarıyla bulunmayı sağlar.",
          "Bölge bilgisinde süre ve mesafe verilecekse doğrulanmış bilgiler kullanılmalı.",
        ],
      },
      {
        h2: "Süreç ve vatandaşlık",
        body: [
          "Tapu, ödeme, vergi ve gerekiyorsa gayrimenkul yoluyla vatandaşlık gibi konular ayrı ve anlaşılır bölümler ister. Bu bölümler genel bir anlatım vermeli, kişiye özel durumlar için görüşmeye yönlendirmeli.",
          "Koşullar ve tutarlar zaman içinde değişebilir. Bu bölümlerde güncelleme tarihi yazmalı, resmi kaynaklara bağlantı verilmeli ve düzenli olarak gözden geçirilmeli.",
        ],
      },
      {
        h2: "Güven: kim olduğunuzu gösterin",
        body: [
          "Uzaktan alım yapan biri için firmanın gerçek olduğunu görmek önemlidir: ofis adresi, ekip, lisans ve üyelikler, ulaşılabilir telefon ve e-posta. Yatırım odaklı anlatım, abartılı getiri vaatleri yerine net bilgilerle kurulmalı.",
        ],
      },
      {
        h2: "İletişim: alıcının kullandığı kanaldan",
        body: [
          "Yabancı alıcı farklı bir saat diliminde olabilir ve telefonla aramak yerine yazmayı tercih edebilir. WhatsApp, e-posta ve kısa bir form birlikte sunulmalı; formda alıcının dili ve ülkesi alınmalı ki satış ekibi doğru kişiyle dönebilsin.",
        ],
      },
      {
        h2: "Kontrol listesi",
        body: ["Yabancı alıcıya yönelik bir site yayına çıkmadan:"],
        list: [
          "Her dil eksiksiz; dil seçici her sayfada aynı sayfanın diğer diline götürüyor.",
          "Her dilin ayrı adresi ve hreflang etiketleri var.",
          "Projeler konum, durum, tür ve fiyatla filtrelenebiliyor.",
          "Her bölge için kısa bir rehber var.",
          "Süreç ve vatandaşlık bölümlerinde güncelleme tarihi ve resmi kaynak var.",
          "Ofis adresi, ekip ve iletişim bilgileri görünür.",
          "WhatsApp, e-posta ve form birlikte sunuluyor.",
        ],
        links: [{ label: "Gayrimenkul web sitesi hizmeti", href: "/tr/hizmetler/gayrimenkul-web-sitesi" }],
      },
    ],
  },
];

const en: Guide[] = [
  {
    key: "construction-website",
    slug: "construction-company-website",
    title: "What a Construction Company Website Needs",
    description:
      "What a construction or property developer website needs: projects, trust, company facts, project pages, enquiry forms, speed and search. With examples.",
    h1: "What a construction company website needs",
    lead: "A construction company's site speaks to two people at once: the buyer thinking about a home, and the investor, supplier or partner thinking about working with the firm. Both ask the same question: can I trust this company? Below are the parts of such a site, with examples from projects I built.",
    published: "2026-11-21",
    updated: "2026-12-07",
    service: "real-estate",
    work: ["dbh-group", "the-lock", "ala-cekmekoy"],
    sources: [{ label: "Web Vitals (web.dev, Google)", url: "https://web.dev/articles/vitals" }, { label: "Introduction to structured data (Google Search Central)", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" }],
    keywords: [
      "construction company website", "property developer website", "construction website design",
      "real estate developer website", "builder website examples", "construction company web design",
    ],
    faq: [
      { q: "One corporate site, or a site per project?", a: "For most firms, both: the corporate site tells the company and all its projects, and each major project on sale gets its own launch page or site. The project page on the corporate site links to it." },
      { q: "Why do completed projects matter?", a: "The biggest question a buyer or investor has is whether the firm keeps its word. Delivered projects, with real photos and delivery years, answer it most clearly." },
      { q: "Should prices be on the site?", a: "That depends on the firm's sales policy. If prices aren't shown, the form or phone for price information should be visible on every project page." },
    ],
    sections: [
      {
        h2: "The site's job: earning trust",
        body: [
          "A home is one of the largest purchases people make. Visitors usually arrive from an ad, a site hoarding or a recommendation, and decide within seconds whether the firm is serious.",
          "So every section should be judged by one question: does this screen build trust in the company? Restrained design, clear facts and real projects earn more trust than big slogans.",
        ],
      },
      {
        h2: "First screen: who the firm is and what it does",
        body: [
          "The home page's first screen should say at a glance who the company is and what it does. For groups working in several fields this matters even more: the visitor should see the group's breadth without getting lost.",
          "On the DBH Group home page the group's logo assembles from a mosaic and becomes the stage; then, as you scroll, its six fields (construction, real estate, mining, technology, energy and tourism) flow by as full-screen sections. The visitor sees what the group does without opening a menu.",
        ],
        links: [{ label: "DBH Group case study", href: "/en/work/dbh-group" }],
      },
      {
        h2: "Projects: ongoing and delivered",
        body: [
          "The projects page is the heart of the site. Projects on sale, under construction and delivered should be visible separately. Delivered projects should be shown with real photos; renders are for projects not yet built.",
          "Each project needs its own page: location, homes and blocks, floor plan types, status and delivery date. If a large project has its own launch site, the project page should link to it.",
        ],
      },
      {
        h2: "A project page should work like a launch site",
        body: [
          "On the corporate site built for The Lock Adres Barbarossa, the project's architecture of stone, light and water sets the tone: a sunset opening, measured type and a clean flow carrying the project, the location, the films and the e-catalogue. 4 blocks, 286 homes and 100 commercial units are part of the first telling.",
          "On A'lâ Çekmeköy Nefes the project film advances with the scroll; 14,300 m² of land, 9 blocks and 72 homes appear on glass panels, and the enquiry form is always at hand. What the two share: the figures are on the page, not in a PDF.",
        ],
        links: [{ label: "Guide: a real estate launch website", href: "/en/guides/real-estate-launch-website" }, { label: "The Lock Adres Barbarossa case study", href: "/en/work/the-lock" }],
      },
      {
        h2: "Company facts: show who you are",
        body: [
          "The about page tells the company's history, management, fields of work and values. Certificates, memberships and partners, if any, should appear in a way that can be checked.",
          "Address, phone and map should be one click from every page. A real office address and a phone that gets answered are the simplest signs of trust.",
        ],
      },
      {
        h2: "The way to the sales office",
        body: [
          "Every project page should show an enquiry form, a phone number and WhatsApp. Keep the form short: name, phone, email and the project or home type of interest is usually enough.",
          "The sales team should see which project and which source (ads, social, search) an enquiry came from, so it is clear which project and which channel bring enquiries.",
        ],
      },
      {
        h2: "Fast on phones, cinematic but not heavy",
        body: [
          "A large share of visitors open the site on a phone, from ads and social media. Film and motion can make a project felt, but they must run smoothly on phones and lighten on weaker devices.",
          "A beautiful site that opens late loses the visitor before the first screen.",
        ],
      },
      {
        h2: "Being found in search",
        body: [
          "People find the firm by name, and its projects with searches like “project name + district”. Each project page needs its own title, description and structured data; images need alt text, and the sitemap should be submitted to Google Search Console.",
        ],
      },
      {
        h2: "Checklist",
        body: ["Before a construction company site goes live:"],
        list: [
          "The first screen says who the firm is and what it does.",
          "Projects on sale, under construction and delivered are shown separately.",
          "Delivered projects have real photos.",
          "Each project's figures, status and delivery date are on its page.",
          "Address, phone and map are one click from every page.",
          "Every project page has a short form, a phone number and WhatsApp.",
          "The site opens fast on a phone.",
          "Each project page's title and description are written for search.",
        ],
        links: [{ label: "Real estate website design service", href: "/en/services/real-estate-website-design" }],
      },
    ],
  },
  {
    key: "foreign-buyer-website",
    slug: "real-estate-website-for-foreign-buyers",
    title: "Real Estate Website for Foreign Buyers",
    description:
      "What a property website selling to foreign buyers needs: complete multilingual content, project search, area guides, the buying process, trust and contact.",
    h1: "A real estate website for foreign buyers",
    lead: "A foreign buyer looking for a home in Türkiye usually learns the city, the district and the process from afar, through websites. So such a site has more to do than show projects: it has to answer the buyer's questions, in the buyer's language. Below are its parts.",
    published: "2026-11-21",
    updated: "2026-12-07",
    service: "real-estate",
    work: ["fidan-property"],
    sources: [{ label: "Tell Google about localized versions of your page (hreflang)", url: "https://developers.google.com/search/docs/specialty/international/localized-versions" }],
    keywords: [
      "real estate website for foreign buyers", "multilingual real estate website", "property website for international buyers",
      "real estate portfolio website", "turkey property website design", "citizenship by investment property website",
    ],
    faq: [
      { q: "Which languages should it be in?", a: "The languages the target buyers speak. Each must be complete: a page left only in Turkish means that information doesn't exist for a foreign buyer." },
      { q: "Is machine translation enough?", a: "It helps for a draft, but someone who knows the language should read it before launch. A translation mistake about price, process or law hurts trust directly." },
      { q: "How should citizenship information be given?", a: "In its own clear section, with the date it was last updated. Conditions can change over time, so link to the official source and review the section regularly." },
    ],
    sections: [
      {
        h2: "The buyer decides from afar",
        body: [
          "A local buyer can visit the site or the sales office; a foreign buyer usually makes the first cut on the website. They don't know the district or the process, and think of prices in their own currency.",
          "The site has to fill that gap: explain the area, the project and the buying process clearly enough that the buyer understands them without coming.",
        ],
      },
      {
        h2: "Multilingual content, complete",
        body: [
          "Each language should be a full copy of the site: project pages, area information, process and contact. The language switch should be visible on every page and lead to the same page in the other language.",
          "For search engines each language needs its own address and hreflang tags, so a buyer searching in English finds the English page.",
        ],
      },
      {
        h2: "Project search and filters",
        body: [
          "As the portfolio grows, it gets harder for a buyer to find the right home. Filters such as location, status, type and price take them straight to what they want.",
          "Fidan Property was built for foreign investors looking for property in Istanbul and Bodrum: that is why it has project search filtered by location, status, type and price, area guides, a blog and an investment-led story.",
        ],
        links: [{ label: "Fidan Property case study", href: "/en/work/fidan-property" }],
      },
      {
        h2: "Area guides",
        body: [
          "A foreign buyer's first question is often “where?”. A short guide for each area (transport, daily life, schools, closeness to the sea or the city centre) makes the decision easier and helps the site be found for area searches.",
          "Where times and distances are given, they should be verified.",
        ],
      },
      {
        h2: "Process and citizenship",
        body: [
          "Title deeds, payment, taxes and, where relevant, citizenship through real estate need their own clear sections. They should give a general picture and point to a conversation for individual cases.",
          "Conditions and amounts can change over time. These sections should carry an update date, link to official sources and be reviewed regularly.",
        ],
      },
      {
        h2: "Trust: show who you are",
        body: [
          "For someone buying from afar, seeing that the firm is real matters: office address, team, licences and memberships, a phone and an email that get answered. An investment-led story should be built on clear facts, not inflated return promises.",
        ],
      },
      {
        h2: "Contact: on the buyer's channel",
        body: [
          "A foreign buyer may be in another time zone and prefer writing to calling. Offer WhatsApp, email and a short form together; ask for the buyer's language and country so the sales team can reply with the right person.",
        ],
      },
      {
        h2: "Checklist",
        body: ["Before a site for foreign buyers goes live:"],
        list: [
          "Every language is complete; the switch leads to the same page in the other language.",
          "Each language has its own address and hreflang tags.",
          "Projects can be filtered by location, status, type and price.",
          "Each area has a short guide.",
          "Process and citizenship sections carry an update date and official sources.",
          "Office address, team and contact details are visible.",
          "WhatsApp, email and a form are offered together.",
        ],
        links: [{ label: "Real estate website design service", href: "/en/services/real-estate-website-design" }],
      },
    ],
  },
];

export const realEstateGuides: Record<Locale, Guide[]> = { tr, en };

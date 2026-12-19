import type { Guide } from "@/content/guides";

// Buying-decision articles for the AI film side of the practice: what moves
// the price of an AI commercial, how a real estate promo film is scoped, AI
// advertising for projects that are not built yet, working with an AI video
// producer in Istanbul, and making a film from architectural renders.
//
// No amounts anywhere: the site never states prices. The owner's films are
// cited by title only, as listed in content/strip.ts, content/films.ts and
// content/film-notes.ts. Legal statements quote the Turkish consumer law and
// advertising regulation as read on mevzuat.gov.tr on 2026-12-18 (consolidated
// text, including the changes of Official Gazette 1/7/2026-33297, in force
// since 1/8/2026).

const DATE = "2026-12-19";

const LAW_URL = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6502&MevzuatTur=1&MevzuatTertip=5";
const REG_URL = "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=20435&MevzuatTur=7&MevzuatTertip=5";
const I2V_URL = "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/video/generate-videos-from-an-image";
const YT_COPYRIGHT_URL = "https://support.google.com/youtube/answer/2797466";

// The image-to-video prompt of the render article, the same in both languages.
const RENDER_PROMPT = [
  "Slow dolly-in toward the building entrance, camera at eye level, steady and smooth.",
  "The architecture stays exactly as in the source image: same number of floors,",
  "same windows, same balconies, same facade materials and colours. Nothing is added or removed.",
  "Only the environment moves: leaves sway gently, soft clouds drift, light shifts slightly.",
  "No people, no vehicles, no text. Natural late-afternoon light, realistic, no stylization.",
].join("\n");

const tr: Guide[] = [
  {
    key: "ai-commercial-price",
    slug: "yapay-zeka-reklam-filmi-fiyatlari",
    title: "Yapay Zekâ Reklam Filmi Fiyatlarını Ne Belirler?",
    description:
      "Yapay zekâ reklam filmi fiyatını belirleyen on etken: süre, plan sayısı, kaynak malzeme, tutarlılık, insan ve diyalog, revizyon, müzik lisansı, kullanım hakkı.",
    h1: "Yapay zekâ reklam filmi fiyatlarını ne belirler?",
    lead: "Yapay zekâ reklam filminin fiyatını kullanılan model değil, işin kapsamı belirler: filmin süresi, plan sayısı, elindeki kaynak malzemenin kalitesi, tutarlılık beklentisi, insan ve diyalog olup olmadığı, revizyon turları, ses ve müzik lisansı, teslim formatları, kullanım hakları ve takvim. Bu on kalemi yazılı hale getirirsen aldığın teklifler birbiriyle karşılaştırılabilir olur. Bu yazıda tutar yok; her etkenin işi neden büyüttüğü ve brief'e nasıl yazılacağı var.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["ai-video", "cost", "marketing", "cinematic"],
    tools: ["video-cost", "aspect-ratio"],
    prompts: ["ai-video", "cinematic"],
    keywords: [
      "yapay zeka reklam filmi fiyatları", "AI reklam filmi fiyat", "yapay zeka tanıtım filmi fiyatı", "AI video prodüksiyon fiyatları",
      "reklam filmi teklifi nasıl alınır", "reklam filmi brief örneği",
    ],
    sources: [
      { label: "Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği, madde 18/8 ve 27/12 (mevzuat.gov.tr)", url: REG_URL },
      { label: "YouTube'da telif hakkı (YouTube Yardım)", url: YT_COPYRIGHT_URL },
    ],
    faq: [
      { q: "Yapay zekâ reklam filmi klasik çekimden her zaman daha mı ucuzdur?", a: "Hayır. Set, ekip ve mekân kalemleri düşer ama fikir, storyboard, seçim, kurgu, ses ve revizyon emeği aynen durur. Çok planlı, insanlı ve diyaloglu bir film, sade bir çekimden daha fazla iş çıkarabilir." },
      { q: "Neden iki teklif arasında büyük fark oluyor?", a: "Çoğu zaman iki taraf aynı işi fiyatlamıyordur. Biri tek format ve bir revizyon turu, diğeri üç format, lisanslı müzik ve süresiz kullanım hakkı üzerinden hesap yapmış olabilir. Aynı brief'i gönderip kalem kalem teklif istemek farkı görünür kılar." },
      { q: "Süreyi kısaltmak fiyatı aynı oranda düşürür mü?", a: "Düşürmez. Fikir, görsel dil, storyboard ve ses tasarımı gibi kalemler filmin süresinden neredeyse bağımsızdır. Asıl değişen, üretilecek ve kurgulanacak plan sayısıdır." },
      { q: "Teklifte hangi kalemler ayrı ayrı yazmalı?", a: "Konsept ve storyboard, kaynak görsel hazırlığı, üretim, kurgu, ses ve müzik, renk, revizyon turu sayısı, teslim edilecek versiyonlar ve kullanım hakkının kapsamı. Tek satırlık bir toplam, neyin dahil olduğunu göstermez." },
    ],
    sections: [
      {
        h2: "Kısa cevap: model değil, kapsam",
        body: [
          "Bir yapay zekâ filminde tek bir üretim kısa bir klip verir ve her klip ilk denemede kullanılabilir çıkmaz. Fiyatı oluşturan şey bu yüzden araç aboneliği değil, kaç plan üretileceği, her planın kaç denemede tuttuğu ve o planların etrafındaki yönetmenlik, kurgu ve ses emeğidir.",
          "Aşağıdaki tablo on etkeni ve her birinin işi nasıl büyüttüğünü özetliyor. Devamında her birini, brief'e nasıl yazacağınla birlikte açıyorum.",
        ],
        table: {
          caption: "Fiyatı hareket ettiren on etken",
          rows: [
            ["Etken", "İşi büyüten durum"],
            ["Süre", "Uzun film, daha fazla plan ve daha uzun kurgu demek"],
            ["Plan sayısı", "Hızlı kurgulu filmde aynı sürede daha çok plan üretilir"],
            ["Kaynak malzeme", "Düşük çözünürlüklü, eksik ya da tutarsız görseller önce onarılır"],
            ["Tutarlılık", "Aynı ürün, mekân ya da karakter planlar boyunca aynı kalmalıysa"],
            ["İnsan ve diyalog", "Yüz, el, dudak senkronu ve seslendirme ayrı emek ister"],
            ["Revizyon", "Tur sayısı ve hangi aşamada istendiği"],
            ["Ses ve müzik", "Özel beste, lisanslı parça, seslendirme, ses tasarımı"],
            ["Teslim formatları", "Dikey, yatay, kare, farklı süreler, farklı diller"],
            ["Kullanım hakları", "Mecra, süre ve bölge genişledikçe"],
            ["Takvim", "Sıkışık tarih, işi yeniden planlamayı ve paralel çalışmayı gerektirir"],
          ],
        },
      },
      {
        h2: "Süre ve plan sayısı",
        body: [
          "Teklif isterken “30 saniyelik film” demek yetmez. Otuz saniye, altı uzun plandan da on beş kısa plandan da oluşabilir ve ikincisi çok daha fazla üretim ve seçim demektir. Ritmi yüksek bir sosyal medya filmi ile sakin, uzun planlı bir marka filmi aynı sürede bile aynı iş değildir.",
          "Her plan birkaç denemeyle üretilir ve içlerinden biri seçilir. Deneme sayısını yükselten şey planın zorluğudur: karmaşık kamera hareketi, ince detaylı ürün, kalabalık sahne. Bu ilişkiyi kendi rakamlarınla görmek için sitedeki ücretsiz hesaplayıcıyı kullanabilirsin: süreyi, plan sayısını ve plan başına deneme sayısını girersin, kaç üretim gerektiğini ve işin hangi kalemlerde toplandığını gösterir. Fiyat vermez.",
        ],
        links: [{ label: "AI video maliyet hesaplayıcı (kapsam ve iş yükü)", href: "/tr/araclar/ai-video-maliyet-hesaplayici" }],
      },
      {
        h2: "Kaynak malzemenin kalitesi",
        body: [
          "Film çoğu zaman senin verdiğin görsellerden yola çıkar: ürün fotoğrafı, render, logo, marka kılavuzu. Bu malzeme temiz ve yüksek çözünürlüklüyse üretim doğrudan başlar. Değilse önce bir hazırlık işi doğar.",
        ],
        list: [
          "Logonun vektör dosyası yoksa yeniden çizilmesi gerekir.",
          "Ürün fotoğrafları farklı ışıklarda ve açılarda çekilmişse ortak bir görünüme çekilir.",
          "Düşük çözünürlüklü ya da filigranlı görseller üretimde kullanılamaz, yenisi istenir ya da üretilir.",
          "Marka renkleri ve yazı tipi yazılı değilse önce bunlar netleştirilir.",
        ],
      },
      {
        h2: "Tutarlılık, insanlar ve diyalog",
        body: [
          "Her planın kendi içinde iyi görünmesi ile bütün planların aynı filme ait görünmesi farklı zorluklardır. Aynı ürünün, aynı mekânın ya da aynı karakterin on plan boyunca değişmeden kalması gerekiyorsa eleme oranı yükselir ve referans görsel hazırlığı büyür. Brief'te “değişmemesi gerekenler” diye ayrı bir liste olması bu yüzden önemli.",
          "İnsan, işi en çok büyüten unsurdur. Yüz ve el yakın planları, konuşan bir karakterde dudak senkronu ve seslendirme, insansız bir ürün ya da mekân filmine göre daha fazla deneme ve kontrol ister. Gerçek bir kişinin yüzü ya da sesi kullanılacaksa o kişinin yazılı izni işin ön koşuludur.",
          "Türkiye'de yayınlanacak reklamlar için iki hükmü bilmekte fayda var. Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği'ne göre, gerçek bir kişinin yapay zekâ ile oluşturulmuş dijital kopyasının, gerçeğe aykırı biçimde ürünü bizzat denediği ya da tavsiye ettiği izlenimini veren reklam yapılamaz (madde 27/12). Aynı yönetmelik, tüketicinin ekonomik davranışını önemli ölçüde etkileyecek şekilde yapay zekâ kullanıldığında ya da insandan ayırt edilemeyen dijital karakterlere yer verildiğinde bunun açık ve anlaşılır biçimde belirtilmesini ister (madde 18/8). Bu hükümlerin senin filmine nasıl uygulanacağını hukuk danışmanınla netleştir.",
        ],
      },
      {
        h2: "Revizyon: kaç tur, hangi aşamada",
        body: [
          "Yapay zekâ üretiminde revizyonun bedeli, ne zaman istendiğine bağlıdır. Storyboard aşamasında bir sahneyi değiştirmek bir cümleyi değiştirmektir. Kurgu bittikten sonra aynı sahneyi değiştirmek o planı baştan üretmek, yeniden seçmek, kurguya ve sese yeniden oturtmak demektir.",
          "Karşılaştırılabilir bir teklifte şunlar yazılı olur: kaç revizyon turu dahil, her tur hangi aşamada (storyboard, ilk kurgu, son kurgu), bir turun kapsamı ne ve dahil olmayan değişiklik nasıl ücretlendirilir. “Sınırsız revizyon” yazan bir teklifi, tur sayısı yazan bir teklifle aynı satırda karşılaştıramazsın.",
        ],
      },
      {
        h2: "Ses, müzik ve lisans",
        body: [
          "Ses, teklifler arasındaki farkın en sık gizlendiği kalemdir. Hazır kütüphaneden lisanslanan bir parça, filme özel beste, profesyonel seslendirme ve sahneye göre kurulan ses tasarımı birbirinden çok farklı işlerdir.",
          "Müzikte asıl soru lisansın neyi kapsadığıdır: hangi mecralarda, ne kadar süreyle, ücretli reklamda kullanılabilir mi. Lisansı uygun olmayan bir parça, filmin yayınlandığı platformda telif talebiyle karşılaşabilir. YouTube, telif sahiplerinin içeriği kimlerin kullanabileceğine karar verdiğini ve geçerli bir kaldırma talebinde içeriği kaldırdığını kendi yardım sayfasında yazar. Lisans belgesinin teslimle birlikte sana verilmesini iste.",
        ],
      },
      {
        h2: "Teslim formatları, kullanım hakları ve takvim",
        body: [
          "Dikey bir filmi yatay yapmak çoğu zaman kırpmak değildir: kadraj yeniden kurulur, bazı planlar o oran için ayrıca üretilir. Hangi oranlara, hangi sürelere ve hangi dillere ihtiyacın olduğunu baştan söylersen bunlar storyboard'da birlikte planlanır. Sonradan eklenen her versiyon ayrı bir iş olur.",
          "Kullanım hakkı da fiyatın parçasıdır. Filmi yalnızca kendi sosyal medya hesaplarında mı, ücretli reklamda mı, televizyonda ya da açık hava ekranlarında mı kullanacaksın? Ne kadar süreyle, hangi ülkelerde? Ham üretimler ve proje dosyaları teslime dahil mi? Bunlar yazılı değilse iki teklif aynı şeyi satmıyor olabilir.",
          "Takvim son etkendir. Sıkışık bir tarih, aynı işin başka işlerin önüne alınarak yapılması demektir. Gerçek tarihini ve o tarihin neye bağlı olduğunu (lansman, fuar, kampanya başlangıcı) yaz.",
        ],
        links: [{ label: "En-boy oranı ve çözünürlük hesaplayıcı", href: "/tr/araclar/en-boy-orani-cozunurluk-hesaplayici" }],
      },
      {
        h2: "Karşılaştırılabilir teklif için brief",
        body: [
          "Aynı metni üç üreticiye gönderdiğinde üçünün de aynı işi fiyatlaması gerekir. Aşağıdaki şablonu doldur; bilmediğin satırı boş bırakma, “bilmiyorum, öneri bekliyorum” yaz.",
        ],
        code: {
          lang: "text",
          text: [
            "FİLM",
            "Amaç ve tek cümlelik fikir:",
            "Hedef kitle ve izleyiciden beklenen aksiyon:",
            "Ana film süresi (sn):",
            "Ritim: sakin ve uzun planlı / orta / hızlı kurgulu",
            "",
            "İÇERİK",
            "İnsan var mı (yakın plan, konuşma, seslendirme):",
            "Değişmemesi gerekenler (ürün, mekân, karakter, logo):",
            "Elimdeki malzeme (fotoğraf, render, logo, marka kılavuzu) ve çözünürlükleri:",
            "",
            "SES",
            "Müzik: kütüphane lisansı / özel beste / kendi parçam",
            "Seslendirme: var / yok, dil(ler):",
            "",
            "TESLİM",
            "Oranlar (9:16, 16:9, 1:1, 4:5):",
            "Kısa kesitler (adet ve süre):",
            "Dil versiyonları ve altyazı:",
            "",
            "HAKLAR VE TAKVİM",
            "Mecralar (organik sosyal, ücretli reklam, TV, açık hava, web):",
            "Kullanım süresi ve ülkeler:",
            "Revizyon: kaç tur, hangi aşamalarda:",
            "Yayın tarihi ve bu tarihin bağlı olduğu olay:",
            "",
            "TEKLİFTE İSTEDİKLERİM",
            "Kalem kalem döküm, dahil olmayanlar, ek revizyonun nasıl ücretlendirileceği.",
          ].join("\n"),
        },
        links: [
          { label: "AI reklam filmi nasıl üretilir? Adım adım süreç", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" },
          { label: "Yapay zekâ reklam filmi hizmeti", href: "/tr/hizmetler/yapay-zeka-artist" },
        ],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Teklif aşamasında en çok şu hatalar pahalıya gelir:"],
        list: [
          "Yalnızca süreyi söyleyip plan sayısını ve ritmi konuşmamak.",
          "Dikey, yatay ve kısa kesit ihtiyacını film bittikten sonra söylemek.",
          "Müzik lisansının ücretli reklamı kapsayıp kapsamadığını sormamak.",
          "Revizyon turlarını sayıya ve aşamaya bağlamamak.",
          "Kullanım hakkını konuşmadan en düşük toplamı seçmek.",
          "Onayı verecek kişiyi storyboard aşamasında sürece katmamak; en pahalı revizyon, karar vericinin filmi ilk kez kurguda görmesidir.",
        ],
      },
    ],
  },
  {
    key: "real-estate-film-cost",
    slug: "gayrimenkul-tanitim-filmi-maliyeti",
    title: "Gayrimenkul Tanıtım Filmi Maliyeti Nasıl Hesaplanır?",
    description:
      "Gayrimenkul tanıtım filmi maliyeti nasıl hesaplanır: çekimle ve render ya da yapay zekâ ile üretimin farkı, her birinin gerektirdikleri ve kapsam çıkarma.",
    h1: "Gayrimenkul tanıtım filmi maliyeti nasıl hesaplanır?",
    lead: "Gayrimenkul tanıtım filminin maliyeti önce üretim yoluna göre ayrılır: bina ortadaysa çekim, henüz yoksa render ve yapay zekâ ile üretim. Çekimde maliyeti ekip, gün ve mekân; render tabanlı üretimde elindeki renderların sayısı ve kalitesi, plan sayısı ve teslim edilecek versiyonlar belirler. Tutarı hesaplamanın yolu, önce kapsamı kalem kalem çıkarmak, sonra o kapsam için teklif almaktır.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["real-estate", "ai-video", "cost", "architecture"],
    tools: ["video-cost", "aspect-ratio", "camera-moves"],
    prompts: ["real-estate", "architecture", "drone"],
    keywords: [
      "gayrimenkul tanıtım filmi maliyeti", "konut projesi tanıtım filmi fiyat", "emlak tanıtım filmi fiyatları", "proje tanıtım filmi maliyeti",
      "render tanıtım filmi", "yapay zeka gayrimenkul videosu",
    ],
    faq: [
      { q: "Bina bitmeden tanıtım filmi yapılabilir mi?", a: "Evet. Henüz inşa edilmemiş bir proje çekilemez ama renderlarından film üretilebilir. Bunun için dış cephe, peyzaj ve iç mekân renderlarının yeterli sayıda ve çözünürlükte olması gerekir." },
      { q: "Hesaplayıcı bana fiyat verir mi?", a: "Hayır. Sitedeki AI video maliyet hesaplayıcı fiyat içermez. Süre, plan sayısı ve deneme sayısından kaç üretim gerektiğini ve iş yükünün hangi kalemlerde toplandığını gösterir. Kendi birim maliyetini girersen yalnızca üretim kısmını çarpar." },
      { q: "Çekim ile render tabanlı üretim birlikte kullanılabilir mi?", a: "Evet. Konum ve çevre gerçek görüntüyle, henüz var olmayan bina ve iç mekânlar renderdan üretilen planlarla anlatılabilir. Bu durumda iki yolun kalemleri birlikte hesaplanır." },
      { q: "Tek film mi, bir film ailesi mi istemeliyim?", a: "Satış sürecinde tek bir film nadiren yeter. Ana film, sosyal medya için kısa dikey kesitler ve satış ofisi ekranı için sessiz bir döngü baştan birlikte planlanırsa toplam iş, bunları sonradan tek tek istemekten daha az olur." },
    ],
    sections: [
      {
        h2: "Önce üretim yolunu seç: çekim mi, render mi?",
        body: [
          "Maliyet hesabı “film kaç saniye?” sorusuyla değil, “neyi gösterebiliyoruz?” sorusuyla başlar. Bina bitmişse ya da örnek daire hazırsa kamera gerçek mekânı çeker. Proje hâlâ kâğıt üzerindeyse gösterilecek şey renderlardır ve film o renderlardan üretilir.",
          "İki yolun maliyet kalemleri neredeyse hiç örtüşmez. Bu yüzden aynı proje için alınan çekim teklifi ile render tabanlı üretim teklifini toplam üzerinden değil, kalem kalem karşılaştırmak gerekir.",
        ],
        table: {
          caption: "İki üretim yolu ve maliyeti oluşturan kalemler",
          rows: [
            ["", "Çekimle üretim", "Render ve yapay zekâ ile üretim"],
            ["Ne gerekir", "Bitmiş bina, örnek daire ya da çekilebilir bir şantiye", "Yeterli sayıda ve çözünürlükte render, vaziyet planı, logo"],
            ["Ana maliyet kalemleri", "Ekip, çekim günü, ekipman, mekân hazırlığı, hava koşulu bekleme", "Görsel hazırlığı, plan üretimi ve seçimi"],
            ["İşi büyüten", "Çok mekân, havadan çekim, oyuncu, gün batımı gibi dar zaman aralıkları", "Eksik ya da tutarsız renderlar, çok plan, insanlı sahneler"],
            ["Sınırı", "Olmayan binayı gösteremez", "Renderda olmayan mekânı doğru gösteremez"],
            ["Ortak kalemler", "Fikir, storyboard, kurgu, renk, ses, müzik, versiyonlar, revizyon", "Fikir, storyboard, kurgu, renk, ses, müzik, versiyonlar, revizyon"],
          ],
        },
      },
      {
        h2: "Çekimle üretimde maliyeti ne oluşturur?",
        body: [
          "Çekimde fiyat büyük ölçüde gün ve insan hesabıdır. Kaç çekim günü, kaç kişilik ekip, hangi ekipman ve kaç mekân sorularının cevabı bütçenin iskeletini verir.",
        ],
        list: [
          "Çekim günü sayısı: gündüz ve gece görüntüsü, farklı hava ya da mevsim istenirse gün artar.",
          "Ekip: yönetmen, görüntü yönetmeni, ışık, havadan çekim operatörü, gerekiyorsa oyuncu ve sanat ekibi.",
          "Mekân hazırlığı: örnek dairenin döşenmesi, temizlik, şantiyede güvenli çekim alanı.",
          "Havadan çekim: uçuş için gereken izinleri kimin alacağını teklifte netleştir; kuralları ilgili sivil havacılık otoritesinden teyit et.",
          "Çekim sonrası: kurgu, renk, ses, müzik lisansı, grafik ve versiyonlar.",
        ],
      },
      {
        h2: "Render ve yapay zekâ ile üretimde maliyeti ne oluşturur?",
        body: [
          "Bu yolda set ve ekip kalemleri yoktur, onların yerini görsel hazırlığı ve plan üretimi alır. Maliyeti en çok etkileyen şey, mimari ofisten gelen renderların durumudur: sayıları, çözünürlükleri ve birbirleriyle tutarlı olup olmadıkları.",
          "Her plan bir renderdan yola çıkar. Elinde üç dış cephe renderı varsa ve film on iki plan istiyorsa, aradaki fark ya yeni render istemekle ya da eksik açıları üretmekle kapanır; ikisi de iştir. Ayrıca her plan birkaç denemeyle üretilir ve mimariyi bozmayan deneme seçilir. Renderdan film üretiminin ayrıntısını ayrı bir yazıda anlattım.",
        ],
        list: [
          "Render sayısı ve çeşitliliği: dış cephe, peyzaj, sosyal alanlar, iç mekânlar, gece ve gündüz.",
          "Render kalitesi: çözünürlük, ışığın ve malzemenin renderlar arasında tutarlı olması.",
          "Plan sayısı ve kamera hareketlerinin zorluğu.",
          "İnsan, araç ve yaşam sahneleri: boş mekâna göre daha fazla deneme ister.",
          "Konum anlatımı: harita, ulaşım ve çevre grafikleri ayrı bir motion işidir.",
        ],
        links: [{ label: "Mimari renderdan tanıtım filmi oluşturma", href: "/tr/rehber/mimari-renderdan-tanitim-filmi" }],
      },
      {
        h2: "Her iki yolda ortak etkenler",
        body: [
          "Üretim yolu ne olursa olsun bazı kalemler aynı kalır ve çoğu zaman tekliflerde en az konuşulanlar bunlardır. Her birini ayrı bir yazıda açtım.",
        ],
        list: [
          "Süre ve ritim: aynı sürede hızlı kurgu daha çok plan demektir.",
          "Versiyonlar: dikey, yatay, kısa sosyal medya kesitleri, satış ofisi için sessiz döngü.",
          "Dil: yabancı alıcıya satış varsa altyazı ya da ayrı seslendirme.",
          "Müzik ve seslendirme: kütüphane lisansı, özel beste, lisansın ücretli reklamı kapsayıp kapsamadığı.",
          "Revizyon turları ve hangi aşamada yapılacakları.",
          "Kullanım hakkı: mecra, süre, bölge.",
          "Takvim: lansman tarihi sabitse ve yakınsa iş sıkışır.",
        ],
        links: [{ label: "Yapay zekâ reklam filmi fiyatlarını ne belirler?", href: "/tr/rehber/yapay-zeka-reklam-filmi-fiyatlari" }],
      },
      {
        h2: "Kapsamı adım adım çıkar",
        body: ["Teklif istemeden önce yapacağın kısa bir kapsam çalışması, hem doğru fiyat hem de doğru film getirir."],
        steps: [
          "Filmin nerede gösterileceğini yaz: lansman etkinliği, satış ofisi ekranı, Instagram, ücretli reklam, proje sitesi. Her mecra bir versiyon demektir.",
          "Elindeki görselleri say ve listele: kaç dış cephe, kaç iç mekân, kaç sosyal alan renderı var, çözünürlükleri ne? Çekim yapılacaksa neresi çekilebilir durumda?",
          "Filmin anlatacağı üç ya da dört şeyi seç: konum, mimari, daire tipleri, sosyal alanlar. Her başlık birkaç plan eder.",
          "Kabaca plan sayısını çıkar: süreyi ortalama plan uzunluğuna böl.",
          "İnsan, seslendirme ve müzik kararını ver.",
          "Versiyon listesini ve dilleri yaz.",
          "Lansman tarihini ve onayı kimin vereceğini ekle.",
        ],
      },
      {
        h2: "Hesaplayıcıyla iş yükünü gör",
        body: [
          "Yukarıdaki rakamları sitedeki ücretsiz AI video maliyet hesaplayıcıya girebilirsin. Araç fiyat söylemez ve içinde herhangi bir tarife yoktur. Yaptığı şey şudur: süre, plan sayısı ve plan başına deneme sayısından kaç üretim gerektiğini hesaplar, üretilen görüntünün ne kadarının filme girmediğini gösterir ve işi konsept, storyboard, kaynak hazırlığı, üretim, kurgu, ses, müzik, renk, revizyon ve versiyon kalemlerine göreli ağırlıklarla dağıtır. Bu ağırlıklar aracın açıkça yazdığı varsayımlardır, ölçülmüş veri ya da para değildir.",
          "Bu dağılım iki işe yarar. Birincisi, kapsamdaki bir değişikliğin (iki plan daha, bir dil daha, bir revizyon turu daha) iş yükünü nasıl oynattığını teklif almadan görürsün. İkincisi, aldığın teklifte hangi kalemin eksik yazıldığını fark edersin.",
        ],
        links: [{ label: "AI video maliyet hesaplayıcı", href: "/tr/araclar/ai-video-maliyet-hesaplayici" }],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Gayrimenkul filmlerinde bütçeyi en çok şunlar şaşırtır:"],
        list: [
          "Renderları saymadan film süresine karar vermek: üç renderdan uzun bir film çıkmaz, çıkarsa tekrar eder.",
          "Mimari ofisten yüksek çözünürlüklü dosyaları istemeyi son ana bırakmak.",
          "Proje revize olduktan sonra eski renderlarla üretime devam etmek.",
          "Satış ofisi ekranı ve sosyal medya kesitlerini film bittikten sonra istemek.",
          "Filmin gösterdiği ile satış vaadinin örtüşüp örtüşmediğini hukuk danışmanına sormamak.",
        ],
        links: [
          { label: "Filmler: konut projeleri ve markalar için ürettiğim tanıtım filmleri", href: "/tr/filmler" },
          { label: "İnşaat projelerinde yapay zekâ reklamları", href: "/tr/rehber/insaat-projelerinde-yapay-zeka-reklamlari" },
        ],
      },
    ],
  },
  {
    key: "construction-ai-ads",
    slug: "insaat-projelerinde-yapay-zeka-reklamlari",
    title: "İnşaat Projelerinde Yapay Zekâ Reklamları",
    description:
      "Bina henüz yokken renderlardan neler üretilebilir, lansmanın hangi aşamasında kullanılır ve reklam mevzuatı açısından filmin göstermemesi gerekenler.",
    h1: "İnşaat projelerinde yapay zekâ reklamları: bina yokken neler üretilebilir?",
    lead: "İnşaat ve konut projelerinde yapay zekâ, binanın henüz var olmadığı dönemde renderlardan tanıtım filmi, kısa sosyal medya videoları, satış ofisi döngüleri ve site için hareketli görseller üretmeye yarar. Sınırı da aynı yerden gelir: film, yapılmayacak olanı gösteremez. Türkiye'de reklamların tüketiciyi yanıltabilecek görüntü içermesi yasaktır ve iddiayı ispat yükü reklam verendedir.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio", "the-lock", "ala-cekmekoy"],
    category: "client",
    status: "published",
    topics: ["real-estate", "ai-video", "architecture", "marketing"],
    tools: ["video-cost", "video-prompt", "aspect-ratio"],
    prompts: ["real-estate", "architecture", "ai-video"],
    keywords: [
      "inşaat projelerinde yapay zeka", "konut projesi reklam filmi", "yapay zeka gayrimenkul reklamı", "inşaat firması reklam videosu",
      "ön satış tanıtım filmi", "render ile reklam filmi",
    ],
    sources: [
      { label: "6502 sayılı Tüketicinin Korunması Hakkında Kanun, madde 40 ve 61 (mevzuat.gov.tr)", url: LAW_URL },
      { label: "Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği, madde 7, 9, 18 ve 27 (mevzuat.gov.tr)", url: REG_URL },
    ],
    faq: [
      { q: "Yapay zekâ ile üretilen görüntüde “temsilidir” yazmak yeterli mi?", a: "Bunu tek başına güvence sayma. Yönetmelik, altyazı ve dipnotların ana vaatle uyumsuz olmamasını ve reklamdaki görsellerle yazılı bilgilerin birbiriyle çelişmemesini ister. Filmde gösterilen şey projede yoksa bir not bunu düzeltmez. Hangi ibarenin nerede gerektiğini projenin hukuk danışmanı belirlemeli." },
      { q: "Reklamda yapay zekâ kullanıldığını belirtmek zorunda mıyım?", a: "Yönetmeliğin 18. maddesinin 8. fıkrası, tüketicinin ekonomik davranışını önemli ölçüde etkileyecek şekilde yapay zekâ kullanıldığında ya da insandan ayırt edilemeyen dijital karakterlere yer verildiğinde bunun açık ve anlaşılır biçimde belirtilmesini ister. Kendi filminin bu kapsama girip girmediğini hukuk danışmanınla değerlendir." },
      { q: "Proje sonradan değişirse film ne olur?", a: "Film güncellenmelidir. Cephe, kat sayısı ya da sosyal alanlar değiştiyse eski renderlardan üretilen planlar artık projeyi doğru göstermez. Üretimi plan plan arşivlemek, yalnızca değişen planların yenilenmesini sağlar." },
      { q: "Filmde fiyat ya da ödeme koşulu gösterebilir miyim?", a: "Gösterebilirsin ama ek yükümlülükler doğar. Yönetmeliğe göre konut reklamında fiyata yer verilirse ilgili bağımsız bölümün brüt ve net alanları da gösterilmelidir (madde 27/5). Kampanya metinlerini yayından önce hukuk danışmanına onaylat." },
    ],
    sections: [
      {
        h2: "Bina yokken neler üretilebilir?",
        body: [
          "Bir konut projesinin tanıtımı çoğu zaman gösterilecek gerçek bir bina olmadan başlar. Elde olan şey mimari ofisin renderları, vaziyet planı, kat planları ve markanın kimliğidir. Yapay zekâ ile üretim bu durağan malzemeyi hareketli hale getirir: render bir planın ilk karesi olur, kamera o kareden yola çıkar.",
          "Konut projeleri için ürettiğim dikey tanıtım filmleri bu yolla, kamera ve set yerine render, fotoğraf ve logodan yola çıkılarak yapıldı. Piyes Levent, Elega Güneşli, ALA Çekmeköy Nefes ve Regnum Riva filmlerini filmler sayfasında izleyebilirsin.",
        ],
        links: [{ label: "Filmler", href: "/tr/filmler" }],
      },
      {
        h2: "Formatlar: tek film değil, bir set",
        body: ["Aynı renderlardan ve aynı görsel dilden birden fazla çıktı alınır. Hangilerine ihtiyacın olduğunu baştan belirlemek, hepsinin tek üretimde planlanmasını sağlar."],
        table: {
          caption: "Renderlardan üretilebilen reklam çıktıları",
          rows: [
            ["Çıktı", "Nerede kullanılır", "Dikkat edilecek"],
            ["Ana tanıtım filmi", "Lansman, proje sitesi, YouTube", "Projeyi baştan sona anlatır; yatay ya da dikey"],
            ["Kısa dikey videolar", "Instagram, TikTok, ücretli sosyal medya reklamı", "Tek bir fikir, bina ilk saniyede görünür"],
            ["Sessiz döngü", "Satış ofisi ekranı, fuar standı, açık hava dijital ekran", "Sesten bağımsız anlaşılmalı, kesintisiz dönmeli"],
            ["Site için hareketli görseller", "Proje sitesinin açılışı ve bölüm geçişleri", "Hızlı yüklenecek şekilde sıkıştırılır"],
            ["Durağan kampanya görselleri", "Basın ilanı, billboard, dijital afiş", "Filmle aynı ışık ve palet"],
          ],
        },
      },
      {
        h2: "Lansmanın neresinde durur?",
        body: [
          "Film tek başına satış yapmaz, satış sürecinin bir halkasıdır. Görevi merak uyandırmak ve izleyiciyi bilgi bırakacağı yere, yani proje sitesine ve satış ofisine taşımaktır.",
        ],
        list: [
          "Ön tanıtım: projenin adını ve atmosferini gösteren kısa videolar. Ayrıntı vermez, talep toplama formuna yönlendirir.",
          "Lansman: ana film. Konum, mimari, yaşam alanları ve marka aynı filmde bir araya gelir.",
          "Satış dönemi: daire tiplerine, sosyal alanlara ve konuma ayrı ayrı odaklanan kısa videolar; satış ofisinde döngü.",
          "İnşaat ilerledikçe: gerçek şantiye görüntüsü renderdan üretilen planların yanına girer. Bu noktadan sonra gerçek görüntü, güven için renderdan daha değerlidir.",
        ],
        links: [
          { label: "Konut projesi lansman sitesi nasıl olmalı?", href: "/tr/rehber/konut-projesi-lansman-sitesi" },
          { label: "The Lock Adres Barbarossa vaka çalışması", href: "/tr/work/the-lock" },
          { label: "A'lâ Çekmeköy Nefes vaka çalışması", href: "/tr/work/ala-cekmekoy" },
        ],
      },
      {
        h2: "Dürüstlük sınırı: film, yapılmayacak olanı gösteremez",
        body: [
          "Yapay zekâ ile üretimde en büyük risk teknik değil, içerikle ilgilidir: model, renderda olmayan şeyleri ekleyebilir. Daha geniş bir bahçe, olmayan bir havuz, gerçekte görünmeyen bir deniz manzarası, komşu binaların yok olması. Güzel görünür ve alıcıya bir vaat olarak ulaşır.",
          "Bu yüzden her planı teslimden önce onaylı projeyle karşılaştırmak gerekir. Kontrol listesi basittir:",
        ],
        list: [
          "Kat sayısı, cephe düzeni, balkonlar ve malzeme renderla aynı mı?",
          "Peyzaj, havuz, otopark ve sosyal alanlar onaylı vaziyet planındaki kadar mı?",
          "Manzara ve çevre gerçeği yansıtıyor mu? Komşu yapılar silinmiş, yeşil alan büyütülmüş mü?",
          "İç mekânda gösterilen mobilya ve donanım teslim kapsamında mı, yoksa dekor mu? Ayrım belli mi?",
          "Filmdeki yazılar, seslendirme ve görüntü birbirini tutuyor mu?",
        ],
      },
      {
        h2: "Türkiye'de reklam mevzuatı ne diyor?",
        body: [
          "Aşağıdakiler mevzuatın kendi metninden, 18 Aralık 2026'da okunan hâliyle aktarılmıştır. Hukuki görüş değildir; kendi projenin koşulları için hukuk danışmanına danış.",
        ],
        list: [
          "6502 sayılı Tüketicinin Korunması Hakkında Kanun, madde 61: ticari reklamların doğru ve dürüst olması esastır, tüketiciyi aldatıcı reklam yapılamaz. Reklam verenler iddialarının doğruluğunu ispatla yükümlüdür. Bu hükümlere reklam verenler, reklam ajansları ve mecra kuruluşları uymak zorundadır.",
          "Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği, madde 7: reklamlar, malın özellikleri konusunda tüketiciyi doğrudan ya da dolaylı olarak yanıltabilecek ifade ya da görüntü içeremez. Yönetmeliğin tanımında konut amaçlı taşınmazlar “mal” kapsamındadır.",
          "Aynı yönetmelik, madde 18/7 ve 18/8: reklamdaki sesli ifadeler, görseller, dipnot ve altyazılar birbiriyle çelişmemelidir. Tüketicinin ekonomik davranışını önemli ölçüde etkileyecek şekilde yapay zekâ kullanılması ya da insandan ayırt edilemeyen dijital karakterlere yer verilmesi hâlinde bu durum açık ve anlaşılır biçimde belirtilir.",
          "Aynı yönetmelik, madde 27/5: konut reklamında fiyata yer verilirse ilgili bağımsız bölümün brüt ve net alanları da gösterilmelidir.",
          "6502 sayılı Kanun, madde 40: yapı ruhsatı alınmadan tüketicilerle ön ödemeli konut satış sözleşmesi yapılamaz. Reklam takvimini ruhsat ve satış takvimiyle birlikte planla.",
        ],
      },
      {
        h2: "Üretime başlamadan önce teslim etmen gerekenler",
        body: ["Film, verdiğin malzeme kadar doğru olur. Üreticiye şunları ilet:"],
        list: [
          "Onaylı ve güncel renderlar, mümkün olan en yüksek çözünürlükte.",
          "Vaziyet planı ve kat planları: filmde gösterilenlerin kontrolü bunlarla yapılır.",
          "Teslim kapsamı: hangi sosyal alanlar, hangi donanım gerçekten yapılacak.",
          "Logo, renkler, yazı tipi ve varsa marka kılavuzu.",
          "Filmde kullanılacak yazılı iddialar ve bunların hukuk onayı.",
          "Filmde gösterilmemesi gerekenler: henüz kesinleşmemiş her şey.",
        ],
        links: [
          { label: "Mimari renderdan tanıtım filmi oluşturma", href: "/tr/rehber/mimari-renderdan-tanitim-filmi" },
          { label: "Gayrimenkul tanıtım filmi maliyeti nasıl hesaplanır?", href: "/tr/rehber/gayrimenkul-tanitim-filmi-maliyeti" },
        ],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["İnşaat projelerinin yapay zekâ reklamlarında tekrar eden hatalar:"],
        list: [
          "Görüntüyü güzelleştirmek için modele serbestlik vermek ve sonucu projeyle karşılaştırmamak.",
          "Projede olmayan bir yaşamı satmak: bulunmayan mağazalar, kıyı, orman.",
          "Proje revize olduktan sonra eski filmi yayında bırakmak.",
          "İnşaat başladıktan sonra da yalnızca render göstermek, gerçek ilerlemeyi hiç paylaşmamak.",
          "Hukuk onayını film bittikten sonraya bırakmak; storyboard aşamasında alınan onay, yeniden üretimi önler.",
        ],
      },
    ],
  },
  {
    key: "istanbul-ai-video",
    slug: "istanbul-yapay-zeka-video-produksiyonu",
    title: "İstanbul'da Yapay Zekâ Video Prodüksiyonu: Süreç",
    description:
      "İstanbul'da yapay zekâ video prodüksiyonu nasıl işler: sürecin aşamaları, kimlere uygun olduğu, uzaktan ve yüz yüze çalışma, hazırlık ve üretici değerlendirme.",
    h1: "İstanbul'da yapay zekâ video prodüksiyonu nasıl işler?",
    lead: "Yapay zekâ video prodüksiyonu çekimsiz bir işbirliğidir: sen görselleri, markayı ve hedefi verirsin, üretici fikri, storyboard'u, planların üretimini, kurguyu ve sesi kurar. Set olmadığı için işin büyük kısmı uzaktan yürür; yüz yüze görüşme en çok başlangıçta ve storyboard onayında işe yarar. İstanbul'da çalışıyorum ve bu yazıda sürecin nasıl işlediğini, neleri hazırlaman gerektiğini ve bir üreticinin eski filmlerine nasıl bakacağını anlatıyorum.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["ai-video", "marketing", "cinematic", "real-estate"],
    tools: ["video-cost", "video-prompt", "aspect-ratio"],
    prompts: ["ai-video", "cinematic", "real-estate"],
    keywords: [
      "İstanbul yapay zeka video prodüksiyon", "yapay zeka video prodüksiyon", "AI video prodüksiyon İstanbul", "yapay zeka reklam filmi İstanbul",
      "AI video ajansı", "yapay zeka tanıtım filmi yaptırmak",
    ],
    faq: [
      { q: "İstanbul dışındaysam ya da yurt dışındaysam çalışabilir miyiz?", a: "Evet. Çekim olmadığı için işin hiçbir aşaması aynı şehirde olmayı gerektirmez. Görseller paylaşılan bir klasörle, onaylar görüntülü görüşme ve yazılı notlarla ilerler." },
      { q: "Yapay zekâ video prodüksiyonu için çekim gerekir mi?", a: "Gerekmez, ama bazen birlikte kullanılır. Ürünün ya da mekânın birebir doğruluğu kritikse gerçek fotoğraf ya da kısa bir çekim kaynak malzeme olur, film yine bunlardan üretilir." },
      { q: "Elimde yalnızca logo ve birkaç fotoğraf var, yeterli mi?", a: "Başlamak için yeterli olabilir. Eksik kalan görsellerin üretilmesi ya da çekilmesi kapsamı büyütür; ne kadar büyüttüğü ilk görüşmede malzemeye bakılarak netleşir." },
      { q: "Üretici hangi yapay zekâ araçlarını kullandığını söylemeli mi?", a: "Sorabilirsin, ama asıl bakman gereken araç listesi değil sonuçtur. Araçlar sık değişir; filmde mimarinin, ürünün ve logonun doğru kalıp kalmadığı değişmeyen ölçüttür." },
    ],
    sections: [
      {
        h2: "Bu iş tam olarak ne?",
        body: [
          "Yapay zekâ video prodüksiyonu, bir filmin görüntülerinin kamerayla çekilmek yerine mevcut görsellerden ve yazılı tariflerden üretildiği yapım biçimidir. Kaynak malzeme projenin renderları, ürün fotoğrafları, logo ve marka kılavuzudur. Geri kalanı klasik prodüksiyonla aynıdır: bir fikir, bir storyboard, bir kurgu ve bir ses tasarımı vardır.",
          "Değişen şey lojistiktir. Mekân kiralama, ekip toplama, hava durumu bekleme yoktur. Yerine, her planın birkaç kez üretilip en doğrusunun seçildiği bir eleme süreci gelir. Üretimin kendisini ayrı bir yazıda adım adım anlattım; burada işbirliğinin nasıl yürüdüğüne bakıyoruz.",
        ],
        links: [{ label: "AI reklam filmi nasıl üretilir? Adım adım süreç", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" }],
      },
      {
        h2: "Bir iş baştan sona nasıl ilerler?",
        body: ["Aşamalar üreticiden üreticiye isim değiştirir ama sıra hemen hemen aynıdır. Benim çalışma biçimimde her iş bir fikir ve bir storyboard ile başlar, araç seçimi sonra gelir."],
        steps: [
          "Tanışma ve brief: filmin amacı, nerede gösterileceği, elindeki görseller ve tarih konuşulur.",
          "Kapsam ve teklif: süre, plan sayısı, versiyonlar, revizyon turları ve kullanım hakkı yazılı hale gelir.",
          "Fikir ve storyboard: film sahne sahne tarif edilir. En önemli onay budur, çünkü buradaki değişiklik en ucuz değişikliktir.",
          "Görsel dil: palet, ışık ve ton markanın kurallarına bağlanır.",
          "Üretim: planlar tek tek üretilir ve seçilir.",
          "Kurgu, ses ve motion: planlar filme dönüşür, müzik, ses, yazı ve logo eklenir.",
          "Revizyon ve teslim: anlaşılan turlar yapılır, film kararlaştırılan oran ve sürelerde teslim edilir. Teslimden önce her kareyi marka uyumu ve teknik kalite için gözden geçiririm.",
        ],
      },
      {
        h2: "Kimlere uygun, kimlere değil?",
        body: ["Yapay zekâ ile üretim her film için doğru yol değildir. Karar vermeden önce şu tabloya bak:"],
        table: {
          caption: "Yapay zekâ prodüksiyonu ne zaman doğru seçim?",
          rows: [
            ["Durum", "Uygunluk"],
            ["Henüz yükselen bir konut projesi ya da prototip aşamasındaki ürün", "Uygun: çekilecek bir şey yok, renderlar ve tasarım dosyaları var"],
            ["Aynı fikrin dikey, yatay ve kısa kesitlere ihtiyacı var", "Uygun: versiyonlar aynı görsel dille birlikte planlanır"],
            ["Markanın paleti ve tonu sıkı, hazır görseller tutmuyor", "Uygun: üretim markanın kurallarına bağlanır"],
            ["Gerçek müşteri tanıklığı, röportaj, etkinlik kaydı", "Uygun değil: bunlar çekim işidir"],
            ["Ürünün her detayının birebir doğru olması şart", "Gerçek ürün görselleriyle ya da çekimle birlikte"],
            ["Tanınmış bir kişinin yüzü ya da sesi", "Yalnızca o kişinin yazılı izniyle ve hukuk onayıyla"],
          ],
        },
      },
      {
        h2: "Uzaktan mı, yüz yüze mi?",
        body: [
          "Set olmadığı için bu işte aynı şehirde olmak bir zorunluluk değil, bir kolaylıktır. İstanbul'daki bir markayla yüz yüze oturabilirim; başka bir şehirdeki ya da ülkedeki bir markayla aynı süreç görüntülü görüşmeyle yürür. Hangi aşamanın nasıl yapıldığı kabaca şöyledir:",
        ],
        list: [
          "Yüz yüze en çok işe yarayanlar: ilk tanışma, satış ofisi ya da maket ziyareti, storyboard sunumu. Proje sahasını ve satış ekibinin dilini görmek brief'i zenginleştirir.",
          "Uzaktan rahatça yürüyenler: görsel paylaşımı, üretim, ara izlemeler, revizyon notları, teslim.",
          "Yazılı kalması gerekenler: onaylar ve revizyon notları. Görüşmede konuşulan her karar kısa bir yazıyla teyit edilirse sonradan anlaşmazlık çıkmaz.",
          "Tek bir karar verici: notların tek kişiden, toplu halde gelmesi süreci en çok kolaylaştıran şeydir.",
        ],
      },
      {
        h2: "Görüşmeden önce ne hazırlamalısın?",
        body: ["İlk görüşmeye şunlarla gelirsen kapsam çok daha çabuk netleşir:"],
        list: [
          "Filmin tek cümlelik amacı ve nerede gösterileceği.",
          "Elindeki görseller: render, fotoğraf, önceki filmler. Tek bir klasörde, en yüksek çözünürlükte.",
          "Logo (vektör), renkler, yazı tipi, varsa marka kılavuzu.",
          "Beğendiğin iki ya da üç film ve neyini beğendiğin: ritim mi, ışık mı, anlatım mı.",
          "Gösterilmemesi ya da söylenmemesi gerekenler.",
          "Yayın tarihi ve onay verecek kişi.",
        ],
        links: [
          { label: "Yapay zekâ reklam filmi fiyatlarını ne belirler?", href: "/tr/rehber/yapay-zeka-reklam-filmi-fiyatlari" },
          { label: "AI video maliyet hesaplayıcı (kapsam ve iş yükü)", href: "/tr/araclar/ai-video-maliyet-hesaplayici" },
        ],
      },
      {
        h2: "Bir üreticinin eski filmlerine nasıl bakmalı?",
        body: [
          "Bir tanıtım kurgusundaki en iyi üç saniye bir şey söylemez. Bir üreticiyi değerlendirirken tam filmleri, sesli ve baştan sona izle. Şunlara bak:",
        ],
        list: [
          "Doğruluk: bina, ürün ya da logo plan boyunca şeklini koruyor mu? Yazılar okunaklı ve doğru mu?",
          "Tutarlılık: planlar aynı filme ait gibi mi, yoksa her biri ayrı bir dünyadan mı? Işık ve renk tutuyor mu?",
          "Hareket: kamera bir amaçla mı hareket ediyor? Nesneler eriyor, titriyor ya da şekil değiştiriyor mu?",
          "Kurgu ve ses: film müzikle birlikte mi ilerliyor, yoksa planlar arka arkaya mı dizilmiş?",
          "Senin sektörün: benzer bir iş yapmış mı? Konut projesi ile kozmetik ürünü farklı beceriler ister.",
          "Çeşitlilik: tek bir güzel film mi var, yoksa farklı markalar için tekrarlanan bir kalite mi?",
        ],
      },
      {
        h2: "Benim filmlerime bakmak istersen",
        body: [
          "Konut projeleri ve markalar için ürettiğim yapay zekâ destekli tanıtım filmleri sitenin filmler sayfasında, her biri kendi izleme sayfasıyla duruyor. Hepsi dikey formatta ve sesli; süreleri 14 ile 61 saniye arasında. Yukarıdaki ölçütleri önce onlara uygula: Piyes Levent, Elega Güneşli, eN Bostancı ve Regnum Riva ile başlayabilirsin.",
          "Yapay zekâ destekli video, motion design ve sinematik reklam işlerini Oneavex AI Studio pratiği altında üretiyorum.",
        ],
        links: [
          { label: "Filmler", href: "/tr/filmler" },
          { label: "Oneavex AI Studio", href: "/tr/work/oneavex-ai-studio" },
          { label: "Yapay zekâ reklam filmi hizmeti", href: "/tr/hizmetler/yapay-zeka-artist" },
        ],
      },
    ],
  },
  {
    key: "render-to-film",
    slug: "mimari-renderdan-tanitim-filmi",
    title: "Mimari Renderdan Tanıtım Filmi Nasıl Oluşturulur?",
    description:
      "Mimari renderdan tanıtım filmi: hangi renderlar, hangi kalitede gerekir; görselden videoya üretim, mimariyi değiştirmeden plan kurma ve renderın sınırları.",
    h1: "Mimari renderdan tanıtım filmi nasıl oluşturulur?",
    lead: "Mimari renderdan tanıtım filmi, her renderın bir planın ilk karesi olarak kullanılıp görselden videoya üretimle hareketlendirilmesi ve bu planların kurguda birleştirilmesiyle yapılır. İşin zor kısmı hareket değil, sadakattir: bina, plan boyunca renderdaki bina olarak kalmalıdır. Bunun için yeterli sayıda ve çözünürlükte render, sade kamera hareketleri ve her planın projeyle karşılaştırıldığı bir kontrol gerekir.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["architecture", "ai-video", "real-estate", "camera", "cinematic"],
    tools: ["camera-moves", "video-prompt", "image-prompt", "aspect-ratio", "video-cost"],
    prompts: ["architecture", "real-estate", "camera-moves", "drone"],
    keywords: [
      "mimari renderdan tanıtım filmi", "renderdan video oluşturma", "render animasyon yapay zeka", "mimari render video",
      "görselden videoya mimari", "konut projesi render filmi",
    ],
    sources: [
      { label: "Görselden video üretimi: mevcut bir görseli ilk kare olarak kullanma (Google Cloud belgeleri)", url: I2V_URL },
      { label: "Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği, madde 7 (mevzuat.gov.tr)", url: REG_URL },
    ],
    faq: [
      { q: "Kaç render gerekir?", a: "Kesin bir sayı yok; ölçü, filmin plan sayısıdır. Her plan bir renderdan yola çıkar. Aynı renderdan iki farklı hareketle iki plan alınabilir ama fazlası filmi tekrara düşürür. Önce plan listesini çıkar, sonra eksik açıları mimari ofisten iste." },
      { q: "Bu, klasik mimari animasyonla aynı şey mi?", a: "Hayır. Klasik animasyonda kamera üç boyutlu modelin içinde gezer ve her kare modelden hesaplanır. Görselden videoya üretimde elde yalnızca iki boyutlu bir kare vardır; hareketin geri kalanını model tahmin eder. Bu yüzden kısa, sade hareketler güvenilir, uzun gezintiler risklidir." },
      { q: "SketchUp ekran görüntüsünden ya da taslak renderdan film çıkar mı?", a: "Doğrudan çıkmaz. Kaynak kare ne kadar bitmişse plan o kadar doğru olur. Taslak görseller önce foto-gerçekçi bir kareye dönüştürülmelidir; bu ayrı bir iştir ve sonucun mimari ofisin onayından geçmesi gerekir." },
      { q: "Renderlar yataysa dikey film yapılabilir mi?", a: "Yapılabilir ama kadraj daralır ve binanın bir kısmı dışarıda kalır. En temiz yol, dikey film için dikey kadrajlı render istemektir. Olmuyorsa görsel dikeye genişletilir ve eklenen bölgeler projeyle karşılaştırılır." },
    ],
    sections: [
      {
        h2: "Hangi renderlar gerekir?",
        body: [
          "Film, renderların anlatabildiği kadarını anlatır. Elinde yalnızca ön cepheden üç görsel varsa film de ön cepheden ibaret kalır. Mimari ofisten render isterken filmi düşün: izleyici projeye dışarıdan yaklaşır, bahçeye girer, sosyal alanları görür, daireye çıkar, pencereden bakar.",
        ],
        table: {
          caption: "Bir konut filmi için render listesi",
          rows: [
            ["Render türü", "Filmde ne işe yarar", "Dikkat"],
            ["Genel görünüş (kuş bakışı ya da uzak açı)", "Açılış planı, projenin ölçeği", "Çevre gerçeği yansıtmalı"],
            ["Dış cephe, göz hizası", "Binanın karakteri, giriş", "En az iki farklı açı"],
            ["Peyzaj ve sosyal alanlar", "Yaşam hissi", "Onaylı vaziyet planıyla aynı olmalı"],
            ["İç mekân: salon, mutfak, yatak odası", "Dairenin içi", "Gösterilen daire tipi belirtilmeli"],
            ["Balkon ya da pencereden görünüş", "Manzara ve ışık", "Manzara gerçek konumdan olmalı"],
            ["Gece ya da gün batımı", "Kapanış, atmosfer", "Gündüz renderlarıyla aynı malzeme ve renk"],
          ],
        },
      },
      {
        h2: "Renderlar hangi kalitede olmalı?",
        body: [
          "Görselden videoya üretim, kaynak karede ne varsa onu hareket ettirir; kaynakta olmayan detayı kendisi tamamlar. Bulanık bir cephe, hareket ettiğinde yanlış pencerelerle netleşebilir. Bu yüzden kalite, sayıdan önce gelir.",
        ],
        list: [
          "Çözünürlük: mimari ofisin verebildiği en yüksek çıktıyı iste. Sunum dosyasından alınmış küçük görseller ya da ekran görüntüleri yetmez.",
          "Sıkıştırma: tekrar tekrar kaydedilmiş, mesajlaşma uygulamasından geçmiş dosyalar değil, özgün çıktı.",
          "Temiz kare: üzerinde yazı, logo, filigran, ölçek çubuğu olmayan sürüm. Yazılar filme sonradan eklenir.",
          "Tutarlılık: bütün renderlarda aynı cephe malzemesi, aynı renk, benzer ışık. Farklı tarihlerde yapılmış renderlar projenin farklı sürümlerini gösteriyor olabilir.",
          "Güncellik: renderlar onaylı son projeyi göstermeli.",
          "Kadraj: binanın etrafında boşluk olan görseller kamera hareketine yer bırakır. Sıkı kırpılmış bir kare, yalnızca çok küçük hareketlere izin verir.",
        ],
      },
      {
        h2: "Görselden videoya üretim nasıl çalışır?",
        body: [
          "Görselden videoya üretimde modele bir görsel ve çoğu zaman kısa bir metin verilir; model o görseli videonun ilk karesi olarak kullanır ve devamını üretir. Google'ın kendi belgeleri bunu böyle tarif eder: mevcut bir görsel ilk kare olur, girdi yalnızca görsel ya da görsel ve açıklayıcı metin olabilir.",
          "Buradan iki sonuç çıkar. Birincisi, ilk kare senin renderındır ve doğrudur; sapma, kamera hareket ettikçe ve renderda görünmeyen yüzeyler açıldıkça başlar. İkincisi, tek bir üretim kısa bir klip verir, bu yüzden film kısa planlardan kurulur. Hangi modelin hangi süreyi ve çözünürlüğü verdiği sık değişir; güncel sınırlar için kullanılacak modelin kendi belgelerine bak.",
        ],
      },
      {
        h2: "Mimariyi değiştirmeden hareket ettirmek",
        body: [
          "Modeller inandırıcı görüntü üretmeye çalışır, senin projene sadık kalmaya değil. Kendi haline bırakılan bir plan pencere ekleyebilir, kat sayısını değiştirebilir, balkon korkuluklarını bozabilir, ağaçları büyütebilir. Sadakati korumanın yolları şunlar:",
        ],
        list: [
          "Hareketi küçük tut: yavaş bir ileri kaydırma, hafif bir yana kayma, yumuşak bir yükselme. Binanın etrafında dönmek, renderda olmayan cepheleri modele tahmin ettirir.",
          "Tarifte mimariyi yeniden anlatma: “modern cam bina” yazmak modeli kendi binasını çizmeye davet eder. Hareketi, ışığı ve canlı unsurları tarif et; binanın değişmeyeceğini açıkça söyle.",
          "Canlılığı binadan değil çevreden al: yaprakların kıpırdaması, suyun hareketi, bulutlar, perdede hafif bir dalga.",
          "Planı kısa kes: kurguda planın temiz kısmını kullan, sapmanın başladığı yeri at.",
          "Her planı renderla yan yana kontrol et: kat, pencere, balkon ve malzeme sayılarak karşılaştırılır. Tutmayan planı üst üste düzeltmek yerine temiz bir tarifle baştan üret.",
        ],
        code: { lang: "text", text: RENDER_PROMPT },
        links: [
          { label: "Sinematik kamera hareketi oluşturucu", href: "/tr/araclar/sinematik-kamera-hareketi-olusturucu" },
          { label: "AI video prompt oluşturucu", href: "/tr/araclar/ai-video-prompt-olusturucu" },
        ],
      },
      {
        h2: "Plan listesi nasıl kurulur?",
        body: ["Üretimden önce filmin kâğıt üzerinde bitmiş olması gerekir. Sıra şöyle:"],
        steps: [
          "Filmin anlatacağı sırayı yaz: uzaktan yaklaşma, giriş, bahçe ve sosyal alanlar, daire içi, manzara, kapanış ve logo.",
          "Her adım için bir render eşle. Karşılığı olmayan adım ya filmden çıkar ya da o render istenir.",
          "Her plana tek bir kamera hareketi ver. Art arda gelen planlarda hareket yönünü ve hızını birbirine yakın tut; kurgu böyle akar.",
          "Işık sürekliliğini planla: gündüzden gün batımına ve geceye doğru ilerleyen bir sıra, karışık bir sıradan daha inandırıcıdır.",
          "Yazıların ve logonun gireceği planları işaretle ve o karelerde boş alan bırak.",
          "Hedef oranı baştan belirle: dikey ve yatay birlikte istenecekse her plan iki kadraj için de düşünülür.",
          "Müziği erken seç: plan uzunlukları müziğin ritmine göre kesilir.",
        ],
        links: [{ label: "En-boy oranı ve çözünürlük hesaplayıcı", href: "/tr/araclar/en-boy-orani-cozunurluk-hesaplayici" }],
      },
      {
        h2: "Yalnızca renderla yapılamayanlar",
        body: [
          "Render tabanlı filmin sınırlarını baştan bilmek, hem hayal kırıklığını hem de yanıltıcı görüntüyü önler.",
        ],
        list: [
          "Renderı olmayan mekân: görseli olmayan bir sosyal alan ya da daire tipi doğru gösterilemez. Model bir şey üretir ama o şey senin projen değildir.",
          "Uzun, kesintisiz gezinti: girişten daireye tek planda yürüyen bir kamera, üç boyutlu model ve klasik animasyon işidir.",
          "Kesin ölçü ve plan bilgisi: oda boyutları, kat planı, daire tipi karşılaştırması grafikle anlatılır, üretilen görüntüyle değil.",
          "Gerçek konum: çevredeki sokaklar, ulaşım ve gerçek manzara için harita grafiği ya da gerçek çekim gerekir.",
          "Gerçek ilerleme: şantiyenin geldiği nokta yalnızca gerçek görüntüyle gösterilir.",
          "Gerçek insanlar: satış ekibi, mimarın anlatımı, alıcı görüşleri çekimle yapılır.",
        ],
      },
      {
        h2: "Kontrol ve teslim",
        body: [
          "Teslimden önce film, onaylı projeyle bir kez daha karşılaştırılır; mümkünse mimari ofis de izler. Türkiye'de reklamlar, malın özellikleri konusunda tüketiciyi yanıltabilecek görüntü içeremez (Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği, madde 7). Renderda olmayan bir havuzun filmde görünmesi bu yüzden yalnızca estetik bir sorun değildir.",
          "Teslim paketinde ne olacağı baştan yazılmalı: ana film, anlaşılan oranlarda versiyonlar, sosyal medya için kısa kesitler, satış ofisi için sessiz döngü, siteye gömülecek sıkıştırılmış dosya. Proje revize olursa yalnızca etkilenen planların yenilenebilmesi için plan listesinin ve kaynak renderların arşivlenmesini iste.",
          "Konut projeleri için ürettiğim filmler render, fotoğraf ve logodan yola çıkılarak yapıldı: Piyes Levent, Elega Güneşli, ALA Çekmeköy Nefes ve Regnum Riva filmlerini filmler sayfasında izleyebilirsin.",
        ],
        links: [
          { label: "Filmler", href: "/tr/filmler" },
          { label: "İnşaat projelerinde yapay zekâ reklamları", href: "/tr/rehber/insaat-projelerinde-yapay-zeka-reklamlari" },
          { label: "Gayrimenkul tanıtım filmi maliyeti nasıl hesaplanır?", href: "/tr/rehber/gayrimenkul-tanitim-filmi-maliyeti" },
        ],
      },
    ],
  },
];

const en: Guide[] = [
  {
    key: "ai-commercial-price",
    slug: "ai-commercial-cost-factors",
    title: "What Determines the Price of an AI Commercial?",
    description:
      "Ten factors that set the price of an AI commercial: length, shot count, source material, consistency, people and dialogue, revisions, music, formats and rights.",
    h1: "What determines the price of an AI commercial?",
    lead: "The price of an AI commercial is set by scope, not by the model used: the film's length, the number of shots, the quality of your source material, how consistent things must stay, whether people speak on screen, revision rounds, sound and music licensing, delivery formats, usage rights and the deadline. Put those ten items in writing and the quotes you receive become comparable. This guide gives no amounts; it explains why each factor adds work and how to write it into a brief.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["ai-video", "cost", "marketing", "cinematic"],
    tools: ["video-cost", "aspect-ratio"],
    prompts: ["ai-video", "cinematic"],
    keywords: [
      "AI commercial cost", "AI commercial price", "AI video production cost", "how much does an AI commercial cost",
      "AI video production quote", "commercial brief template",
    ],
    sources: [
      { label: "Copyright on YouTube (YouTube Help)", url: YT_COPYRIGHT_URL },
      { label: "Türkiye: Regulation on Commercial Advertising and Unfair Commercial Practices, articles 18/8 and 27/12 (mevzuat.gov.tr, in Turkish)", url: REG_URL },
    ],
    faq: [
      { q: "Is an AI commercial always cheaper than a live shoot?", a: "No. The set, crew and location lines disappear, but the idea, storyboard, selection, edit, sound and revision work all remain. A film with many shots, people and dialogue can be more work than a simple shoot." },
      { q: "Why do two quotes for the same film differ so much?", a: "Usually because they are not pricing the same job. One may assume a single format and one revision round; the other three formats, licensed music and unlimited usage. Sending the same written brief and asking for a line-by-line quote makes the difference visible." },
      { q: "Does halving the length halve the price?", a: "No. The idea, visual language, storyboard and sound design are close to independent of running time. What changes most is the number of shots to generate and cut." },
      { q: "Which lines should a quote list separately?", a: "Concept and storyboard, source image preparation, generation, edit, sound and music, colour, the number of revision rounds, the versions delivered and the scope of usage rights. A single total does not show what is included." },
    ],
    sections: [
      {
        h2: "The short answer: scope, not the model",
        body: [
          "In an AI film one generation yields a short clip, and not every clip is usable on the first take. So the price does not come from a tool subscription. It comes from how many shots are needed, how many takes each shot needs before one holds, and the directing, editing and sound work around those shots.",
          "The table lists the ten factors and what makes each one grow. The sections after it take them in turn, with how to write each into your brief.",
        ],
        table: {
          caption: "Ten factors that move the price",
          rows: [
            ["Factor", "What makes it grow"],
            ["Length", "A longer film means more shots and a longer edit"],
            ["Number of shots", "A fast cut needs more shots in the same running time"],
            ["Source material", "Low-resolution, missing or inconsistent images must be repaired first"],
            ["Consistency", "The same product, place or character must stay identical across shots"],
            ["People and dialogue", "Faces, hands, lip sync and voice all need extra work"],
            ["Revisions", "The number of rounds and the stage at which they happen"],
            ["Sound and music", "Custom score, licensed track, voice-over, sound design"],
            ["Delivery formats", "Vertical, horizontal, square, several lengths, several languages"],
            ["Usage rights", "Wider media, longer term, more territories"],
            ["Deadline", "A tight date forces replanning and parallel work"],
          ],
        },
      },
      {
        h2: "Length and number of shots",
        body: [
          "“A 30-second film” is not enough to price. Thirty seconds can be six long shots or fifteen short ones, and the second means far more generating and selecting. A fast social cut and a calm brand film built on long takes are different jobs even at the same length.",
          "Each shot is generated several times and one take is chosen. What pushes the number of takes up is difficulty: a complex camera move, a finely detailed product, a crowded scene. To see that relationship with your own numbers, use the free calculator on this site: enter the length, the shot count and the takes per usable shot, and it shows how many generations the film needs and where the effort sits. It does not give a price.",
        ],
        links: [{ label: "AI video production calculator (scope and effort)", href: "/en/tools/ai-video-production-cost-calculator" }],
      },
      {
        h2: "The quality of your source material",
        body: [
          "The film usually starts from what you supply: product photographs, renders, the logo, brand guidelines. If that material is clean and high resolution, production starts straight away. If it is not, there is preparation to do first.",
        ],
        list: [
          "A logo with no vector file has to be redrawn.",
          "Product photos taken in different light and from different angles have to be brought to one look.",
          "Low-resolution or watermarked images cannot be used; new ones are requested or made.",
          "Brand colours and typefaces that are not written down have to be settled first.",
        ],
      },
      {
        h2: "Consistency, people and dialogue",
        body: [
          "A shot that looks good on its own and ten shots that look like one film are different problems. If the same product, place or character has to stay unchanged throughout, more takes are rejected and more reference material has to be prepared. That is why a brief should carry a separate list titled “what must not change”.",
          "People add the most work. Close-ups of faces and hands, lip sync on a speaking character and voice-over all need more takes and more checking than a film of a product or a place with nobody in it. If a real person's face or voice is used, that person's written consent comes before anything else.",
          "Rules on likeness and on disclosing AI in advertising differ by country, so confirm them with a legal adviser in each market where the film will run. As one example, Türkiye's advertising regulation prohibits adverts in which an AI-made digital copy of a real person falsely appears to have used or recommended a product, and requires a clear statement where AI is used in a way that significantly affects consumers' economic behaviour or where digital characters indistinguishable from humans appear.",
        ],
      },
      {
        h2: "Revisions: how many rounds, at which stage",
        body: [
          "In AI production the cost of a change depends on when it is asked for. Changing a scene at the storyboard is changing a sentence. Changing the same scene after the edit is locked means generating the shot again, selecting again, and fitting it back into the cut and the sound.",
          "A comparable quote states how many rounds are included, at which stage each one happens (storyboard, first cut, final cut), what one round covers and how changes beyond that are charged. A quote that says “unlimited revisions” cannot be compared line for line with one that names a number.",
        ],
      },
      {
        h2: "Sound, music and licensing",
        body: [
          "Sound is where differences between quotes most often hide. A track licensed from a library, a score composed for the film, a professional voice-over and sound design built scene by scene are very different amounts of work.",
          "With music the real question is what the licence covers: which media, for how long, and whether paid advertising is included. A track without the right licence can draw a copyright claim on the platform where the film runs. YouTube's own help page says copyright owners decide who else may use their content, and that it removes content when a valid removal request is submitted. Ask for the licence document as part of delivery.",
        ],
      },
      {
        h2: "Delivery formats, usage rights and the deadline",
        body: [
          "Turning a vertical film into a horizontal one is rarely a crop. The framing is rebuilt and some shots are generated again for that ratio. If you say at the start which ratios, lengths and languages you need, they are planned together in the storyboard. Every version added later is a separate job.",
          "Usage rights are part of the price too. Will the film run only on your own social accounts, in paid ads, on television, on outdoor screens? For how long and in which countries? Are raw generations and project files part of delivery? If none of this is written down, two quotes may not be selling the same thing.",
          "The deadline is the last factor. A tight date means the same work is done ahead of other work. State the real date and what it depends on: a launch, a trade fair, the start of a campaign.",
        ],
        links: [{ label: "Aspect ratio and resolution calculator", href: "/en/tools/aspect-ratio-resolution-calculator" }],
      },
      {
        h2: "A brief that gets comparable quotes",
        body: [
          "Send the same text to three producers and all three should be pricing the same job. Fill in the template below. Where you do not know, do not leave the line empty: write “not sure, please propose”.",
        ],
        code: {
          lang: "text",
          text: [
            "FILM",
            "Purpose and one-line idea:",
            "Audience and the action we want from them:",
            "Main film length (seconds):",
            "Pace: calm with long takes / medium / fast cut",
            "",
            "CONTENT",
            "People on screen (close-ups, speaking, voice-over):",
            "What must not change (product, place, character, logo):",
            "Material we have (photos, renders, logo, brand guidelines) and its resolution:",
            "",
            "SOUND",
            "Music: library licence / custom score / our own track",
            "Voice-over: yes / no, language(s):",
            "",
            "DELIVERY",
            "Ratios (9:16, 16:9, 1:1, 4:5):",
            "Cut-downs (how many, how long):",
            "Language versions and subtitles:",
            "",
            "RIGHTS AND TIMING",
            "Media (organic social, paid ads, TV, outdoor, web):",
            "Term of use and countries:",
            "Revisions: how many rounds, at which stages:",
            "Release date and the event it depends on:",
            "",
            "WHAT THE QUOTE SHOULD SHOW",
            "A line-by-line breakdown, what is excluded, how extra revisions are charged.",
          ].join("\n"),
        },
        links: [
          { label: "How is an AI commercial made? The process", href: "/en/guides/how-ai-commercials-are-made" },
          { label: "AI commercial production service", href: "/en/services/ai-artist" },
        ],
      },
      {
        h2: "Common mistakes",
        body: ["These are the mistakes that cost most at the quoting stage:"],
        list: [
          "Stating only the length and never discussing shot count or pace.",
          "Asking for vertical, horizontal and short versions after the film is finished.",
          "Not asking whether the music licence covers paid advertising.",
          "Leaving revision rounds without a number or a stage.",
          "Choosing the lowest total without discussing usage rights.",
          "Keeping the person who signs off out of the storyboard stage. The most expensive revision is the decision-maker seeing the film for the first time in the edit.",
        ],
      },
    ],
  },
  {
    key: "real-estate-film-cost",
    slug: "real-estate-promo-film-cost",
    title: "How Is the Cost of a Real Estate Promo Film Calculated?",
    description:
      "How to work out the cost of a real estate promo film: shoot-based versus render and AI production, what each needs, the cost factors and how to scope it.",
    h1: "How is the cost of a real estate promo film calculated?",
    lead: "The cost of a real estate promo film splits first by production route: a shoot if the building exists, production from renders with AI if it does not. On a shoot, cost follows crew, days and locations. On the render route it follows the number and quality of the renders you have, the shot count and the versions delivered. The way to reach a figure is to write the scope line by line, then ask for quotes against that scope.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["real-estate", "ai-video", "cost", "architecture"],
    tools: ["video-cost", "aspect-ratio", "camera-moves"],
    prompts: ["real-estate", "architecture", "drone"],
    keywords: [
      "real estate promo film cost", "property development video cost", "real estate video production cost", "off-plan property film",
      "architectural render video", "AI real estate video",
    ],
    faq: [
      { q: "Can a promo film be made before the building is finished?", a: "Yes. A project that has not been built cannot be filmed, but a film can be produced from its renders. That needs exterior, landscape and interior renders in sufficient number and resolution." },
      { q: "Does the calculator give me a price?", a: "No. The AI video production calculator on this site has no price in it. From length, shot count and takes it shows how many generations a film needs and where the effort sits. If you enter your own unit cost, it multiplies the generation part only." },
      { q: "Can a shoot and render-based production be combined?", a: "Yes. Location and surroundings can be told with real footage, and the building and interiors that do not exist yet with shots made from renders. The lines of both routes are then costed together." },
      { q: "Should I ask for one film or a family of films?", a: "One film is rarely enough for a sales period. If the main film, short vertical cuts for social and a silent loop for the sales office screen are planned together from the start, the total work is less than asking for them one by one later." },
    ],
    sections: [
      {
        h2: "Choose the route first: shoot or renders?",
        body: [
          "The costing does not start with “how many seconds?” but with “what can we actually show?”. If the building is complete or a show flat is ready, a camera films the real place. If the project is still on paper, what there is to show is the renders, and the film is produced from them.",
          "The cost lines of the two routes barely overlap. So a shoot quote and a render-based quote for the same project should be compared line by line, not total against total.",
        ],
        table: {
          caption: "Two production routes and what their cost is made of",
          rows: [
            ["", "Shoot-based", "Render and AI-based"],
            ["What it needs", "A finished building, a show flat or a site that can be filmed", "Renders in sufficient number and resolution, the site plan, the logo"],
            ["Main cost lines", "Crew, shoot days, equipment, location preparation, waiting on weather", "Image preparation, generating and selecting shots"],
            ["What adds work", "Many locations, aerials, actors, narrow windows such as sunset", "Missing or inconsistent renders, many shots, scenes with people"],
            ["Its limit", "Cannot show a building that is not there", "Cannot show accurately a space that has no render"],
            ["Shared lines", "Idea, storyboard, edit, colour, sound, music, versions, revisions", "Idea, storyboard, edit, colour, sound, music, versions, revisions"],
          ],
        },
      },
      {
        h2: "What a shoot costs is made of",
        body: [
          "On a shoot the price is largely a count of days and people. How many shoot days, how large a crew, which equipment and how many locations: the answers give the skeleton of the budget.",
        ],
        list: [
          "Shoot days: day and night footage, or different weather or seasons, add days.",
          "Crew: director, cinematographer, lighting, an aerial operator, and actors and an art department where needed.",
          "Location preparation: dressing the show flat, cleaning, a safe filming area on site.",
          "Aerials: settle in the quote who obtains any flight permissions, and confirm the rules with the relevant civil aviation authority.",
          "Post-production: edit, colour, sound, music licence, graphics and versions.",
        ],
      },
      {
        h2: "What render and AI production costs is made of",
        body: [
          "This route has no set and no crew. Image preparation and shot generation take their place. What affects cost most is the state of the renders from the architect: how many there are, their resolution, and whether they agree with each other.",
          "Every shot starts from a render. If you have three exterior renders and the film needs twelve shots, the gap is closed either by commissioning more renders or by producing the missing angles, and both are work. Each shot is also generated several times, and the take that leaves the architecture intact is chosen. A separate guide covers making a film from renders in detail.",
        ],
        list: [
          "Number and range of renders: exterior, landscape, amenities, interiors, day and night.",
          "Render quality: resolution, and light and materials that match from one render to the next.",
          "Shot count and the difficulty of the camera moves.",
          "People, vehicles and lifestyle scenes, which need more takes than empty spaces.",
          "Location storytelling: maps, transport and surroundings are separate motion graphics work.",
        ],
        links: [{ label: "Making a promo film from architectural renders", href: "/en/guides/promo-film-from-architectural-renders" }],
      },
      {
        h2: "Factors shared by both routes",
        body: [
          "Whichever route you take, some lines stay the same, and they tend to be the ones discussed least. A separate guide goes through each of them.",
        ],
        list: [
          "Length and pace: a faster cut means more shots in the same time.",
          "Versions: vertical, horizontal, short social cuts, a silent loop for the sales office.",
          "Language: subtitles or a separate voice-over if you sell to buyers abroad.",
          "Music and voice: library licence or custom score, and whether the licence covers paid ads.",
          "Revision rounds and the stage at which they happen.",
          "Usage rights: media, term, territory.",
          "Timing: a fixed and near launch date compresses the work.",
        ],
        links: [{ label: "What determines the price of an AI commercial?", href: "/en/guides/ai-commercial-cost-factors" }],
      },
      {
        h2: "Write the scope, step by step",
        body: ["A short scoping exercise before you ask for quotes gets you both a more accurate price and a better film."],
        steps: [
          "Write where the film will be shown: launch event, sales office screen, Instagram, paid ads, the project website. Each channel is a version.",
          "Count and list what you have: how many exterior, interior and amenity renders, at what resolution? If there is a shoot, which areas are ready to film?",
          "Pick the three or four things the film will tell: location, architecture, unit types, amenities. Each is a few shots.",
          "Estimate the shot count: divide the length by the average shot length.",
          "Decide on people, voice-over and music.",
          "Write the list of versions and languages.",
          "Add the launch date and who signs off.",
        ],
      },
      {
        h2: "See the effort with the calculator",
        body: [
          "You can enter those numbers into the free AI video production calculator on this site. It does not state a price and has no rate card built in. What it does: from length, shot count and takes per usable shot it works out how many generations are needed, shows how much generated footage never reaches the film, and spreads the work across concept, storyboard, source preparation, generation, edit, sound, music, colour, revisions and versions as relative weights. Those weights are the tool's stated assumptions, not measured data and not money.",
          "That breakdown is useful in two ways. You can see how a change in scope (two more shots, one more language, one more revision round) moves the workload before you ask anyone for a quote. And you can spot which line is missing from a quote you have received.",
        ],
        links: [{ label: "AI video production calculator", href: "/en/tools/ai-video-production-cost-calculator" }],
      },
      {
        h2: "Common mistakes",
        body: ["What most often throws a real estate film budget off:"],
        list: [
          "Deciding the length before counting the renders. Three renders do not make a long film, and if they do, it repeats itself.",
          "Leaving the request for high-resolution files from the architect until the last moment.",
          "Carrying on with old renders after the design has been revised.",
          "Asking for the sales office loop and the social cuts after the film is finished.",
          "Not asking a legal adviser whether what the film shows matches what is being sold.",
        ],
        links: [
          { label: "Films: brand films I have produced for residential projects and brands", href: "/en/films" },
          { label: "AI advertising for construction and residential projects", href: "/en/guides/ai-advertising-for-construction-projects" },
        ],
      },
    ],
  },
  {
    key: "construction-ai-ads",
    slug: "ai-advertising-for-construction-projects",
    title: "AI Advertising for Construction & Residential Projects",
    description:
      "What can be produced from renders before a building exists, where it fits in a launch, and the honesty limits and advertising rules a property film must meet.",
    h1: "AI advertising for construction projects: what can be made before the building exists?",
    lead: "For construction and residential projects, AI production turns renders into a promo film, short social videos, sales office loops and moving visuals for the website while the building does not yet exist. Its limit comes from the same place: the film must not show what will not be built. Advertising rules for property apply to AI imagery as they do to any other, so check them with the project's legal adviser in each market; this guide quotes the Turkish rules as a worked example.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio", "the-lock", "ala-cekmekoy"],
    category: "client",
    status: "published",
    topics: ["real-estate", "ai-video", "architecture", "marketing"],
    tools: ["video-cost", "video-prompt", "aspect-ratio"],
    prompts: ["real-estate", "architecture", "ai-video"],
    keywords: [
      "AI advertising for construction projects", "AI real estate advertising", "off-plan property marketing video", "property development commercial",
      "pre-sales property film", "render to commercial",
    ],
    sources: [
      { label: "Türkiye: Law No. 6502 on Consumer Protection, articles 40 and 61 (mevzuat.gov.tr, in Turkish)", url: LAW_URL },
      { label: "Türkiye: Regulation on Commercial Advertising and Unfair Commercial Practices, articles 7, 9, 18 and 27 (mevzuat.gov.tr, in Turkish)", url: REG_URL },
    ],
    faq: [
      { q: "Is a line saying “images are illustrative” enough?", a: "Do not treat it as protection on its own. If the film shows something the project does not include, a caption does not correct it; the Turkish regulation, for one, says captions and footnotes must not be inconsistent with the main promise. Which wording is needed, and where, is for the project's legal adviser to decide." },
      { q: "Do I have to disclose that AI was used?", a: "It depends on the country. In Türkiye the advertising regulation requires a clear statement where AI is used in a way that significantly affects consumers' economic behaviour, or where digital characters indistinguishable from humans appear. Ask your legal adviser whether your film falls under the rule in your market." },
      { q: "What happens to the film if the design changes?", a: "It has to be updated. If the facade, the number of floors or the amenities change, shots made from the old renders no longer show the project. Archiving production shot by shot means only the affected shots need to be remade." },
      { q: "Can the film show a price or payment terms?", a: "It can, but that usually brings extra obligations. In Türkiye, for example, a housing advert that states a price must also show the gross and net area of the unit. Have campaign copy approved by a legal adviser before release." },
    ],
    sections: [
      {
        h2: "What can be produced before the building exists?",
        body: [
          "The marketing of a residential project usually starts before there is a real building to show. What exists is the architect's renders, the site plan, the floor plans and the brand identity. AI production sets that still material in motion: a render becomes the first frame of a shot, and the camera moves on from it.",
          "The vertical brand films I have produced for residential projects were made this way, from renders, photographs and logos instead of a camera and a set. The films for Piyes Levent, Elega Güneşli, ALA Çekmeköy Nefes and Regnum Riva are on the films page.",
        ],
        links: [{ label: "Films", href: "/en/films" }],
      },
      {
        h2: "Formats: a set, not a single film",
        body: ["The same renders and the same visual language yield more than one output. Deciding at the start which ones you need lets them all be planned in one production."],
        table: {
          caption: "Advertising outputs that can be made from renders",
          rows: [
            ["Output", "Where it is used", "What to watch"],
            ["Main promo film", "Launch, project website, YouTube", "Tells the whole project; horizontal or vertical"],
            ["Short vertical videos", "Instagram, TikTok, paid social", "One idea each, the building visible in the first second"],
            ["Silent loop", "Sales office screen, exhibition stand, digital outdoor", "Must read without sound and loop cleanly"],
            ["Moving visuals for the site", "The website's opening and section transitions", "Compressed to load fast"],
            ["Still campaign visuals", "Press ads, billboards, digital banners", "Same light and palette as the film"],
          ],
        },
      },
      {
        h2: "Where it fits in a launch",
        body: [
          "A film does not sell on its own. It is one link in the sales process. Its job is to create interest and carry the viewer to where they leave their details: the project website and the sales office.",
        ],
        list: [
          "Teaser: short videos that show the project's name and atmosphere. No detail, a pointer to the enquiry form.",
          "Launch: the main film. Location, architecture, living spaces and brand in one piece.",
          "Sales period: short videos on unit types, amenities and location, one subject each, and a loop in the sales office.",
          "As construction advances: real site footage joins the shots made from renders. From this point real footage is worth more than a render for trust.",
        ],
        links: [
          { label: "Guide: a real estate launch website", href: "/en/guides/real-estate-launch-website" },
          { label: "The Lock Adres Barbarossa case study", href: "/en/work/the-lock" },
          { label: "A'lâ Çekmeköy Nefes case study", href: "/en/work/ala-cekmekoy" },
        ],
      },
      {
        h2: "The honesty limit: do not show what will not be built",
        body: [
          "The largest risk in AI production is not technical. It is content: a model can add things that are not in the render. A larger garden, a pool that does not exist, a sea view the site does not have, neighbouring buildings that vanish. It looks good, and it reaches the buyer as a promise.",
          "So every shot has to be compared with the approved design before delivery. The checklist is short:",
        ],
        list: [
          "Do the number of floors, the facade layout, the balconies and the materials match the render?",
          "Are the landscape, pool, parking and amenities exactly those on the approved site plan?",
          "Do the view and surroundings reflect reality? Have neighbouring buildings been removed or green space enlarged?",
          "Are the furniture and fittings shown indoors part of what is delivered, or set dressing? Is the difference clear?",
          "Do the on-screen text, the voice-over and the picture agree with each other?",
        ],
      },
      {
        h2: "Advertising rules: Türkiye as an example",
        body: [
          "Rules differ from country to country, and I am not stating any rule here that I have not read at its official source. The points below are from the Turkish legislation as published on mevzuat.gov.tr and read on 18 December 2026. They are not legal advice. For any market, including Türkiye, confirm what applies with the project's legal adviser.",
        ],
        list: [
          "Law No. 6502 on Consumer Protection, article 61: commercial advertising must be accurate and honest, and advertising that deceives the consumer is prohibited. Advertisers carry the burden of proving their claims. Advertisers, advertising agencies and media owners are all bound by the article.",
          "Regulation on Commercial Advertising and Unfair Commercial Practices, article 7: adverts may not contain statements or images that could mislead the consumer, directly or indirectly, about the characteristics of the goods. The regulation's definition of goods includes residential property.",
          "The same regulation, article 18: spoken statements, visuals, footnotes and captions in an advert must not contradict each other. Where AI is used in a way that significantly affects consumers' economic behaviour, or digital characters indistinguishable from humans appear, this must be stated clearly.",
          "The same regulation, article 27: a housing advert that states a price must also show the gross and net area of the unit.",
          "Law No. 6502, article 40: an off-plan (prepaid) housing sale contract cannot be made with consumers before the building permit is obtained. Plan the advertising calendar together with the permit and sales calendar.",
        ],
      },
      {
        h2: "What to hand over before production starts",
        body: ["The film is as accurate as the material you give. Send the producer:"],
        list: [
          "Approved, current renders at the highest resolution available.",
          "The site plan and floor plans, which are what the film is checked against.",
          "The delivery scope: which amenities and which fittings will really be built.",
          "Logo, colours, typeface and brand guidelines if there are any.",
          "The written claims the film will carry, with legal approval.",
          "What must not be shown: anything not yet final.",
        ],
        links: [
          { label: "Making a promo film from architectural renders", href: "/en/guides/promo-film-from-architectural-renders" },
          { label: "How is the cost of a real estate promo film calculated?", href: "/en/guides/real-estate-promo-film-cost" },
        ],
      },
      {
        h2: "Common mistakes",
        body: ["Mistakes that recur in AI advertising for construction projects:"],
        list: [
          "Giving the model freedom to make the picture prettier and not comparing the result with the design.",
          "Selling a life the project does not include: shops, a shoreline or a forest that are not there.",
          "Leaving the old film online after the design has been revised.",
          "Showing only renders after construction has started and never sharing real progress.",
          "Leaving legal approval until the film is finished. Approval at the storyboard stage avoids remaking shots.",
        ],
      },
    ],
  },
  {
    key: "istanbul-ai-video",
    slug: "ai-video-production-istanbul",
    title: "AI Video Production in Istanbul: How It Works",
    description:
      "How an AI video production engagement works with an Istanbul-based producer: the stages, who it suits, remote and in-person work, what to prepare, how to judge.",
    h1: "AI video production in Istanbul: how an engagement works",
    lead: "AI video production is a collaboration without a shoot: you bring the images, the brand and the goal, and the producer builds the idea, the storyboard, the shots, the edit and the sound. With no set, most of the work runs remotely; meeting in person helps most at the start and at storyboard approval. I work from Istanbul, and this guide explains how an engagement runs, what to prepare and how to judge a producer's past films.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["ai-video", "marketing", "cinematic", "real-estate"],
    tools: ["video-cost", "video-prompt", "aspect-ratio"],
    prompts: ["ai-video", "cinematic", "real-estate"],
    keywords: [
      "AI video production Istanbul", "AI video production company", "AI commercial Istanbul", "AI video producer Turkey",
      "hire AI video producer", "AI brand film production",
    ],
    faq: [
      { q: "Can we work together if I am not in Istanbul?", a: "Yes. With no shoot, no stage of the work requires being in the same city. Images move through a shared folder, and approvals through video calls and written notes." },
      { q: "Does AI video production need a shoot at all?", a: "No, though the two are sometimes combined. Where exact accuracy of a product or place is critical, real photographs or a short shoot become the source material and the film is still produced from them." },
      { q: "I only have a logo and a few photographs. Is that enough?", a: "It can be enough to start. Producing or photographing what is missing enlarges the scope; how much becomes clear when the material is reviewed in the first conversation." },
      { q: "Should a producer tell me which AI tools they use?", a: "You can ask, but the result matters more than the list. Tools change often. Whether the architecture, the product and the logo stay accurate in the film is a test that does not change." },
    ],
    sections: [
      {
        h2: "What the service actually is",
        body: [
          "AI video production is a way of making a film in which the images are generated from existing visuals and written descriptions instead of being filmed. The source material is a project's renders, product photographs, the logo and brand guidelines. The rest is the same as any production: there is an idea, a storyboard, an edit and sound design.",
          "What changes is logistics. There is no location to hire, no crew to assemble, no weather to wait for. In their place is a selection process in which each shot is generated several times and the most accurate take is kept. A separate guide walks through production itself; this one is about how the collaboration runs.",
        ],
        links: [{ label: "How is an AI commercial made? The process", href: "/en/guides/how-ai-commercials-are-made" }],
      },
      {
        h2: "How an engagement runs, start to finish",
        body: ["Stage names vary from producer to producer, but the order is much the same. In my own practice every piece starts with an idea and a storyboard; tools come after."],
        steps: [
          "Introduction and brief: the film's purpose, where it will be shown, the images you have and the date.",
          "Scope and quote: length, shot count, versions, revision rounds and usage rights are put in writing.",
          "Idea and storyboard: the film is described scene by scene. This is the approval that matters most, because a change here is the cheapest change.",
          "Visual language: palette, light and tone are tied to the brand's rules.",
          "Production: shots are generated one by one and selected.",
          "Edit, sound and motion: the shots become a film, and music, sound, type and logo are added.",
          "Revisions and delivery: the agreed rounds are carried out and the film is delivered in the agreed ratios and lengths. I review every frame for brand fit and technical quality before delivery.",
        ],
      },
      {
        h2: "Who it suits, and who it does not",
        body: ["AI production is not the right route for every film. Check this table before you decide:"],
        table: {
          caption: "When AI production is the right choice",
          rows: [
            ["Situation", "Fit"],
            ["A residential project still rising, or a product at prototype", "Good: nothing to film, but renders and design files exist"],
            ["One idea needed in vertical, horizontal and short cuts", "Good: versions are planned together in one visual language"],
            ["A strict brand palette that stock imagery does not match", "Good: production is tied to the brand's rules"],
            ["Customer testimonials, interviews, event coverage", "Not suitable: these are shoots"],
            ["Every detail of the product must be exact", "Together with real product images or a shoot"],
            ["The face or voice of a well-known person", "Only with that person's written consent and legal approval"],
          ],
        },
      },
      {
        h2: "Remote or in person?",
        body: [
          "With no set, being in the same city is a convenience, not a requirement. With a brand in Istanbul I can sit at the same table; with a brand in another city or country the same process runs over video calls. Roughly, the stages divide like this:",
        ],
        list: [
          "Best in person: the first meeting, a visit to the sales office or the scale model, the storyboard presentation. Seeing the site and hearing how the sales team talks improves the brief.",
          "Fine remotely: sharing images, production, interim screenings, revision notes, delivery.",
          "Always in writing: approvals and revision notes. If every decision made on a call is confirmed in a short written note, there is nothing to dispute later.",
          "One decision-maker: notes that arrive from one person, gathered together, do more than anything else to keep the work moving.",
        ],
      },
      {
        h2: "What to prepare before the first conversation",
        body: ["Come to the first conversation with these and the scope becomes clear much sooner:"],
        list: [
          "The film's purpose in one sentence, and where it will be shown.",
          "The images you have: renders, photographs, earlier films. In one folder, at the highest resolution.",
          "The logo as a vector file, colours, typeface and brand guidelines if you have them.",
          "Two or three films you like, and what you like about them: the pace, the light, the storytelling.",
          "What must not be shown or said.",
          "The release date and the person who signs off.",
        ],
        links: [
          { label: "What determines the price of an AI commercial?", href: "/en/guides/ai-commercial-cost-factors" },
          { label: "AI video production calculator (scope and effort)", href: "/en/tools/ai-video-production-cost-calculator" },
        ],
      },
      {
        h2: "How to judge a producer's past films",
        body: [
          "The best three seconds of a showreel tell you little. When you assess a producer, watch whole films, with sound, from start to finish. Look for:",
        ],
        list: [
          "Accuracy: does the building, product or logo keep its shape through the shot? Is on-screen text legible and correct?",
          "Consistency: do the shots belong to one film, or does each come from a different world? Do light and colour hold?",
          "Motion: does the camera move with a purpose? Do objects melt, flicker or change shape?",
          "Edit and sound: does the film move with its music, or are the shots simply placed one after another?",
          "Your sector: have they made something similar? A residential project and a cosmetics product call for different skills.",
          "Range: is there one good film, or a quality repeated across different brands?",
        ],
      },
      {
        h2: "If you want to look at my films",
        body: [
          "The AI-assisted brand films I have produced for residential projects and brands are on this site's films page, each with its own watch page. All are vertical and have sound, and they run from 14 to 61 seconds. Apply the criteria above to them first: Piyes Levent, Elega Güneşli, eN Bostancı and Regnum Riva are a place to start.",
          "I produce AI-driven video, motion design and cinematic commercial work under my studio practice, Oneavex AI Studio.",
        ],
        links: [
          { label: "Films", href: "/en/films" },
          { label: "Oneavex AI Studio", href: "/en/work/oneavex-ai-studio" },
          { label: "AI commercial production service", href: "/en/services/ai-artist" },
        ],
      },
    ],
  },
  {
    key: "render-to-film",
    slug: "promo-film-from-architectural-renders",
    title: "How to Make a Promo Film from Architectural Renders",
    description:
      "Making a promo film from architectural renders: which renders at what quality, image-to-video, keeping the architecture unchanged, shot planning and the limits.",
    h1: "How to make a promo film from architectural renders",
    lead: "A promo film is made from architectural renders by using each render as the first frame of a shot, setting it in motion with image-to-video generation, and joining the shots in the edit. The hard part is not motion but fidelity: the building has to remain the building in the render for the whole shot. That takes enough renders at sufficient resolution, restrained camera moves, and a check of every shot against the design.",
    published: DATE,
    updated: DATE,
    service: "ai-art",
    work: ["oneavex-ai-studio"],
    category: "client",
    status: "published",
    topics: ["architecture", "ai-video", "real-estate", "camera", "cinematic"],
    tools: ["camera-moves", "video-prompt", "image-prompt", "aspect-ratio", "video-cost"],
    prompts: ["architecture", "real-estate", "camera-moves", "drone"],
    keywords: [
      "promo film from architectural renders", "render to video", "architectural render animation AI", "image to video architecture",
      "architectural visualization video", "property film from renders",
    ],
    sources: [
      { label: "Generate videos from an image: using an existing image as the first frame (Google Cloud documentation)", url: I2V_URL },
      { label: "Türkiye: Regulation on Commercial Advertising and Unfair Commercial Practices, article 7 (mevzuat.gov.tr, in Turkish)", url: REG_URL },
    ],
    faq: [
      { q: "How many renders are needed?", a: "There is no fixed number; the measure is the film's shot count. Every shot starts from a render. One render can give two shots with two different moves, but more than that makes the film repeat. Write the shot list first, then ask the architect for the missing angles." },
      { q: "Is this the same as a traditional architectural animation?", a: "No. In a traditional animation the camera travels inside a 3D model and every frame is computed from it. In image-to-video there is only one flat frame, and the model predicts the rest of the motion. Short, simple moves are therefore reliable and long walkthroughs are risky." },
      { q: "Can a film be made from a SketchUp screenshot or a draft render?", a: "Not directly. The more finished the source frame, the more accurate the shot. Draft images first have to be turned into a photoreal frame, which is separate work, and the result needs the architect's approval." },
      { q: "Can a vertical film be made from horizontal renders?", a: "Yes, but the framing narrows and part of the building falls outside it. The cleanest route is to ask for renders framed vertically. Failing that, the image is extended to vertical and the added areas are checked against the design." },
    ],
    sections: [
      {
        h2: "Which renders are needed?",
        body: [
          "A film can tell only what the renders can tell. If all you have is three views of the front facade, the film will be the front facade. When you brief the architect for renders, think of the film: the viewer approaches from outside, enters the garden, sees the amenities, goes up to the apartment and looks out of the window.",
        ],
        table: {
          caption: "A render list for a residential film",
          rows: [
            ["Render type", "What it does in the film", "Watch for"],
            ["Overall view (aerial or distant)", "Opening shot, the scale of the project", "Surroundings must reflect reality"],
            ["Exterior at eye level", "The building's character, the entrance", "At least two different angles"],
            ["Landscape and amenities", "A sense of life", "Must match the approved site plan"],
            ["Interiors: living room, kitchen, bedroom", "Inside the apartment", "State which unit type is shown"],
            ["View from a balcony or window", "Outlook and light", "The view must be from the real location"],
            ["Night or sunset", "Closing shot, atmosphere", "Same materials and colours as the day renders"],
          ],
        },
      },
      {
        h2: "What quality do the renders need to be?",
        body: [
          "Image-to-video moves whatever is in the source frame and fills in detail the source does not have. A blurred facade can sharpen, once it moves, into the wrong windows. So quality comes before quantity.",
        ],
        list: [
          "Resolution: ask for the highest output the architect can supply. Small images lifted from a presentation, or screenshots, are not enough.",
          "Compression: the original output, not a file that has been saved repeatedly or sent through a messaging app.",
          "A clean frame: a version without text, logo, watermark or scale bar. Type is added to the film afterwards.",
          "Consistency: the same facade material, the same colour and similar light in every render. Renders made at different times may show different versions of the design.",
          "Currency: the renders must show the final approved design.",
          "Framing: an image with space around the building leaves room for a camera move. A tight crop allows only very small moves.",
        ],
      },
      {
        h2: "How image-to-video works",
        body: [
          "In image-to-video generation the model is given an image and usually a short text. It uses the image as the first frame of the video and generates what follows. Google's own documentation describes it in those terms: an existing image becomes the first frame, and the input can be an image alone or an image with descriptive text.",
          "Two things follow. First, the opening frame is your render and is correct; drift begins as the camera moves and surfaces the render never showed come into view. Second, one generation yields a short clip, so the film is built from short shots. Which model gives which length and resolution changes often; read the documentation of the model being used for its current limits.",
        ],
      },
      {
        h2: "Moving the camera without changing the architecture",
        body: [
          "Models aim for a plausible picture, not for loyalty to your design. Left alone, a shot can add windows, change the number of floors, distort balcony railings or grow the trees. These are the ways to keep it faithful:",
        ],
        list: [
          "Keep the move small: a slow push in, a slight lateral slide, a gentle rise. Orbiting the building makes the model guess facades the render does not contain.",
          "Do not describe the architecture again in the prompt. Writing “modern glass building” invites the model to draw its own. Describe the move, the light and what is alive in the scene, and say plainly that the building does not change.",
          "Take the life from the surroundings, not the building: leaves moving, water, clouds, a curtain stirring.",
          "Cut the shot short: use the clean part in the edit and drop the part where drift begins.",
          "Check every shot side by side with the render, counting floors, windows and balconies and comparing materials. A shot that fails is better regenerated from a clean description than corrected pass after pass.",
        ],
        code: { lang: "text", text: RENDER_PROMPT },
        links: [
          { label: "Cinematic camera movement generator", href: "/en/tools/cinematic-camera-movement-generator" },
          { label: "AI video prompt generator", href: "/en/tools/ai-video-prompt-generator" },
        ],
      },
      {
        h2: "Building the shot list",
        body: ["The film should be finished on paper before anything is generated. In order:"],
        steps: [
          "Write the sequence the film will follow: approach from a distance, entrance, garden and amenities, inside the apartment, the view, closing shot and logo.",
          "Match a render to each step. A step with no render either leaves the film or that render is commissioned.",
          "Give each shot one camera move. Keep direction and speed close from one shot to the next so the edit flows.",
          "Plan the light: a sequence that travels from day to sunset to night is more convincing than a mixed one.",
          "Mark the shots that will carry text and the logo, and leave empty space in those frames.",
          "Fix the target ratio at the start. If vertical and horizontal are both wanted, each shot is framed for both.",
          "Choose the music early: shot lengths are cut to its rhythm.",
        ],
        links: [{ label: "Aspect ratio and resolution calculator", href: "/en/tools/aspect-ratio-resolution-calculator" }],
      },
      {
        h2: "What cannot be done from renders alone",
        body: [
          "Knowing the limits of a render-based film in advance prevents both disappointment and misleading imagery.",
        ],
        list: [
          "A space with no render: an amenity or unit type without an image cannot be shown accurately. The model will produce something, but it will not be your project.",
          "A long continuous walkthrough: a camera that travels from the entrance to the apartment in one take is work for a 3D model and traditional animation.",
          "Exact dimensions and plans: room sizes, floor plans and unit comparisons are told with graphics, not generated footage.",
          "The real location: surrounding streets, transport and the real view need map graphics or real footage.",
          "Real progress: how far the site has come can only be shown with real footage.",
          "Real people: the sales team, the architect speaking, buyers' views are filmed.",
        ],
      },
      {
        h2: "Checking and delivery",
        body: [
          "Before delivery the film is compared with the approved design once more, and ideally the architect watches it too. A pool that is in the film but not in the design is not only an aesthetic problem: in Türkiye, for example, the advertising regulation prohibits images that could mislead consumers about the characteristics of the goods, so confirm the rules of your own market with the project's legal adviser.",
          "What the delivery package contains should be written down at the start: the main film, versions in the agreed ratios, short cuts for social, a silent loop for the sales office, a compressed file for the website. Ask for the shot list and source renders to be archived, so that if the design is revised only the affected shots need to be remade.",
          "The films I have produced for residential projects were made from renders, photographs and logos: the films for Piyes Levent, Elega Güneşli, ALA Çekmeköy Nefes and Regnum Riva are on the films page.",
        ],
        links: [
          { label: "Films", href: "/en/films" },
          { label: "AI advertising for construction and residential projects", href: "/en/guides/ai-advertising-for-construction-projects" },
          { label: "How is the cost of a real estate promo film calculated?", href: "/en/guides/real-estate-promo-film-cost" },
        ],
      },
    ],
  },
];

export const clientGuidesA: { tr: Guide[]; en: Guide[] } = { tr, en };

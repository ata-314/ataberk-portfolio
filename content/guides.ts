import type { Locale } from "@/lib/i18n";
import { hiringGuides } from "@/content/guides-hiring";
import { realEstateGuides } from "@/content/guides-real-estate";
import { trafficGuidesA } from "@/content/guides-traffic-a";
import { trafficGuidesB } from "@/content/guides-traffic-b";
import { clientGuidesA } from "@/content/guides-client-a";
import { clientGuidesB } from "@/content/guides-client-b";
import { expertGuidesA } from "@/content/guides-expert-a";
import { expertGuidesB } from "@/content/guides-expert-b";
import type { PromptCategory, Topic } from "@/content/hub/types";

// Guides (/tr/rehber, /en/guides): long answers to the questions clients search
// before they hire, each tied to a service and to real work. Same rule as the
// rest of the site: no invented statistics, prices or outcomes; examples are
// the projects in content/work.ts. `key` pairs the TR and EN articles.

// `table`: a small comparison, first row the header. `links`: in-text pointers
// to the service, case or guide a section talks about (label says where).
export type GuideSection = {
  h2: string;
  body: string[];
  list?: string[];
  table?: { caption: string; rows: string[][] };
  links?: { label: string; href: string }[];
  steps?: string[]; // a numbered procedure
  code?: { lang: string; text: string }; // a block the reader copies (prompt, command, config)
  video?: { id: string; title: string }; // a YouTube video from the owner's channel
};

export type Guide = {
  key: string;
  slug: string;
  title: string; // <title>, carries the searched question
  description: string;
  h1: string;
  lead: string;
  published: string; // ISO date
  updated: string;
  sections: GuideSection[];
  service: string; // service key this guide leads to
  work: string[]; // work slugs cited
  keywords: string[]; // the searches this guide answers (meta keywords, Article schema, topic chips)
  faq: { q: string; a: string }[]; // short answers, also as FAQPage data
  sources?: { label: string; url: string }[]; // primary sources for technical or legal claims
  topics?: Topic[]; // joins the article to tools, prompts and cases (lib/hub/graph.ts); falls back to its service's topics
  tools?: string[]; // keys of free tools (content/hub/tools) the article leads to
  prompts?: PromptCategory[]; // prompt library categories worth reading next
  category?: "traffic" | "client" | "expert"; // editorial line: how-to, buying decision, craft
  // "draft": written but not verified against sources or real work yet. Drafts
  // are never built, listed, linked or put in the sitemap.
  status?: "published" | "draft";
};

type Guides = {
  base: string;
  hub: { title: string; description: string; h1: string; lead: string };
  labels: { all: string; read: string; updated: string; published: string; related: string; service: string; cta: string; toc: string; minutes: string; topics: string; faq: string; more: string; author: string; authorBio: string; sources: string };
  items: Guide[];
};

const tr: Guides = {
  base: "rehber",
  hub: {
    title: "Medya | Web Tasarımı, Gayrimenkul Lansmanı ve Yapay Zekâ",
    description: "Konut projesi lansman sitesinden özel AI agent'lara: proje başlatmadan önce sorulan sorulara, gerçek işlerden örneklerle cevaplar.",
    h1: "Medya",
    lead: "Bir web sitesi kaça mal olur? Bir tanıtım filmi için hangi görseller gerekir? Projeni planlarken aklına gelen soruları, yaptığım işlerden örneklerle yanıtlıyorum.",
  },
  labels: {
    all: "Tüm yazılar", read: "Oku", updated: "Güncellendi", published: "Yayınlandı", sources: "Kaynaklar", related: "Yazıda geçen işler", service: "İlgili hizmet",
    cta: "Kendi projen için konuşalım: aklındakini kısaca yaz.", toc: "Bu yazıda", minutes: "dk okuma", topics: "Konular",
    faq: "Kısa cevaplar", more: "Diğer yazılar", author: "Yazar",
    authorBio: "İstanbul'da tasarım, motion, yapay zekâ ve web geliştirmeyi tek üretim sürecinde birleştiren creative technologist.",
  },
  items: [
    {
      key: "real-estate-launch",
      slug: "konut-projesi-lansman-sitesi",
      title: "Konut Projesi Lansman Sitesi Nasıl Olmalı?",
      description:
        "Konut projesi lansman sitesinde neler olmalı: ilk ekran, proje rakamları, plan tipleri, konum, bilgi formu, telefon hızı ve yabancı alıcı. Kontrol listesiyle.",
      h1: "Konut projesi lansman sitesi nasıl olmalı?",
      lead: "Alıcı bir projeyi şantiyeden önce sitesinde görür. Lansman sitesinin işi projeyi güzel göstermekten fazlası: doğru kişiyi bilgi formuna, oradan satış ofisine götürmek. Aşağıda böyle bir sitenin parçaları ve yayından önce bakılacaklar var.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "real-estate",
      work: ["ala-cekmekoy", "the-lock", "fidan-property"],
      sources: [{ label: "6698 sayılı Kişisel Verilerin Korunması Kanunu (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf" }, { label: "Core Web Vitals: sayfa deneyimi ölçütleri (web.dev, Google)", url: "https://web.dev/articles/vitals" }],
      keywords: ["konut projesi web sitesi", "proje lansman sitesi", "gayrimenkul web sitesi", "inşaat firması web sitesi", "emlak projesi tanıtım sitesi", "konut projesi landing page"],
      faq: [
        { q: "Konut projesi sitesi tek sayfa mı olmalı?", a: "Tek bir projenin lansman sitesi için çoğu zaman evet: proje yukarıdan aşağı bir hikâye gibi anlatılır ve bilgi formu her an yakında olur. Birden fazla projesi olan geliştirici firmalar için çok sayfalı kurumsal site daha uygundur." },
        { q: "Lansman sitesine ne zaman başlanmalı?", a: "Render, plan ve temel proje bilgileri hazır olduğunda. Site inşaat başlamadan yayına alınabilir ve proje ilerledikçe güncellenir." },
        { q: "Formda hangi bilgiler istenmeli?", a: "Ad, telefon, e-posta ve ilgilenilen daire tipi çoğu zaman yeterli. Form kısaldıkça doldurulma ihtimali artar; KVKK onayı eklenmeli." },
      ],
      sections: [
        {
          h2: "Lansman sitesinin tek bir işi var",
          body: [
            "Kurumsal bir sitenin birçok görevi olabilir; bir proje lansman sitesinin görevi tek: ilgilenen alıcıdan bilgi talebi almak. Her bölüm bu soruya göre değerlendirilmeli: bu ekran alıcıyı forma yaklaştırıyor mu, uzaklaştırıyor mu?",
            "Bu yüzden lansman sitesi çoğu zaman tek, uzun bir sayfadır. Ziyaretçi menüler arasında kaybolmaz; proje bir hikâye gibi yukarıdan aşağı anlatılır ve form her an bir dokunuş uzaklıktadır.",
          ],
          table: {
            caption: "Tek sayfalık lansman sitesi mi, çok sayfalı kurumsal site mi?",
            rows: [
              ["", "Tek sayfalık lansman sitesi", "Çok sayfalı kurumsal site"],
              ["Ne için", "Tek bir projenin satışı", "Birden fazla projesi olan firma"],
              ["Ana hedef", "Bilgi formu", "Güven ve projeler arasında gezinme"],
              ["Yapı", "Yukarıdan aşağı tek bir hikâye", "Proje, kurumsal ve iletişim sayfaları"],
            ],
          },
        },
        {
          h2: "İlk ekran: projenin fikri ve görüntüsü",
          body: [
            "İlk saniyede üç şey anlaşılmalı: proje ne, nerede ve neden farklı. Bunu en hızlı anlatan şey güçlü bir görüntü ya da kısa bir film ile tek cümlelik bir fikirdir.",
            "A'lâ Çekmeköy Nefes'te proje videosu kaydırdıkça ilerliyor; ziyaretçi ormanın yanındaki projeyi bir film izler gibi dolaşıyor. The Lock Adres Barbarossa'da ise gün batımında bir açılış ve ölçülü tipografi, projenin “zamanın içinde zamansız mimari” fikrini taşıyor.",
          ],
          links: [{ label: "A'lâ Çekmeköy Nefes vaka çalışması", href: "/tr/work/ala-cekmekoy" }, { label: "The Lock Adres Barbarossa vaka çalışması", href: "/tr/work/the-lock" }],
        },
        {
          h2: "Rakamlar net ve ilk bakışta",
          body: [
            "Alıcının aradığı bilgiler bellidir: arazi büyüklüğü, blok ve konut sayısı, plan tipleri, sosyal alanlar, teslim tarihi. Bunlar bir PDF'in içine gömülmemeli, sayfada okunur olmalı.",
            "A'lâ Çekmeköy Nefes'te 14.300 m² arazi, 9 blok ve 72 konut cam paneller üzerinde, kaydırırken görünüyor. The Lock'ta 4 blok, 286 konut ve 100 ticari alan ilk anlatımın parçası.",
          ],
        },
        {
          h2: "Plan tipleri ve daire bilgisi",
          body: [
            "Her plan tipi için oda sayısı, brüt ve net metrekare ve kat planı görseli ayrı ayrı gösterilmeli. Alıcı kendine uygun daireyi bulduğunda, formda o tipi seçebilmeli; satış ekibi de kimin neyle ilgilendiğini baştan bilir.",
          ],
        },
        {
          h2: "Konum ve çevre",
          body: [
            "Harita, ulaşım bağlantıları ve yakındaki okul, hastane, alışveriş gibi noktalar alıcının en çok sorduğu sorulardır. Süre ve mesafe verilecekse doğrulanmış bilgiler kullanılmalı; abartılı vaat, ilk görüşmede güveni bozar.",
          ],
        },
        {
          h2: "Bilgi formu her an görünür olmalı",
          body: [
            "Form, sayfanın en altında saklanmamalı. Telefonda sabit bir buton, masaüstünde görünür bir alan ve her bölümün sonunda bir çağrı olmalı.",
            "Form kısa tutulmalı: ad, telefon, e-posta ve ilgilenilen daire tipi çoğu zaman yeterlidir. KVKK aydınlatma metni ve açık rıza onayı forma eklenmeli. Talebin satış ekibine anında ulaşması ve hangi kaynaktan (reklam, sosyal medya, arama) geldiğinin görülmesi, pazarlama bütçesinin nereye gideceğine karar vermeyi kolaylaştırır.",
          ],
          links: [{ label: "Gayrimenkul web sitesi hizmeti", href: "/tr/hizmetler/gayrimenkul-web-sitesi" }],
        },
        {
          h2: "Telefonda hızlı ve akıcı",
          body: [
            "Reklamlardan ve sosyal medyadan gelen ziyaretçilerin büyük kısmı siteyi telefondan açar. Video ve hareket, telefonda da akıcı çalışacak şekilde hazırlanmalı; ağır sahneler zayıf cihazlarda hafiflemeli. Güzel ama geç açılan bir site, reklam bütçesinin bir kısmını boşa harcar.",
          ],
        },
        {
          h2: "Film ve hareket hikâyeye hizmet etmeli",
          body: [
            "Kaydırmayla oynayan video, 3B ve hareket bir projeyi gerçekten hissettirebilir; ama her efektin bir görevi olmalı. Bir hareket projeyi anlatmıyorsa, sadece yükleme süresi ekler.",
            "İnşaat henüz başlamadıysa render ve planlarla, yapay zekâ destekli tanıtım filmleriyle de güçlü bir lansman yapılabilir; site proje ilerledikçe gerçek fotoğraflarla güncellenir.",
          ],
        },
        {
          h2: "Yabancı alıcı için",
          body: [
            "Proje yabancı yatırımcıya da satılacaksa site birden fazla dilde olmalı; fiyat, konum ve süreç bilgisi her dilde aynı netlikte verilmeli. Gayrimenkul yoluyla vatandaşlık gibi konular ayrı ve anlaşılır bölümler ister.",
            "Fidan Property, İstanbul ve Bodrum'da gayrimenkul arayan yabancı yatırımcılar için kuruldu: konum, durum, tür ve fiyatla filtrelenen proje araması, bölge rehberleri ve çok dilli içerik bu yüzden var.",
          ],
          links: [{ label: "Yabancı alıcıya gayrimenkul sitesi rehberi", href: "/tr/rehber/yabanci-aliciya-gayrimenkul-sitesi" }, { label: "Fidan Property vaka çalışması", href: "/tr/work/fidan-property" }],
        },
        {
          h2: "Arama motorunda bulunmak",
          body: [
            "İnsanlar projeyi adıyla ve semtiyle arar: “proje adı + semt”, “semt + satılık konut”. Sayfa başlığı, açıklama, görsellerin alternatif metinleri ve yapısal veri bu aramalara göre ayarlanmalı; site haritası Google Search Console'a gönderilmeli.",
          ],
        },
        {
          h2: "Yayından önce kontrol listesi",
          body: ["Lansman günü gelmeden bunların hepsine bakılmalı:"],
          list: [
            "İlk ekranda projenin adı, yeri ve fikri tek bakışta anlaşılıyor.",
            "Arazi, blok, konut sayısı, plan tipleri ve teslim tarihi sayfada yazılı.",
            "Bilgi formu telefonda ve masaüstünde her an bir dokunuş uzaklıkta.",
            "Form kısa, KVKK onayı var, talep satış ekibine anında ulaşıyor.",
            "Site telefonda hızlı açılıyor, video ve hareket akıcı.",
            "Konum bilgileri doğrulanmış, harita çalışıyor.",
            "Yabancı alıcı hedefleniyorsa diğer diller eksiksiz.",
            "Sayfa başlığı, açıklama ve site haritası arama motoru için hazır.",
          ],
        },
      ],
    },
    {
      key: "custom-ai-agent",
      slug: "ozel-ai-agent-nedir",
      title: "Özel AI Agent Nedir, Nasıl Kurulur?",
      description:
        "Özel AI agent nedir, chatbot'tan farkı ne? Agent'ın parçaları, yapay zekâya devredilebilecek işler, çok ajanlı sistemler ve küçük başlamanın yolu.",
      h1: "Özel AI agent nedir, işletmene ne kazandırır?",
      lead: "“Yapay zekâ kullanalım” kararı çoğu zaman bir sohbet penceresiyle başlar ve orada kalır. Özel bir AI agent ise bir işi baştan sona yürütür: araçlarını kullanır, kendi çıktısını denetler ve onay gereken yerde durur. Bu yazıda farkı, parçaları ve nasıl başlanacağını anlatıyorum.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "ai",
      work: ["modd-ai", "web-development-agent"],
      sources: [{ label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" }],
      keywords: ["AI agent nedir", "özel AI agent geliştirme", "yapay zeka ajanı", "çok ajanlı sistem", "yapay zeka otomasyon", "işletmeler için yapay zeka"],
      faq: [
        { q: "AI agent ile chatbot aynı şey mi?", a: "Hayır. Chatbot soruya cevap verir; agent bir işi adım adım yürütür, araçlarını kullanır, çıktısını denetler ve onay gereken yerde durur." },
        { q: "Bir AI agent hangi araçlara bağlanabilir?", a: "Dosyalar, veritabanları, takvim, e-posta, sosyal medya hesapları ve API'si olan çoğu sistem. Hangi araca hangi yetkiyle bağlanacağı baştan tanımlanır." },
        { q: "Küçük bir işletme için AI agent mantıklı mı?", a: "Her hafta tekrar eden, kuralı tarif edilebilen bir iş varsa evet. En iyisi tek bir işle başlayıp sonucu görmek." },
      ],
      sections: [
        {
          h2: "Chatbot ile agent arasındaki fark",
          body: [
            "Hazır bir chatbot soruya cevap verir; işi yapmak yine sana kalır. Bir agent ise bir hedefe doğru adım adım ilerler: brief'i okur, gereken bilgiyi bulur, araçlarını kullanır, sonucu üretir, kendi kurallarına göre kontrol eder ve kayda geçirir.",
            "Fark, cevap ile iş arasındaki farktır. Chatbot “şu postu nasıl yazarım?” sorusuna öneri verir; agent markanın sesine uygun postu yazar, görsel brief'ini hazırlar, yasaklı ifadelere karşı denetler ve onaya sunar.",
          ],
          table: {
            caption: "Hazır chatbot ve özel AI agent",
            rows: [
              ["", "Hazır chatbot", "Özel AI agent"],
              ["Ne yapar", "Soruya cevap verir", "İşi adım adım yürütür"],
              ["Araçlar", "Çoğu zaman bağlı değildir", "Dosya, veritabanı, takvim ya da API'ye tanımlı yetkiyle bağlanır"],
              ["Marka bilgisi", "Genel bilgiyle cevaplar", "Markanın sesini, kurallarını ve geçmiş işlerini hafızasında tutar"],
              ["Denetim", "Çıktıyı kullanıcı kontrol eder", "Çıktı yayından önce kurallara göre denetlenir"],
              ["Geri alınamayan adımlar", "Kullanıcıya kalır", "İnsan onayı olmadan çalışmaz"],
            ],
          },
        },
        {
          h2: "Bir agent'ın parçaları",
          body: ["Çalışan bir agent birkaç parçadan oluşur:"],
          list: [
            "Talimatlar: işin tanımı, kuralları ve neyin iyi sayıldığı.",
            "Araçlar: bağlandığı sistemler; dosyalar, veritabanı, takvim, sosyal medya hesabı gibi.",
            "Hafıza: markanın sesi, geçmiş işler ve işe yaramış desenler.",
            "Denetim: çıktının yayından önce kurallara göre kontrolü.",
            "İnsan onayı: geri alınamayan adımlardan (yayınlamak, göndermek, ödeme) önce duran bir kapı.",
          ],
        },
        {
          h2: "Hangi işler agent'a uygun?",
          body: [
            "En iyi adaylar tekrar eden, kuralı tarif edilebilen ve birkaç adımdan oluşan işlerdir: bir brief'ten içerik taslağı üretmek, gelen talepleri sınıflamak, düzenli raporları hazırlamak, bir web projesini keşiften yayına aynı disiplinle yürütmek.",
            "İnsanda kalması gerekenler de bellidir: strateji, son karar, müşteriyle ilişki ve markanın riskli konularda ne diyeceği. İyi bir sistem bu sınırı baştan çizer.",
          ],
        },
        {
          h2: "Tek model değil, roller: çok ajanlı sistemler",
          body: [
            "Karmaşık bir işi tek bir modele yüklemek yerine rollere bölmek daha güvenilir sonuç verir. Her rolün girdisi, çıktısı ve denetimi tanımlı olur; hata nerede çıktıysa orada yakalanır.",
            "ModdTeam'de içerik üretimi stratejist, art direktör, üretim tasarımcısı ve kalite kontrol rollerine bölünmüş durumda. Her markanın sesi, paleti ve yasaklı ifadeleri bir hafızada tutuluyor; her üretim yayından önce bu hafızaya göre denetleniyor ve onay kapısından geçmeden hiçbir içerik dışarı çıkmıyor.",
          ],
          links: [{ label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" }],
        },
        {
          h2: "Sistem kullanıldıkça öğrenmeli",
          body: [
            "Bir agent'ın değeri zamanla artmalı. Onaylanan desenler hafızaya, tek seferlik denemeler günlüğe yazılırsa sistem her işten biraz daha yetkin çıkar.",
            "Web Development Agent bu şekilde çalışıyor: görev yönlendirme kuralları, operasyonel beceriler ve doğrulanmış bir bilgi tabanıyla web projelerini brief'ten yayına yürütüyor ve her projeden öğrendiğini bilgi tabanına ekliyor. Bu portfolyo sitesi de o boru hattından çıktı.",
          ],
          links: [{ label: "Web Development Agent vaka çalışması", href: "/tr/work/web-development-agent" }],
        },
        {
          h2: "Güvenlik ve kontrol",
          body: [
            "Bir agent'a araç vermek, ona yetki vermek demektir. Bu yüzden API anahtarları gibi gizli bilgiler agent'ın göremeyeceği yerde tutulmalı, markalar arası bilgi birbirinden ayrılmalı ve yayın, gönderim gibi geri alınamayan her adım insan onayına bağlanmalı.",
          ],
        },
        {
          h2: "Nasıl başlanır?",
          body: ["Büyük bir dönüşüm planı yerine küçük ve çalışan bir sistemle başlamak en sağlıklısı:"],
          list: [
            "Ekibin her hafta tekrar ettiği tek bir işi seç.",
            "O işin girdisini, çıktısını ve iyi sonucun ölçüsünü yaz.",
            "Agent'ı yalnızca o iş için kur; insan onayını sona koy.",
            "Birkaç hafta kullan, hataları kurallara dönüştür.",
            "İşe yarıyorsa ikinci işe genişlet.",
          ],
          links: [{ label: "Özel AI agent geliştirme hizmeti", href: "/tr/hizmetler/yapay-zeka-uzmani" }],
        },
      ],
    },
    {
      key: "website-cost",
      slug: "web-sitesi-fiyatlari",
      title: "Web Sitesi Fiyatları 2026: Neye Göre Değişir?",
      description:
        "Web sitesi fiyatlarını ne belirler? Kurumsal site, lansman sitesi, e-ticaret; hazır tema ile özel tasarım farkı, gizli maliyetler ve doğru teklif için brief.",
      h1: "Web sitesi fiyatları neye göre değişir?",
      lead: "“Bir web sitesi ne kadar?” sorusunun tek bir cevabı yok, çünkü “web sitesi” tek bir şey değil. Bu yazıda fiyatı neyin belirlediğini, hazır tema ile özel tasarımın farkını ve doğru teklif alabilmek için neleri hazırlaman gerektiğini anlatıyorum.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "web-design",
      work: ["ucay-360", "the-lock", "fidan-property"],
      keywords: ["web sitesi fiyatları", "web sitesi yaptırma fiyatları", "kurumsal web sitesi fiyat", "web tasarım fiyatları 2026", "özel web sitesi tasarımı", "web sitesi teklifi"],
      faq: [
        { q: "Hazır tema mı, özel tasarım mı?", a: "Hazır tema daha hızlı ve genellikle daha ucuzdur ama marka çoğu zaman temaya uyar. Özel tasarımda site markaya göre kurulur; farklılaşmak, hız ve uzun vadeli esneklik önemliyse özel tasarım öne çıkar." },
        { q: "Teklif istemek için ne hazırlamalıyım?", a: "Sitenin amacı, hedef kitle, sayfa listesi, beğendiğin birkaç örnek site, elindeki içerikler (metin, görsel, logo) ve istediğin yayın tarihi. Bu bilgiler ne kadar netse teklif o kadar doğru olur." },
        { q: "Site yayına çıktıktan sonra ek maliyet olur mu?", a: "Alan adı ve barındırma gibi düzenli giderler olur; içerik güncellemeleri, yeni sayfalar ve bakım ise anlaşmaya göre ayrıca planlanır. Teklifte bunların açıkça yazması gerekir." },
      ],
      sections: [
        {
          h2: "“Web sitesi” tek bir şey değil",
          body: [
            "Beş sayfalık bir kurumsal site ile kaydırdıkça oynayan videolu bir proje lansman sitesi, ya da filtreli arama yapılan çok dilli bir portföy aynı işler değildir. Fiyatı belirleyen ilk şey sitenin türü ve kapsamıdır.",
            "Örneğin Üçay 360'ın kaydırmayla ilerleyen sinematik açılışı, The Lock'un projeyi, konumu, filmleri ve e-kataloğu taşıyan kurumsal akışı ve Fidan Property'nin konum, durum, tür ve fiyatla filtrelenen proje araması üç farklı iş yüküdür.",
          ],
          table: {
            caption: "Üç farklı iş yükü, bu sitedeki işlerden",
            rows: [
              ["Site türü", "Örnek", "İş yükünü artıran"],
              ["Kaydırmayla ilerleyen sinematik site", "Üçay 360", "Kaydırmaya bağlı video ve sahne geçişleri"],
              ["Proje tanıtım sitesi", "The Lock Adres Barbarossa", "Proje, konum, filmler ve e-katalog akışı"],
              ["Filtreli, çok dilli portföy", "Fidan Property", "Konum, durum, tür ve fiyat filtresi; birden fazla dil"],
            ],
          },
          links: [{ label: "Üçay 360 vaka çalışması", href: "/tr/work/ucay-360" }, { label: "The Lock vaka çalışması", href: "/tr/work/the-lock" }, { label: "Fidan Property vaka çalışması", href: "/tr/work/fidan-property" }],
        },
        {
          h2: "Fiyatı belirleyen başlıca şeyler",
          body: ["Bir teklifin arkasında çoğu zaman şu kalemler vardır:"],
          list: [
            "Sayfa sayısı ve her sayfanın ne kadar özel tasarlandığı.",
            "Hazır tema mı, sıfırdan özel tasarım mı.",
            "Hareket, video, 3B ve etkileşim düzeyi.",
            "Arama, filtreleme, form, üyelik, ödeme gibi işlevler.",
            "Dil sayısı.",
            "İçeriği kimin hazırladığı: metin, fotoğraf, video, çeviri.",
            "Yönetim paneli ihtiyacı: içeriği kim, ne sıklıkla güncelleyecek.",
            "Takvim: sıkışık bir yayın tarihi, işi yeniden planlamayı gerektirir.",
          ],
        },
        {
          h2: "Hazır tema ile özel tasarım arasındaki fark",
          body: [
            "Hazır temalar hızlı başlangıç sağlar; ama sayfa yapısı, hareket ve detay temanın izin verdiği kadardır. Çoğu zaman marka temaya uyar, tema markaya değil.",
            "Özel tasarımda site markanın kendisinden çıkar: yapı, tipografi, hareket ve içerik akışı o markaya göre kurulur. Tasarımı ve kodu aynı kişi yaptığında, tasarımda görülen detay yayındaki sitede de aynen çalışır.",
          ],
        },
        {
          h2: "Sık gözden kaçan maliyetler",
          body: ["Teklifleri karşılaştırırken şunların dahil olup olmadığına bak:"],
          list: [
            "Alan adı, barındırma ve e-posta.",
            "Metin yazımı, fotoğraf ve video çekimi, çeviri.",
            "Arama motoru için temel ayarlar: sayfa başlıkları, açıklamalar, site haritası, yapısal veri.",
            "KVKK aydınlatma metni ve çerez bildirimi.",
            "Yayından sonraki bakım, güncelleme ve küçük değişiklikler.",
          ],
        },
        {
          h2: "Ucuz site neden pahalıya gelebilir?",
          body: [
            "Yavaş açılan, telefonda bozulan ya da Google'da bulunmayan bir site, reklam ve sosyal medya bütçesinin bir kısmını boşa harcatır. Sonradan düzeltmek çoğu zaman baştan doğru yapmaktan daha fazla iş çıkarır.",
            "Bu yüzden fiyatı sitenin ne iş yapacağıyla birlikte düşünmek gerekir: bir lansman sitesinin işi talep toplamaksa, form ve hız fiyattan önce gelir.",
          ],
        },
        {
          h2: "Doğru teklif için brief",
          body: ["Kısa ama net bir brief, hem doğru fiyat hem de doğru iş demektir:"],
          list: [
            "Sitenin tek cümlelik amacı ve hedef kitlesi.",
            "Sayfa listesi ve olmazsa olmaz işlevler.",
            "Beğendiğin üç örnek site ve neden beğendiğin.",
            "Elindeki içerikler: logo, metin, görsel, video.",
            "Dil sayısı ve istenen yayın tarihi.",
          ],
          links: [{ label: "Web sitesi ne kadar sürede yapılır?", href: "/tr/rehber/web-sitesi-ne-kadar-surede-yapilir" }, { label: "Web sitesi yaptırırken nelere dikkat edilmeli?", href: "/tr/rehber/web-sitesi-yaptirirken-dikkat-edilmesi-gerekenler" }],
        },
      ],
    },
    {
      key: "ai-commercial",
      slug: "ai-reklam-filmi-nasil-uretilir",
      title: "AI Reklam Filmi Nasıl Üretilir? Adım Adım Süreç",
      description:
        "Yapay zekâ ile reklam ve tanıtım filmi nasıl üretilir: senaryo, storyboard, görsel dil, üretim, kurgu ve ses. Neyin işe yaradığı ve marka tutarlılığı.",
      h1: "AI reklam filmi nasıl üretilir?",
      lead: "Yapay zekâ ile film üretmek bir komut yazıp sonucu beklemek değil. İyi bir AI reklam filmi, klasik bir prodüksiyonun disipliniyle başlar: fikir, senaryo, storyboard, ışık ve kurgu. Modeller bu sürecin araçlarıdır. Bu yazıda süreci adım adım anlatıyorum.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "ai-art",
      work: ["oneavex-ai-studio", "ecombox"],
      keywords: ["AI reklam filmi", "yapay zeka reklam filmi", "AI tanıtım filmi", "yapay zeka ile video üretimi", "AI video prodüksiyon", "yapay zeka reklam ajansı"],
      faq: [
        { q: "AI reklam filmi klasik çekimin yerini tutar mı?", a: "Bazı işlerde evet, bazılarında hayır. Henüz var olmayan bir mekânı, zor bir sahneyi ya da hızlı varyasyonları göstermekte çok güçlü; gerçek ürünün birebir doğruluğunun kritik olduğu yerlerde çekimle birlikte kullanmak daha güvenli." },
        { q: "Marka logosu ve ürün doğru görünür mü?", a: "Ürün ve logo doğruluğu sürecin baştan planlanan parçası olmalı. Gerektiğinde ürün ve logo gerçek görsellerle yerleştirilir ve her kare yayından önce kontrol edilir." },
        { q: "Dikey ve yatay formatlar birlikte üretilebilir mi?", a: "Evet. Storyboard aşamasında hedef formatlar belirlenirse, sosyal medya için dikey ve web ya da TV için yatay versiyonlar aynı görsel dille hazırlanabilir." },
      ],
      sections: [
        {
          h2: "Önce fikir, sonra model",
          body: [
            "Bir AI filmini iyi yapan şey modelin kendisi değil, arkasındaki fikirdir. Filmin tek cümlelik fikri, kime ne hissettireceği ve izleyiciye hangi aksiyonu aldıracağı en başta netleşmelidir.",
            "Oneavex'te AI video üretimini gerçek sinematografi disipliniyle birleştiriyoruz: storyboard, ürün doğruluğu, ışık ve kurgu önce geliyor; modeller araç.",
          ],
          links: [{ label: "Oneavex AI Studio", href: "/tr/work/oneavex-ai-studio" }],
        },
        {
          h2: "Senaryo ve storyboard",
          body: [
            "Senaryo, filmin süresine ve formatına göre sahnelere bölünür. Her sahne için kamera açısı, hareket, ışık ve geçiş bir storyboard üzerinde tarif edilir. Bu aşama, üretimde kaybolacak zamanı baştan kazandırır.",
          ],
        },
        {
          h2: "Görsel dil ve marka tutarlılığı",
          body: [
            "Bir markanın filmleri birbirine benzemeli: aynı palet, aynı ışık, aynı ton. Bunun için markanın renkleri, tipografisi ve kaçınılacak şeyler üretimden önce yazılır ve her sahne bu kurallara göre üretilir.",
            "Metin ve logo yerleşimi ayrı bir dikkat ister; yanlış yazılmış bir logo ya da bozuk bir harf, en iyi görüntüyü bile yayınlanamaz hale getirir.",
          ],
        },
        {
          h2: "Üretim: sahne sahne",
          body: [
            "Her sahne ayrı üretilir, birkaç varyasyondan en iyisi seçilir. Aynı görüntü üzerinde tekrar tekrar düzeltme yapmak yerine, sahne gerektiğinde baştan ve temiz bir tarifle yeniden üretilir; bu, kalitenin kat kat bozulmasını önler.",
          ],
        },
        {
          h2: "Kurgu, ses ve son dokunuş",
          body: [
            "Sahneler bir araya geldiğinde film kurguda kurulur: ritim, geçişler, müzik ve ses efektleri. Motion design ile metinler, logolar ve ürün bilgileri eklenir; renk düzeltmesiyle bütün sahneler aynı görsel dile çekilir.",
          ],
        },
        {
          h2: "Formatlar ve yayın",
          body: ["Film nerede yayınlanacaksa ona göre teslim edilir:"],
          list: [
            "Instagram ve TikTok için dikey, kısa versiyonlar.",
            "Web sitesi ve YouTube için yatay versiyon.",
            "Reklam için farklı uzunlukta kesitler.",
            "Siteye gömülecekse hızlı yüklenecek şekilde sıkıştırılmış dosyalar.",
          ],
          links: [{ label: "Yapay zeka reklam filmi hizmeti", href: "/tr/hizmetler/yapay-zeka-artist" }],
        },
        {
          h2: "Nerede dikkat etmeli?",
          body: [
            "Telif ve kullanım hakları, gerçek kişilerin benzerliği ve ürünün doğru temsili baştan konuşulmalı. Yapay zekâ ile üretilen görüntülerin markanın iddialarını abartmaması, özellikle gayrimenkul gibi alıcının karar verdiği sektörlerde önemlidir.",
          ],
          table: {
            caption: "AI üretim mi, klasik çekim mi?",
            rows: [
              ["Durum", "Daha uygun olan"],
              ["Mekân ya da bina henüz yok", "AI üretim: sahneler render ve planlardan kurulur"],
              ["Çok sayıda format ve varyasyon gerekiyor", "AI üretim: aynı görsel dille hızlı varyasyon"],
              ["Ürünün birebir doğruluğu kritik", "Gerçek ürün görselleri ya da çekimle birlikte AI"],
              ["Gerçek kişiler ve tanıklıklar", "Klasik çekim"],
            ],
          },
          links: [{ label: "Konut projesi lansman sitesi rehberi", href: "/tr/rehber/konut-projesi-lansman-sitesi" }],
        },
      ],
    },
    {
      key: "corporate-website",
      slug: "kurumsal-web-sitesi-nasil-olmali",
      title: "Kurumsal Web Sitesi Nasıl Olmalı? Kontrol Listesi",
      description:
        "Kurumsal web sitesinde neler olmalı: ilk ekran, hizmet yapısı, güven veren bölümler, telefon hızı, SEO ve yayından sonrası. Gerçek örnekler, kontrol listesi.",
      h1: "Kurumsal web sitesi nasıl olmalı?",
      lead: "Bir şirketle ilk tanışma çoğu zaman sitesinde olur: müşteri, yatırımcı, iş ortağı, aday çalışan. Kurumsal sitenin işi, şirketin ne yaptığını birkaç saniyede anlatmak ve doğru kişiyi iletişime geçirmek. Aşağıda böyle bir sitenin parçaları ve yayından önce bakılacaklar var.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "web-design",
      work: ["dbh-group", "ucay-360", "the-lock"],
      sources: [{ label: "Yapılandırılmış veriye giriş (Google Search Central)", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" }, { label: "Google Search Console", url: "https://search.google.com/search-console/about" }, { label: "Core Web Vitals: sayfa deneyimi ölçütleri (web.dev, Google)", url: "https://web.dev/articles/vitals" }],
      keywords: ["kurumsal web sitesi", "kurumsal web sitesi nasıl olmalı", "kurumsal web tasarım", "şirket web sitesi", "kurumsal site yaptırmak", "firma web sitesi"],
      faq: [
        { q: "Kurumsal web sitesinde hangi sayfalar olmalı?", a: "Çoğu şirket için ana sayfa, hizmetler (her ana hizmete ayrı sayfa), projeler ya da referanslar, hakkımızda ve iletişim yeterli. Blog ya da rehber, arama motorundan müşteri getirmek isteniyorsa eklenir." },
        { q: "Kurumsal site tek sayfa olabilir mi?", a: "Tek bir ürün ya da proje için olabilir. Birden fazla hizmeti olan şirketlerde her hizmetin kendi sayfası olması hem ziyaretçi hem arama motoru için daha iyidir." },
        { q: "Hazır tema yeterli mi?", a: "Kısa sürede yayına çıkmak gerekiyorsa iş görür. Şirket kendini rakiplerinden ayırmak istiyorsa özel tasarım fark yaratır; farkları web sitesi fiyatları rehberinde anlattım." },
      ],
      sections: [
        {
          h2: "Kurumsal sitenin üç sorusu",
          body: [
            "Ziyaretçi ilk ekranda üç sorunun cevabını arar: bu şirket ne yapıyor, kimin için yapıyor ve neden ona güvenmeliyim. Sitedeki her bölüm bu üç sorudan birine cevap vermeli; vermiyorsa yer kaplıyordur.",
            "Kurumsal sitelerde en sık görülen sorun, şirketin kendisini değil sektörünü anlatması: “kaliteli hizmet”, “müşteri memnuniyeti” gibi her firmanın söyleyebileceği cümleler. Somut olan akılda kalır: kaç proje, hangi alanlar, hangi şehirler, hangi işler.",
          ],
        },
        {
          h2: "İlk ekran: şirketi tek sahnede anlatmak",
          body: [
            "İlk ekran şirketin ölçeğini ve karakterini hemen hissettirmeli. Bunu bazen tek bir güçlü görüntü, bazen hareket yapar.",
            "Üçay 360'ta açılış kaydırmayla ilerleyen bir film: mağazadan eve, ısı pompasından bataryaya, elektrikli araç şarjından güneş panellerine markanın bütün hizmetleri tek sahnede dolaşılıyor. DBH Group'ta ise grubun logosu bir mozaikten kurulup sahneye dönüşüyor; ziyaretçi daha ilk saniyede birden fazla alanda çalışan bir grupla karşı karşıya olduğunu anlıyor.",
          ],
        },
        {
          h2: "Hizmet yapısı: her alanın kendi yeri",
          body: [
            "Birden fazla alanda çalışan şirketlerde en kritik karar, hizmetlerin nasıl gruplanacağı. Ziyaretçi kendi ihtiyacını iki tıklamada bulmalı; menü şirketin iç organizasyonunu değil, müşterinin aradığını yansıtmalı.",
            "DBH Group'un ana sayfasında grubun altı alanı (inşaat, gayrimenkul, maden, teknoloji, enerji ve turizm) kaydırdıkça tam ekran bölümler halinde akıyor. Her alan kendi görüntüsü ve kısa açıklamasıyla ayrı bir durak; hepsi tek bir grup kimliğinin altında.",
            "Arama motoru açısından da her ana hizmetin kendi sayfası olması önemli: “ısı pompası”, “güneş paneli” ya da “elektrikli araç şarj istasyonu” arayan biri, tüm hizmetlerin tek paragrafta geçtiği bir sayfaya değil, o hizmetin anlatıldığı sayfaya gelmeli.",
          ],
          links: [{ label: "Üçay 360 vaka çalışması", href: "/tr/work/ucay-360" }],
        },
        {
          h2: "Güven veren bölümler",
          body: ["Kurumsal sitede güven, iddiayla değil kanıtla kurulur:"],
          list: [
            "Gerçek projeler ve referanslar: mümkünse görselleri ve kısa sonuçlarıyla.",
            "Gerçek fotoğraflar: stok görsel yerine şirketin kendi işleri, mekânı, ekibi.",
            "Açık iletişim: adres, telefon, e-posta ve her sayfadan ulaşılabilen bir form.",
            "Yasal metinler: KVKK aydınlatma metni ve çerez bilgilendirmesi.",
            "Tanıtım materyali: indirilebilir katalog ya da tanıtım filmi varsa siteden erişilebilir olmalı.",
          ],
        },
        {
          h2: "Tasarım dili şirketin karakterini taşımalı",
          body: [
            "Renk, tipografi ve hareket şirket hakkında cümlelerden önce konuşur. Ölçülü bir mimari marka ile genç bir teknoloji markası aynı dili kullanmamalı.",
            "The Lock Adres Barbarossa'da projenin taş, ışık ve suyla kurulan mimari dili sitenin tonunu belirliyor: gün batımında bir açılış, ölçülü tipografi ve projeyi, konumu, tanıtım filmlerini ve e-kataloğu taşıyan sade bir akış. Sitedeki sakinlik, projenin “zamanın içinde zamansız mimari” fikrinin bir parçası.",
          ],
          links: [{ label: "DBH Group vaka çalışması", href: "/tr/work/dbh-group" }],
        },
        {
          h2: "Telefon ve hız",
          body: [
            "Kurumsal sitelerin ziyaretçilerinin büyük kısmı telefondan gelir; tasarım masaüstünde güzel görünüp telefonda yavaş açılıyorsa ilk izlenim kaybedilir.",
            "Videolar ve büyük görseller sitenin karakterini taşır ama doğru hazırlanmazlarsa sayfayı ağırlaştırır. Görseller ekran boyutuna göre sunulmalı, video telefon için ayrıca sıkıştırılmalı, hareketler cihazı yormayacak şekilde kurulmalı ve her şey gerçek telefonlarda denenmeli.",
          ],
        },
        {
          h2: "Arama motoru ve yapay zekâ için hazırlık",
          body: [
            "Bir site yayına çıktığında kendiliğinden bulunmaz. Temelden doğru kurulmuş bir site, sonradan yapılacak her SEO çalışmasının zeminidir:",
          ],
          list: [
            "Her sayfanın kendi başlığı ve açıklaması; başlıkta o sayfanın arandığı ifade.",
            "Metnin görselin ya da animasyonun içinde değil, sayfanın kendisinde olması.",
            "Şirket, hizmet ve iletişim bilgilerini arama motorlarına tarif eden yapılandırılmış veri (schema).",
            "Site haritası ve Google Search Console kaydı.",
            "Birden fazla dil varsa her dilin kendi adresi ve aralarındaki bağlantı (hreflang).",
            "ChatGPT, Perplexity gibi yapay zekâ arama motorlarının siteyi okuyabilmesi için açık bir robots.txt.",
          ],
        },
        {
          h2: "Yayından sonra",
          body: [
            "Kurumsal site bir kez yapılıp bırakılan bir broşür değil. Yeni projeler, haberler ve referanslar eklendikçe site güncel kalır, arama motoru da bunu fark eder.",
            "Yayından önce kimin hangi içeriği güncelleyeceği, form mesajlarının kime düşeceği ve ziyaretçi verisinin nasıl izleneceği netleşmeli. Formu dolduran bir müşterinin mesajı kimsenin bakmadığı bir kutuya düşüyorsa, sitenin bütün emeği boşa gider.",
          ],
        },
        {
          h2: "Yayından önce kontrol listesi",
          body: ["Kurumsal sitenizi yayına almadan önce bunlara bakın:"],
          list: [
            "İlk ekran şirketin ne yaptığını tek cümlede söylüyor mu?",
            "Her ana hizmetin kendi sayfası var mı?",
            "Gerçek projeler ve görseller kullanıldı mı?",
            "İletişim formu her sayfadan ulaşılabilir mi, mesajlar doğru kişiye gidiyor mu?",
            "Site telefonda, mobil veriyle hızlı açılıyor mu?",
            "Her sayfanın başlığı ve açıklaması ayrı mı?",
            "KVKK ve çerez metinleri yerinde mi?",
            "Site haritası Search Console'a gönderildi mi?",
          ],
          links: [{ label: "Web tasarım hizmeti", href: "/tr/hizmetler/web-tasarim" }],
        },
      ],
    },
    {
      key: "interactive-website",
      slug: "interaktif-3d-web-sitesi",
      title: "İnteraktif ve 3D Web Sitesi: Ne Zaman İşe Yarar?",
      description:
        "İnteraktif ve 3D web sitesi ne zaman değer katar, ne zaman yük olur? Kaydırmalı anlatım, WebGL ve Three.js sahneler, telefon performansı ve SEO.",
      h1: "İnteraktif ve 3D web sitesi ne zaman işe yarar?",
      lead: "Kaydırdıkça oynayan bir film, imleçle hareket eden partiküller, tarayıcıda dönen bir 3B model. İnteraktif siteler akılda kalır, ama her marka için doğru seçim değildir. Bu yazıda türlerini, ne zaman işe yaradıklarını ve dikkat edilmesi gerekenleri gerçek projelerden örneklerle anlatıyorum.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "web-dev",
      work: ["ala-cekmekoy", "modd-ai-web-experience", "spatial-3d-web"],
      sources: [{ label: "Core Web Vitals: sayfa deneyimi ölçütleri (web.dev, Google)", url: "https://web.dev/articles/vitals" }, { label: "JavaScript SEO temelleri (Google Search Central)", url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" }, { label: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/tr/docs/Web/CSS/@media/prefers-reduced-motion" }],
      keywords: ["interaktif web sitesi", "3D web sitesi", "WebGL web sitesi", "Three.js web sitesi", "scroll animasyonlu web sitesi", "sinematik web tasarım"],
      faq: [
        { q: "3D web sitesi telefonda çalışır mı?", a: "Doğru kurulursa evet. Sahne telefonun gücüne göre sadeleştirilmeli, hareket azaltma tercihi olan kullanıcıya sakin bir sürüm gösterilmeli ve gerçek cihazlarda denenmeli." },
        { q: "İnteraktif site SEO'ya zarar verir mi?", a: "Metin canvas'ın ya da videonun içine gömülürse verir. Metin sayfanın kendisinde, sunucudan gelirse arama motoru siteyi normal bir site gibi okur." },
        { q: "Her site interaktif olmalı mı?", a: "Hayır. Ziyaretçinin hızla bilgi bulması gereken sitelerde fazla hareket yük olur. İnteraktivite, bir şeyi göstermenin en iyi yolu olduğunda işe yarar." },
      ],
      sections: [
        {
          h2: "İnteraktif site ne demek?",
          body: [
            "İnteraktif site, ziyaretçinin hareketine cevap veren sitedir: kaydırma, imleç, dokunuş. Bu cevap bazen bir başlığın yumuşakça belirmesi kadar küçük, bazen bütün sayfanın bir film gibi ilerlemesi kadar büyüktür.",
            "Pratikte üç katmandan söz edilebilir: kaydırmaya bağlı anlatım, kaydırmayla oynayan video ve tarayıcıda gerçek zamanlı çizilen 3B sahneler. Bir proje bunlardan birini, ikisini ya da hepsini kullanabilir.",
          ],
        },
        {
          h2: "Kaydırmaya bağlı anlatım ve video",
          body: [
            "En yaygın ve çoğu zaman en verimli katman bu. Sayfa yukarıdan aşağı bir hikâye anlatır; bölümler, rakamlar ve görüntüler kaydırdıkça sahneye girer. GSAP ve Lenis gibi kütüphaneler hareketin akıcı ve titremesiz olmasını sağlar.",
            "A'lâ Çekmeköy Nefes'te proje videosu kaydırmayla ilerliyor; cam paneller projenin rakamlarını (14.300 m² arazi, 9 blok, 72 konut) ve yaşam alanlarını taşıyor, bilgi formu her an elinizin altında. Ziyaretçi videoyu izlemiyor, kendi hızında içinde dolaşıyor.",
          ],
          links: [{ label: "A'lâ Çekmeköy Nefes vaka çalışması", href: "/tr/work/ala-cekmekoy" }],
        },
        {
          h2: "WebGL ve Three.js: tarayıcıda gerçek zamanlı sahneler",
          body: [
            "WebGL, tarayıcının ekran kartını kullanarak 3B grafik çizmesini sağlar; Three.js bunun üstünde en yaygın kullanılan kütüphanedir. Bu sayede partikül sistemleri, shader efektleri ve ziyaretçinin çevirebildiği 3B modeller doğrudan sitenin içinde çalışır.",
            "MODD-AI Web Experience'ta üretken sistemler sayfanın dokusunu oluşturuyor, kaydırma anlatının zamanlamasını yönetiyor; landing bir broşür değil, ürünün kendisinin bir kanıtı. Bu sitenin ana sayfasındaki partikül sahneler de aynı teknolojiyle, Three.js ve React Three Fiber ile kuruldu.",
          ],
          links: [{ label: "MODD-AI Web Experience", href: "/tr/work/modd-ai-web-experience" }],
        },
        {
          h2: "3D modeller ve dijital ikiz",
          body: [
            "Bir mekânı, binayı ya da ürünü tarayıcıda gezilebilir hale getirmek de mümkün. Burada model dosyalarının (çoğu zaman GLB) web için hafifletilmesi, yükleme sırasının iyi kurulması ve verinin sahneye bağlanması gerekir.",
            "3D Web & Digital Twin araştırmalarımda mekânın dijital ikizini yalnızca geometri olarak değil, veri, durum ve etkileşimin aynı sahnede yaşadığı bir yüzey olarak ele alıyorum: GLB boru hatları, CRM bağlantıları ve VR/AR yüzeyleri.",
          ],
          links: [{ label: "3D Web & Digital Twin araştırmaları", href: "/tr/work/spatial-3d-web" }],
        },
        {
          h2: "Ne zaman işe yarar?",
          body: ["İnteraktivite bir amaca hizmet ettiğinde değer katar. İyi adaylar:"],
          list: [
            "Görsel bir deneyim satan işler: konut projeleri, mimari, otomotiv, moda, ürün lansmanları.",
            "Rakiplerinden ayrışması gereken, ilk izlenimin satışı doğrudan etkilediği markalar.",
            "Bir sistemi ya da ürünü anlatmanın en iyi yolu onu göstermek olduğunda.",
            "Kısa ömürlü kampanya ve lansman siteleri.",
          ],
        },
        {
          h2: "Ne zaman yük olur?",
          body: [
            "Öte yandan bilgi yoğun sitelerde (geniş ürün katalogları, sık güncellenen içerik, ziyaretçinin hızla bir şey bulması gereken sayfalar) fazla hareket yük olur. Böyle sitelerde interaktiviteyi küçük dokunuşlarla sınırlamak daha doğru.",
          ],
          table: {
            caption: "İnteraktivite ne zaman değer katar?",
            rows: [
              ["Site", "İnteraktivite"],
              ["Konut projesi ya da ürün lansmanı", "Güçlü: deneyim, satılan şeyin parçası"],
              ["Kısa ömürlü kampanya", "Güçlü: ilk izlenim belirleyici"],
              ["Kurumsal site", "Ölçülü: ilk ekranda ve geçişlerde"],
              ["Geniş katalog, sık güncellenen içerik", "Az: hız ve aradığını bulmak önce gelir"],
            ],
          },
        },
        {
          h2: "Telefon performansı",
          body: [
            "İnteraktif sitelerin en çok zorlandığı yer telefon. Masaüstünde akıcı çalışan bir sahne, telefonun ekran kartında takılabilir; bazı Android telefonların grafik işlemcileri de farklı davranır.",
            "Bu yüzden sahne cihazın gücüne göre sadeleştirilmeli, ağır parçalar ilk ekrandan sonra yüklenmeli, hareket azaltma tercihi olan kullanıcıya sakin bir sürüm gösterilmeli ve site yayından önce birden fazla gerçek telefonda denenmeli. Simülatörde çalışması yetmez.",
          ],
        },
        {
          h2: "Arama motoru ile çatışır mı?",
          body: [
            "Çatışmak zorunda değil. Sorun, metnin canvas'ın ya da videonun içine gömülmesiyle başlar: arama motoru ve yapay zekâ botları resmin içindeki yazıyı okuyamaz.",
            "Doğru kurulumda sahne bir katman, metin başka bir katmandır: başlıklar, açıklamalar ve proje bilgileri sayfanın kendisinde, sunucudan hazır gelir. Bu sitede de her 3B sahnenin yanındaki metin bu şekilde sunuluyor; Google siteyi animasyonları çalıştırmadan okuyabiliyor.",
          ],
        },
        {
          h2: "Doğru brief",
          body: ["İnteraktif bir site için konuşmaya başlamadan önce bunları netleştirmek işi hızlandırır:"],
          list: [
            "Ziyaretçinin siteden sonra ne yapmasını istiyorsunuz: form, arama, satın alma?",
            "Gösterilecek malzeme hazır mı: render, video, 3B model, fotoğraf?",
            "Ziyaretçilerin çoğu telefondan mı geliyor?",
            "Site kısa bir lansman için mi, yıllarca kullanılacak bir kurumsal site mi?",
            "Beğendiğiniz ve beğenmediğiniz birkaç örnek site.",
          ],
          links: [{ label: "Web geliştirme hizmeti: Next.js, WebGL ve 3B web", href: "/tr/hizmetler/web-gelistirme" }],
        },
      ],
    },
  ],
};

const en: Guides = {
  base: "guides",
  hub: {
    title: "Media | Web Design, Property Launches and AI",
    description: "From real estate launch websites to custom AI agents: long answers to the questions asked before a project starts, with examples from real work.",
    h1: "Media",
    lead: "What does a website cost? Which images do you need for a launch film? Explore the questions that come up before a project, with examples from my work.",
  },
  labels: {
    all: "All guides", read: "Read", updated: "Updated", published: "Published", sources: "Sources", related: "Work cited", service: "Related service",
    cta: "Let's talk about your project: tell me what you have in mind.", toc: "In this guide", minutes: "min read", topics: "Topics",
    faq: "Short answers", more: "More guides", author: "Author",
    authorBio: "Istanbul-based creative technologist joining design, motion, AI and web development in one production process.",
  },
  items: [
    {
      key: "real-estate-launch",
      slug: "real-estate-launch-website",
      title: "What a Real Estate Launch Website Needs",
      description:
        "What a residential project's launch website needs: first screen, project figures, unit types, location, enquiry form, phone speed, foreign buyers. Checklist.",
      h1: "What a real estate launch website needs",
      lead: "Buyers meet a development on its website before they see the building. A launch site has to do more than look good: it has to bring the right person to the enquiry form and on to the sales office. Here are the parts of such a site, and what to check before it goes live.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "real-estate",
      work: ["ala-cekmekoy", "the-lock", "fidan-property"],
      sources: [{ label: "Personal Data Protection Law No. 6698 (KVKK, official English text)", url: "https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law" }, { label: "Web Vitals (web.dev, Google)", url: "https://web.dev/articles/vitals" }],
      keywords: ["real estate launch website", "property launch website", "residential project website", "real estate developer website", "property landing page", "real estate website design Turkey"],
      faq: [
        { q: "Should a project launch site be a single page?", a: "For one development, usually yes: the project is told top to bottom like a story and the enquiry form is always close. Developers with several projects are better served by a multi-page site." },
        { q: "When should the launch site be built?", a: "Once renders, plans and the core project facts are ready. It can go live before construction starts and grow with the project." },
        { q: "What should the enquiry form ask?", a: "Name, phone, email and unit type of interest are usually enough. Shorter forms get filled in more often; add the consent your privacy law requires." },
      ],
      sections: [
        {
          h2: "A launch site has one job",
          body: [
            "A corporate website can serve many purposes; a project launch site serves one: getting an enquiry from an interested buyer. Every section should be judged by that: does this screen bring the buyer closer to the form, or further away?",
            "That is why a launch site is often a single long page. Visitors don't get lost in menus; the project is told top to bottom like a story, and the form is always one tap away.",
          ],
          table: {
            caption: "A one-page launch site or a multi-page company site?",
            rows: [
              ["", "One-page launch site", "Multi-page company site"],
              ["For", "Selling one project", "A firm with several projects"],
              ["Main goal", "The enquiry form", "Trust, and moving between projects"],
              ["Structure", "One story, top to bottom", "Project, company and contact pages"],
            ],
          },
        },
        {
          h2: "The first screen: the idea and the image",
          body: [
            "In the first second three things should be clear: what the project is, where it is and why it is different. A strong image or a short film with a one-line idea says this fastest.",
            "On A'lâ Çekmeköy Nefes the project film advances as you scroll, so visitors move through a development beside the forest as if watching a film. On The Lock Adres Barbarossa a sunset opening and restrained type carry the project's idea of “timeless architecture within time”.",
          ],
          links: [{ label: "A'lâ Çekmeköy Nefes case study", href: "/en/work/ala-cekmekoy" }, { label: "The Lock Adres Barbarossa case study", href: "/en/work/the-lock" }],
        },
        {
          h2: "Figures, plainly and early",
          body: [
            "Buyers look for the same facts: land size, number of blocks and homes, unit types, amenities, completion date. They should be readable on the page, not buried in a PDF.",
            "On A'lâ Çekmeköy Nefes 14,300 m² of land, 9 blocks and 72 homes sit on glass panels as you scroll. On The Lock, 4 blocks, 286 homes and 100 commercial units are part of the opening story.",
          ],
        },
        {
          h2: "Unit types and floor plans",
          body: [
            "Each unit type deserves its own room count, gross and net area and floor plan image. When buyers find the unit that suits them they should be able to pick it in the form, so the sales team knows from the start who wants what.",
          ],
        },
        {
          h2: "Location and surroundings",
          body: [
            "Maps, transport links and nearby schools, hospitals and shopping are what buyers ask about most. If times and distances are given, use verified figures; overpromising breaks trust at the first meeting.",
          ],
        },
        {
          h2: "The enquiry form, always in view",
          body: [
            "The form should not hide at the bottom of the page. A fixed button on phones, a visible area on desktop and a call at the end of each section all help.",
            "Keep the form short: name, phone, email and unit type of interest are usually enough, plus the consent your market's privacy law requires. Enquiries should reach the sales team at once, with the channel they came from (ads, social, search), so marketing spend goes where it works.",
          ],
          links: [{ label: "Real estate website design service", href: "/en/services/real-estate-website-design" }],
        },
        {
          h2: "Fast and smooth on a phone",
          body: [
            "Most visitors arriving from ads and social media open the site on a phone. Video and motion should be prepared to run smoothly there, with heavy scenes lightened on weaker devices. A beautiful site that opens late wastes part of the ad budget.",
          ],
        },
        {
          h2: "Film and motion should serve the story",
          body: [
            "Scroll-driven video, 3D and motion can make a project felt; but every effect needs a job. Motion that doesn't tell the project only adds loading time.",
            "Before construction starts, a strong launch can be built from renders, plans and AI-driven launch films; the site then grows with real photography as the project rises.",
          ],
        },
        {
          h2: "For foreign buyers",
          body: [
            "If the project is also sold abroad, the site needs more than one language, with price, location and process just as clear in each. Topics such as citizenship by investment deserve their own clear sections.",
            "Fidan Property was built for foreign investors looking for property in Istanbul and Bodrum: that is why it has project search filtered by location, status, type and price, area guides and multilingual content.",
          ],
          links: [{ label: "Guide: a real estate website for foreign buyers", href: "/en/guides/real-estate-website-for-foreign-buyers" }, { label: "Fidan Property case study", href: "/en/work/fidan-property" }],
        },
        {
          h2: "Being found in search",
          body: [
            "People search a project by its name and its district: “project name + district”, “district + homes for sale”. Page titles, descriptions, image alt text and structured data should answer those searches, and the sitemap should be submitted to Google Search Console.",
          ],
        },
        {
          h2: "Pre-launch checklist",
          body: ["Before launch day, check all of these:"],
          list: [
            "The first screen makes the project's name, place and idea clear at a glance.",
            "Land, blocks, number of homes, unit types and completion date are written on the page.",
            "The enquiry form is one tap away on phone and desktop.",
            "The form is short, has the required consent and reaches the sales team at once.",
            "The site opens fast on a phone; video and motion run smoothly.",
            "Location details are verified and the map works.",
            "If foreign buyers are a target, the other languages are complete.",
            "Page titles, descriptions and the sitemap are ready for search engines.",
          ],
        },
      ],
    },
    {
      key: "custom-ai-agent",
      slug: "what-is-a-custom-ai-agent",
      title: "What Is a Custom AI Agent? How to Start",
      description:
        "What is a custom AI agent and how is it different from a chatbot? Its parts, which work AI can take over, multi-agent systems and how to start small.",
      h1: "What is a custom AI agent, and what can it do for your business?",
      lead: "A decision to “use AI” often starts with a chat window and stays there. A custom AI agent carries a piece of work from start to finish: it uses its tools, checks its own output and stops where approval is needed. This guide covers the difference, the parts and how to begin.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "ai",
      work: ["modd-ai", "web-development-agent"],
      sources: [{ label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" }],
      keywords: ["what is an AI agent", "custom AI agent development", "AI agents for business", "multi-agent system", "AI workflow automation", "hire AI agent developer"],
      faq: [
        { q: "Is an AI agent the same as a chatbot?", a: "No. A chatbot answers questions; an agent carries out a task step by step, uses its tools, checks its output and stops where approval is needed." },
        { q: "What tools can an AI agent connect to?", a: "Files, databases, calendars, email, social accounts and most systems with an API. Which tool it may use, and with what permission, is defined up front." },
        { q: "Does an AI agent make sense for a small business?", a: "If there is a task repeated every week with rules you can describe, yes. Start with that one task and look at the result." },
      ],
      sections: [
        {
          h2: "Chatbot or agent",
          body: [
            "An off-the-shelf chatbot answers questions; the work is still yours. An agent moves step by step toward a goal: it reads the brief, finds what it needs, uses its tools, produces the result, checks it against its rules and records it.",
            "The difference is the one between an answer and a job done. A chatbot suggests how to write a post; an agent writes the post in the brand's voice, prepares the visual brief, checks it against banned phrases and puts it up for approval.",
          ],
          table: {
            caption: "An off-the-shelf chatbot and a custom AI agent",
            rows: [
              ["", "Off-the-shelf chatbot", "Custom AI agent"],
              ["What it does", "Answers questions", "Carries out the work step by step"],
              ["Tools", "Usually not connected", "Connects to files, databases, calendars or APIs with defined permissions"],
              ["Brand knowledge", "Answers from general knowledge", "Keeps the brand's voice, rules and past work in memory"],
              ["Checks", "The user checks the output", "Output is checked against the rules before release"],
              ["Irreversible steps", "Left to the user", "Never run without human approval"],
            ],
          },
        },
        {
          h2: "The parts of an agent",
          body: ["A working agent is made of a few parts:"],
          list: [
            "Instructions: what the job is, its rules and what counts as good.",
            "Tools: the systems it connects to, such as files, a database, a calendar or a social account.",
            "Memory: the brand's voice, past work and patterns that have worked.",
            "Review: checking the output against the rules before it goes anywhere.",
            "Human approval: a gate before any step that can't be undone (publishing, sending, paying).",
          ],
        },
        {
          h2: "Which work suits an agent?",
          body: [
            "The best candidates are repeated, rule-describable, multi-step tasks: drafting content from a brief, sorting incoming requests, preparing regular reports, running a web project from discovery to launch with the same discipline every time.",
            "What stays with people is just as clear: strategy, the final call, client relationships and what the brand says on sensitive topics. A good system draws that line from the start.",
          ],
        },
        {
          h2: "Roles, not one model: multi-agent systems",
          body: [
            "Splitting complex work into roles gives more reliable results than loading it onto one model. Each role has a defined input, output and check, so a mistake is caught where it happens.",
            "In ModdTeam, content production is split into strategist, art director, production designer and quality control roles. Each brand's voice, palette and banned phrases live in one memory; every piece is checked against it before release, and nothing leaves without passing the approval gate.",
          ],
          links: [{ label: "ModdTeam case study", href: "/en/work/modd-ai" }],
        },
        {
          h2: "The system should learn as it is used",
          body: [
            "An agent's value should grow over time. If approved patterns go into memory and one-off experiments into a log, the system comes out of every job a little more capable.",
            "Web Development Agent works this way: with routing rules, operational skills and a verified knowledge base it runs web projects from brief to launch and adds what each project teaches to its knowledge base. This portfolio came out of that pipeline.",
          ],
          links: [{ label: "Web Development Agent case study", href: "/en/work/web-development-agent" }],
        },
        {
          h2: "Security and control",
          body: [
            "Giving an agent tools means giving it authority. Secrets such as API keys should sit where the agent can't read them, information should stay separated between brands, and every irreversible step, like publishing or sending, should wait for a person's approval.",
          ],
        },
        {
          h2: "How to start",
          body: ["Rather than a grand transformation plan, start with one small system that works:"],
          list: [
            "Pick one task the team repeats every week.",
            "Write down its input, its output and what a good result looks like.",
            "Build the agent for that task only, with human approval at the end.",
            "Use it for a few weeks and turn its mistakes into rules.",
            "If it works, extend it to the next task.",
          ],
          links: [{ label: "Custom AI agent development service", href: "/en/services/ai-specialist" }],
        },
      ],
    },
    {
      key: "website-cost",
      slug: "website-cost",
      title: "How Much Does a Website Cost in 2026?",
      description:
        "What sets the cost of a website: corporate, launch or e-commerce, template versus custom design, the costs people miss and the brief for an accurate quote.",
      h1: "What drives the cost of a website?",
      lead: "“How much is a website?” has no single answer, because “a website” is not one thing. This guide covers what sets the price, the difference between a template and a custom design, and what to prepare to get an accurate quote.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "web-design",
      work: ["ucay-360", "the-lock", "fidan-property"],
      keywords: ["website cost", "how much does a website cost", "custom website design price", "website design quote", "hire a web designer", "website development cost 2026"],
      faq: [
        { q: "Template or custom design?", a: "A template is faster and usually cheaper, but the brand often bends to the template. A custom design is built from the brand; if standing out, speed and long-term flexibility matter, custom wins." },
        { q: "What should I prepare before asking for a quote?", a: "The site's purpose, its audience, a page list, a few sites you like, the content you have (copy, images, logo) and the launch date you want. The clearer these are, the more accurate the quote." },
        { q: "Are there costs after launch?", a: "Recurring costs such as domain and hosting, plus content updates, new pages and maintenance, planned separately by agreement. A good quote spells these out." },
      ],
      sections: [
        {
          h2: "“A website” is not one thing",
          body: [
            "A five-page corporate site, a launch site with scroll-driven video and a multilingual portfolio with filtered search are different jobs. The first thing that sets the price is the type and scope of the site.",
            "Üçay 360's scroll-driven cinematic opening, The Lock's corporate flow carrying the project, location, films and e-catalogue, and Fidan Property's project search filtered by location, status, type and price are three different workloads.",
          ],
          table: {
            caption: "Three different workloads, from the work on this site",
            rows: [
              ["Kind of site", "Example", "What adds the work"],
              ["Cinematic site that moves with the scroll", "Üçay 360", "Scroll-driven video and scene transitions"],
              ["Project presentation site", "The Lock Adres Barbarossa", "Project, location, films and e-catalogue flow"],
              ["Filterable multilingual portfolio", "Fidan Property", "Location, status, type and price filters; several languages"],
            ],
          },
          links: [{ label: "Üçay 360 case study", href: "/en/work/ucay-360" }, { label: "The Lock case study", href: "/en/work/the-lock" }, { label: "Fidan Property case study", href: "/en/work/fidan-property" }],
        },
        {
          h2: "What mainly drives the price",
          body: ["Behind most quotes are these items:"],
          list: [
            "Number of pages, and how custom each one is.",
            "A template or a design from scratch.",
            "The level of motion, video, 3D and interaction.",
            "Features such as search, filters, forms, accounts or payments.",
            "Number of languages.",
            "Who prepares the content: copy, photography, video, translation.",
            "Whether a content management panel is needed, and who updates it how often.",
            "Timeline: a tight launch date means replanning the work.",
          ],
        },
        {
          h2: "Template versus custom design",
          body: [
            "Templates give a quick start, but structure, motion and detail only go as far as the template allows. Most of the time the brand fits the template, not the other way round.",
            "A custom design grows out of the brand: structure, type, motion and content flow are built for it. When the same person designs and codes, the detail in the design works the same way on the live site.",
          ],
        },
        {
          h2: "Costs people miss",
          body: ["When comparing quotes, check whether these are included:"],
          list: [
            "Domain, hosting and email.",
            "Copywriting, photo and video shoots, translation.",
            "Search basics: page titles, descriptions, sitemap, structured data.",
            "Privacy notice and cookie consent where required.",
            "Maintenance, updates and small changes after launch.",
          ],
        },
        {
          h2: "Why a cheap site can end up expensive",
          body: [
            "A site that opens slowly, breaks on phones or can't be found on Google wastes part of the ad and social budget. Fixing it later is often more work than doing it right the first time.",
            "So weigh the price against the site's job: if a launch site exists to collect enquiries, the form and speed come before the price.",
          ],
        },
        {
          h2: "The brief that gets an accurate quote",
          body: ["A short, clear brief means both the right price and the right work:"],
          list: [
            "The site's one-line purpose and its audience.",
            "A page list and the must-have features.",
            "Three sites you like, and why.",
            "The content you have: logo, copy, images, video.",
            "Number of languages and the launch date you want.",
          ],
          links: [{ label: "How long does it take to build a website?", href: "/en/guides/how-long-does-a-website-take" }, { label: "Hiring someone to build a website: what to check", href: "/en/guides/hiring-someone-to-build-a-website" }],
        },
      ],
    },
    {
      key: "ai-commercial",
      slug: "how-ai-commercials-are-made",
      title: "How Is an AI Commercial Made? The Process",
      description:
        "How an AI commercial or brand film is made: script, storyboard, visual language, production, edit and sound. What works and how to keep a brand consistent.",
      h1: "How is an AI commercial made?",
      lead: "Making a film with AI is not typing a prompt and waiting. A good AI commercial starts with the discipline of a classic production: idea, script, storyboard, light and edit. The models are tools within that process. This guide walks through it step by step.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "ai-art",
      work: ["oneavex-ai-studio", "ecombox"],
      keywords: ["AI commercial", "AI brand film", "AI video production", "AI advertising agency", "AI generated commercial", "hire AI video artist"],
      faq: [
        { q: "Can an AI commercial replace a live shoot?", a: "For some work, yes; for some, no. It is very strong at showing a place that doesn't exist yet, a difficult scene or fast variations; where exact product accuracy is critical, combining it with a shoot is safer." },
        { q: "Will the logo and product look right?", a: "Product and logo accuracy should be planned from the start. Where needed they are placed from real assets, and every frame is checked before release." },
        { q: "Can vertical and horizontal versions be made together?", a: "Yes. If the target formats are set at the storyboard stage, vertical cuts for social and horizontal ones for web or TV can share one visual language." },
      ],
      sections: [
        {
          h2: "Idea first, model second",
          body: [
            "What makes an AI film good is not the model but the idea behind it. The film's one-line idea, what it should make whom feel and what action it should prompt need to be clear at the start.",
            "At Oneavex we join AI video production with the discipline of real cinematography: storyboard, product accuracy, light and edit come first; the models are tools.",
          ],
          links: [{ label: "Oneavex AI Studio", href: "/en/work/oneavex-ai-studio" }],
        },
        {
          h2: "Script and storyboard",
          body: [
            "The script is split into scenes to suit the film's length and format. For each scene, camera angle, movement, light and transition are described on a storyboard. This stage saves the time that would otherwise be lost in production.",
          ],
        },
        {
          h2: "Visual language and brand consistency",
          body: [
            "A brand's films should look like each other: the same palette, the same light, the same tone. So the brand's colours, type and things to avoid are written down before production and every scene is made to those rules.",
            "Text and logo placement need their own care; a misspelled logo or a broken letter makes even the best shot unusable.",
          ],
        },
        {
          h2: "Production, scene by scene",
          body: [
            "Each scene is produced on its own and the best of several variations is chosen. Rather than correcting the same image again and again, a scene is regenerated from a clean description when needed, which keeps quality from degrading pass after pass.",
          ],
        },
        {
          h2: "Edit, sound and finishing",
          body: [
            "Once the scenes are in, the film is built in the edit: rhythm, transitions, music and sound effects. Motion design adds copy, logos and product details; colour grading pulls every scene into one look.",
          ],
        },
        {
          h2: "Formats and release",
          body: ["The film is delivered for where it will run:"],
          list: [
            "Short vertical cuts for Instagram and TikTok.",
            "A horizontal version for the website and YouTube.",
            "Cut-downs of different lengths for ads.",
            "Compressed files that load fast when embedded on a site.",
          ],
          links: [{ label: "AI commercial production service", href: "/en/services/ai-artist" }],
        },
        {
          h2: "Where to be careful",
          body: [
            "Copyright and usage rights, the likeness of real people and an accurate depiction of the product should be agreed up front. AI imagery should not overstate a brand's claims, especially in sectors like real estate where buyers make decisions based on it.",
          ],
          table: {
            caption: "AI production or a traditional shoot?",
            rows: [
              ["Situation", "Better fit"],
              ["The place or building doesn't exist yet", "AI production: scenes built from renders and plans"],
              ["Many formats and variations are needed", "AI production: fast variations in one visual language"],
              ["Exact product accuracy is critical", "AI together with real product images or a shoot"],
              ["Real people and testimonials", "A traditional shoot"],
            ],
          },
          links: [{ label: "Guide: a real estate launch website", href: "/en/guides/real-estate-launch-website" }],
        },
      ],
    },
    {
      key: "corporate-website",
      slug: "what-a-corporate-website-needs",
      title: "What a Corporate Website Needs: A Checklist",
      description:
        "What a corporate website needs: first screen, service structure, sections that build trust, phone speed, SEO and life after launch. Real examples, checklist.",
      h1: "What does a corporate website need?",
      lead: "Most people meet a company on its website first: clients, investors, partners, future hires. A corporate site has to say what the company does within seconds and move the right person to get in touch. Below are the parts of such a site and what to check before launch.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "web-design",
      work: ["dbh-group", "ucay-360", "the-lock"],
      sources: [{ label: "Introduction to structured data (Google Search Central)", url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data" }, { label: "Google Search Console", url: "https://search.google.com/search-console/about" }, { label: "Web Vitals (web.dev, Google)", url: "https://web.dev/articles/vitals" }],
      keywords: ["corporate website", "what a corporate website needs", "corporate website design", "company website design", "business website checklist", "corporate web design Istanbul"],
      faq: [
        { q: "Which pages should a corporate website have?", a: "For most companies: home, services (one page per main service), projects or references, about and contact. A blog or guides section is added when the site should bring in clients from search." },
        { q: "Can a corporate site be a single page?", a: "For one product or one project, yes. When a company offers several services, a page per service works better for visitors and for search engines." },
        { q: "Is a ready-made template enough?", a: "It works when the site has to go live fast. When a company needs to stand apart from its competitors, custom design makes the difference; the website cost guide covers the trade-off." },
      ],
      sections: [
        {
          h2: "The three questions a corporate site answers",
          body: [
            "On the first screen a visitor looks for three answers: what does this company do, who does it do it for, and why should I trust it. Every section on the site should answer one of the three; if it does not, it is taking up space.",
            "The most common problem on corporate sites is describing the industry rather than the company: lines like “quality service” and “customer satisfaction” that any firm could claim. Concrete things stay in mind: how many projects, which fields, which cities, which work.",
          ],
        },
        {
          h2: "The first screen: the company in one scene",
          body: [
            "The first screen should make the company's scale and character felt at once. Sometimes a single strong image does it, sometimes motion does.",
            "On Üçay 360 the opening is a film played by scrolling: from the store to the home, from heat pump to battery, from EV charging to solar panels, every service of the brand in one scene. On DBH Group the group's logo assembles from a mosaic and becomes the stage, so in the first second the visitor knows this is a group working across several fields.",
          ],
        },
        {
          h2: "Service structure: every field gets its place",
          body: [
            "For companies working in several fields, the key decision is how services are grouped. Visitors should find their need in two clicks; the menu should mirror what clients look for, not the company's org chart.",
            "DBH Group's homepage runs the group's six fields (construction, real estate, mining, technology, energy and tourism) as full-screen sections as you scroll. Each field is its own stop with its own image and short text, all under one group identity.",
            "For search engines a page per main service matters too: someone searching for “heat pump”, “solar panels” or “EV charging station” should land on the page about that service, not on a page that names every service in one paragraph.",
          ],
          links: [{ label: "Üçay 360 case study", href: "/en/work/ucay-360" }],
        },
        {
          h2: "Sections that build trust",
          body: ["On a corporate site trust comes from proof, not claims:"],
          list: [
            "Real projects and references: with images and short outcomes where possible.",
            "Real photography: the company's own work, places and people instead of stock images.",
            "Open contact: address, phone, email and a form reachable from every page.",
            "Legal pages: privacy notice and cookie information.",
            "Brochures: a downloadable catalogue or a brand film, if there is one, linked from the site.",
          ],
        },
        {
          h2: "The design language should carry the company's character",
          body: [
            "Colour, type and motion speak about a company before any sentence does. A restrained architectural brand and a young tech brand should not share one language.",
            "On The Lock Adres Barbarossa the project's architecture of stone, light and water sets the site's tone: an opening at sunset, restrained typography and a calm flow carrying the project, the location, the films and the e-catalogue. The calm of the site is part of the project's idea, “timeless architecture within time”.",
          ],
          links: [{ label: "DBH Group case study", href: "/en/work/dbh-group" }],
        },
        {
          h2: "Phones and speed",
          body: [
            "Most visitors to corporate sites arrive on a phone; a design that looks great on desktop but opens slowly on a phone loses the first impression.",
            "Videos and large images carry a site's character, but prepared badly they weigh the page down. Images should be served at the size of the screen, video compressed separately for phones, motion built so it does not strain the device, and everything tried on real phones.",
          ],
        },
        {
          h2: "Ready for search engines and AI search",
          body: ["A site is not found just because it is live. A site built right from the ground up is the base for every later SEO effort:"],
          list: [
            "Each page with its own title and description, the title carrying the phrase the page is searched for.",
            "Text on the page itself, not inside an image or an animation.",
            "Structured data (schema) describing the company, its services and contact details to search engines.",
            "A sitemap and a Google Search Console property.",
            "With several languages, an address per language and the links between them (hreflang).",
            "A robots.txt open to AI search engines such as ChatGPT and Perplexity, so they can read the site.",
          ],
        },
        {
          h2: "After launch",
          body: [
            "A corporate site is not a brochure made once and left. As new projects, news and references are added the site stays current, and search engines notice.",
            "Before launch, settle who updates which content, whose inbox the form messages land in and how visits are measured. If a client's message lands in a box nobody checks, all the work on the site is wasted.",
          ],
        },
        {
          h2: "Pre-launch checklist",
          body: ["Before your corporate site goes live, check:"],
          list: [
            "Does the first screen say what the company does in one sentence?",
            "Does every main service have its own page?",
            "Are real projects and images used?",
            "Is the contact form reachable from every page, and do messages reach the right person?",
            "Does the site open fast on a phone, on mobile data?",
            "Does every page have its own title and description?",
            "Are the privacy and cookie notices in place?",
            "Has the sitemap been submitted to Search Console?",
          ],
          links: [{ label: "Web design service", href: "/en/services/web-design" }],
        },
      ],
    },
    {
      key: "interactive-website",
      slug: "interactive-3d-website",
      title: "Interactive and 3D Websites: When Do They Work?",
      description:
        "When does an interactive or 3D website add value, and when does it get in the way? Scroll stories, WebGL and Three.js scenes, phone performance and SEO.",
      h1: "When does an interactive or 3D website work?",
      lead: "A film that plays as you scroll, particles that follow the cursor, a 3D model turning in the browser. Interactive sites stay in mind, but they are not the right choice for every brand. This guide covers the kinds, when they work and what to watch, with examples from real projects.",
      published: "2026-10-25",
      updated: "2026-12-07",
      service: "web-dev",
      work: ["ala-cekmekoy", "modd-ai-web-experience", "spatial-3d-web"],
      sources: [{ label: "Web Vitals (web.dev, Google)", url: "https://web.dev/articles/vitals" }, { label: "Understand JavaScript SEO basics (Google Search Central)", url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" }, { label: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion" }],
      keywords: ["interactive website", "3D website design", "WebGL website", "Three.js website", "scroll animation website", "creative web developer"],
      faq: [
        { q: "Do 3D websites work on phones?", a: "Built right, yes. The scene is simplified to the phone's power, visitors who prefer reduced motion get a calm version, and it is tested on real devices." },
        { q: "Does an interactive site hurt SEO?", a: "It does when the text is baked into a canvas or a video. With the text on the page itself, served from the server, search engines read the site like any other." },
        { q: "Should every site be interactive?", a: "No. On sites where visitors need to find information fast, heavy motion gets in the way. Interactivity works when it is the best way to show something." },
      ],
      sections: [
        {
          h2: "What makes a site interactive?",
          body: [
            "An interactive site answers the visitor's movement: scroll, cursor, touch. The answer can be as small as a heading easing in, or as large as the whole page moving like a film.",
            "In practice there are three layers: scroll-tied storytelling, video played by scrolling, and 3D scenes drawn in real time in the browser. A project can use one, two or all three.",
          ],
        },
        {
          h2: "Scroll-tied storytelling and video",
          body: [
            "This is the most common layer and often the most efficient. The page tells a story from top to bottom; sections, figures and images enter as you scroll. Libraries such as GSAP and Lenis keep the motion smooth and free of jitter.",
            "On A'lâ Çekmeköy Nefes the project film advances with the scroll; glass panels carry the project's figures (14,300 m² of land, 9 blocks, 72 homes) and its living spaces, with the enquiry form always at hand. The visitor does not watch the film, they move through it at their own pace.",
          ],
          links: [{ label: "A'lâ Çekmeköy Nefes case study", href: "/en/work/ala-cekmekoy" }],
        },
        {
          h2: "WebGL and Three.js: real-time scenes in the browser",
          body: [
            "WebGL lets the browser draw 3D graphics on the graphics card; Three.js is the most widely used library on top of it. With them, particle systems, shader effects and 3D models the visitor can turn run right inside the site.",
            "In MODD-AI Web Experience generative systems form the texture of the page and the scroll sets the timing of the story; the landing is not a brochure but proof of the product itself. The particle scenes on this site's home page are built with the same technology, Three.js and React Three Fiber.",
          ],
          links: [{ label: "MODD-AI Web Experience", href: "/en/work/modd-ai-web-experience" }],
        },
        {
          h2: "3D models and digital twins",
          body: [
            "A place, a building or a product can also be made explorable in the browser. That takes model files (usually GLB) slimmed for the web, a well-planned loading order and data wired into the scene.",
            "In my 3D Web & Digital Twin research I treat a place's digital twin not just as geometry but as a surface where data, state and interaction live in one scene: GLB pipelines, CRM connections and VR/AR surfaces.",
          ],
          links: [{ label: "3D Web & Digital Twin research", href: "/en/work/spatial-3d-web" }],
        },
        {
          h2: "When does it work?",
          body: ["Interactivity adds value when it serves a purpose. Good candidates:"],
          list: [
            "Work that sells a visual experience: residential projects, architecture, automotive, fashion, product launches.",
            "Brands that need to stand apart, where the first impression drives the sale.",
            "Cases where the best way to explain a system or product is to show it.",
            "Short-lived campaign and launch sites.",
          ],
        },
        {
          h2: "When does it get in the way?",
          body: [
            "On information-heavy sites (large product catalogues, content updated often, pages where visitors need to find something fast) heavy motion becomes a burden. There it is better to keep interactivity to small touches.",
          ],
          table: {
            caption: "When does interactivity add value?",
            rows: [
              ["Site", "Interactivity"],
              ["Residential project or product launch", "Strong: the experience is part of what is sold"],
              ["Short-lived campaign", "Strong: the first impression decides"],
              ["Company site", "Measured: on the first screen and in transitions"],
              ["Large catalogue, often-updated content", "Light: speed and findability come first"],
            ],
          },
        },
        {
          h2: "Phone performance",
          body: [
            "Phones are where interactive sites struggle most. A scene that runs smoothly on desktop can stutter on a phone's graphics chip, and some Android graphics processors behave differently.",
            "So the scene should be simplified to the device's power, heavy parts loaded after the first screen, visitors who prefer reduced motion shown a calm version, and the site tried on several real phones before launch. Working in a simulator is not enough.",
          ],
        },
        {
          h2: "Does it clash with search engines?",
          body: [
            "It does not have to. The trouble starts when text is baked into a canvas or a video: search engines and AI bots cannot read writing inside a picture.",
            "Built right, the scene is one layer and the text another: headings, descriptions and project details sit on the page itself, ready from the server. On this site the text beside every 3D scene is served that way, and Google can read the site without running the animations.",
          ],
        },
        {
          h2: "The right brief",
          body: ["Before talking about an interactive site, settling these speeds things up:"],
          list: [
            "What should visitors do after the site: fill a form, call, buy?",
            "Is the material ready: renders, video, 3D models, photography?",
            "Do most visitors come on a phone?",
            "Is it for a short launch, or a corporate site used for years?",
            "A few example sites you like and dislike.",
          ],
          links: [{ label: "Web development service: Next.js, WebGL and 3D web", href: "/en/services/web-development" }],
        },
      ],
    },
  ],
};

// Guides kept in their own files, newest last.
tr.items.push(...hiringGuides.tr, ...realEstateGuides.tr);
en.items.push(...hiringGuides.en, ...realEstateGuides.en);

tr.items.push({
  "key": "property-film-assets",
  "slug": "gayrimenkul-tanitim-filmi-icin-gerekli-gorseller",
  "title": "Gayrimenkul tanıtım filmi için hangi görseller gerekir?",
  "h1": "Gayrimenkul tanıtım filmi için hangi görseller gerekir?",
  "description": "Mimari render, kat planı ve marka dosyalarını bir konut projesinin AI tanıtım filmi için nasıl hazırlarsın? Örnek brief ve teslim listesi.",
  "lead": "Başlangıç için projenin onaylı dış cephe görselini, filmde göstermek istediğin alanların renderlarını ve logonu bir araya getir. Her görselin yanına neyi gösterdiğini ve hangi detayların aynen korunacağını yaz.",
  "published": "2026-12-13",
  "updated": "2026-12-13",
  "service": "ai-art",
  "work": [
    "oneavex-ai-studio"
  ],
  "keywords": [
    "gayrimenkul tanıtım filmi",
    "mimari renderdan video",
    "konut projesi film briefi"
  ],
  "faq": [
    {
      "q": "Dosyaları nasıl onaya hazırlamalıyım?",
      "a": "Güncel renderları tek klasörde topla. Dosya adlarına blok, açı ve sürümü yaz. Satış ekibinden biriyle görüntüleri ve son karedeki iletişim bilgisini birlikte onayla."
    }
  ],
  "sections": [
    {
      "h2": "Renderları sahneye göre nasıl seçerim?",
      "body": [
        "Önce izleyicinin neyi hatırlamasını istediğini seç. Örneğin avlu öne çıkacaksa bir genel yerleşim ve avluyu insan ölçeğinde gösteren bir açı gönder. İki açı aynı tasarım sürümünden gelsin. Kat planını da ekle ki avlunun hangi blokların arasında olduğu anlaşılabilsin."
      ]
    },
    {
      "h2": "Henüz çekim yoksa ne gönderebilirim?",
      "body": [
        "Onaylı renderları başlangıç noktası olarak kullan. Referans fotoğraflarını ayrı bir klasöre koy ve her birine neden seçildiğini yaz. Örneğin başka bir projenin akşam fotoğrafı ışık için referans olabilir. O fotoğraftaki deniz manzarasının senin projene ait olmadığı açık olsun."
      ]
    },
    {
      "h2": "Dikey ve yatay film için brief nasıl değişir?",
      "body": [
        "Filmin gösterileceği yerleri ilk gün belirt. Telefon ekranındaki dikey kadraj, geniş bir cephede iki yan bloğu kesebilir. Önemli iki cephe varsa, bunları iki ayrı planda göstermeyi storyboard aşamasında kararlaştır. Son kare için logo, proje adı ve iletişim adresini gönder."
      ]
    }
  ]
});

en.items.push({
  "key": "property-film-assets",
  "slug": "images-for-a-property-launch-film",
  "title": "Which images do I need for a property launch film?",
  "h1": "Which images do I need for a property launch film?",
  "description": "Prepare architectural renders, floor plans and brand files for an AI property film, with a practical brief for horizontal and vertical edits.",
  "lead": "Start with an approved exterior view, renders of the spaces the film will feature and the project logo. Label each view with its location and the architectural details the film must preserve.",
  "published": "2026-12-13",
  "updated": "2026-12-13",
  "service": "ai-art",
  "work": [
    "oneavex-ai-studio"
  ],
  "keywords": [
    "property launch film",
    "architectural renders to video",
    "property video brief"
  ],
  "faq": [
    {
      "q": "How should I prepare files for approval?",
      "a": "Gather the current renders in one folder. Name each file by building, view and revision. Have the sales team confirm the visuals and contact details for the closing frame."
    }
  ],
  "sections": [
    {
      "h2": "Which renders should I choose?",
      "body": [
        "Choose what viewers should remember. For a courtyard-led story, send a site overview and a view of the courtyard at eye level. Use the same design revision for both. Include a plan so the editor can locate the courtyard between the right buildings."
      ]
    },
    {
      "h2": "What if there is no footage yet?",
      "body": [
        "Use approved architectural renders as the starting material. Put mood references in a separate folder and explain what each illustrates. A dusk photograph from another development can guide lighting. Mark its sea view as belonging to the reference location."
      ]
    },
    {
      "h2": "What changes for a vertical cut?",
      "body": [
        "List the screens where the film will play before approving the storyboard. A vertical crop of a wide elevation may lose a building on each side. If both elevations matter, plan a separate shot for each. Supply the logo, project name and contact destination for the closing frame."
      ]
    }
  ]
});


// The platform's articles (how-to, buying decision and craft lines), one file per batch.
for (const batch of [trafficGuidesA, trafficGuidesB, clientGuidesA, clientGuidesB, expertGuidesA, expertGuidesB]) {
  tr.items.push(...batch.tr);
  en.items.push(...batch.en);
}

// Drafts stay in the files and out of the site; an article only goes live with its pair.
const liveKeys = (items: Guide[]) => new Set(items.filter((g) => g.status !== "draft").map((g) => g.key));
const both = (() => {
  const a = liveKeys(tr.items);
  const b = liveKeys(en.items);
  return new Set([...a].filter((k) => b.has(k)));
})();
tr.items = tr.items.filter((g) => both.has(g.key));
en.items = en.items.filter((g) => both.has(g.key));

export const guides: Record<Locale, Guides> = { tr, en };

export const guidePath = (locale: Locale, slug?: string) =>
  slug ? `/${locale}/${guides[locale].base}/${slug}` : locale === "tr" ? "/tr/medya" : "/en/media";

// Words in the article body, and reading time at a steady 200 words a minute.
export const wordCount = (g: Guide) =>
  [g.lead, ...g.sections.flatMap((s) => [...s.body, ...(s.list ?? []), ...(s.steps ?? []), ...(s.table?.rows.flat() ?? [])])]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
export const readingMinutes = (g: Guide) => Math.max(1, Math.round(wordCount(g) / 200));

// Anchor id for a section heading, for the table of contents.
export const sectionId = (h2: string) =>
  h2
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const getGuide = (locale: Locale, slug: string) => guides[locale].items.find((g) => g.slug === slug);

export function guideAlternates(key: string) {
  const tr = guides.tr.items.find((g) => g.key === key)!;
  const en = guides.en.items.find((g) => g.key === key)!;
  return { tr: guidePath("tr", tr.slug), en: guidePath("en", en.slug), "x-default": guidePath("tr", tr.slug) };
}

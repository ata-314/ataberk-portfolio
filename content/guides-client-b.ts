import type { Guide } from "@/content/guides";

// Buying-decision articles, second set: what moves the cost of interactive
// sites and AI automation, how a custom agent engagement runs, the sales tools
// of a property site, and lead automations that stay inside consent rules.
// No amounts anywhere: the site never states prices. Third-party facts were
// read on the makers' and regulators' own pages on 2026-12-18 (see `sources`).

const PUBLISHED = "2026-12-19";

const tr: Guide[] = [
  {
    key: "interactive-website-cost",
    slug: "interaktif-web-sitesi-maliyeti",
    title: "İnteraktif Web Sitesi Yapım Maliyeti: Neye Göre Değişir?",
    description:
      "İnteraktif, 3D ve WebGL siteyi standart siteden pahalı yapan kalemler: 3B varlıklar, shader, hareket, cihaz testi, yedek sürüm ve bakım. Kapsam adımlarıyla.",
    h1: "İnteraktif web sitesi yapım maliyeti neye göre değişir?",
    lead: "İnteraktif bir siteyi standart bir siteden pahalı yapan şey sayfa sayısı değil, üretilen sahne sayısıdır: her 3B model, her özel shader ve kaydırmaya bağlı her sekans ayrı tasarlanır, ayrı optimize edilir ve ayrı cihazlarda denenir. Maliyeti en çok hazır malzemenin durumu, sahnelerin sayısı ve hedeflenen en zayıf cihaz belirler. Aşağıda kalemleri tek tek ve kapsamı nasıl daraltacağını anlatıyorum; rakam vermiyorum, çünkü rakam kapsamdan çıkar.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "web-dev",
    work: ["ala-cekmekoy", "ucay-360", "modd-ai-web-experience"],
    topics: ["web-dev", "webgl", "3d", "motion", "cost"],
    tools: ["website-cost"],
    prompts: ["web-design"],
    category: "client",
    status: "published",
    keywords: ["interaktif web sitesi yapım maliyeti", "3D web sitesi maliyeti", "WebGL web sitesi fiyat", "interaktif web sitesi fiyatları", "Three.js web sitesi maliyeti", "scroll animasyonlu site maliyeti"],
    sources: [
      { label: "WebGL best practices (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices" },
      { label: "glTF: 3B varlıklar için aktarım biçimi (Khronos Group)", url: "https://www.khronos.org/gltf/" },
      { label: "Core Web Vitals: sayfa deneyimi ölçütleri (web.dev, Google)", url: "https://web.dev/articles/vitals" },
      { label: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/tr/docs/Web/CSS/@media/prefers-reduced-motion" },
    ],
    faq: [
      { q: "İnteraktif site her zaman standart siteden pahalı mı?", a: "Aynı sayfa sayısında çoğu zaman evet, çünkü sahne üretimi, optimizasyon ve cihaz testi eklenir. Ama tek bir güçlü sahnesi olan küçük bir site, onlarca özel sayfası olan standart bir siteden daha az iş çıkarabilir." },
      { q: "Maliyeti düşürmenin en kolay yolu ne?", a: "Sahne sayısını azaltmak ve hazır malzemeyle gelmek. Bir güçlü açılış sahnesi ve sade iç sayfalar, her bölümü hareketli bir siteden daha az iştir." },
      { q: "3B model elimde yoksa ne olur?", a: "Modelin üretilmesi kapsama girer ve ayrı bir kalem olur. Mimari projelerde çoğu zaman bir render modeli vardır, ama o model web için hafifletilmeden kullanılamaz." },
      { q: "Kaydırmayla oynayan video, 3B sahneden daha mı az iş?", a: "Genellikle evet. Görüntü önceden üretildiği için cihazın ekran kartına yük binmez; iş videonun üretimine, sıkıştırılmasına ve kaydırmayla eşlenmesine kayar." },
      { q: "Teklif istemeden önce kapsamı nasıl görebilirim?", a: "Sitedeki ücretsiz web sitesi maliyet aracı, seçtiğin sayfalara ve etkileşim düzeyine göre işin kapsamını çıkarır. Fiyat vermez; teklif konuşmasına hazırlık içindir." },
    ],
    sections: [
      {
        h2: "Standart siteyle fark nerede başlıyor?",
        body: [
          "Standart bir sitede iş, sayfaların tasarlanıp kodlanmasıdır: metin, görsel, form. İnteraktif bir sitede bunların üstüne üretim eklenir. Ekranda dönen model birinin elinden çıkar, ışığı ayarlanır, dosyası küçültülür; kaydırmaya bağlı sekansın her anı planlanır.",
          "Genel fiyat kalemlerini web sitesi fiyatları yazısında, interaktif sitenin ne zaman doğru seçim olduğunu da ayrı bir yazıda anlattım. Bu yazı yalnızca interaktif katmanın eklediği işi açıyor.",
        ],
        table: {
          caption: "Aynı sayfa için standart ve interaktif sitede yapılan iş",
          rows: [
            ["Kalem", "Standart site", "İnteraktif site"],
            ["Görsel malzeme", "Fotoğraf ve hazır görseller", "3B model, render sekansı ya da kaydırmaya göre kurgulanmış video"],
            ["Hareket", "Hazır geçişler", "Sahne sahne tasarlanan zamanlama"],
            ["Kod", "Sayfa bileşenleri", "Bileşenlere ek olarak sahne, shader ve yükleme sırası"],
            ["Test", "Tarayıcı ve ekran boyutu", "Bunlara ek olarak farklı ekran kartları ve zayıf telefonlar"],
            ["Yedek", "Gerekmez", "Hareketsiz ya da sade sürüm ayrıca hazırlanır"],
          ],
        },
        links: [{ label: "Web sitesi fiyatları neye göre değişir?", href: "/tr/rehber/web-sitesi-fiyatlari" }, { label: "İnteraktif ve 3D site ne zaman işe yarar?", href: "/tr/rehber/interaktif-3d-web-sitesi" }],
      },
      {
        h2: "3B varlıklar: model, doku ve hafifletme",
        body: [
          "En büyük değişken çoğu zaman burası. Model elinde hazır mı, yoksa sıfırdan mı üretilecek? Hazırsa bile bir render modeli web için fazla ağırdır: çokgen sayısı düşürülür, dokular küçültülüp sıkıştırılır, dosya web'de yaygın kullanılan glTF/GLB biçimine çevrilir. Khronos Group glTF'i, 3B varlıkların boyutunu ve açılırken gereken işlemi en aza indiren biçim olarak tanımlıyor.",
          "Her ek model bu işi tekrarlatır. Bir binayı dışarıdan gösteren tek model ile her daire tipinin içinde gezilen ayrı modeller arasında büyük bir iş farkı vardır.",
        ],
        list: [
          "Model hazır mı, hangi programda, ne kadar ayrıntılı?",
          "Kaç ayrı model ya da sahne gösterilecek?",
          "Model hareket edecek mi (açılan kapı, ayrışan parçalar) yoksa yalnızca çevrilecek mi?",
          "Malzeme gerçekçi mi olmalı, yoksa stilize bir görünüm yeter mi?",
        ],
      },
      {
        h2: "Özel shader ve gerçek zamanlı sahneler",
        body: [
          "Partiküller, akan yüzeyler, imlece cevap veren dokular hazır bir bileşenle gelmez; ekran kartında çalışan küçük programlar (shader) olarak yazılır. Bu iş hem tasarım hem mühendislik ister ve sonucu ancak denenerek bulunur, bu yüzden tahmini en zor kalemdir.",
          "Bu sitenin ana sayfasındaki partikül sahneler ve MODD-AI Web Experience'taki üretken dokular bu türden. Kapsamı daraltmanın yolu, efektin ne yapacağını baştan tek cümleyle yazmak: “logo partiküllere dağılıp yeniden toplanacak” bir iş tanımıdır, “etkileyici bir açılış” değildir.",
        ],
        links: [{ label: "MODD-AI Web Experience", href: "/tr/work/modd-ai-web-experience" }],
      },
      {
        h2: "Hareket tasarımı ve kaydırma kurgusu",
        body: [
          "Kaydırmaya bağlı bir anlatım, bir filmin kurgusu gibi planlanır: hangi bölümde ne girer, ne kadar kalır, neyle çıkar. Bu plan tasarım aşamasında yapılır, kodda değil. Sekans sayısı arttıkça iş de artar.",
          "A'lâ Çekmeköy Nefes ve Üçay 360'ta açılış, kaydırmayla ilerleyen bir video. Bu yöntemde görüntü önceden üretildiği için cihaza binen yük azalır; iş, videonun üretimine ve kaydırmayla eşlenmesine kayar. Gerçek zamanlı 3B sahneye göre çoğu zaman daha öngörülebilir bir kalemdir.",
        ],
        links: [{ label: "A'lâ Çekmeköy Nefes vaka çalışması", href: "/tr/work/ala-cekmekoy" }, { label: "Üçay 360 vaka çalışması", href: "/tr/work/ucay-360" }],
      },
      {
        h2: "Cihazlar arası performans işi",
        body: [
          "Gerçek zamanlı sahnede bir cihazda çalışan şey diğerinde çalışmayabilir. MDN'in WebGL rehberi, kendi makinendeki sınırların ziyaretçinin cihazındaki sınırlarla aynı olmadığını, yüksek hassasiyetli shader'ların bazı eski mobil donanımlarda içeriğin çalışmasını engellediğini ve doku belleğinin telefonda kıymetli olduğunu yazar.",
          "Bu yüzden teklifte görünmeyen ama gerçek bir kalem vardır: sahnenin birkaç kalite seviyesinde hazırlanması, ağır parçaların ilk ekrandan sonra yüklenmesi ve sitenin gerçek telefonlarda denenmesi. Hedeflediğin en zayıf cihaz ne kadar eskiyse bu kalem o kadar büyür.",
        ],
      },
      {
        h2: "İçerik üretimi kimde?",
        body: [
          "İnteraktif sitede içerik, metin ve fotoğraftan fazlasıdır: render sekansları, kaydırmaya göre üretilmiş video, sahneye girecek rakamlar ve kısa metinler. Bunları kimin hazırlayacağı kapsamın büyük bir bölümünü belirler.",
          "Elinde yalnızca birkaç render varsa eksik görüntüler üretilmek zorundadır. Hazır bir tanıtım filmi varsa o film kaydırmaya uygun kurgulanmamış olabilir; yeniden kurgu ya da yeni üretim gerekir. Malzemeyi konuşmanın başında göstermek, sonradan çıkan sürprizleri önler.",
        ],
      },
      {
        h2: "Yedek sürümler ve yayından sonraki bakım",
        body: [
          "İyi kurulmuş bir interaktif sitenin aslında iki sürümü vardır. Biri sahneyi çalıştırabilen cihazlar için; diğeri çalıştıramayanlar, hareketi azaltmayı tercih eden kullanıcılar ve arama motorları için. İkincisi sade ama eksiksiz olmalıdır: metin, görsel ve form yerinde durur.",
          "Bakım da standart siteden farklıdır. Tarayıcılar ve telefonlar güncellenir, kullanılan kütüphaneler yeni sürüm çıkarır, yeni bir bölüm eklemek yeni bir sahne demektir. Teklifte yayından sonrası için ne öngörüldüğünü sor.",
        ],
        list: [
          "Sahne açılmazsa ziyaretçi ne görecek?",
          "Hareket azaltma tercihi olan kullanıcıya hangi sürüm gösterilecek?",
          "Metinler sayfanın kendisinde mi, yoksa sahnenin içinde mi?",
          "Yayından sonra içerik değişikliğini kim, nasıl yapacak?",
        ],
      },
      {
        h2: "Kapsamı nasıl belirlersin?",
        body: ["Teklif istemeden önce şu sırayla ilerlemek hem doğru teklifi hem doğru işi getirir:"],
        steps: [
          "Sitenin tek işini yaz: form, satın alma, başvuru. Her sahne bu işe göre değerlendirilecek.",
          "Sahneleri say: açılış, bir ürün ya da proje sahnesi, bir kapanış. Her biri ayrı kalemdir.",
          "Her sahne için yöntemi seç: kaydırmayla oynayan video, hareketli sayfa düzeni ya da gerçek zamanlı 3B.",
          "Elindeki malzemeyi listele: model, render, video, logo dosyaları ve hangi biçimde oldukları.",
          "Ziyaretçilerinin hangi cihazlardan geldiğini ve desteklenecek en zayıf cihazı belirle.",
          "Sahne açılmadığında gösterilecek sade sürümü kapsamın içine yaz.",
          "Yayından sonra kimin neyi güncelleyeceğini netleştir.",
        ],
        links: [{ label: "Ücretsiz web sitesi maliyet aracı: kapsamı çıkar", href: "/tr/araclar/web-sitesi-maliyet-hesaplayici" }, { label: "Web geliştirme hizmeti: Next.js, WebGL ve 3B web", href: "/tr/hizmetler/web-gelistirme" }],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Bütçeyi en çok bunlar şişirir:"],
        list: [
          "Her bölüme ayrı bir efekt istemek. Bir güçlü sahne, on vasat sahneden hem daha az iş hem daha akılda kalıcıdır.",
          "Malzemeyi sona bırakmak. Model ya da render geç gelirse sahne iki kez kurulur.",
          "Yalnızca masaüstünde onay vermek. Telefonda çıkan sorun yayından hemen önce fark edilirse düzeltmesi en zor sorundur.",
          "Yedek sürümü kapsam dışı saymak. Sonradan eklenen sade sürüm çoğu zaman yarım kalır.",
          "Referans siteyi gösterip neresini beğendiğini söylememek. Aynı sitede bir kişi tipografiyi, diğeri 3B sahneyi görür.",
        ],
      },
    ],
  },
  {
    key: "ai-automation-cost",
    slug: "kurumsal-yapay-zeka-otomasyon-maliyeti",
    title: "Kurumsal Yapay Zekâ Otomasyon Maliyetleri Nelerdir?",
    description:
      "Kurumsal yapay zekâ otomasyonunun maliyet kalemleri: kurulum, token başına model kullanımı, entegrasyon, veri hazırlığı, değerlendirme, izleme, insan denetimi.",
    h1: "Kurumsal yapay zekâ otomasyon maliyetleri nelerden oluşur?",
    lead: "Bir yapay zekâ otomasyonunun maliyeti iki parçadır: bir kez yapılan kurulum (keşif, entegrasyon, veri hazırlığı, değerlendirme) ve her ay süren işletme (model kullanımı, izleme, bakım, insan denetimi). Model kullanımını sağlayıcılar token başına faturalar; yani aylık tutarı işin hacmi ve her işte modele giden metnin uzunluğu belirler. Bu yazıda kalemleri, kullanımı nasıl tahmin edeceğini ve küçük başlamanın yolunu anlatıyorum. Rakam yok; güncel fiyatlar için sağlayıcıların resmî sayfalarına bağlantı var.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "ai",
    work: ["modd-ai"],
    topics: ["ai-agents", "automation", "cost"],
    tools: [],
    prompts: ["automation", "ai-agents"],
    category: "client",
    status: "published",
    keywords: ["kurumsal yapay zeka otomasyon maliyetleri", "yapay zeka otomasyon fiyat", "AI agent maliyeti", "token maliyeti nasıl hesaplanır", "yapay zeka proje bütçesi", "LLM API maliyeti"],
    sources: [
      { label: "Claude API fiyatlandırma (Anthropic)", url: "https://platform.claude.com/docs/en/about-claude/pricing" },
      { label: "OpenAI API fiyatlandırma", url: "https://developers.openai.com/api/docs/pricing" },
      { label: "Gemini API fiyatlandırma (Google)", url: "https://aistudio.google.com/docs/pricing" },
      { label: "Token sayımı (Anthropic)", url: "https://platform.claude.com/docs/en/build-with-claude/token-counting" },
      { label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { label: "Başarı ölçütlerini tanımlama ve değerlendirme kurma (Anthropic)", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
    ],
    faq: [
      { q: "Token nedir, neden önemli?", a: "Token, modelin işlediği metin parçasıdır. Sağlayıcılar kullanımı token üzerinden faturalar ve girdi ile çıktı tokenlarını ayrı fiyatlar. Aynı metnin kaç token ettiği modele göre değişir; kesin sayıyı sağlayıcının token sayma aracıyla görürsün." },
      { q: "Aylık model faturası sabit olur mu?", a: "Hayır, kullanıma göre değişir. İş hacmi, her işte modele giden metnin uzunluğu ve seçilen model faturayı belirler. Bu yüzden pilot aşamasında gerçek kullanımı ölçmek, tahmin yürütmekten sağlıklıdır." },
      { q: "En büyük kalem her zaman model kullanımı mı?", a: "Hayır. Küçük hacimli işlerde entegrasyon, veri hazırlığı ve çıktıları kontrol eden insanların zamanı model faturasından ağır basabilir. Hacim büyüdükçe model kullanımının payı artar." },
      { q: "Güncel fiyatları nereden öğrenirim?", a: "Yalnızca sağlayıcıların kendi fiyat sayfalarından. Fiyatlar ve modeller sık değişir; bu yazının kaynaklar bölümünde Anthropic, OpenAI ve Google'ın resmî sayfaları var." },
    ],
    sections: [
      {
        h2: "Maliyet iki parçadır: kurulum ve işletme",
        body: [
          "Teklifte gördüğün rakam çoğu zaman yalnızca kurulumdur. Oysa sistem çalışmaya başladıktan sonra her ay ödenen kalemler vardır ve bunların bir kısmı teklifi verene değil, model sağlayıcısına ve kendi ekibinin zamanına gider. İki parçayı baştan ayrı görmek, sonradan gelen sürprizi önler.",
        ],
        table: {
          caption: "Bir yapay zekâ otomasyonunun maliyet kalemleri",
          rows: [
            ["Kalem", "Ne zaman", "Neye göre büyür"],
            ["Keşif ve süreç tasarımı", "Bir kez", "Sürecin karmaşıklığı, istisnaların sayısı"],
            ["Geliştirme ve entegrasyon", "Bir kez", "Bağlanılacak sistem sayısı ve API'lerinin durumu"],
            ["Veri hazırlığı", "Bir kez, sonra güncelleme", "Verinin dağınıklığı ve gizlilik düzeyi"],
            ["Değerlendirme seti", "Bir kez, sonra güncelleme", "Kabul edilebilir hata payı"],
            ["Model kullanımı", "Her ay", "İş hacmi, metin uzunluğu, seçilen model"],
            ["İzleme ve kayıt", "Her ay", "Saklanacak kayıt miktarı ve süresi"],
            ["İnsan denetimi", "Her ay", "Onay gerektiren adımların oranı"],
            ["Bakım", "Sürekli", "Bağlı sistemlerin ve modellerin değişme sıklığı"],
          ],
        },
      },
      {
        h2: "Kurulum: entegrasyon ve veri hazırlığı",
        body: [
          "Bir otomasyonun işe yaraması için şirketin araçlarına bağlanması gerekir: CRM, e-posta, dosya deposu, muhasebe programı. Her bağlantı ayrı iştir. Düzgün belgelenmiş bir API'si olan sistem kolay bağlanır; API'si olmayan ya da yalnızca dışa aktarım veren bir sistem işi büyütür.",
          "Veri hazırlığı çoğu zaman hafife alınır. Modelin doğru cevap vermesi için güncel fiyat listesine, ürün belgelerine, geçmiş yazışma örneklerine ihtiyacı vardır. Bunlar dağınık klasörlerde, çelişen sürümlerde duruyorsa önce toparlanmaları gerekir. Bu iş çoğunlukla şirketin kendi ekibine düşer ve onların zamanı da bir maliyettir.",
        ],
      },
      {
        h2: "Model kullanımı: token başına faturalanır",
        body: [
          "Anthropic, OpenAI ve Google model kullanımını token üzerinden fiyatlar; üçünün fiyat sayfasında da girdi ve çıktı tokenları ayrı fiyatlanır. Girdi, modele gönderdiğin her şeydir: talimatlar, eklenen belgeler, konuşmanın geçmişi, araç tanımları. Çıktı, modelin yazdığıdır.",
          "Agent'lar tek bir soruya göre daha fazla token harcar, çünkü bir işi bitirmek için modeli birkaç kez çağırır ve her çağrıda bağlamın bir kısmı yeniden gider. Anthropic bunu açıkça yazar: agent sistemleri çoğu zaman daha iyi görev başarımı için gecikme ve maliyetten ödün verir. Bazı araçlar ayrıca ücretlendirilir; örneğin Anthropic'in fiyat sayfası web aramasının token ücretine ek olarak arama başına faturalandığını belirtir.",
          "Fiyatları buraya yazmıyorum: modeller ve fiyatlar sık değişir. Kararını sağlayıcının bugünkü sayfasına bakarak ver.",
        ],
        links: [{ label: "Claude API fiyat sayfası (Anthropic)", href: "https://platform.claude.com/docs/en/about-claude/pricing" }, { label: "OpenAI API fiyat sayfası", href: "https://developers.openai.com/api/docs/pricing" }, { label: "Gemini API fiyat sayfası (Google)", href: "https://aistudio.google.com/docs/pricing" }],
      },
      {
        h2: "Kullanımı nasıl tahmin edersin?",
        body: ["Tahmin için tek bir işi baştan sona ölçmek yeterlidir. Sonrası çarpma işlemidir:"],
        steps: [
          "Otomatikleşecek işin aylık adedini say: kaç talep, kaç belge, kaç rapor.",
          "Gerçek bir örnek seç ve o iş için modele gidecek metni topla: talimatlar, eklenen belgeler, araç tanımları.",
          "Bu metni sağlayıcının token sayma aracından geçir. Anthropic'in token sayımı, bir mesajın kaç token ettiğini göndermeden önce verir.",
          "İşin kaç model çağrısıyla bittiğini say. Bir agent tek işte birkaç çağrı yapar.",
          "Çıktının ortalama uzunluğunu ölç; çıktı tokenı ayrı fiyatlanır.",
          "Bulduğun sayıları aşağıdaki formüle koy ve sağlayıcının fiyat sayfasındaki güncel birim fiyatla çarp.",
          "Pilotu çalıştırdıktan sonra tahmini gerçek kullanım kaydıyla karşılaştır ve düzelt.",
        ],
        code: {
          lang: "text",
          text: "Aylık girdi tokenı = iş adedi × iş başına çağrı × çağrı başına ortalama girdi tokenı\nAylık çıktı tokenı = iş adedi × iş başına çağrı × çağrı başına ortalama çıktı tokenı\n\nAylık model maliyeti = (girdi tokenı × girdi birim fiyatı) + (çıktı tokenı × çıktı birim fiyatı)\n\nBirim fiyatlar: yalnızca sağlayıcının resmî fiyat sayfasından, hesap yaptığın gün.",
        },
      },
      {
        h2: "Değerlendirme ve izleme",
        body: [
          "Bir otomasyonun “çalışıyor” olduğunu söyleyebilmek için ölçü gerekir. Anthropic'in rehberi işe başarı ölçütünü tanımlayarak, sonra bu ölçüte göre değerlendirme kurarak başlamayı önerir. Pratikte bu, gerçek işlerden seçilmiş bir örnek setidir: girdi, beklenen çıktı ve kabul ölçütü. Talimat ya da model her değiştiğinde set yeniden çalıştırılır.",
          "Bu setin hazırlanması kurulum maliyetidir; her çalıştırılması da model kullanımıdır. Yayından sonra izleme eklenir: hangi iş kaç token harcadı, hangi adımda hata çıktı, insan hangi çıktıyı düzeltti. Bu kayıtlar olmadan ne maliyeti ne kaliteyi yönetebilirsin.",
        ],
      },
      {
        h2: "İnsan denetimi ve bakım",
        body: [
          "Geri alınamayan adımlar (müşteriye giden e-posta, yayınlanan içerik, ödeme) insan onayından geçmelidir. Bu onay bir maliyettir: birinin düzenli olarak ayırdığı zaman. Kurduğum ModdTeam'de onay kapısından geçmeden hiçbir içerik dışarı çıkmıyor; bu bir tasarım kararı ve işletme maliyetinin bilinen bir parçası.",
          "Bakım tarafında üç şey değişir: bağlı sistemler (API güncellenir), modeller (sağlayıcı yeni sürüm çıkarır, eskisini kullanımdan kaldırır) ve işin kendisi (fiyat listesi, ürünler, kurallar). Her biri talimatların ve değerlendirme setinin güncellenmesini ister.",
        ],
        links: [{ label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" }],
      },
      {
        h2: "Maliyeti düşüren tasarım kararları",
        body: ["Model faturası büyük ölçüde sistemin nasıl kurulduğuna bağlıdır. Sağlayıcıların kendi fiyat sayfalarında yer alan seçenekler:"],
        list: [
          "İşe uygun en küçük model: fiyat sayfalarında küçük modellerin token fiyatı büyüklerden düşüktür. Sınıflama gibi basit adımları küçük modele, zor kararı büyük modele ver.",
          "Önbellekleme: tekrar eden uzun girdiler (talimatlar, sabit belgeler) için üç sağlayıcı da ayrı, indirimli bir önbellek fiyatı listeler.",
          "Toplu işleme: cevabı hemen gerekmeyen işler için üç sağlayıcının da daha düşük fiyatlı bir toplu işleme seçeneği vardır.",
          "Kısa bağlam: her çağrıya bütün belgeyi değil, o adım için gereken kısmı göndermek.",
          "En basit çözüm: Anthropic'in önerisi, mümkün olan en basit çözümle başlayıp karmaşıklığı yalnızca gerektiğinde artırmaktır. Tek bir model çağrısıyla çözülen işe agent kurmak gereksiz harcamadır.",
        ],
      },
      {
        h2: "Küçük başlamak",
        body: ["Büyük bir dönüşüm bütçesi yerine, maliyeti ölçülebilen tek bir işle başlamak daha güvenlidir:"],
        steps: [
          "Düzenli tekrar eden, kuralı tarif edilebilen tek bir iş seç.",
          "O işin geçmişinden gerçek örnekler topla; bu senin ilk değerlendirme setin.",
          "Sistemi yalnızca bu iş için kur, insan onayını sona koy.",
          "Bir süre gerçek işlerle çalıştır; token kullanımını, hataları ve onay için harcanan zamanı kaydet.",
          "Gerçek sayılarla işletme maliyetini çıkar ve ikinci işe genişleyip genişlemeyeceğine karar ver.",
        ],
        links: [{ label: "Özel AI agent nedir, nasıl kurulur?", href: "/tr/rehber/ozel-ai-agent-nedir" }, { label: "Yapay zekâ ve AI agent geliştirme hizmeti", href: "/tr/hizmetler/yapay-zeka-uzmani" }],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Bütçeyi en çok bunlar bozar:"],
        list: [
          "Yalnızca kurulum fiyatına bakmak, aylık işletme kalemlerini sormamak.",
          "Model faturasını demo kullanımına göre tahmin etmek; demo ile gerçek hacim aynı şey değildir.",
          "Veri hazırlığını iş listesine yazmamak.",
          "Değerlendirme seti olmadan yayına çıkmak; kalite düştüğünde nedenini bulmak zorlaşır.",
          "Her işi en büyük modelle çalıştırmak.",
          "İnsan onayını “sonra kaldırırız” diye plansız bırakmak.",
        ],
      },
    ],
  },
  {
    key: "ai-agent-engagement",
    slug: "sirketlere-ozel-ai-agent-gelistirme",
    title: "Şirketlere Özel AI Agent Geliştirme: Süreç Nasıl İşler?",
    description:
      "Şirkete özel AI agent geliştirme süreci: keşif, ilk işin seçimi, veri ve erişim, güvenlik ve yetkiler, onay kapıları, pilot, devir teslim ve senden beklenenler.",
    h1: "Şirketlere özel AI agent geliştirme süreci nasıl işler?",
    lead: "Şirkete özel bir AI agent geliştirmek, bir model seçmekten çok bir iş sürecini tarif etmektir: keşifte iş dinlenir, tek bir süreç seçilir, agent'ın göreceği veri ve kullanacağı yetkiler belirlenir, geri alınamayan adımlara onay kapısı konur, pilot gerçek işlerle denenir ve sistem belgeleriyle devredilir. Şirketten beklenen üç şey vardır: süreci bilen bir kişi, gerçek örnekler ve sınırlı ama gerçek erişim. Aşağıda aşamaları ve her aşamada senin tarafında ne olması gerektiğini anlatıyorum.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "ai",
    work: ["modd-ai", "web-development-agent"],
    topics: ["ai-agents", "automation", "productivity"],
    tools: [],
    prompts: ["ai-agents", "automation"],
    category: "client",
    status: "published",
    keywords: ["şirketlere özel AI agent geliştirme", "kurumsal AI agent", "AI agent geliştirme süreci", "yapay zeka ajanı geliştirme", "şirket içi yapay zeka asistanı", "AI agent projesi nasıl yapılır"],
    sources: [
      { label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { label: "Başarı ölçütlerini tanımlama ve değerlendirme kurma (Anthropic)", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
      { label: "6698 sayılı Kişisel Verilerin Korunması Kanunu (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf" },
    ],
    faq: [
      { q: "Projeye başlamak için elimde ne olmalı?", a: "Otomatikleşmesini istediğin tek bir iş, o işi bugün yapan bir kişi ve işin geçmişinden gerçek örnekler. Teknik hazırlık bunlardan sonra gelir." },
      { q: "Agent şirketin bütün verisini görmek zorunda mı?", a: "Hayır, görmemeli. Agent yalnızca seçilen işin gerektirdiği veriye, mümkün olan en dar yetkiyle erişir. Kişisel veri varsa hangi verinin neden işlendiği baştan yazılır." },
      { q: "Agent kendi başına e-posta gönderebilir mi?", a: "Teknik olarak evet, ama ilk sürümde göndermemeli. Dışarı çıkan her adım önce taslak olarak insan onayına gelir; hangi adımların onaysız çalışabileceğine pilot sonuçlarına bakarak karar verilir." },
      { q: "Proje bitince sistem kimde kalır?", a: "Bunu sözleşmede netleştir: talimatlar, kod, değerlendirme seti ve hesaplar kimin adına. Model sağlayıcı hesabının şirketin kendi adına açılması, faturayı ve veriyi şirketin kontrolünde tutar." },
      { q: "Ekibim teknik değilse sistemi kullanabilir mi?", a: "Evet, eğer devir teslimde bir kullanım belgesi ve agent'ın kurallarını düz yazıyla değiştirmenin yolu teslim edildiyse. Bunu teslim listesine yazdır." },
    ],
    sections: [
      {
        h2: "Bu iş bir yazılım alımı değil, bir süreç tarifidir",
        body: [
          "Hazır bir ürün satın aldığında ürün bellidir, sen ona uyarsın. Özel bir agent'ta tersi olur: önce şirketteki iş tarif edilir, sistem ona göre kurulur. Bu yüzden projenin kalitesini en çok, işin ne kadar iyi anlatıldığı belirler.",
          "Agent'ın ne olduğunu, chatbot'tan farkını ve parçalarını ayrı bir yazıda anlattım. Burada konu işbirliğinin kendisi: hangi aşamalar var, kim ne getirir, ne teslim edilir.",
        ],
        links: [{ label: "Özel AI agent nedir, nasıl kurulur?", href: "/tr/rehber/ozel-ai-agent-nedir" }],
      },
      {
        h2: "Keşif: işi bugün yapan kişiyle oturmak",
        body: [
          "Keşifte teknoloji konuşulmaz, iş konuşulur. İşi bugün yapan kişi bir örneği baştan sona gösterir: talep nereden gelir, hangi dosyaya bakılır, hangi karar verilir, sonuç nereye yazılır. Yazılı prosedür ile gerçekte yapılan farklı olabilir; agent gerçekte yapılana göre kurulmalıdır.",
          "Bu aşamanın çıktısı kısa bir belgedir: işin adımları, her adımın girdisi ve çıktısı, istisnalar ve “iyi sonuç” tanımı. Anthropic'in rehberi de aynı yerden başlar: önce başarı ölçütü tanımlanır, sonra ona göre değerlendirme kurulur.",
        ],
        list: [
          "Bu iş ne sıklıkla yapılıyor ve ne kadar sürüyor?",
          "Hangi adımlar her seferinde aynı, hangileri yoruma bağlı?",
          "Yanlış yapıldığında ne olur, kim fark eder?",
          "Hangi adım geri alınamaz?",
        ],
      },
      {
        h2: "İlk süreci seçmek",
        body: [
          "İlk iş küçük ve sıradan olmalı. Amaç şirketin en büyük sorununu çözmek değil, sistemin şirketin verisi ve ekibiyle çalıştığını görmektir. Anthropic'in önerisi de bu yöndedir: mümkün olan en basit çözümü bul, karmaşıklığı yalnızca gerektiğinde artır.",
        ],
        table: {
          caption: "İlk iş için iyi ve kötü adaylar",
          rows: [
            ["Ölçüt", "İyi aday", "Kötü aday"],
            ["Sıklık", "Düzenli tekrar eder", "Yılda birkaç kez yapılır"],
            ["Kural", "Adımları yazıya dökülebilir", "Her seferinde farklı bir yargı ister"],
            ["Örnek", "Geçmiş işlerden örnek toplanabilir", "Kayıt tutulmamış"],
            ["Hata bedeli", "Hata fark edilir ve düzeltilir", "Hata hukuki ya da mali sonuç doğurur"],
            ["Erişim", "Bir ya da iki sisteme bağlanmak yeter", "Çok sayıda sistem, bazılarının API'si yok"],
          ],
        },
      },
      {
        h2: "Veri ve erişim: şirketin sağlaması gerekenler",
        body: [
          "Agent, kendisine verilmeyen bilgiyi bilemez ve bağlanamadığı sistemde iş yapamaz. Bu yüzden projenin hızı büyük ölçüde şirketin hazırlığına bağlıdır. Başlamadan önce şunların hazır olması işi kolaylaştırır:",
        ],
        list: [
          "Süreç sahibi: işi bilen, soruları cevaplayacak ve çıktıları değerlendirecek tek bir kişi.",
          "Gerçek örnekler: geçmiş taleplerden, cevaplardan, raporlardan seçilmiş ve gerekiyorsa anonimleştirilmiş bir set.",
          "Kurallar: fiyat listesi, ürün belgeleri, yazışma dili, yasaklı ifadeler. Güncel ve tek sürüm.",
          "Erişim: bağlanılacak sistemler için ayrı açılmış, yetkisi sınırlı kullanıcı ya da API anahtarı.",
          "Deneme ortamı: mümkünse canlı sistemin bir kopyası ya da zarar veremeyeceği bir hesap.",
          "Bilgi işlem ve hukuk tarafında birer muhatap: erişim ve kişisel veri soruları onlara gider.",
        ],
      },
      {
        h2: "Güvenlik ve yetkiler",
        body: [
          "Agent'a araç vermek yetki vermektir. Kural basit: agent yalnızca işin gerektirdiğini görür ve yapar. Okuması yeten yerde yazma yetkisi verilmez; bir klasöre bakması yeten yerde bütün depo açılmaz. API anahtarları talimatların ve çıktıların içinde değil, agent'ın okuyamadığı bir yerde tutulur.",
          "Anthropic, agent'ların korumalı deneme ortamlarında kapsamlı biçimde test edilmesini ve uygun sınırlarla çalıştırılmasını önerir. Kişisel veri işleniyorsa hukuki taraf da vardır: KVKK'nın 12. maddesi veri sorumlusunu gerekli teknik ve idari tedbirleri almakla yükümlü kılar; veri onun adına başka biri tarafından işleniyorsa bu tedbirlerden o kişiyle birlikte sorumludur. Model yurt dışındaki bir sağlayıcıda çalışıyorsa yurt dışına aktarım kurallarını (madde 9) hukukçunla konuş.",
          "ModdTeam'de markalar birbirinden yalıtılmış durumda ve onay kapısından geçmeden hiçbir içerik dışarı çıkmıyor. Aynı ilke şirket içinde departmanlar ya da müşteriler için de geçerlidir.",
        ],
        list: [
          "Her araç için ayrı, en dar yetkili hesap.",
          "Gizli anahtarlar agent'ın bağlamının dışında.",
          "Agent'ın yaptığı her işlemin kaydı: ne zaman, hangi araçla, hangi sonuçla.",
          "Dışarıdan gelen metnin (e-posta, web sayfası) talimat sayılmaması.",
          "Yetkilerin projenin sonunda gözden geçirilmesi ve gereksiz olanların kapatılması.",
        ],
        links: [{ label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" }],
      },
      {
        h2: "Onay kapıları",
        body: [
          "Onay kapısı, agent'ın durup bir insana sorduğu yerdir. Anthropic bunu agent tasarımının bir parçası olarak anlatır: agent kontrol noktalarında ya da bir engelle karşılaştığında insan geri bildirimi için durabilir. Kapıların nerede olacağı keşifte belirlenir, sonradan eklenmez.",
        ],
        table: {
          caption: "Hangi adımı agent yapar, hangisi onay bekler?",
          rows: [
            ["Adım", "Agent", "İnsan"],
            ["Talebi okumak ve sınıflamak", "Yapar", "Örnekleme ile kontrol eder"],
            ["Bilgi toplamak, taslak yazmak", "Yapar", "Taslağı görür"],
            ["Müşteriye e-posta göndermek", "Taslağı hazırlar", "Onaylar ve gönderir"],
            ["Kayıt silmek, ödeme, yayın", "Yapmaz ya da önerir", "Karar verir"],
            ["Kural dışı durum", "Durur ve sorar", "Yönlendirir"],
          ],
        },
      },
      {
        h2: "Pilot ve değerlendirme",
        body: [
          "Pilot, sistemin gerçek işlerle ama dar bir alanda çalıştığı dönemdir. Keşifte toplanan örnekler burada işe yarar: agent aynı işleri yapar, çıktısı süreç sahibinin beklediğiyle karşılaştırılır. Her hata bir kurala dönüşür ve örnek setine eklenir.",
          "Pilotun sonunda üç soruya cevap verilmiş olmalı: çıktı kabul edilebilir mi, insan onayı ne kadar zaman alıyor ve sistem hangi durumlarda duruyor. Web Development Agent bu mantıkla çalışıyor: görev yönlendirme kuralları, operasyonel beceriler ve doğrulanmış bir bilgi tabanı var; her projeden öğrenilen bilgi tabanına ekleniyor.",
        ],
        links: [{ label: "Web Development Agent vaka çalışması", href: "/tr/work/web-development-agent" }],
      },
      {
        h2: "Devir teslim: elinde ne kalmalı?",
        body: ["Proje bittiğinde sistem, onu kuran kişi olmadan da çalışabilmeli. Teslim listesinde şunları iste:"],
        list: [
          "Agent'ın talimatları ve kuralları, düz yazıyla okunur ve değiştirilebilir biçimde.",
          "Bağlı sistemlerin ve verilen yetkilerin listesi.",
          "Değerlendirme seti ve nasıl çalıştırılacağı.",
          "Kullanım belgesi: günlük kullanım, onay akışı, bir şey ters gittiğinde ne yapılacağı.",
          "Hesapların sahipliği: model sağlayıcı, barındırma ve kayıtlar kimin adına.",
          "Aylık işletme kalemlerinin dökümü.",
        ],
        links: [{ label: "Kurumsal yapay zekâ otomasyon maliyetleri", href: "/tr/rehber/kurumsal-yapay-zeka-otomasyon-maliyeti" }, { label: "Yapay zekâ ve AI agent geliştirme hizmeti", href: "/tr/hizmetler/yapay-zeka-uzmani" }],
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Şirket tarafında projeyi en çok bunlar tıkar:"],
        list: [
          "İlk iş olarak en karmaşık süreci seçmek.",
          "Süreç sahibini projeye dahil etmemek; kararlar işi yapmayan kişilerce verilir.",
          "Agent'a bir yöneticinin kendi hesabıyla erişim vermek.",
          "Örnek toplamadan başlamak; “iyi sonuç” herkesin kafasında farklı kalır.",
          "Onay kapısını pilot bitmeden kaldırmak.",
          "Devir teslimi yalnızca çalışan sistem saymak, belge ve hesap sahipliğini sormamak.",
        ],
      },
    ],
  },
  {
    key: "real-estate-sales-tools",
    slug: "gayrimenkul-projesi-interaktif-satis-sitesi",
    title: "Gayrimenkul Projeleri İçin İnteraktif Satış Sitesi",
    description:
      "Gayrimenkul projesinde interaktif satış sitesinin araçları: daire bulucu, kat planları, 3D ve 360 tur, müsaitlik, talep formu, CRM aktarımı ve güncel veri.",
    h1: "Gayrimenkul projeleri için interaktif satış sitesi nasıl kurulur?",
    lead: "İnteraktif satış sitesi, alıcının projeyi yalnızca izlemediği, kendi dairesini aradığı sitedir: oda sayısına, kata ve cepheye göre süzer, kat planını açar, binayı ya da daireyi 3B ya da 360 derece gezer ve ilgilendiği daireyle birlikte talep bırakır. Sitenin değeri arkasındaki verinin güncelliğine bağlıdır; satılmış bir daireyi müsait gösteren site satış ekibine yük olur. Bu yazıda araçları tek tek, talebin CRM'e nasıl aktarılacağını ve geliştiricinin hangi veriyi güncel tutması gerektiğini anlatıyorum.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "real-estate",
    work: ["fidan-property", "spatial-3d-web"],
    topics: ["real-estate", "web-dev", "3d", "architecture", "marketing"],
    tools: ["website-cost"],
    prompts: ["real-estate", "web-design"],
    category: "client",
    status: "published",
    keywords: ["gayrimenkul projeleri için interaktif satış sitesi", "daire bulucu", "konut projesi interaktif site", "interaktif kat planı", "360 sanal tur konut projesi", "gayrimenkul CRM entegrasyonu"],
    sources: [
      { label: "6698 sayılı Kişisel Verilerin Korunması Kanunu (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf" },
      { label: "Sayfanın yerelleştirilmiş sürümlerini Google'a bildirme (Google Search Central)", url: "https://developers.google.com/search/docs/specialty/international/localized-versions" },
      { label: "glTF: 3B varlıklar için aktarım biçimi (Khronos Group)", url: "https://www.khronos.org/gltf/" },
      { label: "WebGL best practices (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices" },
    ],
    faq: [
      { q: "Daire bulucu her projeye gerekir mi?", a: "Hayır. Az daireli bir projede basit bir liste aynı işi görür. Daire bulucu, alıcının süzmeden aradığını bulamayacağı kadar seçenek olduğunda değer katar." },
      { q: "Fiyatları sitede göstermeli miyim?", a: "Bu bir satış stratejisi kararı. Gösterirsen fiyat verisi de müsaitlik gibi güncel tutulmak zorunda. Göstermezsen formda ilgilenilen dairenin bilgisi satış ekibine gitmeli ki ilk aramada doğru daire konuşulsun." },
      { q: "Müsaitlik CRM'den otomatik gelmeli mi?", a: "CRM'in buna izin veren bir bağlantısı varsa en sağlıklısı bu. Yoksa satış ofisinin güncellediği tek bir tablo da çalışır; önemli olan tek bir doğru kaynağın ve güncellemeden sorumlu bir kişinin olması." },
      { q: "3B tur telefonda çalışır mı?", a: "Model web için hafifletildiyse ve zayıf cihazlar için sade bir sürüm hazırlandıysa evet. Önceden hazırlanmış 360 görüntüler, gerçek zamanlı 3B'ye göre cihazı daha az zorlar." },
    ],
    sections: [
      {
        h2: "Lansman sitesinden farkı ne?",
        body: [
          "Lansman sitesi projeyi anlatır ve talep toplar; ilk ekranı, rakamları, konumu ve formu konut projesi lansman sitesi yazısında anlattım. İnteraktif satış sitesi bunun üstüne bir katman ekler: stok. Alıcı “bu projede bana uygun daire var mı?” sorusunun cevabını sitede kendi bulur.",
          "Bu katman her projeye gerekmez. Daireler henüz listelenmemişken anlatı sitesi yeter. Satış başladığında ve alıcı seçenekleri karşılaştırmak istediğinde satış araçları devreye girer.",
        ],
        table: {
          caption: "Lansman sitesi ve interaktif satış sitesi",
          rows: [
            ["", "Lansman sitesi", "İnteraktif satış sitesi"],
            ["Alıcının sorusu", "Bu proje ne, nerede?", "Bana uygun daire hangisi?"],
            ["İçerik", "Film, rakamlar, plan tipleri, konum", "Bunlara ek olarak daire daire stok"],
            ["Talep", "Projeyle ilgileniyorum", "Şu daireyle ilgileniyorum"],
            ["Veri", "Yayında girilir, ara sıra güncellenir", "Satış süresince sürekli güncellenir"],
          ],
        },
        links: [{ label: "Konut projesi lansman sitesi nasıl olmalı?", href: "/tr/rehber/konut-projesi-lansman-sitesi" }],
      },
      {
        h2: "Daire bulucu",
        body: [
          "Daire bulucu, stokun süzülebilir hâlidir. Alıcı ölçütlerini seçer, uygun daireler listelenir ya da bina üzerinde işaretlenir. İki yaygın biçimi var: süzgeçli liste ve bloğun, katın, dairenin sırayla seçildiği görsel seçici. İkisi birlikte de kullanılabilir.",
          "Fidan Property'de konum, durum, tür ve fiyatla süzülen bir proje araması var; mantık aynıdır, yalnızca birim proje yerine dairedir. Süzgeçleri alıcının gerçekten sorduğu sorulardan seç; kimsenin kullanmadığı bir süzgeç ekranı kalabalıklaştırır.",
        ],
        list: [
          "Oda sayısı ve daire tipi.",
          "Brüt ve net metrekare aralığı.",
          "Blok ve kat.",
          "Cephe ve manzara.",
          "Balkon, teras, bahçe gibi özellikler.",
          "Durum: müsait, opsiyonlu, satıldı.",
        ],
        links: [{ label: "Fidan Property vaka çalışması", href: "/tr/work/fidan-property" }],
      },
      {
        h2: "Kat planları",
        body: [
          "Kat planı, alıcının kararını verdiği ekrandır. Plan yalnızca bir görsel olarak değil, okunur bir sayfa olarak sunulmalı: oda adları ve ölçüleri yazıyla, brüt ve net alan ayrı, kuzey yönü ve dairenin kattaki yeri işaretli. Görselin içine gömülü küçük yazıyı telefon kullanıcısı zor okur, arama motoru ise hiç okumaz.",
          "Her daire tipi için bir plan sayfası, o tipteki müsait dairelerin listesi ve indirilebilir bir PDF iyi bir temeldir. Mobilyalı görünüm, alıcının ölçeği anlamasına yardım eder.",
        ],
      },
      {
        h2: "3B model ve 360 tur",
        body: [
          "Üç ayrı araçtan söz ediyoruz ve iş yükleri farklı. 360 görüntüler önceden render edilir ya da çekilir; alıcı bir noktadan çevresine bakar. Bina modeli tarayıcıda gerçek zamanlı çizilir; alıcı binayı çevirir, kat seçer. Daire içi gezinti en ağır olanıdır: her tip için ayrı model ister.",
          "Gerçek zamanlı modelde dosya web için hazırlanmalıdır. Khronos Group, glTF biçimini 3B varlıkların boyutunu ve açılırken gereken işlemi en aza indiren biçim olarak tanımlar; mimari render modeli hafifletilip dönüştürülmeden siteye konamaz. MDN'in WebGL rehberi de ziyaretçinin cihazındaki sınırların geliştiricinin makinesinden farklı olduğunu hatırlatır; bu yüzden sade bir yedek sürüm şarttır.",
          "3D Web & Digital Twin araştırmalarımda bu yönü çalışıyorum: GLB boru hatları ve CRM bağlantıları. Bu işin maliyetini neyin belirlediğini ayrı bir yazıda açtım.",
        ],
        links: [{ label: "İnteraktif web sitesi yapım maliyeti neye göre değişir?", href: "/tr/rehber/interaktif-web-sitesi-maliyeti" }, { label: "3D Web & Digital Twin araştırmaları", href: "/tr/work/spatial-3d-web" }],
      },
      {
        h2: "Müsaitlik: tek bir doğru kaynak",
        body: [
          "Sitedeki en kırılgan bilgi müsaitliktir. Satılmış bir daire için gelen talep hem alıcıyı hem satış temsilcisini yorar. Burada teknik çözümden önce bir karar gerekir: stokun tek doğru kaynağı neresi ve onu kim günceller?",
        ],
        table: {
          caption: "Müsaitliği siteye taşımanın üç yolu",
          rows: [
            ["Yöntem", "Nasıl çalışır", "Ne zaman uygun", "Riski"],
            ["Elle güncelleme", "Satış ofisi yönetim panelinden durumu değiştirir", "Az daireli proje", "Unutulur; site ile ofis ayrışır"],
            ["Ortak tablo", "Ofisin tuttuğu tek tablo siteye düzenli aktarılır", "CRM yok ya da bağlantısı yok", "Tablonun biçimi bozulursa aktarım durur"],
            ["CRM bağlantısı", "Site durumu doğrudan CRM'den okur", "CRM'in bağlantıya izin verdiği projeler", "Kurulumu daha fazla iş; CRM değişirse bağlantı da değişir"],
          ],
        },
      },
      {
        h2: "Talep toplama ve CRM'e aktarım",
        body: [
          "İnteraktif sitenin en büyük kazancı talebin bağlamıdır. Alıcı bir dairenin sayfasından form doldurduğunda satış ekibi yalnızca bir telefon numarası değil, o kişinin neye baktığını da alır. Formun kendisi kısa kalmalı; bağlam arka planda eklenir.",
          "Formda kişisel veri toplandığı için aydınlatma metni ve gerekiyorsa açık rıza onayı yer almalı. KVKK'nın 10. maddesi, veri elde edilirken veri sorumlusunun kimliği, işleme amacı ve verinin kimlere, hangi amaçla aktarılabileceği konusunda bilgi verilmesini zorunlu kılar. Metni hukukçunla hazırla.",
        ],
        list: [
          "Alıcının yazdıkları: ad, telefon, e-posta, tercih ettiği iletişim yolu.",
          "Otomatik eklenenler: baktığı daire ya da tip, sayfanın dili.",
          "Kaynak: reklam, sosyal medya, arama ya da doğrudan ziyaret.",
          "Onay kayıtları: hangi metni, ne zaman onayladı.",
          "Hedef: talep CRM'de doğru projeye ve doğru temsilciye düşer, yedek olarak e-postayla da gider.",
        ],
        links: [{ label: "Gayrimenkul web sitesi hizmeti", href: "/tr/hizmetler/gayrimenkul-web-sitesi" }],
      },
      {
        h2: "Birden fazla dil",
        body: [
          "Yabancı alıcıya satış yapılıyorsa araçların kendisi de çevrilmelidir: süzgeç adları, durum etiketleri, plan üzerindeki oda adları, form ve onay metinleri. Yalnızca tanıtım metnini çevirip daire bulucuyu tek dilde bırakmak aracı o alıcı için kullanılmaz kılar.",
          "Her dilin kendi adresi olmalı ve sayfalar birbirini dil sürümü olarak göstermeli; Google bu bilgiyi, kullanıcıyı diline ya da bölgesine en uygun sürüme yönlendirmek için kullandığını belirtir. Yabancı alıcıya özel konuları ayrı bir yazıda anlattım.",
        ],
        links: [{ label: "Yabancı alıcıya gayrimenkul sitesi rehberi", href: "/tr/rehber/yabanci-aliciya-gayrimenkul-sitesi" }],
      },
      {
        h2: "Geliştiricinin güncel tutması gereken veriler",
        body: ["Site teslim edildiği gün doğrudur; sonrası şirketin disiplinine bağlıdır. Her veri için bir sahip belirle:"],
        table: {
          caption: "Hangi veri, ne zaman güncellenir?",
          rows: [
            ["Veri", "Ne zaman değişir", "Kim günceller"],
            ["Daire durumu", "Her opsiyon ve satışta", "Satış ofisi"],
            ["Fiyat (gösteriliyorsa)", "Fiyat listesi her değiştiğinde", "Satış yönetimi"],
            ["Plan ve metrekare", "Proje revizyonunda", "Proje ya da mimari ekip"],
            ["Teslim tarihi ve inşaat durumu", "Takvim değiştiğinde", "Proje yönetimi"],
            ["Görseller", "Yeni render ya da şantiye fotoğrafı geldiğinde", "Pazarlama"],
            ["Hukuki metinler", "Mevzuat ya da süreç değiştiğinde", "Hukuk"],
          ],
        },
      },
      {
        h2: "Sık yapılan hatalar",
        body: ["Satış araçlarını işe yaramaz hâle getiren başlıca hatalar:"],
        list: [
          "Müsaitliği güncelleyecek kişiyi belirlemeden daire bulucu yaptırmak.",
          "Planı yalnızca görsel olarak koymak; ölçüler okunmaz, aranmaz.",
          "3B turu telefonda denemeden yayına almak.",
          "Formu uzatmak. Bağlamı sistem ekleyebilir; alıcıdan yalnızca iletişim bilgisi iste.",
          "Talebi yalnızca e-postaya düşürmek; kimin aradığı ve sonucun ne olduğu kaybolur.",
          "Tanıtımı çevirip araçları tek dilde bırakmak.",
        ],
      },
    ],
  },
  {
    key: "ai-lead-automation",
    slug: "yapay-zeka-ile-musteri-bulma-otomasyonu",
    title: "Yapay Zekâ ile Müşteri Bulma Otomasyonları: Ne Kurulur?",
    description:
      "Yapay zekâ ile müşteri bulma otomasyonu: gelen talebi ayırma, zenginleştirme, cevap taslağı, takip ve CRM güncelleme. İnsanda kalacaklar, KVKK ve GDPR sınırı.",
    h1: "Yapay zekâ ile müşteri bulma otomasyonları nasıl kurulur?",
    lead: "Yapay zekânın müşteri bulmada güvenle üstlenebileceği iş, sana kendi isteğiyle ulaşan kişilerin talebini hızlı ve düzenli işlemektir: talebi sınıflamak, eksik bilgiyi tamamlamak, cevap taslağı yazmak, takibi hatırlatmak ve CRM'i güncel tutmak. Onaysız toplu mesaj, kişisel veri kazıma ve denetimsiz otomatik gönderim hem hukuki risk taşır hem de markaya zarar verir; bu yazıda yok. Aşağıda beş otomasyonu, insanda kalması gerekenleri ve Türkiye ile AB'deki rıza kurallarını resmî kaynaklarıyla anlatıyorum.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "ai",
    work: ["modd-ai"],
    topics: ["ai-agents", "automation", "marketing"],
    tools: [],
    prompts: ["automation", "ai-agents"],
    category: "client",
    status: "published",
    keywords: ["yapay zekâ ile müşteri bulma otomasyonları", "yapay zeka lead otomasyonu", "AI ile müşteri bulma", "lead takip otomasyonu", "CRM otomasyonu yapay zeka", "KVKK pazarlama otomasyonu"],
    sources: [
      { label: "Kişisel Verileri Koruma Kurumu (KVKK)", url: "https://www.kvkk.gov.tr/" },
      { label: "6698 sayılı Kişisel Verilerin Korunması Kanunu (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6698.pdf" },
      { label: "6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6563.pdf" },
      { label: "Data protection under GDPR (Your Europe, Avrupa Birliği)", url: "https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm" },
      { label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    ],
    faq: [
      { q: "Yapay zekâ benim yerime soğuk e-posta gönderebilir mi?", a: "Teknik olarak evet, ama kurmuyorum ve önermiyorum. Türkiye'de ticari elektronik iletiler alıcılara ancak önceden onayları alınarak gönderilebilir (6563 sayılı Kanun, madde 6). Onayı olmayan kişilere otomatik toplu gönderim hem hukuki risk hem itibar kaybıdır." },
      { q: "Sosyal medyadan ya da web sitelerinden kişi listesi toplatabilir miyim?", a: "Kişisel veriyi kazıyarak liste oluşturmak bu yazıdaki otomasyonların parçası değil. Kişisel veri ancak kanundaki şartlardan biri varsa işlenebilir ve ilgili kişinin bilgilendirilmesi gerekir. Bunun yerine sana kendi ulaşan kişilerin talebini iyi işlemeye odaklan." },
      { q: "Cevapları yapay zekâ otomatik gönderebilir mi?", a: "Talebin alındığını bildiren kısa bir mesaj otomatik gidebilir. Fiyat, taahhüt ya da kişiye özel içerik taşıyan cevaplar taslak olarak hazırlanmalı ve bir insan onayladıktan sonra gönderilmeli." },
      { q: "Talep verisini bir yapay zekâ modeline göndermek KVKK açısından sorun olur mu?", a: "Bu da bir veri işleme faaliyetidir ve aydınlatma metninde yer almalıdır. Model sağlayıcısı yurt dışındaysa yurt dışına aktarım kuralları da devreye girer (madde 9). Kurmadan önce hukukçunla konuş; bu yazı hukuki görüş değildir." },
      { q: "Küçük bir ekip nereden başlamalı?", a: "Gelen talepleri sınıflayıp doğru kişiye yönlendiren tek bir adımla. Talebin kimde olduğu belli olduktan sonra cevap taslağı ve takip eklenir." },
    ],
    sections: [
      {
        h2: "Ne otomatikleşir, ne otomatikleşmez?",
        body: [
          "“Müşteri bulma” iki ayrı iştir. Biri tanımadığın kişilere ulaşmak, diğeri sana ulaşan kişiyi kaçırmamak. Yapay zekâ ikincisinde güvenle çalışır, çünkü kişi kendi isteğiyle yazmıştır, verisi senin sistemindedir ve cevap beklemektedir.",
          "Birincisinde, yani onay vermemiş kişilere otomatik toplu mesajda, sorun teknik değil hukuki ve ticaridir. Bu yazı yalnızca gelen talep tarafını kapsıyor.",
        ],
        table: {
          caption: "Gelen talep hattında kim ne yapar?",
          rows: [
            ["Adım", "Yapay zekâ", "İnsan"],
            ["Talebi okumak ve sınıflamak", "Yapar", "Kuralları belirler, örnekleme ile kontrol eder"],
            ["Eksik bilgiyi tamamlamak", "Kendi kayıtlarından ve şirketin yayınladığı bilgiden toplar", "Hangi kaynaklara bakılacağına karar verir"],
            ["Cevap yazmak", "Taslak hazırlar", "Okur, düzeltir, gönderir"],
            ["Takip", "Hatırlatır, taslak hazırlar", "Aramayı yapar, ilişkiyi yürütür"],
            ["CRM kaydı", "Günceller, özetler", "Aşama değişikliğini onaylar"],
            ["Fiyat, indirim, taahhüt", "Yapmaz", "Karar verir"],
          ],
        },
      },
      {
        h2: "1. Gelen talebi ayırmak",
        body: [
          "Form, e-posta ve mesaj kanallarından gelen talepler tek bir yerde toplanır; model her birini okur ve etiketler: konu, ilgilenilen hizmet ya da ürün, aciliyet, dil. Sonra kurala göre doğru kişiye yönlendirir. Reklam, iş başvurusu ya da satış teklifi gibi müşteri olmayan mesajlar ayrı bir kutuya düşer.",
          "Burada modelden karar değil, sınıflama istenir. Kurallar yazılıdır ve bir insan düzenli olarak örnek kontrol eder. Emin olamadığı talebi model “belirsiz” olarak işaretlemeli; yanlış kutuya düşen bir talep, geç cevaplanan bir taleptir.",
        ],
      },
      {
        h2: "2. Zenginleştirmek: yalnızca meşru kaynaklardan",
        body: [
          "Zenginleştirme, talebin yanına bağlam eklemektir. Güvenli kaynaklar bellidir: kişinin formda yazdıkları, kendi CRM'indeki geçmiş (daha önce yazmış mı, ne almış) ve talep bir şirketten geliyorsa o şirketin kendi sitesinde yayınladığı kurumsal bilgi.",
          "Kişinin sosyal medya hesaplarını taramak, üçüncü taraf listelerden kişisel veri satın almak ya da web'den kişisel veri kazımak bu hattın parçası olmamalı. KVKK'nın 4. maddesi kişisel verinin belirli, açık ve meşru amaçlar için ve işlendiği amaçla bağlantılı, sınırlı ve ölçülü biçimde işlenmesini ister. “Belki işe yarar” diye toplanan veri bu ölçüye uymaz.",
        ],
      },
      {
        h2: "3. Cevap taslağı",
        body: [
          "Model, talebi ve şirketin kurallarını (hizmet tanımları, yazışma dili, verilmemesi gereken sözler) kullanarak bir cevap taslağı hazırlar. Temsilci taslağı okur, düzeltir ve kendi adıyla gönderir. Kazanç, boş sayfadan başlamamaktır.",
          "Kurduğum ModdTeam aynı ilkeyle çalışıyor: üretilen içerik yayından önce denetleniyor ve onay kapısından geçmeden dışarı çıkmıyor. Müşteriyle yazışmada da aynı kapı gerekir. Anthropic'in agent rehberi de agent'ların kontrol noktalarında insan geri bildirimi için durabileceğini anlatır.",
        ],
        list: [
          "Taslakta fiyat ve teslim süresi gibi taahhütler yer almaz; temsilci ekler.",
          "Model bilmediği şeyi uydurmak yerine “bu bilgi eksik” diye not düşer.",
          "Her taslak, hangi talebe ve hangi kurallara dayandığıyla birlikte kaydedilir.",
        ],
        links: [{ label: "ModdTeam vaka çalışması", href: "/tr/work/modd-ai" }],
      },
      {
        h2: "4. Takip",
        body: [
          "İlk cevaptan sonra konuşma sessizliğe düşebilir ve takip unutulur. Otomasyon burada iki şey yapar: temsilciye zamanında hatırlatır ve önceki yazışmayı özetleyerek bir takip taslağı hazırlar.",
          "Takip mesajı, kişinin başlattığı konuşmanın devamı olmalı; yeni bir kampanya duyurusuna dönüşmemeli. Kişi “ilgilenmiyorum” dediğinde sistem bunu kayda geçirir ve hatırlatmayı durdurur. 6563 sayılı Kanun'un 8. maddesi alıcının ticari elektronik iletileri dilediği zaman, gerekçe belirtmeden reddedebileceğini söyler.",
        ],
      },
      {
        h2: "5. CRM'i güncel tutmak",
        body: [
          "Kayıt tutmak satışın en çok ertelenen işidir ve CRM bu yüzden eskir. Model her yazışmadan sonra kaydı günceller: görüşmenin özeti, bir sonraki adım, ilgilenilen ürün. Temsilci yalnızca aşama değişikliğini onaylar.",
          "Bu, hattın geri kalanını besler: doğru kayıt olmadan ne zenginleştirme ne takip düzgün çalışır. CRM'e yazma yetkisi dar tutulmalı; model alan günceller, kayıt silmez.",
        ],
      },
      {
        h2: "İnsanda kalması gerekenler",
        body: ["Otomasyon işi hızlandırır, ilişkiyi kurmaz. Şunlar insanda kalmalı:"],
        list: [
          "Fiyat, indirim ve sözleşme şartları.",
          "Şikâyet, itiraz ve hassas konular.",
          "Müşteriye gidecek her kişiye özel mesajın son okuması.",
          "Kimin müşteri adayı sayılacağının ölçütü.",
          "Bir kişi hakkında yalnızca otomatik işlemeye dayanan kararlar. AB'nin resmî rehberi, kişilerin yalnızca otomatik işlemeye dayalı bir karara tabi olmama hakkı olduğunu belirtir.",
        ],
      },
      {
        h2: "Rıza ve veri koruma: Türkiye ve AB",
        body: [
          "Türkiye'de KVKK'nın 5. maddesine göre kişisel veri, ilgili kişinin açık rızası olmadan işlenemez; kanun, sözleşmenin kurulması ya da ifası ve veri sorumlusunun meşru menfaati gibi sınırlı şartlar sayar. 10. madde veri elde edilirken kişinin bilgilendirilmesini, 12. madde gerekli teknik ve idari güvenlik tedbirlerinin alınmasını zorunlu kılar. Pazarlama mesajları için ayrıca 6563 sayılı Kanun geçerlidir: ticari elektronik iletiler alıcılara ancak önceden onayları alınarak gönderilebilir (madde 6).",
          "AB'deki kişilere hizmet veriyorsan GDPR devreye girer. AB'nin işletmeler için resmî rehberine göre rıza özgürce verilmiş, belirli, bilgilendirilmiş ve açık olmalı, bir kutuyu işaretlemek gibi olumlu bir eylemle verilmeli ve geri alınabilmelidir; doğrudan pazarlamada kişi talep ettiğinde verisini işlemeyi durdurmak zorundasın.",
          "Bunlar özet bilgidir, hukuki görüş değildir. Formlarını, aydınlatma metnini ve model sağlayıcısıyla veri paylaşımını bir hukukçuyla gözden geçir.",
        ],
        list: [
          "Formda aydınlatma metni ve pazarlama iletisi için ayrı, önceden işaretlenmemiş bir onay kutusu.",
          "Her onayın kaydı: kim, ne zaman, hangi metne.",
          "Her iletide kolay bir ret yolu ve ret geldiğinde hattın o kişi için durması.",
          "Modele yalnızca işin gerektirdiği verinin gönderilmesi.",
          "Verinin ne kadar süre saklanacağının yazılı olması.",
        ],
        links: [{ label: "Kişisel Verileri Koruma Kurumu", href: "https://www.kvkk.gov.tr/" }, { label: "Data protection under GDPR (Your Europe)", href: "https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm" }],
      },
      {
        h2: "Kurmayacağın şeyler ve ilk adım",
        body: [
          "Şunları kurmuyorum, sana da önermiyorum: onayı olmayan kişilere otomatik toplu e-posta ya da mesaj, sosyal medyadan ve web'den kişisel veri kazıma, satın alınmış listelere gönderim ve yapay zekânın kendini insan gibi tanıttığı yazışmalar.",
          "Başlamak için tek bir adım seç: gelen talepleri sınıflayıp yönlendirmek. Bir süre çalıştır, yanlış sınıflananları kurala çevir, sonra cevap taslağını ekle. Sürecin tamamını ve şirketten beklenenleri ayrı bir yazıda anlattım.",
        ],
        links: [{ label: "Şirketlere özel AI agent geliştirme süreci", href: "/tr/rehber/sirketlere-ozel-ai-agent-gelistirme" }, { label: "Yapay zekâ ve AI agent geliştirme hizmeti", href: "/tr/hizmetler/yapay-zeka-uzmani" }],
      },
    ],
  },
];

const en: Guide[] = [
  {
    key: "interactive-website-cost",
    slug: "interactive-website-cost",
    title: "Interactive Website Cost: What Drives the Price?",
    description:
      "What makes a 3D, WebGL or scroll-driven website cost more than a standard one: 3D assets, shaders, motion, device testing, fallbacks, upkeep. How to scope it.",
    h1: "What does an interactive website cost to build, and why?",
    lead: "An interactive website costs more than a standard one because of the number of scenes produced, not the number of pages: every 3D model, custom shader and scroll-driven sequence is designed, optimised and tested on real devices separately. The three things that move the cost most are the state of the material you already have, how many scenes you want, and the weakest device you need to support. This guide walks through each cost factor and shows how to scope the work. It gives no amounts, because an honest figure only comes out of a defined scope.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "web-dev",
    work: ["ala-cekmekoy", "ucay-360", "modd-ai-web-experience"],
    topics: ["web-dev", "webgl", "3d", "motion", "cost"],
    tools: ["website-cost"],
    prompts: ["web-design"],
    category: "client",
    status: "published",
    keywords: ["interactive website cost", "3D website cost", "WebGL website cost", "how much does an interactive website cost", "Three.js website cost", "scroll animation website cost"],
    sources: [
      { label: "WebGL best practices (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices" },
      { label: "glTF: runtime 3D asset delivery (Khronos Group)", url: "https://www.khronos.org/gltf/" },
      { label: "Core Web Vitals (web.dev, Google)", url: "https://web.dev/articles/vitals" },
      { label: "prefers-reduced-motion (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion" },
    ],
    faq: [
      { q: "Is an interactive site always more expensive than a standard one?", a: "At the same page count, usually yes: scene production, optimisation and device testing are added on top. But a small site with one strong scene can be less work than a standard site with dozens of custom pages." },
      { q: "What is the simplest way to bring the cost down?", a: "Fewer scenes and ready material. One strong opening scene with calm inner pages is far less work than a site where every section moves." },
      { q: "What if I do not have a 3D model?", a: "Then producing it becomes part of the scope, as its own line. Architecture projects often have a render model already, but it cannot go on the web until it has been reduced and converted." },
      { q: "Is scroll-driven video less work than a real-time 3D scene?", a: "Generally, yes. The picture is produced in advance, so the visitor's graphics chip does little. The work moves to producing the video, compressing it and mapping it to the scroll." },
      { q: "Can I see the scope before I ask for a quote?", a: "Yes. The free website cost tool on this site turns the pages and interaction level you pick into a scope outline. It does not give a price; it prepares you for the quote conversation." },
    ],
    sections: [
      {
        h2: "Where the difference from a standard site begins",
        body: [
          "On a standard site the work is designing and coding pages: text, images, a form. An interactive site adds production on top. Someone builds the model that turns on screen, lights it and shrinks the file. Someone plans every beat of the scroll sequence.",
          "The general cost factors of any website are covered in the website cost guide, and whether interactivity suits your brand at all is covered in its own guide. This one only opens up the work the interactive layer adds.",
        ],
        table: {
          caption: "The same page on a standard and an interactive site",
          rows: [
            ["Item", "Standard site", "Interactive site"],
            ["Visual material", "Photos and existing images", "3D models, render sequences or video cut for scrolling"],
            ["Motion", "Stock transitions", "Timing designed scene by scene"],
            ["Code", "Page components", "Components plus scenes, shaders and a loading order"],
            ["Testing", "Browsers and screen sizes", "Those, plus different graphics chips and weak phones"],
            ["Fallback", "Not needed", "A still or simplified version, built separately"],
          ],
        },
        links: [{ label: "What decides the cost of a website?", href: "/en/guides/website-cost" }, { label: "Interactive and 3D websites: when they work", href: "/en/guides/interactive-3d-website" }],
      },
      {
        h2: "3D assets: models, textures and reduction",
        body: [
          "This is usually the biggest variable. Does a model exist, or does it have to be built? Even an existing render model is far too heavy for a browser: the polygon count comes down, textures are resized and compressed, and the file is converted to glTF/GLB, the format most web 3D uses. The Khronos Group describes glTF as minimising the size of 3D assets and the runtime processing needed to unpack and use them.",
          "Every additional model repeats that work. One exterior model of a building and a separate walkable interior for each apartment type are very different amounts of work.",
        ],
        list: [
          "Is there a model, in which software, at what level of detail?",
          "How many separate models or scenes will be shown?",
          "Does the model animate (a door opening, parts separating) or only rotate?",
          "Do materials need to look real, or will a stylised look do?",
        ],
      },
      {
        h2: "Custom shaders and real-time scenes",
        body: [
          "Particles, flowing surfaces and textures that react to the cursor do not come as ready components. They are written as shaders, small programs that run on the graphics chip. The work is part design, part engineering, and the result is found by iteration, which makes it the hardest line to estimate.",
          "The particle scenes on this site's home page and the generative textures of MODD-AI Web Experience are of this kind. The way to contain the scope is to write what the effect does in one sentence before work starts. “The logo breaks into particles and reassembles” is a job description. “An impressive intro” is not.",
        ],
        links: [{ label: "MODD-AI Web Experience", href: "/en/work/modd-ai-web-experience" }],
      },
      {
        h2: "Motion design and scroll choreography",
        body: [
          "A scroll-driven story is planned like a film edit: what enters in which section, how long it stays, what replaces it. That plan is made in design, not in code, and the work grows with the number of sequences.",
          "On A'lâ Çekmeköy Nefes and Üçay 360 the opening is a video that advances as you scroll. Because the picture is produced in advance, the device has less to do, and the work moves to producing the footage and mapping it to the scroll. It is usually a more predictable line than a real-time 3D scene.",
        ],
        links: [{ label: "A'lâ Çekmeköy Nefes case study", href: "/en/work/ala-cekmekoy" }, { label: "Üçay 360 case study", href: "/en/work/ucay-360" }],
      },
      {
        h2: "Performance work across devices",
        body: [
          "With a real-time scene, what runs on one device may not run on the next. MDN's WebGL guidance says plainly that the limits of your system will differ from your clients' systems, that using high precision unconditionally in fragment shaders stops content working on some older mobile hardware, and that texture memory is precious on mobile.",
          "So every serious quote contains a line you never see on screen: preparing the scene at several quality levels, loading heavy parts after the first screen, and testing on real phones. The older the weakest device you want to support, the larger that line gets.",
        ],
      },
      {
        h2: "Who produces the content?",
        body: [
          "Content on an interactive site is more than copy and photos: render sequences, video made for scrolling, the figures and short lines that enter each scene. Who prepares them decides a large part of the scope.",
          "If you only have a handful of renders, the missing frames have to be produced. If you have a finished promotional film, it was probably not cut for scrolling and may need a re-edit or new footage. Showing the material at the start of the conversation prevents surprises later.",
        ],
      },
      {
        h2: "Fallbacks and upkeep after launch",
        body: [
          "A well-built interactive site is really two versions. One is for devices that can run the scene. The other is for those that cannot, for visitors who ask for reduced motion, and for search engines. The second is plain but complete: text, images and the form are all there.",
          "Upkeep differs from a standard site too. Browsers and phones update, libraries release new versions, and adding a section means adding a scene. Ask what the quote assumes for the period after launch.",
        ],
        list: [
          "What does a visitor see if the scene does not start?",
          "Which version is shown to someone who prefers reduced motion?",
          "Is the text in the page itself or inside the scene?",
          "Who changes content after launch, and how?",
        ],
      },
      {
        h2: "How to scope it",
        body: ["Working through these in order before you ask for a quote gets you both a realistic figure and the right piece of work:"],
        steps: [
          "Write the site's one job: an enquiry, a purchase, an application. Every scene is judged against it.",
          "Count the scenes: an opening, a product or project scene, a closing. Each is a separate line.",
          "Choose a method per scene: scroll-driven video, animated page layout, or real-time 3D.",
          "List the material you have: models, renders, video, logo files, and their formats.",
          "Find out which devices your visitors use and name the weakest one you will support.",
          "Put the simplified fallback version inside the scope, in writing.",
          "Decide who updates what after launch.",
        ],
        links: [{ label: "Free website cost tool: outline your scope", href: "/en/tools/website-cost-calculator" }, { label: "Web development: Next.js, WebGL and 3D web", href: "/en/services/web-development" }],
      },
      {
        h2: "Common mistakes",
        body: ["These inflate a budget more than anything else:"],
        list: [
          "Asking for an effect in every section. One strong scene is less work and more memorable than ten average ones.",
          "Leaving material until last. When the model or renders arrive late, the scene gets built twice.",
          "Approving on desktop only. A problem found on a phone just before launch is the hardest one to fix.",
          "Treating the fallback as out of scope. A simplified version added afterwards tends to stay half finished.",
          "Sending a reference site without saying what you like about it. One person sees the typography, another the 3D scene.",
        ],
      },
    ],
  },
  {
    key: "ai-automation-cost",
    slug: "enterprise-ai-automation-cost",
    title: "Enterprise AI Automation Costs: What You Pay For",
    description:
      "The cost components of enterprise AI automation: build, per-token model usage, integrations, data preparation, evaluation, monitoring, upkeep and human review.",
    h1: "What does enterprise AI automation cost?",
    lead: "The cost of an AI automation has two parts: a one-off build (discovery, integrations, data preparation, evaluation) and a running cost that continues every month (model usage, monitoring, maintenance, human review). Model providers bill usage per token, so the monthly figure follows the volume of work and how much text each task sends to the model. This guide covers each component, a way to estimate usage, and how to start small. It contains no amounts; current prices are on the providers' official pages, linked below.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "ai",
    work: ["modd-ai"],
    topics: ["ai-agents", "automation", "cost"],
    tools: [],
    prompts: ["automation", "ai-agents"],
    category: "client",
    status: "published",
    keywords: ["enterprise AI automation cost", "AI automation pricing", "AI agent cost", "how to estimate token costs", "AI project budget", "LLM API cost"],
    sources: [
      { label: "Claude API pricing (Anthropic)", url: "https://platform.claude.com/docs/en/about-claude/pricing" },
      { label: "OpenAI API pricing", url: "https://developers.openai.com/api/docs/pricing" },
      { label: "Gemini API pricing (Google)", url: "https://aistudio.google.com/docs/pricing" },
      { label: "Token counting (Anthropic)", url: "https://platform.claude.com/docs/en/build-with-claude/token-counting" },
      { label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { label: "Define success criteria and build evaluations (Anthropic)", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
    ],
    faq: [
      { q: "What is a token, and why does it matter?", a: "A token is a piece of text the model processes. Providers bill by tokens and price input and output separately. How many tokens the same text produces depends on the model, so use the provider's token counter for an exact number." },
      { q: "Is the monthly model bill fixed?", a: "No. It follows usage: the volume of work, the length of text sent per task and the model chosen. That is why measuring real usage in a pilot beats guessing." },
      { q: "Is model usage always the largest cost?", a: "No. At low volumes, integrations, data preparation and the time of the people reviewing output can outweigh the model bill. As volume grows, the share of model usage grows with it." },
      { q: "Where do I find current prices?", a: "Only on the providers' own pricing pages. Prices and models change often; the sources below link the official pages of Anthropic, OpenAI and Google." },
    ],
    sections: [
      {
        h2: "Two parts: build and run",
        body: [
          "The figure in a proposal is usually the build alone. Once the system is live there are monthly costs as well, and some of them go to the model provider and to your own team's time, not to whoever built it. Seeing both parts from the start prevents the surprise later.",
        ],
        table: {
          caption: "Cost components of an AI automation",
          rows: [
            ["Component", "When", "What makes it grow"],
            ["Discovery and process design", "Once", "Complexity of the process, number of exceptions"],
            ["Development and integrations", "Once", "Number of systems to connect and the state of their APIs"],
            ["Data preparation", "Once, then updates", "How scattered and how sensitive the data is"],
            ["Evaluation set", "Once, then updates", "How little error you can accept"],
            ["Model usage", "Monthly", "Volume, text length per task, model chosen"],
            ["Monitoring and logs", "Monthly", "How much is logged and for how long"],
            ["Human review", "Monthly", "Share of steps that need approval"],
            ["Maintenance", "Ongoing", "How often connected systems and models change"],
          ],
        },
      },
      {
        h2: "Build: integrations and data preparation",
        body: [
          "An automation is only useful once it is connected to the tools the company runs on: the CRM, email, file storage, the accounting system. Each connection is its own piece of work. A system with a well documented API connects easily. One with no API, or only an export, makes the job bigger.",
          "Data preparation is the line most often underestimated. To answer correctly the model needs the current price list, product documents and examples of past correspondence. If those sit in scattered folders and conflicting versions, they have to be put in order first. That work mostly falls to the company's own people, and their time is a cost too.",
        ],
      },
      {
        h2: "Model usage is billed per token",
        body: [
          "Anthropic, OpenAI and Google all price model usage by tokens, and all three price input and output separately. Input is everything you send: instructions, attached documents, conversation history, tool definitions. Output is what the model writes.",
          "Agents use more tokens than a single question does, because finishing a task takes several model calls and part of the context travels with each one. Anthropic says so directly: agentic systems often trade latency and cost for better task performance. Some tools carry their own charge as well. Anthropic's pricing page, for example, lists web search as billed per search on top of token costs.",
          "No prices appear here, because models and prices change often. Decide from the provider's page as it stands on the day.",
        ],
        links: [{ label: "Claude API pricing (Anthropic)", href: "https://platform.claude.com/docs/en/about-claude/pricing" }, { label: "OpenAI API pricing", href: "https://developers.openai.com/api/docs/pricing" }, { label: "Gemini API pricing (Google)", href: "https://aistudio.google.com/docs/pricing" }],
      },
      {
        h2: "How to estimate usage",
        body: ["Measuring one task end to end is enough to estimate. The rest is multiplication:"],
        steps: [
          "Count the monthly volume of the task you want to automate: requests, documents, reports.",
          "Take one real example and gather the text the model would receive for it: instructions, attached documents, tool definitions.",
          "Run that text through the provider's token counter. Anthropic's token counting returns the number of tokens in a message before you send it.",
          "Count how many model calls the task takes. An agent makes several per task.",
          "Measure the average length of the output; output tokens are priced separately.",
          "Put the numbers into the formula below and multiply by the current unit prices on the provider's pricing page.",
          "After the pilot, compare the estimate with the real usage log and correct it.",
        ],
        code: {
          lang: "text",
          text: "Monthly input tokens  = tasks × calls per task × average input tokens per call\nMonthly output tokens = tasks × calls per task × average output tokens per call\n\nMonthly model cost = (input tokens × input unit price) + (output tokens × output unit price)\n\nUnit prices: from the provider's official pricing page only, on the day you calculate.",
        },
      },
      {
        h2: "Evaluation and monitoring",
        body: [
          "To say an automation “works” you need a measure. Anthropic's guidance starts there: define success criteria, then design evaluations against them. In practice that is a set of examples taken from real work, each with an input, an expected output and an acceptance rule. The set is run again whenever the instructions or the model change.",
          "Preparing the set is a build cost, and every run of it is model usage. After launch comes monitoring: how many tokens each task used, which step failed, which outputs a person corrected. Without those records you can manage neither cost nor quality.",
        ],
      },
      {
        h2: "Human review and maintenance",
        body: [
          "Steps that cannot be undone (an email to a customer, published content, a payment) should pass a person. That approval is a cost: someone's time, on a regular basis. In ModdTeam, the content system I built, nothing leaves without passing the approval gate. It is a design decision and a known part of the running cost.",
          "Three things change during maintenance: the connected systems (APIs are updated), the models (providers release new versions and retire old ones) and the work itself (price lists, products, rules). Each means updating the instructions and the evaluation set.",
        ],
        links: [{ label: "ModdTeam case study", href: "/en/work/modd-ai" }],
      },
      {
        h2: "Design decisions that lower the bill",
        body: ["The model bill depends largely on how the system is built. These options are on the providers' own pricing pages:"],
        list: [
          "The smallest model that does the job: smaller models are listed at lower token prices than larger ones. Give simple steps such as classification to a small model and the hard decision to a larger one.",
          "Caching: all three providers list a separate, lower price for cached input, which suits long repeated instructions and fixed documents.",
          "Batch processing: all three offer a lower-priced batch option for work that does not need an immediate answer.",
          "Short context: send each call the part of the document that step needs, not the whole file.",
          "The simplest solution: Anthropic recommends finding the simplest solution possible and adding complexity only when needed. An agent for a job one model call can do is wasted spend.",
        ],
      },
      {
        h2: "Starting small",
        body: ["One task whose cost you can measure is a safer start than a transformation budget:"],
        steps: [
          "Pick one task that recurs regularly and whose rules can be written down.",
          "Collect real examples from its history. That is your first evaluation set.",
          "Build the system for that task only, with human approval at the end.",
          "Run it on real work for a while, logging token usage, errors and the time spent approving.",
          "Work out the running cost from real numbers, then decide whether to extend to a second task.",
        ],
        links: [{ label: "What is a custom AI agent?", href: "/en/guides/what-is-a-custom-ai-agent" }, { label: "AI and custom agent development", href: "/en/services/ai-specialist" }],
      },
      {
        h2: "Common mistakes",
        body: ["These are what break a budget most often:"],
        list: [
          "Looking only at the build price and not asking about monthly running costs.",
          "Estimating the model bill from demo usage. A demo and production volume are not the same thing.",
          "Leaving data preparation off the task list.",
          "Going live without an evaluation set, which makes a drop in quality hard to trace.",
          "Running every step on the largest model.",
          "Leaving human approval unplanned, on the assumption it will be removed later.",
        ],
      },
    ],
  },
  {
    key: "ai-agent-engagement",
    slug: "custom-ai-agent-development-for-companies",
    title: "Custom AI Agent Development for Companies: The Process",
    description:
      "How a custom AI agent engagement runs: discovery, choosing the first process, data and access, security and permissions, approval gates, pilot and handover.",
    h1: "How does custom AI agent development work for a company?",
    lead: "Building a custom AI agent for a company is less about picking a model and more about describing a piece of work: discovery listens to how the job is done, one process is chosen, the data the agent sees and the permissions it holds are defined, approval gates go in front of anything irreversible, a pilot runs on real work, and the system is handed over with its documentation. The company has to bring three things: a person who knows the process, real examples, and limited but real access. The stages, and what each one needs from your side, are below.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "ai",
    work: ["modd-ai", "web-development-agent"],
    topics: ["ai-agents", "automation", "productivity"],
    tools: [],
    prompts: ["ai-agents", "automation"],
    category: "client",
    status: "published",
    keywords: ["custom AI agent development for companies", "enterprise AI agent", "AI agent development process", "hire AI agent developer", "internal AI assistant for business", "AI agent project scope"],
    sources: [
      { label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { label: "Define success criteria and build evaluations (Anthropic)", url: "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests" },
      { label: "Data protection under GDPR (Your Europe, European Union)", url: "https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm" },
    ],
    faq: [
      { q: "What do I need before starting?", a: "One task you want automated, a person who does that task today, and real examples from its history. The technical preparation comes after those." },
      { q: "Does the agent need to see all company data?", a: "No, and it should not. It gets the data the chosen task requires, with the narrowest permission that works. If personal data is involved, write down which data is processed and why before anything is connected." },
      { q: "Can the agent send emails on its own?", a: "Technically yes, but not in the first version. Anything that leaves the company arrives as a draft for a person to approve. Which steps may later run without approval is decided from the pilot results." },
      { q: "Who owns the system when the project ends?", a: "Settle it in the contract: in whose name the instructions, code, evaluation set and accounts are held. Opening the model provider account in the company's own name keeps billing and data under the company's control." },
      { q: "Can a non-technical team run it?", a: "Yes, provided the handover includes a usage document and a way to change the agent's rules in plain language. Put both on the delivery list." },
    ],
    sections: [
      {
        h2: "You are describing a process, not buying software",
        body: [
          "With an off-the-shelf product the product is fixed and you adapt to it. A custom agent runs the other way: the work inside the company is described first and the system is built around it. The quality of the project therefore depends mostly on how well the work is explained.",
          "What an agent is, how it differs from a chatbot and what it is made of are covered in a separate guide. This one is about the engagement itself: the stages, who brings what, and what gets delivered.",
        ],
        links: [{ label: "What is a custom AI agent?", href: "/en/guides/what-is-a-custom-ai-agent" }],
      },
      {
        h2: "Discovery: sit with the person who does the job",
        body: [
          "Discovery is a conversation about the work, not the technology. The person who does the job today walks through one example from start to finish: where the request arrives, which file they check, what they decide, where the result is recorded. The written procedure and what actually happens can differ, and the agent has to be built on what actually happens.",
          "The output is a short document: the steps, the input and output of each, the exceptions, and a definition of a good result. Anthropic's guidance starts in the same place: define success criteria first, then design evaluations against them.",
        ],
        list: [
          "How often is this task done, and how long does it take?",
          "Which steps are the same every time, and which need judgement?",
          "What happens when it goes wrong, and who notices?",
          "Which step cannot be undone?",
        ],
      },
      {
        h2: "Choosing the first process",
        body: [
          "The first task should be small and unremarkable. The aim is not to solve the company's largest problem but to see the system working with the company's own data and people. Anthropic gives the same advice: find the simplest solution possible, and only increase complexity when needed.",
        ],
        table: {
          caption: "Good and poor candidates for a first task",
          rows: [
            ["Criterion", "Good candidate", "Poor candidate"],
            ["Frequency", "Recurs regularly", "Done a few times a year"],
            ["Rules", "Steps can be written down", "Needs fresh judgement every time"],
            ["Examples", "Past cases can be collected", "No records were kept"],
            ["Cost of an error", "Noticed and corrected", "Legal or financial consequences"],
            ["Access", "One or two systems to connect", "Many systems, some without an API"],
          ],
        },
      },
      {
        h2: "Data and access: what the company must provide",
        body: [
          "An agent cannot know what it was never given, and cannot act in a system it cannot reach. The pace of the project therefore depends largely on the company's preparation. Having these ready before the start makes the work easier:",
        ],
        list: [
          "A process owner: one person who knows the task, answers questions and judges the output.",
          "Real examples: a set drawn from past requests, replies and reports, anonymised where needed.",
          "The rules: price list, product documents, tone of correspondence, phrases to avoid. Current, and in one version.",
          "Access: a separate user or API key with limited permissions for each system to be connected.",
          "A test environment: ideally a copy of the live system, or an account where no harm can be done.",
          "A contact in IT and one in legal, for questions on access and personal data.",
        ],
      },
      {
        h2: "Security and permissions",
        body: [
          "Giving an agent a tool is giving it authority. The rule is simple: the agent sees and does only what the task requires. Where reading is enough, it gets no write access. Where one folder is enough, the whole drive stays closed. API keys live somewhere the agent cannot read, never inside instructions or outputs.",
          "Anthropic recommends extensive testing in sandboxed environments, along with appropriate guardrails. Where personal data is processed there is a legal side as well. The EU's official guidance for businesses requires you to tell individuals clearly who is processing their personal data and why. If the model runs with a provider in another country, raise data transfers with your lawyer before connecting anything.",
          "In ModdTeam, brands are isolated from each other and nothing leaves without passing the approval gate. The same principle applies inside a company, between departments or between clients.",
        ],
        list: [
          "A separate account with the narrowest permission for each tool.",
          "Secrets kept outside the agent's context.",
          "A log of every action the agent takes: when, with which tool, with what result.",
          "Text arriving from outside (an email, a web page) is treated as data, never as instructions.",
          "Permissions reviewed at the end of the project, with unused ones closed.",
        ],
        links: [{ label: "ModdTeam case study", href: "/en/work/modd-ai" }],
      },
      {
        h2: "Approval gates",
        body: [
          "An approval gate is the point where the agent stops and asks a person. Anthropic describes it as part of agent design: agents can pause for human feedback at checkpoints or when encountering blockers. Where the gates sit is decided in discovery, not added afterwards.",
        ],
        table: {
          caption: "What the agent does, and what waits for approval",
          rows: [
            ["Step", "Agent", "Person"],
            ["Read and classify a request", "Does it", "Spot-checks samples"],
            ["Gather information, write a draft", "Does it", "Sees the draft"],
            ["Email a customer", "Prepares the draft", "Approves and sends"],
            ["Delete records, pay, publish", "Does not, or only proposes", "Decides"],
            ["A case outside the rules", "Stops and asks", "Gives direction"],
          ],
        },
      },
      {
        h2: "Pilot and evaluation",
        body: [
          "The pilot is the period when the system runs on real work in a narrow area. The examples collected in discovery earn their keep here: the agent does the same tasks and its output is compared with what the process owner expects. Each error becomes a rule and joins the example set.",
          "By the end of the pilot three questions should have answers: is the output acceptable, how much time does human approval take, and in which situations does the system stop. Web Development Agent works on this logic: task routing rules, operational skills and a verified knowledge base, with what each project teaches added back to that base.",
        ],
        links: [{ label: "Web Development Agent case study", href: "/en/work/web-development-agent" }],
      },
      {
        h2: "Handover: what you should be left with",
        body: ["When the project ends, the system should run without the person who built it. Ask for these on the delivery list:"],
        list: [
          "The agent's instructions and rules, readable and editable in plain language.",
          "A list of connected systems and the permissions granted.",
          "The evaluation set and how to run it.",
          "A usage document: daily use, the approval flow, what to do when something goes wrong.",
          "Account ownership: in whose name the model provider, hosting and logs are held.",
          "A breakdown of the monthly running costs.",
        ],
        links: [{ label: "What enterprise AI automation costs", href: "/en/guides/enterprise-ai-automation-cost" }, { label: "AI and custom agent development", href: "/en/services/ai-specialist" }],
      },
      {
        h2: "Common mistakes",
        body: ["On the company's side, these stall a project most often:"],
        list: [
          "Choosing the most complex process as the first task.",
          "Leaving the process owner out, so decisions are made by people who do not do the work.",
          "Giving the agent access through a manager's own account.",
          "Starting without examples, so everyone keeps a different idea of a good result.",
          "Removing the approval gate before the pilot is over.",
          "Treating a running system as the whole handover and not asking about documents and account ownership.",
        ],
      },
    ],
  },
  {
    key: "real-estate-sales-tools",
    slug: "interactive-sales-website-real-estate",
    title: "Interactive Sales Websites for Real Estate Projects",
    description:
      "The sales tools of a property development website: unit finder, floor plans, 3D and 360 tours, live availability, lead capture, CRM hand-off and data upkeep.",
    h1: "How to build an interactive sales website for a real estate project",
    lead: "An interactive sales website is one where a buyer does not just watch the project but looks for their own unit: they filter by bedrooms, floor and orientation, open the floor plan, explore the building or the apartment in 3D or 360, and send an enquiry with the unit attached. Its value depends on how current the data behind it is, because a site that shows a sold unit as available creates work for the sales team. This guide goes through each tool, the hand-off to the CRM, and the data the developer has to keep up to date.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "real-estate",
    work: ["fidan-property", "spatial-3d-web"],
    topics: ["real-estate", "web-dev", "3d", "architecture", "marketing"],
    tools: ["website-cost"],
    prompts: ["real-estate", "web-design"],
    category: "client",
    status: "published",
    keywords: ["interactive sales website real estate", "unit finder website", "property development website", "interactive floor plans", "360 virtual tour new development", "real estate CRM integration"],
    sources: [
      { label: "Data protection under GDPR (Your Europe, European Union)", url: "https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm" },
      { label: "Tell Google about localized versions of your page (Google Search Central)", url: "https://developers.google.com/search/docs/specialty/international/localized-versions" },
      { label: "glTF: runtime 3D asset delivery (Khronos Group)", url: "https://www.khronos.org/gltf/" },
      { label: "WebGL best practices (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices" },
    ],
    faq: [
      { q: "Does every project need a unit finder?", a: "No. With a handful of units a simple list does the same job. A unit finder earns its place when there are enough options that a buyer cannot find theirs without filtering." },
      { q: "Should prices be shown on the site?", a: "That is a sales strategy decision. If you show them, price data has to be kept as current as availability. If you do not, the enquiry should carry the unit the buyer looked at, so the first call is about the right apartment." },
      { q: "Should availability come from the CRM automatically?", a: "If the CRM offers a connection for it, that is the most reliable route. If not, one spreadsheet kept by the sales office also works. What matters is a single source of truth and a named person who updates it." },
      { q: "Will a 3D tour run on a phone?", a: "Yes, if the model has been reduced for the web and a simpler version exists for weak devices. Pre-rendered 360 images ask less of the device than real-time 3D." },
    ],
    sections: [
      {
        h2: "How it differs from a launch site",
        body: [
          "A launch site tells the story of the project and collects enquiries; its first screen, figures, location and form are covered in the launch website guide. An interactive sales site adds one layer on top: inventory. The buyer answers “is there a unit here that suits me?” on the site, by themselves.",
          "Not every project needs that layer. While units are not yet listed, the story site is enough. The sales tools come in once selling starts and buyers want to compare options.",
        ],
        table: {
          caption: "Launch site and interactive sales site",
          rows: [
            ["", "Launch site", "Interactive sales site"],
            ["The buyer's question", "What is this project, and where?", "Which unit suits me?"],
            ["Content", "Film, figures, plan types, location", "All of that, plus unit-by-unit inventory"],
            ["Enquiry", "I am interested in the project", "I am interested in this unit"],
            ["Data", "Entered at launch, updated now and then", "Updated continuously while sales run"],
          ],
        },
        links: [{ label: "What a real estate launch website needs", href: "/en/guides/real-estate-launch-website" }],
      },
      {
        h2: "The unit finder",
        body: [
          "A unit finder is the inventory made filterable. The buyer picks criteria and matching units are listed or highlighted on the building. It comes in two common forms: a filtered list, and a visual picker where the buyer chooses block, then floor, then unit. The two can be combined.",
          "Fidan Property has a project search filtered by location, status, type and price. The logic is the same, only the item is a unit instead of a project. Choose filters from the questions buyers actually ask; a filter nobody uses only crowds the screen.",
        ],
        list: [
          "Bedrooms and unit type.",
          "Gross and net area range.",
          "Block and floor.",
          "Orientation and view.",
          "Features such as balcony, terrace or garden.",
          "Status: available, reserved, sold.",
        ],
        links: [{ label: "Fidan Property case study", href: "/en/work/fidan-property" }],
      },
      {
        h2: "Floor plans",
        body: [
          "The floor plan is the screen where a buyer makes up their mind. Present it as a readable page, not only as an image: room names and dimensions in text, gross and net area stated separately, north marked, and the unit's position on the floor shown. Small lettering baked into an image is hard to read on a phone and invisible to a search engine.",
          "A page per unit type, the list of available units of that type and a downloadable PDF make a solid base. A furnished view helps buyers judge scale.",
        ],
      },
      {
        h2: "3D models and 360 tours",
        body: [
          "These are three different tools with different workloads. 360 images are rendered or shot in advance, and the buyer looks around from a fixed point. A building model is drawn in real time in the browser, and the buyer rotates it and picks a floor. An interior walkthrough is the heaviest: it needs a separate model for each unit type.",
          "A real-time model has to be prepared for the web. The Khronos Group describes glTF as minimising the size of 3D assets and the runtime processing needed to unpack and use them; an architectural render model cannot go online until it has been reduced and converted. MDN's WebGL guidance also points out that the limits of a visitor's device differ from the developer's machine, which is why a simpler fallback version is essential.",
          "This is the direction of my 3D Web & Digital Twin research: GLB pipelines and CRM connections. What drives the cost of this kind of work is covered in a separate guide.",
        ],
        links: [{ label: "What drives the cost of an interactive website?", href: "/en/guides/interactive-website-cost" }, { label: "3D Web & Digital Twin research", href: "/en/work/spatial-3d-web" }],
      },
      {
        h2: "Availability: one source of truth",
        body: [
          "Availability is the most fragile information on the site. An enquiry about a sold unit wastes the buyer's time and the agent's. Before any technical choice comes a decision: where is the single source of truth for inventory, and who updates it?",
        ],
        table: {
          caption: "Three ways to bring availability to the site",
          rows: [
            ["Method", "How it works", "When it fits", "Risk"],
            ["Manual update", "The sales office changes status in the site's admin panel", "A project with few units", "It gets forgotten, and site and office drift apart"],
            ["Shared spreadsheet", "One sheet kept by the office is imported on a schedule", "No CRM, or no connection to it", "The import stops if the sheet's format changes"],
            ["CRM connection", "The site reads status straight from the CRM", "Projects whose CRM allows a connection", "More work to set up, and it changes when the CRM does"],
          ],
        },
      },
      {
        h2: "Lead capture and the CRM hand-off",
        body: [
          "The real gain of an interactive site is context. When a buyer sends the form from a unit's page, the sales team receives more than a phone number: they see what that person was looking at. The form itself stays short, and the context is attached in the background.",
          "The form collects personal data, so it needs a privacy notice and, where required, a consent checkbox. The EU's official guidance for businesses says you must clearly tell individuals who is processing their personal data and why, and that consent should be given by an affirmative act such as ticking a box. Rules differ by country, so have the wording checked by a lawyer in the markets you sell to.",
        ],
        list: [
          "What the buyer types: name, phone, email, preferred contact channel.",
          "What is added automatically: the unit or type viewed, the page language.",
          "The source: an ad, social media, search or a direct visit.",
          "Consent records: which text was accepted, and when.",
          "The destination: the enquiry lands on the right project and the right agent in the CRM, with an email copy as backup.",
        ],
        links: [{ label: "Real estate website design", href: "/en/services/real-estate-website-design" }],
      },
      {
        h2: "More than one language",
        body: [
          "If you sell to international buyers, the tools need translating too: filter names, status labels, room names on the plans, the form and its consent text. Translating the story and leaving the unit finder in one language makes the tool unusable for that buyer.",
          "Each language should have its own URL, and the pages should declare each other as language versions. Google says it uses this information to point users to the most appropriate version of a page by language or region. The questions specific to foreign buyers have their own guide.",
        ],
        links: [{ label: "Real estate websites for foreign buyers", href: "/en/guides/real-estate-website-for-foreign-buyers" }],
      },
      {
        h2: "The data the developer must keep current",
        body: ["The site is correct on the day it is delivered. After that it depends on the company's discipline. Name an owner for each kind of data:"],
        table: {
          caption: "Which data changes when",
          rows: [
            ["Data", "When it changes", "Who updates it"],
            ["Unit status", "At every reservation and sale", "Sales office"],
            ["Price (if shown)", "Whenever the price list changes", "Sales management"],
            ["Plans and areas", "On a design revision", "Project or architecture team"],
            ["Delivery date and construction progress", "When the schedule moves", "Project management"],
            ["Imagery", "When new renders or site photos arrive", "Marketing"],
            ["Legal texts", "When regulation or the sales process changes", "Legal"],
          ],
        },
      },
      {
        h2: "Common mistakes",
        body: ["The mistakes that most often make sales tools useless:"],
        list: [
          "Commissioning a unit finder without naming who will update availability.",
          "Publishing plans as images only, so dimensions can be neither read nor searched.",
          "Launching a 3D tour without trying it on phones.",
          "A long form. The system can attach the context; ask the buyer only for contact details.",
          "Sending enquiries to an inbox only, where who called back and what happened is lost.",
          "Translating the story and leaving the tools in one language.",
        ],
      },
    ],
  },
  {
    key: "ai-lead-automation",
    slug: "ai-lead-generation-automation",
    title: "AI Lead Generation Automation: What to Build",
    description:
      "Lead generation automations with AI: inbound triage, enrichment, reply drafts, follow-up and CRM updates. What stays human, plus GDPR and KVKK consent limits.",
    h1: "How to set up lead generation automations with AI",
    lead: "The part of lead generation AI can safely take on is handling the people who contact you of their own accord, quickly and consistently: classifying the enquiry, filling in missing context, drafting a reply, prompting the follow-up and keeping the CRM current. Bulk messages without consent, scraped personal data and unsupervised automated sending carry legal risk and damage a brand, and they are not in this guide. Below are the five automations, what has to stay with a person, and the consent rules in the EU and Turkey, with official sources.",
    published: PUBLISHED,
    updated: PUBLISHED,
    service: "ai",
    work: ["modd-ai"],
    topics: ["ai-agents", "automation", "marketing"],
    tools: [],
    prompts: ["automation", "ai-agents"],
    category: "client",
    status: "published",
    keywords: ["AI lead generation automation", "lead automation with AI", "inbound lead triage AI", "AI follow-up automation", "CRM automation AI", "GDPR compliant lead automation"],
    sources: [
      { label: "Data protection under GDPR (Your Europe, European Union)", url: "https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm" },
      { label: "Personal Data Protection Law No. 6698, English text (KVKK, Turkey)", url: "https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law" },
      { label: "Law No. 6563 on the Regulation of Electronic Commerce, Turkish text (mevzuat.gov.tr)", url: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6563.pdf" },
      { label: "Building effective AI agents (Anthropic)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    ],
    faq: [
      { q: "Can AI send cold emails for me?", a: "Technically yes, but I do not build that and do not recommend it. Rules on unsolicited marketing depend on the country; Turkey's Law No. 6563, for instance, allows commercial electronic messages only with prior consent. Automated bulk sending to people who never agreed is a legal risk and a reputational one." },
      { q: "Can it collect contact lists from social media or websites?", a: "Scraping personal data to build lists is not part of these automations. Under the GDPR you need a legal ground to process personal data and you must tell people who is processing it and why. Put the effort into handling the people who contact you." },
      { q: "Can replies go out automatically?", a: "A short acknowledgement that the enquiry was received can. Replies that carry a price, a commitment or anything personal should be drafted by the model and sent only after a person approves them." },
      { q: "Is it a data protection issue to send enquiry data to an AI model?", a: "It is a processing activity and belongs in your privacy notice. If the model provider is in another country, international transfer rules may apply as well. Talk to a lawyer before building; this guide is not legal advice." },
      { q: "Where should a small team start?", a: "With one step: classifying inbound enquiries and routing them to the right person. Once ownership of each enquiry is clear, add reply drafts and follow-up." },
    ],
    sections: [
      {
        h2: "What can be automated, and what cannot",
        body: [
          "“Lead generation” covers two different jobs. One is reaching people you do not know. The other is not losing the people who reach you. AI works safely on the second, because the person wrote to you by choice, their data is already in your system, and they are waiting for an answer.",
          "With the first, meaning automated bulk messages to people who never agreed to them, the problem is legal and commercial, not technical. This guide covers the inbound side only.",
        ],
        table: {
          caption: "Who does what on the inbound line",
          rows: [
            ["Step", "AI", "Person"],
            ["Read and classify the enquiry", "Does it", "Sets the rules, spot-checks samples"],
            ["Fill in missing context", "Gathers it from your own records and what the company publishes", "Decides which sources are allowed"],
            ["Write the reply", "Prepares a draft", "Reads, edits, sends"],
            ["Follow-up", "Reminds, prepares a draft", "Makes the call, runs the relationship"],
            ["CRM record", "Updates and summarises", "Approves stage changes"],
            ["Price, discount, commitments", "Does not", "Decides"],
          ],
        },
      },
      {
        h2: "1. Inbound triage",
        body: [
          "Enquiries from forms, email and messaging channels land in one place. The model reads each one and labels it: subject, the service or product of interest, urgency, language. It then routes the enquiry to the right person by rule. Messages that are not from customers, such as ads, job applications or sales pitches, go to a separate tray.",
          "The model is asked to classify, not to decide. The rules are written down and a person checks samples regularly. Anything the model is unsure about should be marked as unclear, because an enquiry in the wrong tray is an enquiry answered late.",
        ],
      },
      {
        h2: "2. Enrichment, from legitimate sources only",
        body: [
          "Enrichment means attaching context to the enquiry. The safe sources are plain: what the person wrote in the form, their history in your own CRM (have they written before, what did they buy), and, when the enquiry comes from a company, what that company publishes about itself on its own website.",
          "Crawling someone's social profiles, buying personal data from third-party lists or scraping it from the web should not be part of this line. Data protection law is built around purpose and proportion: Turkey's Law No. 6698, for example, requires personal data to be processed for specified, explicit and legitimate purposes and to be relevant, limited and proportionate to them. Data collected because it might be useful one day does not meet that test.",
        ],
      },
      {
        h2: "3. Reply drafts",
        body: [
          "Using the enquiry and the company's rules (service descriptions, tone, promises that must not be made), the model prepares a draft reply. The salesperson reads it, edits it and sends it under their own name. The gain is not starting from a blank page.",
          "ModdTeam, the content system I built, runs on the same principle: output is checked before publication and nothing leaves without passing the approval gate. Customer correspondence needs the same gate. Anthropic's guidance on agents describes it too: agents can pause for human feedback at checkpoints.",
        ],
        list: [
          "Drafts carry no commitments such as price or delivery time; the salesperson adds those.",
          "When the model lacks a fact, it notes that the information is missing and does not invent it.",
          "Each draft is stored with the enquiry and the rules it was based on.",
        ],
        links: [{ label: "ModdTeam case study", href: "/en/work/modd-ai" }],
      },
      {
        h2: "4. Follow-up",
        body: [
          "After the first reply a conversation can go quiet, and the follow-up gets forgotten. Automation does two things here: it reminds the salesperson at the right moment, and it summarises the earlier exchange into a follow-up draft.",
          "A follow-up should continue the conversation the person started, not turn into a campaign announcement. When someone says they are not interested, the system records it and stops the reminders. The EU's guidance is explicit on this point: in direct marketing you are always obliged to stop processing a person's data when they ask.",
        ],
      },
      {
        h2: "5. Keeping the CRM current",
        body: [
          "Record keeping is the sales task most often put off, which is how a CRM goes stale. After each exchange the model updates the record: a summary of the conversation, the next step, the product of interest. The salesperson only approves a change of stage.",
          "This feeds the rest of the line, since neither enrichment nor follow-up works properly without accurate records. Keep the write permission narrow: the model updates fields and never deletes records.",
        ],
      },
      {
        h2: "What has to stay human",
        body: ["Automation speeds up the work. It does not build the relationship. These stay with a person:"],
        list: [
          "Price, discounts and contract terms.",
          "Complaints, objections and sensitive subjects.",
          "The final read of every personal message that goes to a customer.",
          "The definition of who counts as a qualified lead.",
          "Decisions about a person based solely on automated processing. The EU's official guidance states that individuals have the right not to be subject to such a decision.",
        ],
      },
      {
        h2: "Consent and data protection: the EU and Turkey",
        body: [
          "If you deal with people in the EU, the GDPR applies. According to the EU's official guidance for businesses, consent should be freely given, specific, informed and unambiguous, given by an affirmative act such as ticking a box, and people must be able to withdraw it. You must tell individuals clearly who is processing their personal data and why.",
          "Turkey has its own law, No. 6698 (KVKK). Under Article 5, personal data is not to be processed without the explicit consent of the data subject, except under a limited list of conditions such as the performance of a contract or the controller's legitimate interests. Article 10 requires people to be informed when their data is collected. For marketing messages, Article 6 of Law No. 6563 allows commercial electronic messages to be sent to recipients only with their prior consent.",
          "This is a summary, not legal advice, and other countries have rules of their own. Have your forms, privacy notice and data sharing with the model provider reviewed by a lawyer.",
        ],
        list: [
          "A privacy notice on the form, and a separate, unticked box for marketing messages.",
          "A record of every consent: who, when, to which text.",
          "An easy way to opt out in every message, and a line that stops for that person once they do.",
          "Only the data the task needs is sent to the model.",
          "A written retention period for the data.",
        ],
        links: [{ label: "Data protection under GDPR (Your Europe)", href: "https://europa.eu/youreurope/business/dealing-with-customers/data-protection/data-protection-gdpr/index_en.htm" }, { label: "Personal Data Protection Law No. 6698 (KVKK)", href: "https://www.kvkk.gov.tr/Icerik/6649/Personal-Data-Protection-Law" }],
      },
      {
        h2: "What not to build, and the first step",
        body: [
          "I do not build these and do not recommend them: automated bulk email or messages to people who have not consented, scraping personal data from social media and the web, sending to bought lists, and correspondence in which an AI presents itself as a human.",
          "To start, choose one step: classifying and routing inbound enquiries. Run it for a while, turn the misclassified cases into rules, then add reply drafts. The full engagement, and what it needs from the company, has its own guide.",
        ],
        links: [{ label: "Custom AI agent development for companies", href: "/en/guides/custom-ai-agent-development-for-companies" }, { label: "AI and custom agent development", href: "/en/services/ai-specialist" }],
      },
    ],
  },
];

export const clientGuidesB: { tr: Guide[]; en: Guide[] } = { tr, en };

import type { Guide } from "@/content/guides";

const motion = {
  label: "Runway · Image to Video Prompting Guide",
  url: "https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide",
};
const base = {
  status: "published",
  category: "traffic",
  service: "ai-art",
  published: "2026-12-18",
  updated: "2026-12-18",
} as const;
const free = {
  ...base,
  key: "free-ai-video",
  work: [],
  topics: ["ai-video", "cost", "prompting"],
  tools: ["video-cost", "video-prompt", "aspect-ratio"],
  prompts: ["ai-video", "product"],
  sources: [
    {
      label: "Runway · Free plan details",
      url: "https://help.runwayml.com/hc/en-us/articles/50404627334547-Free-plan-details",
    },
    { label: "Runway · Pricing", url: "https://runway.com/pricing" },
    motion,
  ],
} satisfies Partial<Guide>;
const photo = {
  ...base,
  key: "photo-to-video",
  work: [],
  topics: ["ai-video", "photography", "camera", "architecture"],
  tools: ["camera-moves", "image-to-prompt", "video-prompt"],
  prompts: ["camera-moves", "architecture", "product"],
  sources: [
    motion,
    {
      label: "Google Cloud · Best practices for generating videos",
      url: "https://docs.cloud.google.com/gemini/platform/models/video/best-practice?hl=en",
    },
  ],
} satisfies Partial<Guide>;

const freeTr: Guide = {
  ...free,
  slug: "yapay-zeka-ile-ucretsiz-video",
  title: "Yapay zekâ ile ücretsiz video nasıl yapılır?",
  h1: "Yapay zekâ ile ücretsiz video nasıl yapılır?",
  description:
    "Bir fotoğraf ve tek hareketle kısa bir video hazırla. Ücretsiz krediyi, filigranı ve dışa aktarma koşullarını üretimden önce kontrol et.",
  keywords: ["ücretsiz yapay zekâ video", "video kredisi", "filigran", "Runway ücretsiz plan"],
  lead: "Ücretsiz bir video denemesi için kullanma hakkın olan bir fotoğrafı seç, ücretsiz hesabında açık olan bir video modeline tek bir hareket tarif et ve çıkan klibin en temiz bölümünü kes. İlk krediyi harcamadan önce dosyayı indirebildiğini ve filigranın kullanım amacına uyduğunu kontrol et.",
  sections: [
    {
      h2: "Önce teslim edeceğin dosyayı tarif et",
      body: [
        "Bir kahve dükkânı için dikey bir deneme hazırladığını düşün. Masada duran fincandan ince bir buhar yükselsin, sonunda dükkânın adı görünsün. Burada yeni görüntü gerektiren tek bölüm buharın hareketi. Açılışta kendi fotoğrafını kullanabilir, dükkânın adını kurgu sırasında ekleyebilirsin.",
        "Bu ayrım kaç deneme yapabileceğini değiştirir. Modelden hem fincanı doğru çizmesini hem harfleri korumasını hem de buharı hareket ettirmesini istersen içlerinden biri bozulduğunda bütün planı yenilemen gerekir. Yazıyı ayrı tuttuğunda bir imla hatası için tekrar kredi harcamazsın.",
        "Klibi birine göndereceksen onun neyi onaylayacağını da yaz. Sadece hareketin hızına bakacaksa filigranlı taslak yeterli olabilir. Markanın kendi hesabında yayımlayacağı son dosya için beklentileri baştan sor.",
      ],
    },
    {
      h2: "Ücretsiz hesapla deneme sürümünü ayır",
      body: [
        "Runway’in ücretsiz planı örnek alınabilir. Yardım sayfasında tek seferlik 125 kredi tanımlanıyor. Kullanılmayan bakiye zaman aşımına uğramıyor, harcanan kredi kendiliğinden yenilenmiyor. Ücretsiz planda üretilen videolarda Runway filigranı bulunuyor. Hangi modellerin açık olduğunu hesabından kontrol et. Yükseltme uyarısı veren araç bu plana dahil olmayabilir.",
        "Başka bir serviste aynı koşulların geçerli olduğunu varsayma. İlk ekranda ücretsiz yazsa bile dışa aktarma ve abonelik ekranlarını ayrı ayrı incele. Amacın hiç ödeme yapmamaksa ücretli bir pakete geçmeni isteyen adımda dur.",
      ],
      table: {
        caption: "Üretim öncesi kontrol",
        rows: [
          ["Teklif", "Neye bakacaksın?", "Neyi değiştirir?"],
          ["Başlangıç kredisi", "Bakiye ne zaman yenileniyor?", "İkinci çekimi planlama"],
          ["Süreli deneme", "Bitiş tarihi ve otomatik ödeme var mı?", "Projeyi hangi gün indireceğin"],
          ["Ücretsiz önizleme", "Dosya indirilebiliyor mu?", "Kurguyu kendi cihazında yapabilmen"],
          ["Filigranlı çıktı", "İşaret nereye geliyor?", "Ürün detayının görünürlüğü"],
        ],
      },
    },
    {
      h2: "Bakiyeyi çekim sayısına çevir",
      body: [
        "Seçtiğin modelde kullanacağın süreyi ve boyutu ayarla. Bakiyeni son onay ekranında gösterilen kredi tutarına böl ve sonucu aşağı yuvarla. Bu sayı aynı ayarlarda kaç tam üretim başlatabileceğini gösterir.",
        "Bir düzeltme hakkı ayırmak istiyorsan bu sayıdan bir çıkar. Elinde yalnızca tek üretim kalıyorsa önce fotoğrafı telefon ekranında dene. Altta yazı olacaksa geçici bir metin koy ve fincanın ne kadarının örtüldüğüne bak. Bu kontrol için üretim yapman gerekmez.",
        "Her denemede önceki bakiyeyi ve yeni bakiyeyi yaz. Ayarı değiştirdiysen bir önceki çekimin bedelini yeni deneme için kullanma. Kalan bütçeyi yeniden hesapla.",
      ],
      links: [{ label: "Video maliyetini kendi değerlerinle hesapla", href: "/tr/araclar/ai-video-maliyet-hesaplayici" }],
    },
    {
      h2: "Fincan fotoğrafından ilk klibi üret",
      body: [
        "Pencere kenarında, arka planı koyu bir fincan fotoğrafı çek. Buhar için üstte yer bırak. Fincanın ağzı ve kulpu birbirinden net biçimde ayrılıyorsa sonradan oluşabilecek şekil değişikliklerini görmek kolaylaşır.",
      ],
      steps: [
        "Orijinali sakla. Kopyasını hedef kadraja kırp ve yazı alanını boş bırak.",
        "Hesabında görselden video modu açıksa fotoğrafı başlangıç karesi olarak yükle. Yalnızca metinden üretim açıksa aşağıdaki komutun başına sahneyi tanıtan bir cümle ekle.",
        "Hareketi göstermeye yetecek kısa bir süre seç. Üretim bedelini kontrol edip tek bir sürüm oluştur.",
        "Önce klibi normal hızda izle. Sonra duraklatıp kulpun şekline ve fincanın masayla birleştiği çizgiye bak.",
        "İşe yarayan bölümü ve tam komutu aynı adla sakla. Böylece ikinci bir denemede hangi ayarı değiştirdiğini bilirsin.",
      ],
      code: {
        lang: "text",
        text: "Kamera sabit. Fincanın ortasından ince bir buhar yükseliyor, hafifçe sola kıvrılıyor ve kadrajın üst kısmında dağılıyor. Fincan ve masa hareketsiz kalıyor. Işık plan boyunca sabit.",
      },
    },
    {
      h2: "İkinci denemeyi ne zaman yapmalısın?",
      body: [
        "Bir hata gördüğünde önce başladığı kareye dön. Kulpun şekli klibin sonuna doğru değişiyorsa bozulmadan hemen önce kes. Ardından dükkânın adını taşıyan sabit bir son kart ekle. İzleyici buharın yükseldiğini zaten gördüyse yeni üretime gerek kalmayabilir.",
        "Buhar ilk andan itibaren arka plana karışıyorsa fotoğrafta fincanın arkasına koyu bir yüzey yerleştirip yeniden çek. Aynı komutla tekrar dene. Görüntüyle birlikte hareketin hızını da değiştirirsen hangi kararın işe yaradığını anlamak zorlaşır.",
      ],
      list: [
        "Etiket titriyorsa yazısız bir fincanla dene, marka adını ayrı bir katmanda kullan.",
        "Masa kayıyorsa kamera hareketini anlatan ikinci bir ifade olup olmadığını kontrol et.",
        "Buhar çok hızlı dağılıyorsa yönü koru ve yalnızca hız tarifini değiştir.",
      ],
    },
    {
      h2: "Bir çekimden iki farklı kurgu çıkar",
      body: [
        "Diyelim ki elinde buharın yükseldiği kısa ve temiz bir bölüm var. İlk kurguda fincanı sabit göster, hareket başladığında klibe geç ve buhar dağılırken dükkânın adını ekle. İkinci kurguda ilk kareden itibaren buhar görünsün. Hareket bittikten sonra aynı fotoğrafın yakın bir detayına kes ve adı bu kareye yerleştir.",
        "İki taslağın toplam süresini aynı tut. Aynı sesi kullan ve dükkânın adını aynı büyüklükte yaz. İkisini de ilk kez gören birinden hangi görüntüyü hatırladığını ve dükkânın adını söylemesini iste. Böylece ilk saniyedeki hareketin yazıya ayrılan zamanı nasıl etkilediğini konuşabilirsin.",
        "Deneme sırasında alacağın en yararlı not, izleyicinin tam olarak hangi anda bir şeyi kaçırdığıdır. İsim çok geç fark ediliyorsa kartın gelişini öne çek. Fincanın üstündeki buhar görünmeden yazı beliriyorsa metnin girişini geciktir. Bu iki düzenleme için de elindeki görüntü yeterlidir. Yeni bir üretim kararını ancak eldeki malzemenin karşılayamadığı ihtiyacı tarif edebildiğinde ver.",
      ],
    },
    {
      h2: "Klibi telefonda teslim kontrolünden geçir",
      body: [
        "Kurguya fotoğrafla başla. Videonun ilk karesi fotoğrafa tam oturmuyorsa araya yakın bir detay koyabilir ya da doğrudan hareketli bölümle başlayabilirsin. Son kartı ekle ve bir arkadaşından ilk izleyişte dükkânın adını okumasını iste. Okuyamıyorsa kartı biraz daha uzun tut.",
        "Son dosyayı indirip uygulamanın dışında oynat. Kenarlarda siyah boşluk, beklenmedik kırpma veya ses kesilmesi var mı bak. Filigranı da bu dosyada kontrol et. Deneme sürümünü gönderirken açıklamasına hangi unsurların geçici olduğunu yaz.",
        "Birden fazla ürüne aynı dili uygulayacaksan her çekimde ortak kalacak ışığı ve kadrajı önceden belirle. Bir reklam filminde bu kararlar bütün sahneleri etkiler.",
      ],
      links: [{ label: "Reklam filminin üretim aşamaları", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" }],
    },
  ],
  faq: [
    {
      q: "Ücretsiz kredim bittiğinde kurguyu nasıl tamamlarım?",
      a: "Elindeki temiz planı kısa tut. Bir yakın detay, bir fotoğraf ve ayrı bir kapanış kartıyla akışı tamamlayabilirsin.",
    },
    {
      q: "Ücretsiz planda müşteri işini yayımlayabilir miyim?",
      a: "Önce kullandığın servisin güncel kullanım koşullarını, kaynak görsellerin izinlerini ve müşterinin filigran beklentisini ayrı ayrı kontrol et.",
    },
    {
      q: "Ses olmadan deneme yapılır mı?",
      a: "Evet. Önce görüntüyü sessiz izle. Hareket anlaşılıyorsa kendi kaydettiğin ortam sesini kurgu sırasında ekleyebilirsin.",
    },
    {
      q: "Taslağı saklamak için neyi indirmeliyim?",
      a: "Ham klibi, kurgu çıktısını ve kaynak fotoğrafı ayrı sakla. Model adını, ayarları ve kullandığın komutu kısa bir notta tut.",
    },
  ],
};

const freeEn: Guide = {
  ...free,
  slug: "how-to-make-an-ai-video-for-free",
  title: "How to make an AI video for free",
  h1: "How to make an AI video for free",
  description:
    "Plan a short AI video around a limited credit balance. Check export and watermark restrictions and edit a single generated shot into a finished clip.",
  keywords: ["free AI video", "video credits", "Runway free plan", "video watermark"],
  lead: "Start with a photo you can use, pick one movement and generate a short shot with a model available on your free account. Edit the usable seconds together with stills and a closing title. Check the watermark and download rules before spending any credits.",
  sections: [
    {
      h2: "Decide what has to move",
      body: [
        "Imagine making a vertical teaser for a neighbourhood coffee shop. Steam curls up from a cup and the shop name appears as the steam clears. Only the rising steam calls for generated footage. A still photograph can hold the opening and a separate title can carry the name.",
        "Separating these elements gives you room to revise the piece. If the shop changes its opening date, you can update the closing card in your editor. Asking the generator to paint a date onto the cup would put that detail into every frame you might need to replace.",
        "Write down the purpose of the export. A watermarked clip may be useful for deciding how fast the steam should rise. If someone expects to put the file straight onto a public display, agree on acceptable branding, orientation and picture quality before choosing a tool.",
      ],
    },
    {
      h2: "Read the conditions behind a free offer",
      body: [
        "Runway is one example. Its Free plan documentation lists a single allocation of 125 credits. The balance remains available until spent and does not replenish. Videos made on that plan carry a Runway watermark. Check which models are available inside your account, as access can change.",
        "On any service, check both the generation screen and the export options. Being able to play a preview in a browser only answers part of the question. You also need a way to bring the shot into your edit. Stop at any upgrade prompt if your budget is zero.",
      ],
      table: {
        caption: "Questions to answer before generating",
        rows: [
          ["Offer", "Check", "Why it matters"],
          ["Starter credits", "Does the balance renew?", "Planning another session"],
          ["Time-limited trial", "Expiry and automatic billing", "When to finish and export"],
          ["Free preview", "Can you download the file?", "Editing on your device"],
          ["Watermarked export", "Where is the mark?", "Keeping the subject visible"],
        ],
      },
    },
    {
      h2: "Turn a balance into a shot budget",
      body: [
        "Set the clip length and output options you intend to use. Divide the balance shown in your account by the quoted cost of one generation, then round down. That gives you the number of complete attempts at those settings. If you plan to request several variations at once, check what the quote actually covers.",
        "Reserve one attempt for a correction if the balance allows. With only one attempt available, spend more time on the still. Put it on a phone screen, overlay a temporary caption and make sure the text leaves room for the handle and the steam. This rehearsal costs no generation credits.",
        "Record your balance before and after each run. If you switch models or adjust duration, check the quote again. A useful production note records both how much footage you requested and how much of it made the cut.",
      ],
      links: [{ label: "Estimate video production costs", href: "/en/tools/ai-video-production-cost-calculator" }],
    },
    {
      h2: "Make the first shot",
      body: [
        "Photograph a cup against a dark background near a window. Leave space for the steam above the rim. Look for clean separation between the handle and the saucer so you can spot a change in shape when you review the result.",
      ],
      steps: [
        "Save an untouched original and crop a copy to the intended frame.",
        "If your account includes image-to-video, use the photo as the opening frame. For a text-only option, add a sentence describing the cup, table and light before the motion prompt.",
        "Choose a short duration long enough for the steam to rise. Check the cost and request one version.",
        "Watch at normal speed first. Pause on the handle and the point where the cup meets the table.",
        "Save the clip and its prompt under matching names. Note the first frame where you see a problem.",
      ],
      code: {
        lang: "text",
        text: "Locked camera. A thin curl of steam rises from the middle of the cup, drifts left and dissolves near the top of the frame. The cup and table remain still. The light stays even throughout the shot.",
      },
    },
    {
      h2: "Decide whether a second attempt is worth it",
      body: [
        "Suppose the handle bends just before the shot ends. Cut a few frames before that happens and bring in the closing card. Play the sequence to someone who has not seen the longer take. If the movement reads clearly, you can keep the remaining balance for another shot.",
        "If the steam disappears into the background from the start, place a darker surface behind the cup and take another photo. Keep the prompt unchanged. Changing the background and the speed together would make it harder to tell what helped.",
      ],
      list: [
        "A flickering label can be avoided by photographing a plain cup and placing the brand in the edit.",
        "A sliding table is a reason to check the prompt for conflicting camera directions.",
        "If the steam disappears too quickly, keep its direction and describe a slower drift.",
      ],
    },
    {
      h2: "Review the exported file on a phone",
      body: [
        "Try cutting directly from the photo to the clip. If the framing jumps, open on the moving shot instead. Add the closing title, then ask a viewer to read the name on the first pass. Extend the title if they need to replay it.",
        "Play the downloaded file outside the generation app. Check for black borders, clipped sound and unexpected cropping. Look at the watermark on the actual file. Label the proof clearly when you send it for review, including any elements that are temporary.",
        "For a series of drinks, save the camera position and lighting setup before clearing the table. Those decisions carry across the entire sequence.",
      ],
      links: [{ label: "How an AI commercial comes together", href: "/en/guides/how-ai-commercials-are-made" }],
    },
  ],
  faq: [
    {
      q: "Can I finish after running out of credits?",
      a: "Keep the clean part of the shot. Add a close detail from your photo, then use a separate still for the closing card.",
    },
    {
      q: "Can I use a free clip for a client?",
      a: "Check the current terms of the service, permissions for source materials and the client's watermark requirements separately.",
    },
    {
      q: "Do I need generated audio?",
      a: "You can cut a silent proof first. If the action reads clearly, add room tone or a sound you record yourself.",
    },
    {
      q: "What should I archive?",
      a: "Keep the source photo, original clip and edited export separately. Record the model, settings and exact prompt alongside them.",
    },
  ],
};

const photoTr: Guide = {
  ...photo,
  slug: "fotografi-videoya-donusturen-yapay-zeka-araclari",
  title: "Fotoğrafı videoya dönüştüren yapay zekâ araçları",
  h1: "Fotoğrafı yapay zekâ ile nasıl hareketlendirirsin?",
  description:
    "Runway ve Veo için fotoğrafını hazırla, hareket komutunu yaz ve mimari detayları kare kare kontrol et. Kopyalanabilir örneklerle.",
  keywords: ["fotoğraftan video", "görselden video", "hareket promptu", "Veo", "Runway"],
  lead: "Görselden video üretmek için fotoğrafı başlangıç karesi olarak ver ve sonraki karelerde neyin hangi yönde hareket edeceğini yaz. İlk denemede kamerayı sabit tutup sahnenin tek bir parçasını hareketlendir. Sonucu kaynak fotoğrafla karşılaştırdıktan sonra kamera hareketini ekle.",
  sections: [
    {
      h2: "Hangi araçla başlayabilirsin?",
      body: [
        "Runway’in görselden video rehberi, fotoğrafın kadrajı, ışığı ve görsel dili belirlediğini anlatıyor. Google’ın Veo için verdiği örneklerde de komut hareket üzerine kurulu. İki yaklaşımı aynı görselle deneyebilirsin. Bir karşılaştırmada ilk işin her iki araca da aynı kırpılmış dosyayı vermek olsun.",
        "Üretim ekranında görselin hangi amaçla kullanıldığını kontrol et. İlk kare olarak verdiğin bir fotoğraf filmin nasıl açılacağını tarif eder. Sadece tarzını örnek almasını istediğin bir görselin kadrajını aynen korumasını beklemek seni yanlış bir karşılaştırmaya götürebilir.",
      ],
      table: {
        caption: "İlk denemede neyi sınayabilirsin?",
        rows: [
          ["Araç", "Örnek hareket", "Kontrol noktası"],
          ["Runway", "Perde hafifçe içeri kıvrılır", "Pencere çerçevesi yerinde mi?"],
          ["Veo", "Kamera yavaşça kapıya yaklaşır", "Kapı kolu aynı tarafta mı?"],
          ["İkisini karşılaştırırken", "Aynı sabit kamera ve perde komutu", "Hangi bölüm kesintisiz kullanılabiliyor?"],
        ],
      },
    },
    {
      h2: "Fotoğrafta hareket için yer aç",
      body: [
        "Örnek olarak açık renk perdesi olan bir salon düşün. Solda yüksek bir pencere, ortada sandalye, sağda duvar lambası var. Bir esinti perdeyi koltuğa doğru itiyor. Perdenin gideceği yerde bir sandalye ayağı varsa bu iki çizgi hareket sırasında kesişebilir. Kesişme kaçınılmazsa hangi nesnenin önde olduğunu net gösteren bir açı seç.",
        "Kaynak görüntüyü büyüt. İnce pencere kayıtlarını, sandalye ayaklarını, kumaşın alt kenarını ve camdaki yansımayı kontrol et. Fotoğrafta zaten belirsiz olan kenarları hareketli görüntüde takip etmek zordur. Mümkünse sıkıştırılmış ekran görüntüsü yerine ilk kaydı kullan.",
      ],
      steps: [
        "Hedef biçimde bir kopya oluştur. Dikey kırpmada hareket edecek nesnenin gideceği tarafı koru.",
        "Kadrajdan gereksiz yazıları çıkar. Başlığı sonradan eklemek için ayrı bir alan bırak.",
        "Sabit kalması gereken üç ayrıntıyı seç. Örneğin pencere bölmeleri, sandalye sırtı ve lamba bağlantısı.",
        "İlk kareyi telefon ekranında aç. Daha hareket başlamadan nesneler birbirine karışıyorsa kadrajı değiştir.",
      ],
    },
    {
      h2: "Hareket komutunu bir eylemle kur",
      body: [
        "En iyi başlangıç sorusu şu olabilir. Fotoğrafa bakan biri gözünü kapatıp tekrar açtığında hangi farkı görmeli? Bu sahnede cevap perdenin ucunun yer değiştirmesi. Duvarın rengini, mobilyanın tarzını ve günün saatini uzun uzun tarif etmene gerek yok.",
        "Kadrajda iki perde varsa hareket edecek olanı ekrandaki yerine göre tanımla. İki farklı nesne için aynı zamiri kullanmak komutu belirsizleştirir. Hareketin başını ve sonunu tarif etmek de kurguya yardımcı olur. Perdenin durulduğu bir an, bir sonraki plana geçmek için iyi bir kesme noktasıdır.",
      ],
      code: {
        lang: "text",
        text: "Kamera sabit. Sol penceredeki ince perdenin alt ucu yavaşça odaya doğru kıvrılır. Kısa bir an havada kalır, sonra eski yerine iner. Pencere çerçevesi, sandalye ve lamba sabit kalır. Tek kesintisiz çekim.",
      },
    },
    {
      h2: "İkinci sürümde kamerayı dene",
      body: [
        "İlk klibi ayrı sakla. Şimdi aynı fotoğrafta yalnızca kamera hareketini dene. Pencereye yaklaşırken başlangıçtaki kadrajın içinde kalmak, kamerayı pencerenin etrafında döndürmeye göre daha az yeni yüzey tarif etmeni gerektirir. Tek bir fotoğrafta görünmeyen duvarın arka tarafı hakkında güvenilir bilgi yoktur.",
        "Gerçek bir mekânın tanıtımında yeni bir açı gerekiyorsa o açıdan da fotoğraf çek. İki görüntüyü farklı planlar olarak kullanabilirsin. Özellikle gayrimenkul sunumunda sonradan eklenmiş bir açıklık ya da farklı bir manzara, izleyicinin mekânı yanlış anlamasına yol açabilir.",
      ],
      code: {
        lang: "text",
        text: "Kamera göz hizasında pencereye doğru ağır ağır ilerler. Pencerenin ortasındaki dikey çizgi kadrajın merkezinde kalır. Kamera sandalyeye ulaşmadan yumuşakça durur. Odadaki eşyalar ve perde hareketsizdir.",
      },
      links: [{ label: "Kamera hareketlerini örneklerle incele", href: "/tr/rehber/yapay-zeka-video-kamera-hareketleri" }],
    },
    {
      h2: "Karelerdeki bozulmayı ayıkla",
      body: [
        "İlk, orta ve son kareyi yan yana koy. Başta seçtiğin üç ayrıntıyı bu sırayla kontrol et. Sonra klibi normal hızında izle. Birkaç kare süren bir titreme yalnızca üç sabit görüntüye bakarken gözden kaçabilir.",
        "Şüpheli bölümü yavaşlatıp hatanın ilk göründüğü anı işaretle. Perde sandalye sırtına değdiği anda çizgiler birleşiyorsa hareket mesafesini kısalt. Masa ve pencere aynı anda kayıyorsa önce sabit kamera sürümüne dön. Her değişikliğin ardından aynı noktaları tekrar incele.",
      ],
      list: [
        "Pencere bölmelerini say. Hareketin ortasında yeni bir bölme oluşuyor mu?",
        "Perde eski yerine gelirken kumaşın kenarı kesintisiz mi?",
        "Lambanın duvarla birleştiği nokta aynı yüzeyde mi?",
        "Camdaki yansıma kameranın yönüyle tutarlı mı?",
      ],
    },
    {
      h2: "İki çıktıyı aynı ölçütle karşılaştır",
      body: [
        "Aynı kaynak fotoğrafı ve aynı hareket cümlesini kullanarak iki klip hazırladığında dosyalara A ve B adlarını ver. Her ikisini de aynı ekran boyutunda, sessiz ve normal hızda oynat. Birini küçük bir önizlemede, diğerini büyük bir ekranda izlemek ince kenarlardaki hataları kıyaslamayı zorlaştırır.",
        "Her klip için hareketin başladığı, ilk bozulmanın göründüğü ve perdenin yeniden durulduğu anı yaz. Hareket çok güzel göründüğü hâlde perde yerine dönmeden görüntü bozuluyorsa o plan döngü için elverişsiz olabilir. Aynı görüntüyü müzikle kesilen kısa bir ara planda rahatça kullanabilirsin.",
        "Son kararı vermeden önce seçtiğin bölümü komşu planların arasına koy. Önceki planda kamera sağa kayıyorsa yeni plandaki ters yön bir anda göze batabilir. Bu durumda sabit kamera sürümünü de aynı yere yerleştirip geçişi izle. İki çekim arasındaki uyum, tek başına daha gösterişli görünen hareketten daha önemli olabilir.",
      ],
    },
    {
      h2: "Aynı tekniği ürün fotoğrafına uyarla",
      body: [
        "Bir şişe fotoğrafında etiketin okunması gerekiyorsa ilk denemede şişeyi çevirmeden camın üzerindeki ışığı hareket ettir. Parlak çizgi harflerin üstünden geçiyorsa ışığın yolunu şişenin omuz kısmıyla sınırla. Sonunda etiketi okuyacak kadar sabit bir bölüm bırak.",
        "Şişenin arka yüzünü göstermek gerektiğinde ikinci bir fotoğraf kullan. Kurguda ön ve arka görünüşü aynı boyutta hizala. İki gerçek görünüş arasında doğrudan kesme yapmak, tek fotoğraftan bütün ambalajı tahmin etmeye çalışmaktan daha kolay denetlenir.",
      ],
      code: {
        lang: "text",
        text: "Şişe ve kamera sabit. İnce bir ışık çizgisi şişenin cam omzunda soldan sağa ilerler ve yavaşça söner. Etiket eşit aydınlıkta kalır.",
      },
    },
  ],
  faq: [
    {
      q: "Yatay fotoğraftan dikey klip çıkar mı?",
      a: "Önce dikey bir kopya hazırla. Önemli kenarlar kesiliyorsa daha geniş bir kaynak fotoğraf seç veya görüntüyü bir tasarım çerçevesinin içinde kullan.",
    },
    {
      q: "Eski bir aile fotoğrafını nasıl denemeliyim?",
      a: "İzinleri kontrol et ve orijinali sakla. Yüzlere müdahale etmeden önce arka plandaki küçük bir hareketi dene. Paylaşırken görüntünün sonradan canlandırıldığını belirt.",
    },
    {
      q: "Komutun içine süre yazmak yeterli mi?",
      a: "Süre seçeneği varsa onu üretim ekranında da ayarla. Komutta hareketin ne kadar hızlı başlayıp nasıl duracağını anlat.",
    },
    {
      q: "Döngü için nereden kesebilirim?",
      a: "Perdenin dinlendiği iki benzer anı bul. Klibi arka arkaya üç kez oynatıp her birleşmede ışık ve konum sıçraması olup olmadığını izle.",
    },
  ],
};

const photoEn: Guide = {
  ...photo,
  slug: "turn-a-photo-into-video-with-ai",
  title: "How to turn a photo into video with AI",
  h1: "How to animate a photo with Runway or Veo",
  description:
    "Prepare a still, write motion prompts for Runway or Veo and check for changes to architecture and product details. Includes three prompts to try.",
  keywords: ["image to video", "animate a photo", "motion prompt", "Veo", "Runway"],
  lead: "Use your photo as the opening frame and describe what should move next. Start with a locked camera and one moving element. Check the result against the original before introducing a camera move.",
  sections: [
    {
      h2: "Choose an image-to-video workflow",
      body: [
        "Runway’s image-to-video guide describes the input picture as the source of the composition, lighting and look. Google’s guidance for Veo also recommends concentrating on movement in the prompt. Both approaches lend themselves to a simple test with a photograph you already have.",
        "First, check the role assigned to your image in the generation interface. A first frame specifies how the shot opens. A style reference may only describe the look you want. Make sure you are asking for the same thing in both tools before comparing the results.",
      ],
      table: {
        caption: "Exercises for a first session",
        rows: [
          ["Tool", "Try this", "Watch for"],
          ["Runway", "A curtain lifts in a breeze", "Does the window frame stay put?"],
          ["Veo", "A slow push towards a door", "Is the handle on the same side?"],
          [
            "Side-by-side test",
            "Use the same curtain shot with a locked camera in both",
            "How much continuous footage can you use?",
          ],
        ],
      },
    },
    {
      h2: "Leave the moving subject room",
      body: [
        "Picture a room with a tall window on the left, a dining chair in the middle and a wall light on the right. A breeze blows a sheer curtain towards the chair. Trace the route of the fabric with your finger. If it crosses the chair, can you tell which object sits closer to the camera? Choose a clearer angle if the layers are difficult to read.",
        "Enlarge the original. Inspect the narrow bars of the window, the chair legs, the hem and any reflections in the glass. Edges that are already vague in the source can be difficult to follow once the picture moves. Use the original file when you have it.",
      ],
      steps: [
        "Make a copy at the intended aspect ratio. Keep space on the side the subject is travelling towards.",
        "Set aside an area for any titles you plan to add in the edit.",
        "Choose three details you will track, such as the number of window panes, the back of the chair and the light fitting.",
        "View the crop on a phone. If the objects already merge at that size, adjust the composition.",
      ],
    },
    {
      h2: "Write a prompt around a single event",
      body: [
        "Imagine someone looking away from the picture for a moment. What should have changed by the time they look back? In this room, the difference is the position of the curtain hem. You can leave the furniture style and wall colour to the source photograph.",
        "If you have two curtains, identify the one you want by its position on screen. Give the action an ending. A brief rest as the fabric settles gives you a point where you can cut to another shot without interrupting the movement.",
      ],
      code: {
        lang: "text",
        text: "Locked camera. The hem of the sheer curtain on the left window curls slowly into the room. It hangs in the air for a moment and settles back down. The window frame, chair and lamp stay still. One continuous shot.",
      },
    },
    {
      h2: "Try a camera move in a separate take",
      body: [
        "Keep the first clip and return to the original still. For the next take, move only the camera. A short push towards the window can stay within the visible scene. An orbit might reveal the far side of a wall, an area the photograph gives you no way to verify.",
        "If the room is part of a property listing, take another photograph from the new angle. Cut between the two views. A generated opening in the wall or a different view outside the window could change a prospective buyer’s understanding of the space.",
      ],
      code: {
        lang: "text",
        text: "The camera travels slowly towards the window at eye level. The centre bar of the window stays in the middle of the frame. The camera comes to a gentle stop just before the chair. The furniture and curtain remain still.",
      },
      links: [{ label: "Explore camera moves for AI video", href: "/en/guides/ai-video-camera-movements" }],
    },
    {
      h2: "Find the first frame that goes wrong",
      body: [
        "Put the first, middle and last frames side by side. Check the three details you picked earlier. Play the clip at normal speed as well. A brief shimmer between those three samples can be obvious in motion.",
        "Slow down the questionable section and mark the first visible error. If the lines merge as the fabric reaches the chair, shorten the distance the curtain travels. If the entire room appears to slide, revisit the locked shot. Review the same landmarks after every change.",
      ],
      list: [
        "Count the panes. Does an extra division appear halfway through?",
        "Follow the hem back to its resting position. Is it still one continuous line?",
        "Check where the lamp meets the wall. Does it stay on the same surface?",
        "Watch the reflection in the glass as the camera advances. Does its movement make sense?",
      ],
    },
    {
      h2: "Adapt the exercise to a product photograph",
      body: [
        "For a bottle with a label that must remain legible, try moving a highlight across the glass while the bottle stays put. If the light crosses the lettering, confine its path to the shoulder of the bottle. Leave a quiet moment at the end so a viewer can read the label.",
        "When the brief calls for the back of the bottle, shoot a second photograph. Match the apparent size of the product in both frames and cut between them. Now you can check the actual packaging on each side against a real source.",
      ],
      code: {
        lang: "text",
        text: "The bottle and camera stay still. A narrow highlight travels from left to right across the glass shoulder of the bottle and slowly fades. The label remains evenly lit.",
      },
    },
  ],
  faq: [
    {
      q: "Can a landscape photograph work in a vertical clip?",
      a: "Make a vertical crop first. If it cuts through an essential edge, use a wider source or place the photograph inside a designed frame.",
    },
    {
      q: "How should I approach an old family picture?",
      a: "Check permissions and preserve the original. Try a small movement in the background before changing expressions. Label the animation clearly if you share it.",
    },
    {
      q: "Is writing a duration in the prompt enough?",
      a: "Set the duration in the generation controls when available. Use the prompt to describe the pace of the action and how it ends.",
    },
    {
      q: "Where should I cut for a loop?",
      a: "Find similar resting positions at the start and end. Play the sequence three times in a row and watch for jumps in brightness or position at each join.",
    },
  ],
};

// Added 2026-12-19: video tools by job, free image generators, AI tools for
// Reels. Third-party facts were read on the makers' own pages on 2026-12-18 and
// 2026-12-19 (see `sources`); the video model facts repeat content/hub/video-models.ts.
// Credit amounts and prices are left out on purpose. Not covered because their
// official plan pages could not be read: Leonardo and Canva.
const day2 = { ...base, published: "2026-12-19", updated: "2026-12-19" } as const;

const generators = {
  ...day2,
  key: "ai-video-generators",
  work: [],
  topics: ["ai-video", "prompting", "audio", "camera"],
  tools: ["model-compare", "video-prompt", "seedance-prompt", "video-cost"],
  prompts: ["ai-video", "cinematic", "camera-moves"],
  sources: [
    { label: "BytePlus ModelArk · Dreamina Seedance 2.5 series tutorial", url: "https://docs.byteplus.com/en/docs/ModelArk/seedance-2-5" },
    { label: "Google Cloud · Veo 3.1 model page", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/veo/3-1-generate" },
    { label: "Google · Gemini API video docs (Omni Flash, Veo 3.1 Preview shutdown)", url: "https://aistudio.google.com/docs/video" },
    { label: "Google Flow Help · Get started with Flow", url: "https://support.google.com/flow/answer/16353333" },
    { label: "Google Flow Help · Create videos", url: "https://support.google.com/flow/answer/16353334" },
    { label: "Kling AI · Kling 4.0 User Guide", url: "https://kling.ai/quickstart/kling-4-model-user-guide" },
    { label: "Kling AI · AI video generator page and FAQ", url: "https://kling.ai/feature/ai-video-generator" },
    { label: "Runway · Creating with Gen-4.5", url: "https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5" },
    { label: "Runway · API model guide", url: "https://docs.dev.runwayml.com/guides/models/" },
    { label: "Luma AI · Ray3.2", url: "https://lumalabs.ai/ray" },
    { label: "Luma · API video generation docs", url: "https://docs.agents.lumalabs.ai/guides/videos/generation/" },
    { label: "MiniMax · Video generation guide", url: "https://platform.minimax.io/docs/guides/video-generation" },
    { label: "Alibaba Cloud Model Studio · Video generation overview", url: "https://www.alibabacloud.com/help/en/model-studio/use-video-generation" },
    { label: "OpenAI Help Center · What to know about the Sora discontinuation", url: "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation" },
  ],
} satisfies Partial<Guide>;

const images = {
  ...day2,
  key: "free-ai-image-generators",
  work: [],
  topics: ["ai-image", "prompting", "graphic-design", "cost"],
  tools: ["image-prompt", "image-to-prompt", "palette", "aspect-ratio"],
  prompts: ["ai-image", "photography", "product", "graphic-design"],
  sources: [
    { label: "ChatGPT · Pricing", url: "https://chatgpt.com/pricing" },
    { label: "OpenAI · Terms of use", url: "https://openai.com/policies/row-terms-of-use/" },
    { label: "Gemini Help · Features and usage limits by plan", url: "https://support.google.com/gemini/answer/16275805" },
    { label: "Gemini · Image generation overview", url: "https://gemini.google/overview/image-generation/" },
    { label: "Bing Image Creator · Help and FAQ", url: "https://www.bing.com/images/create/help" },
    { label: "Bing Image Creator · Terms of use", url: "https://www.bing.com/new/termsofuseimagecreator" },
    { label: "Adobe · Firefly plans", url: "https://www.adobe.com/products/firefly/plans.html" },
    { label: "Dreamina · Product page and FAQ", url: "https://dreamina.capcut.com/" },
    { label: "Ideogram docs · Plans and credits", url: "https://docs.ideogram.ai/plans-and-pricing/available-plans" },
    { label: "Ideogram · Terms of service", url: "https://ideogram.ai/legal/tos" },
    { label: "Midjourney docs · Getting Started Guide", url: "https://docs.midjourney.com/hc/en-us/articles/33329261836941-Getting-Started-Guide" },
    { label: "Stability AI · License", url: "https://stability.ai/license" },
    { label: "Black Forest Labs · Pricing", url: "https://bfl.ai/pricing" },
    { label: "Black Forest Labs · Licensing", url: "https://bfl.ai/licensing" },
  ],
} satisfies Partial<Guide>;

const reels = {
  ...day2,
  key: "ai-tools-instagram-reels",
  work: [],
  topics: ["instagram", "social-media", "ai-video", "audio", "writing"],
  tools: ["reels-hook", "caption", "aspect-ratio", "video-prompt"],
  prompts: ["social-media", "ai-video", "camera-moves"],
  sources: [
    { label: "Instagram Help Center · Reel size and aspect ratios", url: "https://help.instagram.com/1038071743007909" },
    { label: "Instagram Platform docs · IG User Media (reel specifications)", url: "https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media" },
    { label: "Instagram Platform docs · Content publishing (AI disclosure, trial reels)", url: "https://developers.facebook.com/documentation/instagram-platform/content-publishing" },
    { label: "Meta · Our approach to labeling AI-generated content (updated 2 December 2026)", url: "https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/" },
    { label: "Instagram Help Center · Manage closed captions for your reels", url: "https://help.instagram.com/7487270478066359" },
    { label: "Instagram Help Center · Add text and text-to-speech to your reel", url: "https://help.instagram.com/3544819209117630" },
    { label: "CapCut · AI video generator", url: "https://www.capcut.com/tools/ai-video-generator" },
    { label: "CapCut · Auto captions", url: "https://www.capcut.com/tools/auto-caption-generator" },
    { label: "ElevenLabs · Pricing", url: "https://elevenlabs.io/pricing" },
    { label: "Kling AI · AI video generator page and FAQ", url: "https://kling.ai/feature/ai-video-generator" },
    { label: "Runway · Creating with Gen-4.5", url: "https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5" },
  ],
} satisfies Partial<Guide>;

const generatorsTr: Guide = {
  ...generators,
  slug: "en-iyi-yapay-zeka-video-olusturma-araclari",
  title: "En iyi yapay zekâ video oluşturma araçları (işe göre)",
  h1: "En iyi yapay zekâ video oluşturma araçları hangileri?",
  description:
    "Yapay zekâ video araçlarını işe göre seç: metinden video, görselden video, ses ve kontrol. Seedance, Veo, Kling, Runway ve Luma'nın belgelediği özellikler.",
  keywords: ["yapay zekâ video oluşturma araçları", "en iyi yapay zekâ video aracı", "AI video oluşturucu", "metinden video", "görselden video", "Kling Veo Seedance karşılaştırma"],
  lead: "Tek bir “en iyi” yapay zekâ video aracı yok: doğru araç, yapacağın işe göre değişir. Metinden tek çekim mi, elindeki bir görseli hareketlendirmek mi, sesli bir sahne mi, yoksa aynı karakteri birkaç çekimde korumak mı istiyorsun? Aşağıda sıralama yapmıyorum; her üreticinin kendi belgelerinde yazanları yan yana koyuyor ve işe göre nasıl seçeceğini anlatıyorum.",
  sections: [
    {
      h2: "Önce işi tanımla, sonra aracı seç",
      body: [
        "Araç karşılaştırmalarının çoğu örnek videolara bakıp karar verir. Oysa örnek video üreticinin en iyi denemesidir; senin işinde belirleyici olan, modelin hangi girdiyi kabul ettiği ve neyi kontrol etmene izin verdiğidir. Dört soru çoğu kararı verir:",
      ],
      list: [
        "Girdin ne? Yalnızca metin, tek bir görsel, başlangıç ve bitiş karesi ya da birden çok referans.",
        "Ses gerekiyor mu? Bazı modeller görüntüyle birlikte ses üretir, bazıları sessiz klip verir.",
        "Tek üretim kaç saniye olmalı? Kısa bir çekim ile kesintisiz uzun bir sahne farklı modeller ister.",
        "Hangi oran ve çözünürlük? Dikey Reels ile yatay bir site videosu aynı ayarla çıkmaz.",
      ],
    },
    {
      h2: "Üreticilerin belgelediği özellikler",
      body: [
        "Tablo, her modelin kendi resmî belgelerinde 18 Aralık 2026'da yazanları özetliyor. Aynı model farklı uygulamalarda farklı sınırlarla sunulabilir; kullandığın arayüzdeki seçenekleri ayrıca doğrula.",
      ],
      table: {
        caption: "Resmî belgelere göre video modelleri (18 Aralık 2026)",
        rows: [
          ["Model", "Tek üretim süresi", "İlk + son kare", "Referans görsel", "Sesli üretim"],
          ["Dreamina Seedance 2.5 (ByteDance)", "4-30 sn", "Var", "Var", "Var"],
          ["Veo 3.1 (Google)", "4, 6 ya da 8 sn", "Var", "Var", "Var"],
          ["Kling 4.0 (Kuaishou)", "3-30 sn", "Var", "Var", "Var"],
          ["Gen-4.5 (Runway)", "2-10 sn", "Yok", "Yok", "Belgede geçmiyor"],
          ["Ray3.2 (Luma AI)", "5 ya da 10 sn", "Var", "Belgede geçmiyor", "Yok"],
          ["MiniMax H3 (MiniMax)", "4-15 sn", "Var", "Var", "Var"],
          ["Wan2.7 (Alibaba)", "2-15 sn", "Var", "Var", "Var"],
        ],
      },
      links: [{ label: "Modelleri yan yana karşılaştır", href: "/tr/araclar/ai-model-karsilastirma" }],
    },
    {
      h2: "Metinden video: fikir aşaması ve var olmayan sahneler",
      body: [
        "Elinde görsel yoksa ya da bir fikri hızlıca denemek istiyorsan metinden video ile başlarsın. Tablodaki bütün modeller metinden üretimi belgeliyor; fark, ne kadar uzun ve hangi oranda üretebildiklerinde.",
        "Runway'in belgesine göre Gen-4.5 web uygulamasında metinden videoyu yalnızca 16:9 üretiyor, diğer oranlar görselden videoda açılıyor. Dikey bir iş için bu, önce dikey bir görsel hazırlaman gerektiği anlamına gelir. Seedance 2.5, Kling 4.0 ve MiniMax H3 ise 9:16'yı doğrudan listeliyor.",
        "Metinden üretimde kadraj, ışık ve karakterin görünüşü her denemede değişir. Aynı kişiyi ya da ürünü birden çok çekimde göstereceksen metinle başlamak yerine görsel ya da referansla çalışmak daha az deneme ister.",
      ],
    },
    {
      h2: "Görselden video ve kare kontrolü",
      body: [
        "Bir render, ürün fotoğrafı ya da üretilmiş bir görsel elindeyse görselden video daha öngörülebilir sonuç verir: kadrajı ve görünüşü sen belirlersin, modelden yalnızca hareketi istersin.",
        "İki uç noktayı da belirlemek istediğinde ilk + son kare desteğine bak. Runway'in API belgesi Gen-4.5'te görselin yalnızca ilk kare olarak verilebildiğini yazıyor. Kling 4.0 kılavuzu 10 ana kareye kadar çıkıyor, ancak Kling 4.0 Flash'in ilk + son kareyi desteklemediğini de belirtiyor. Luma'nın ürün sayfası Ray3.2 için klip başına 16 ana kareden söz ediyor.",
        "Küçük ama sonucu değiştiren bir ayrıntı: Seedance 2.5 ve MiniMax H3 belgelerine göre görselden videoda oran giriş görselinden geliyor. Yani dikey video istiyorsan görseli üretmeden önce dikey kırpmalısın.",
      ],
      links: [{ label: "Fotoğrafı videoya dönüştürme rehberi", href: "/tr/rehber/fotografi-videoya-donusturen-yapay-zeka-araclari" }],
    },
    {
      h2: "Ses: görüntüyle birlikte mi, kurguda mı?",
      body: [
        "Seedance 2.5, Veo 3.1, Kling 4.0, MiniMax H3 ve Wan2.7 belgeleri görüntüyle birlikte ses üretimini anlatıyor. Luma'nın belgesi Ray3.2'nin metinden ve görselden videoda ses üretmediğini, seslendirme ve müziğin ayrıca eklenmesi gerektiğini yazıyor. Runway'in Gen-4.5 sayfaları sesten söz etmiyor.",
        "Sesli üretim konuşan bir karakter ya da ortam sesi gereken sahnelerde işi kısaltır, ama sınırları var. Kling kılavuzuna göre kendi müzik ya da efekt dosyanı yükleyemiyorsun. Google DeepMind kısa konuşmalarda doğal ve tutarlı sesin hâlâ geliştirildiğini belirtiyor. Marka müziği ya da belirli bir seslendirme şartsa sessiz klip üretip sesi kurguda eklemek daha güvenli.",
      ],
    },
    {
      h2: "Kontrol: referans, çoklu çekim ve kamera",
      body: [
        "Bir karakteri, ürünü ya da mekânı birkaç çekimde korumak için referans desteğine bak. Sınırlar modele göre çok değişiyor: BytePlus belgesi Seedance 2.5 için 30 görsele kadar referans tanımlıyor, Google'ın belgesi Veo 3.1 için en fazla 3 referans görsel ve yalnızca 8 saniyelik üretim. Kling 4.0'da Omni Reference ile ana kareler aynı işte birleştirilemiyor.",
        "Tek üretimde birkaç çekim isteyenler için Seedance 2.5, Kling 4.0 ve Wan2.7 çoklu çekimi belgeliyor. Kamera için ise okuduğum belgelerin çoğunda ayrı bir parametre yok: hareket promptta tarif ediliyor. MiniMax, [pan] ya da [static] gibi köşeli parantezli kamera komutları öneriyor.",
      ],
      links: [{ label: "Kamera hareketi cümlesi oluştur", href: "/tr/araclar/sinematik-kamera-hareketi-olusturucu" }],
    },
    {
      h2: "Modele nereden erişeceksin?",
      body: [
        "Model ile uygulama aynı şey değil. Aynı model üreticinin kendi uygulamasında, bir API'de ve başka platformlarda farklı plan ve sınırlarla sunulabiliyor.",
      ],
      list: [
        "Google Flow: Google'ın yardım sayfasına göre Veo, Omni ve Nano Banana modellerini kullanıyor; abonelik olmadan temel üretim ve günlük kredi veriyor, tüm çıktılara görünmez SynthID filigranı ekliyor.",
        "Kling AI: kendi web çalışma alanı ve uygulaması var. Filigransız indirme ve ticari kullanım plana bağlı.",
        "Runway: Gen-4.5 web uygulamasında Standard ve üstü planlarda.",
        "Seedance 2.5: BytePlus ModelArk üzerinden API ve kod yazmadan denemek için konsol.",
        "Wan2.7: Alibaba Cloud Model Studio API'si.",
      ],
    },
    {
      h2: "Seçerken sık yapılan hatalar",
      body: ["Araç seçiminde en çok zaman kaybettiren şeyler şunlar:"],
      list: [
        "Model adına göre plan yapmak. Sürümler hızlı değişiyor: Google, Gemini API'deki Veo 3.1 Preview modellerini 22 Ekim 2026'da kapattı. OpenAI'ın Sora'sı ise artık sunulmuyor; web ve uygulama 26 Nisan 2026'da, API 24 Eylül 2026'da kapandı.",
        "Üreticinin tanıtım videosunu kendi işinin ölçüsü saymak. Kendi görselin ve kendi promptunla kısa bir deneme yapmadan plan satın alma.",
        "Tek araçla her şeyi çözmeye çalışmak. Görseli bir araçta, hareketi başka bir araçta, sesi ve yazıyı kurguda yapmak çoğu işte daha temiz sonuç verir.",
        "Lisansı sona bırakmak. Ticari kullanım ve filigran koşulları plana göre değişir; müşteri işiyse ilk üretimden önce oku.",
      ],
      links: [
        { label: "AI reklam filmi nasıl üretilir?", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" },
        { label: "Yapay zekâ ile ücretsiz video", href: "/tr/rehber/yapay-zeka-ile-ucretsiz-video" },
      ],
    },
  ],
  faq: [
    {
      q: "Sora hâlâ kullanılabiliyor mu?",
      a: "Hayır. OpenAI'ın yardım merkezine göre Sora web ve uygulama deneyimleri 26 Nisan 2026'da, Sora API'si 24 Eylül 2026'da kapatıldı. OpenAI yerine geçen bir video ürünü adı vermiyor.",
    },
    {
      q: "Dikey video için hangi araçlara bakmalıyım?",
      a: "9:16 oranını belgeleyenlere: Seedance 2.5, Veo 3.1, Kling 4.0, Ray3.2, MiniMax H3 ve Wan2.7 bunu listeliyor. Runway Gen-4.5'te web uygulamasında dikey oran görselden videoda açılıyor.",
    },
    {
      q: "En uzun tek çekimi hangi model üretiyor?",
      a: "Okuduğum belgelerde Seedance 2.5 ve Kling 4.0 tek üretimde 30 saniyeye kadar çıkıyor. Kling, Aralık 2026'da yayımladığı 4.5 Preview için 45 saniyeye kadar üretim belirtiyor.",
    },
    {
      q: "Bu araçlarla üretilen video ticari işte kullanılabilir mi?",
      a: "Araca ve plana bağlı. Kling ticari kullanımı ücretli üyelik şartlarına bağlıyor. Her aracın güncel şartlarını ve fiyat sayfasını yayından önce oku.",
    },
  ],
};

const generatorsEn: Guide = {
  ...generators,
  slug: "best-ai-video-generators",
  title: "Best AI video generators: how to choose by job",
  h1: "Which AI video generator should you use?",
  description:
    "Choose an AI video generator by the job: text to video, image to video, audio and control. What Seedance, Veo, Kling, Runway, Luma, MiniMax and Wan document.",
  keywords: ["best AI video generators", "AI video generator comparison", "text to video AI", "image to video AI", "AI video with audio", "Kling vs Veo vs Seedance"],
  lead: "There is no single best AI video generator: the right one depends on the job. Do you need one shot from text, motion added to an image you already have, a scene with sound, or the same character held across several shots? This guide does not rank anything. It sets what each maker documents side by side and shows how to choose from that.",
  sections: [
    {
      h2: "Define the job before the tool",
      body: [
        "Most comparisons judge tools by their sample clips. A sample clip is the maker's best attempt. What decides your own work is which inputs a model accepts and what it lets you control. Four questions settle most choices:",
      ],
      list: [
        "What is your input? Text only, one image, a start and an end frame, or several references.",
        "Do you need sound? Some models generate audio with the picture, others return a silent clip.",
        "How long must one generation be? A short shot and an unbroken long scene call for different models.",
        "Which ratio and resolution? A vertical reel and a horizontal website video do not come from the same settings.",
      ],
    },
    {
      h2: "What the makers document",
      body: [
        "The table summarises each model's own documentation as read on 18 December 2026. The same model can be offered with different limits in different apps, so confirm the options in the interface you actually use.",
      ],
      table: {
        caption: "Video models according to their official documentation (18 December 2026)",
        rows: [
          ["Model", "Length per generation", "Start and end frame", "Reference images", "Audio with the picture"],
          ["Dreamina Seedance 2.5 (ByteDance)", "4 to 30 s", "Yes", "Yes", "Yes"],
          ["Veo 3.1 (Google)", "4, 6 or 8 s", "Yes", "Yes", "Yes"],
          ["Kling 4.0 (Kuaishou)", "3 to 30 s", "Yes", "Yes", "Yes"],
          ["Gen-4.5 (Runway)", "2 to 10 s", "No", "No", "Not mentioned"],
          ["Ray3.2 (Luma AI)", "5 or 10 s", "Yes", "Not mentioned", "No"],
          ["MiniMax H3 (MiniMax)", "4 to 15 s", "Yes", "Yes", "Yes"],
          ["Wan2.7 (Alibaba)", "2 to 15 s", "Yes", "Yes", "Yes"],
        ],
      },
      links: [{ label: "Compare the models side by side", href: "/en/tools/ai-model-comparison" }],
    },
    {
      h2: "Text to video: early ideas and scenes that do not exist",
      body: [
        "With no image to start from, or an idea to try quickly, you begin with text to video. Every model in the table documents it. They differ in how long a clip can be and in which ratios.",
        "Runway's documentation says Gen-4.5 outputs text to video in 16:9 only in the web app, with the other ratios available in image to video. For a vertical piece that means preparing a vertical image first. Seedance 2.5, Kling 4.0 and MiniMax H3 list 9:16 directly.",
        "Framing, light and a character's appearance change on every text-only attempt. If the same person or product has to appear in several shots, working from an image or references takes fewer attempts than starting from text.",
      ],
    },
    {
      h2: "Image to video and frame control",
      body: [
        "With a render, a product photograph or a generated still in hand, image to video is more predictable: you set the framing and the look, and ask the model only for motion.",
        "When both ends of a shot matter, look for start and end frame support. Runway's API documentation says an image can be given to Gen-4.5 as the first frame only. The Kling 4.0 guide goes up to 10 keyframes, and also notes that Kling 4.0 Flash does not support start and end frames. Luma's product page mentions up to 16 keyframes per clip for Ray3.2.",
        "One small detail changes the result: according to the Seedance 2.5 and MiniMax H3 documentation, image to video takes its ratio from the input image. If you want a vertical video, crop the image vertically before you generate.",
      ],
      links: [{ label: "Guide: turn a photo into video with AI", href: "/en/guides/turn-a-photo-into-video-with-ai" }],
    },
    {
      h2: "Audio: generated with the picture, or added in the edit?",
      body: [
        "The Seedance 2.5, Veo 3.1, Kling 4.0, MiniMax H3 and Wan2.7 documentation all describe generating audio with the picture. Luma's documentation says Ray3.2 produces no audio for text to video or image to video, so voiceover and music are added separately. Runway's Gen-4.5 pages do not mention audio.",
        "Generated audio shortens the work on scenes with a speaking character or ambient sound, within limits. The Kling guide says you cannot upload your own music or sound effects. Google DeepMind says natural, consistent speech in short segments is still being improved. Where brand music or a specific voice is required, generating a silent clip and adding sound in the edit is the safer route.",
      ],
    },
    {
      h2: "Control: references, multi-shot and camera",
      body: [
        "To hold a character, product or location across shots, look at reference support. The limits differ widely: BytePlus documents up to 30 reference images for Seedance 2.5, while Google documents up to 3 for Veo 3.1 and only at 8 seconds. In Kling 4.0, Omni Reference and keyframes cannot be combined in one task.",
        "For several shots from one generation, Seedance 2.5, Kling 4.0 and Wan2.7 document multi-shot. For camera work, most of the documentation I read has no separate parameter: the move is described in the prompt. MiniMax suggests bracketed camera commands such as [pan] or [static].",
      ],
      links: [{ label: "Build a camera movement line", href: "/en/tools/cinematic-camera-movement-generator" }],
    },
    {
      h2: "Where you reach the model",
      body: [
        "A model and an app are not the same thing. One model can be offered in its maker's app, through an API and on other platforms, each with its own plans and limits.",
      ],
      list: [
        "Google Flow: according to Google's help page it uses Veo, Omni and Nano Banana, gives basic generation and daily credits without a subscription, and adds an invisible SynthID watermark to every output.",
        "Kling AI: its own web workspace and app. Watermark-free downloads and commercial use depend on the plan.",
        "Runway: Gen-4.5 is in the web app on the Standard plan and higher.",
        "Seedance 2.5: the BytePlus ModelArk API, plus a console for trying it without code.",
        "Wan2.7: the Alibaba Cloud Model Studio API.",
      ],
    },
    {
      h2: "Common mistakes when choosing",
      body: ["These cost the most time:"],
      list: [
        "Planning around a model name. Versions move quickly: Google shut down the Veo 3.1 Preview models in the Gemini API on 22 October 2026. OpenAI's Sora is no longer offered at all: the web and app experiences closed on 26 April 2026 and the API on 24 September 2026.",
        "Treating the maker's showcase as a measure of your own job. Run a short trial with your own image and your own prompt before buying a plan.",
        "Expecting one tool to do everything. Making the still in one tool, the motion in another, and the sound and type in the edit gives a cleaner result on most jobs.",
        "Leaving the licence for last. Commercial use and watermark terms vary by plan. For client work, read them before the first generation.",
      ],
      links: [
        { label: "Guide: how AI commercials are made", href: "/en/guides/how-ai-commercials-are-made" },
        { label: "Guide: make an AI video for free", href: "/en/guides/how-to-make-an-ai-video-for-free" },
      ],
    },
  ],
  faq: [
    {
      q: "Is Sora still available?",
      a: "No. OpenAI's help center says the Sora web and app experiences were discontinued on 26 April 2026 and the Sora API on 24 September 2026. OpenAI names no replacement video product.",
    },
    {
      q: "Which tools should I look at for vertical video?",
      a: "The ones that document 9:16: Seedance 2.5, Veo 3.1, Kling 4.0, Ray3.2, MiniMax H3 and Wan2.7 all list it. In Runway's web app, Gen-4.5 offers vertical ratios in image to video.",
    },
    {
      q: "Which model makes the longest single shot?",
      a: "In the documentation I read, Seedance 2.5 and Kling 4.0 go up to 30 seconds per generation. Kling states up to 45 seconds for its 4.5 Preview, released in December 2026.",
    },
    {
      q: "Can I use video from these tools in commercial work?",
      a: "It depends on the tool and the plan. Kling ties commercial use to its paid membership terms. Read each tool's current terms and pricing page before you publish.",
    },
  ],
};

const imagesTr: Guide = {
  ...images,
  slug: "en-iyi-ucretsiz-yapay-zeka-gorsel-olusturma-araclari",
  title: "En iyi ücretsiz yapay zekâ görsel oluşturma araçları",
  h1: "En iyi ücretsiz yapay zekâ görsel oluşturma araçları hangileri?",
  description:
    "Ücretsiz yapay zekâ görsel araçları: ChatGPT, Gemini, Bing Image Creator, Firefly ve Dreamina'nın ücretsiz erişimi, ticari kullanım şartları ve seçim.",
  keywords: ["ücretsiz yapay zekâ görsel oluşturma", "ücretsiz AI görsel aracı", "yapay zekâ ile görsel oluşturma", "ücretsiz görsel üreten yapay zekâ", "AI görsel ticari kullanım"],
  lead: "Para ödemeden görsel üretebileceğin araçlar var: ChatGPT, Gemini, Bing Image Creator, Adobe Firefly ve Dreamina, resmî sayfalarına göre ücretsiz erişim sunuyor. Fark, sınırın nasıl konduğunda ve çıktıyı ticari işte kullanıp kullanamayacağında. Bu yazıda sıralama yapmıyorum; her üreticinin ücretsiz erişim ve kullanım hakkı için kendi sayfasında yazdıklarını özetliyor, işe göre nasıl seçeceğini anlatıyorum.",
  sections: [
    {
      h2: "Ücretsiz erişim neyi kapsıyor?",
      body: [
        "Tablo, üreticilerin kendi sayfalarında 18-19 Aralık 2026'da yazanları özetliyor. Günlük hak ve kredi miktarları sık değiştiği için rakam vermiyorum; güncel sınır için kaynaklardaki sayfalara bak.",
      ],
      table: {
        caption: "Resmî sayfalara göre ücretsiz görsel üretimi (Aralık 2026)",
        rows: [
          ["Araç", "Ücretsiz erişim", "Bilmen gereken"],
          ["ChatGPT (OpenAI)", "Free planda “sınırlı görsel oluşturma”", "Plan sayfası model adı ve sayı vermiyor"],
          ["Gemini (Google)", "Nano Banana 3 ile görsel üretimi, Google AI planı olmayanlar için de listeleniyor", "Standart kullanım sınırları geçerli; görsellerde görünmez SynthID filigranı var"],
          ["Bing Image Creator (Microsoft)", "Kişisel Microsoft hesabıyla ücretsiz; her gün sınırlı sayıda hızlı üretim, sonrası standart hızda", "İş ya da okul hesabıyla kullanılamıyor"],
          ["Adobe Firefly", "Firefly Free: görsel ve video için sınırlı günlük ücretsiz üretim", "Ortak modellere erişim sınırlı"],
          ["Dreamina (CapCut)", "Görsel ve video üretimi için günlük ücretsiz kredi", "Ticari kullanım ürün sayfasında yazmıyor"],
        ],
      },
    },
    {
      h2: "Ücretsiz sanılan ama olmayanlar",
      body: [
        "Bazı tanınmış araçlar eski yazılarda ücretsiz diye geçer. Güncel belgeler farklı söylüyor:",
      ],
      list: [
        "Midjourney: başlangıç kılavuzuna göre ilk görseli üretmeden önce bir plana abone olman gerekiyor.",
        "Ideogram: belgelerine göre yaratıcı rozeti olmayan yeni hesaplar sıfır ücretsiz krediyle başlıyor. Haftalık ücretsiz kredi yalnızca uygun hesaplara veriliyor ve bu kredilerle üretilen görseller herkese açık oluyor.",
        "FLUX (Black Forest Labs): fiyat sayfası kullandıkça öde modelini anlatıyor, ücretsiz bir kademeden söz etmiyor. Açık ağırlıklı modeller ayrı lisans şartlarına bağlı.",
      ],
    },
    {
      h2: "Ticari kullanım: şartlar ne diyor?",
      body: [
        "“Ücretsiz ürettim, reklamda kullanabilir miyim?” sorusunun cevabı aracın şartlarında. Okuduğum sayfalarda yazanlar:",
      ],
      list: [
        "OpenAI: kullanım şartlarına göre, yasaların izin verdiği ölçüde çıktının sahibi sensin. Şartlar çıktının benzersiz olmayabileceğini, başka kullanıcıların benzer sonuç alabileceğini de söylüyor.",
        "Adobe Firefly: Adobe, kendi Firefly modellerinin çıktılarının ticari kullanım için güvenli olduğunu ve çıktılara Content Credentials eklediğini yazıyor. Ortak modellerin çıktısının işine uygun olup olmadığına ise kullanıcı karar veriyor.",
        "Bing Image Creator: şartlara göre Microsoft üretimlerin sahipliğini talep etmiyor, ancak ticari kullanım hakkını açıkça tanımlamıyor; üretimlerin üçüncü taraf haklarını ihlal etmeyeceğine dair bir güvence de vermiyor.",
        "Ideogram: hizmet şartları çıktıyı ticari amaçla kullanmanı kısıtlamıyor, ama ticari kullanımdan doğacak sorumluluğu üstlenmiyor ve filigranın kaldırılmasını yasaklıyor.",
        "Stability AI: Community License, yıllık geliri 1 milyon doların altındaki kişi ve kuruluşlara modelleri ticari amaçla da ücretsiz kullanma izni veriyor; çıktıların sahibi sensin.",
      ],
    },
    {
      h2: "İşe göre nasıl seçmeli?",
      body: [
        "Ücretsiz araçların hepsi aynı işi görmez. Seçimi yapacağın işe göre daralt:",
      ],
      table: {
        caption: "İş türüne göre nereden başlamalı?",
        rows: [
          ["İş", "Başlangıç noktası", "Neden"],
          ["Sohbet ederek fikir denemek", "ChatGPT ya da Gemini", "Görseli konuşarak tarif edip düzeltebilirsin"],
          ["Elindeki fotoğrafı düzenlemek", "Gemini", "Google, yazarak ışığı, açıyı ve sahneyi değiştirmeyi, nesne silmeyi anlatıyor"],
          ["Ticari işte kullanılacak görsel", "Adobe Firefly'ın kendi modelleri", "Adobe çıktıların ticari kullanım için güvenli olduğunu yazıyor"],
          ["Hesap açıp hemen denemek", "Bing Image Creator", "Kişisel Microsoft hesabı yeterli"],
          ["Görselden videoya geçmek", "Dreamina ya da Firefly", "İkisi de aynı yerde görsel ve video üretimi sunuyor"],
          ["Kendi bilgisayarında üretmek", "Stable Diffusion 3.5 (Community License)", "Gelir eşiğinin altındaysan ticari kullanım dahil ücretsiz"],
        ],
      },
    },
    {
      h2: "Ücretsiz hakla temiz bir görsel üretmek",
      body: ["Sınırlı hakkı boşa harcamamak için aynı sırayı izle:"],
      steps: [
        "Görselin nerede kullanılacağını yaz: oran, yazı için boşluk, açık ya da koyu zemin.",
        "Promptu konu, ortam, ışık, kadraj ve stil sırasıyla kur. Tek cümlelik bir istek yerine beş kısa bilgi ver.",
        "İlk üretimde tek şeyi değerlendir: kompozisyon doğru mu? Değilse kadrajı düzelt, stili değil.",
        "Her denemede tek değişkeni değiştir. Hem ışığı hem konuyu değiştirirsen neyin işe yaradığını bilemezsin.",
        "Beğendiğin görseli ve tam promptu birlikte sakla; aynı dili başka görsellerde tekrar kurman gerekecek.",
      ],
      code: {
        lang: "text",
        text: "Product photograph of a matte ceramic coffee cup on a light oak table, soft window light from the left, shallow depth of field, eye-level framing with empty space on the right for text, muted warm palette, no text, no logo.",
      },
      links: [
        { label: "Görsel promptunu adım adım oluştur", href: "/tr/araclar/ai-gorsel-prompt-olusturucu" },
        { label: "Bir görselden prompt çıkar", href: "/tr/araclar/gorselden-prompt" },
      ],
    },
    {
      h2: "Ücretsiz planların sınırları",
      body: ["Ücretsiz erişimde karşına çıkacak sınırlar hep aynı türden:"],
      list: [
        "Hız ve sıra: Bing Image Creator'da günlük hızlı üretim hakkı bitince üretim standart hıza düşüyor.",
        "Gizlilik: Ideogram'da ücretsiz kredilerle üretilenler herkese açık. Müşteriye ait bir fikri bu şekilde üretme.",
        "İşaretleme: Google görsellere görünmez SynthID filigranı, Adobe Content Credentials ekliyor. Bunlar görseli bozmaz, ama yapay zekâ ile üretildiğini saptanabilir kılar.",
        "Model seçimi: Firefly Free'de ortak modellere erişim sınırlı.",
        "Marka tutarlılığı: ücretsiz ya da ücretli, hazır modeller markanın paletini ve tonunu kendiliğinden tutmaz. Bunu prompt ve seçimle sen sağlarsın.",
      ],
    },
    {
      h2: "Sık yapılan hatalar",
      body: ["Ücretsiz araçlarla çalışırken en sık gördüğüm hatalar:"],
      list: [
        "Şartları okumadan müşteri işi yayımlamak. Ücretsiz üretim hakkı ile ticari kullanım hakkı ayrı şeylerdir.",
        "Logoyu ve marka yazısını modele çizdirmek. Yazıyı ve logoyu gerçek dosyalarla sonradan yerleştir.",
        "Gerçek bir kişinin ya da başka bir markanın görünüşünü istemek. Hak sorunu çıkarır ve çoğu aracın kurallarına aykırıdır.",
        "Aynı görseli tekrar tekrar düzelttirmek. Birkaç turdan sonra temiz bir tarifle baştan üretmek daha iyi sonuç verir.",
      ],
      links: [{ label: "Yapay zekâ ile kampanya görselleri", href: "/tr/hizmetler/yapay-zeka-artist" }],
    },
  ],
  faq: [
    {
      q: "Tamamen ücretsiz ve sınırsız bir yapay zekâ görsel aracı var mı?",
      a: "Okuduğum resmî sayfaların hiçbiri sınırsız ücretsiz üretim vaat etmiyor. Ücretsiz erişim her araçta günlük hak, kredi, hız ya da kullanım sınırıyla geliyor. Kendi bilgisayarında açık ağırlıklı bir model çalıştırmak üretim sayısı sınırını kaldırır, ama donanım ve lisans şartı getirir.",
    },
    {
      q: "Ücretsiz ürettiğim görseli satabilir ya da reklamda kullanabilir miyim?",
      a: "Aracın şartlarına bağlı. OpenAI çıktının sahibinin sen olduğunu, Adobe kendi Firefly modellerinin çıktılarının ticari kullanım için güvenli olduğunu yazıyor. Microsoft'un Image Creator şartları ticari kullanım hakkını açıkça tanımlamıyor. Yayınlamadan önce o aracın güncel şartlarını oku.",
    },
    {
      q: "Midjourney ücretsiz mi?",
      a: "Hayır. Midjourney'nin başlangıç kılavuzu, ilk görseli oluşturmadan önce bir plana abone olman gerektiğini söylüyor.",
    },
    {
      q: "Yapay zekâ ile üretilen görselde filigran olur mu?",
      a: "Araca göre değişir. Google, Gemini'de üretilen görsellere gözle görülmeyen SynthID filigranı eklediğini yazıyor. Adobe ise çıktılara Content Credentials ekliyor. Görünür filigran ve indirme koşulları için her aracın kendi sayfasına bak.",
    },
  ],
};

const imagesEn: Guide = {
  ...images,
  slug: "best-free-ai-image-generators",
  title: "Best free AI image generators: what free really covers",
  h1: "Which free AI image generators are worth using?",
  description:
    "Free AI image generators by their official pages: what ChatGPT, Gemini, Bing Image Creator, Firefly and Dreamina give for free, and commercial-use terms.",
  keywords: ["free AI image generators", "best free AI image generator", "free AI art generator", "AI image generator commercial use", "free text to image"],
  lead: "You can generate images without paying: ChatGPT, Gemini, Bing Image Creator, Adobe Firefly and Dreamina all describe free access on their official pages. They differ in how the limit is set and in whether you may use the result commercially. This guide does not rank them. It summarises what each maker states about free access and usage rights, then shows how to choose by the job.",
  sections: [
    {
      h2: "What free access covers",
      body: [
        "The table summarises the makers' own pages as read on 18 and 19 December 2026. Daily allowances and credit amounts change often, so there are no figures here. For the current limit, open the pages listed in the sources.",
      ],
      table: {
        caption: "Free image generation according to official pages (December 2026)",
        rows: [
          ["Tool", "Free access", "Worth knowing"],
          ["ChatGPT (OpenAI)", "“Limited image creation” on the Free plan", "The pricing page gives no model name or number"],
          ["Gemini (Google)", "Image generation with Nano Banana 3 is listed for users without a Google AI plan too", "Standard usage limits apply; images carry an invisible SynthID watermark"],
          ["Bing Image Creator (Microsoft)", "Free with a personal Microsoft account: a limited number of fast generations a day, then standard speed", "Not available with a work or school account"],
          ["Adobe Firefly", "Firefly Free: limited free daily generations for images and video", "Limited access to partner models"],
          ["Dreamina (CapCut)", "Free daily credits for generating images and videos", "The product page does not address commercial use"],
        ],
      },
    },
    {
      h2: "Tools often assumed to be free",
      body: ["Older articles still list some well-known tools as free. Their current documentation says otherwise:"],
      list: [
        "Midjourney: the getting started guide says you need to subscribe to a plan before creating your first image.",
        "Ideogram: according to its docs, new accounts without a creator badge start with zero free credits. Weekly free credits go to eligible accounts only, and images made with them are public.",
        "FLUX (Black Forest Labs): the pricing page describes pay-per-use and mentions no free tier. The open-weight models come under separate licence terms.",
      ],
    },
    {
      h2: "Commercial use: what the terms say",
      body: ["Whether a free image can go into an advert is answered in each tool's terms. This is what the pages I read state:"],
      list: [
        "OpenAI: under its terms of use you own the output, to the extent permitted by law. The terms also warn that output may not be unique and other users may receive similar results.",
        "Adobe Firefly: Adobe says outputs from its own Firefly models are safe for commercial use and that it attaches Content Credentials. For partner models, deciding whether the output suits your project is your responsibility.",
        "Bing Image Creator: the terms say Microsoft does not claim ownership of creations, but they do not spell out a commercial-use right, and Microsoft makes no promise that creations will not infringe third-party rights.",
        "Ideogram: the terms of service do not restrict using output for commercial purposes, but disclaim liability for commercial use and prohibit removing watermarks.",
        "Stability AI: the Community License lets individuals and organisations with under 1 million US dollars in annual revenue use the models free of charge, commercially included, and says you own the outputs.",
      ],
    },
    {
      h2: "How to choose by the job",
      body: ["Free tools do not all do the same work. Narrow the choice by what you need to make:"],
      table: {
        caption: "Where to start for each kind of job",
        rows: [
          ["Job", "Starting point", "Why"],
          ["Trying ideas in conversation", "ChatGPT or Gemini", "You describe and correct the image by talking"],
          ["Editing a photo you already have", "Gemini", "Google describes changing light, angle and scene by typing, and erasing objects"],
          ["An image for commercial work", "Adobe Firefly's own models", "Adobe states their outputs are safe for commercial use"],
          ["Signing in and trying at once", "Bing Image Creator", "A personal Microsoft account is enough"],
          ["Moving from image to video", "Dreamina or Firefly", "Both offer image and video generation in one place"],
          ["Generating on your own machine", "Stable Diffusion 3.5 (Community License)", "Free, commercial use included, below the revenue threshold"],
        ],
      },
    },
    {
      h2: "Getting a clean image from a small allowance",
      body: ["To avoid wasting a limited allowance, work in the same order every time:"],
      steps: [
        "Write down where the image will be used: ratio, room for type, light or dark ground.",
        "Build the prompt in the order subject, setting, light, framing, style. Five short facts do more than one long wish.",
        "Judge one thing in the first result: is the composition right? If not, fix the framing, not the style.",
        "Change one variable per attempt. Change both the light and the subject and you will not know which one helped.",
        "Save the image you like together with its full prompt. You will need to rebuild the same look for the next image.",
      ],
      code: {
        lang: "text",
        text: "Product photograph of a matte ceramic coffee cup on a light oak table, soft window light from the left, shallow depth of field, eye-level framing with empty space on the right for text, muted warm palette, no text, no logo.",
      },
      links: [
        { label: "Build an image prompt step by step", href: "/en/tools/ai-image-prompt-generator" },
        { label: "Turn an image into a prompt", href: "/en/tools/image-to-prompt" },
      ],
    },
    {
      h2: "The limits of free plans",
      body: ["The limits you meet on free access are always of the same few kinds:"],
      list: [
        "Speed and queue: in Bing Image Creator, generation drops to standard speed once the daily fast generations are used.",
        "Privacy: on Ideogram, images made with free credits are public. Do not generate a client's unreleased idea that way.",
        "Marking: Google adds an invisible SynthID watermark and Adobe attaches Content Credentials. Neither spoils the image, but both make AI generation detectable.",
        "Model choice: Firefly Free has limited access to partner models.",
        "Brand consistency: free or paid, off-the-shelf models do not hold a brand's palette and tone by themselves. You hold it through the prompt and through selection.",
      ],
    },
    {
      h2: "Common mistakes",
      body: ["The mistakes that come up most with free tools:"],
      list: [
        "Publishing client work without reading the terms. A free generation allowance and a commercial-use right are separate things.",
        "Asking the model to draw the logo and brand lettering. Place type and logos afterwards from the real files.",
        "Asking for a real person's likeness or another brand's look. It raises rights problems and breaks most tools' rules.",
        "Correcting the same image again and again. After a few rounds, regenerating from a clean description gives a better result.",
      ],
      links: [{ label: "Campaign visuals made with AI", href: "/en/services/ai-artist" }],
    },
  ],
  faq: [
    {
      q: "Is there a completely free, unlimited AI image generator?",
      a: "None of the official pages I read promises unlimited free generation. Free access always comes with a daily allowance, credits, a speed limit or a usage cap. Running an open-weight model on your own machine removes the generation count, but brings hardware needs and licence terms.",
    },
    {
      q: "Can I sell or advertise with an image I generated for free?",
      a: "It depends on the tool's terms. OpenAI says you own the output and Adobe says outputs from its own Firefly models are safe for commercial use. Microsoft's Image Creator terms do not spell out a commercial-use right. Read the tool's current terms before you publish.",
    },
    {
      q: "Is Midjourney free?",
      a: "No. Midjourney's getting started guide says you need to subscribe to a plan before creating your first image.",
    },
    {
      q: "Do AI-generated images carry a watermark?",
      a: "It varies. Google says images generated in Gemini carry an invisible SynthID watermark, and Adobe attaches Content Credentials to outputs. For visible watermarks and download conditions, check each tool's own page.",
    },
  ],
};

const reelsTr: Guide = {
  ...reels,
  slug: "instagram-reels-icin-yapay-zeka-araclari",
  title: "Instagram Reels için yapay zekâ araçları: iş akışı",
  h1: "Instagram Reels için hangi yapay zekâ araçları kullanılır?",
  description:
    "Reels için yapay zekâ iş akışı: fikir, hook, senaryo, görüntü, seslendirme, altyazı ve 9:16 dışa aktarım. Instagram'ın resmî format bilgileri ve AI etiketi.",
  keywords: ["Instagram Reels için yapay zekâ araçları", "yapay zekâ ile Reels yapma", "Reels yapay zekâ", "Reels boyutu 9:16", "Reels altyazı", "Instagram AI etiketi"],
  lead: "Bir Reels videosu için tek bir yapay zekâ aracı yetmez; işin her aşamasında ayrı bir araç işe yarar: fikir ve senaryo için bir sohbet modeli, görüntü için bir görsel ve video modeli, ses için bir seslendirme aracı, altyazı ve kurgu için bir kurgu uygulaması. Bu yazıda fikirden dışa aktarıma kadar akışı ve Instagram'ın kendi sayfalarında yazan format kurallarını anlatıyorum.",
  sections: [
    {
      h2: "Önce format: Instagram ne istiyor?",
      body: [
        "Araç seçmeden önce teslim edeceğin dosyayı bil. Aşağıdakiler Instagram Yardım Merkezi ve Instagram Platform belgelerinde yazıyor (19 Aralık 2026).",
      ],
      table: {
        caption: "Instagram'ın belgelediği Reels özellikleri",
        rows: [
          ["Özellik", "Instagram'ın yazdığı", "Kaynak"],
          ["En boy oranı", "1,91:1 ile 9:16 arası yüklenebilir; kırpma ve boşluk olmaması için 9:16 öneriliyor", "Yardım Merkezi, Platform belgeleri"],
          ["Kare hızı", "En az 30 FPS", "Yardım Merkezi"],
          ["Çözünürlük", "En az 720 piksel", "Yardım Merkezi"],
          ["Kapak görseli", "420 x 654 piksel önerilir (1:1,55); yüklendikten sonra düzenlenemiyor", "Yardım Merkezi"],
          ["Dosya (API ile yayın)", "MOV ya da MP4, H264 ya da HEVC video, AAC ses, en az 3 saniye", "Platform belgeleri"],
        ],
      },
      links: [{ label: "Oranı ve çözünürlüğü hesapla", href: "/tr/araclar/en-boy-orani-cozunurluk-hesaplayici" }],
    },
    {
      h2: "1. Fikir ve hook",
      body: [
        "Reels'in kaderi ilk cümlede belli olur. Bir sohbet modelinden tek bir hook değil, aynı fikir için birbirinden farklı on açılış iste; sonra kendi sesine en yakın olanı seç ve elle düzelt. Modele kime konuştuğunu, videonun tek fikrini ve izleyicinin sonunda ne yapmasını istediğini yaz.",
        "Yapay zekânın burada iyi olduğu şey çeşit üretmek, kötü olduğu şey senin kitleni tanımak. Hangi açılışın tutacağına geçmiş paylaşımlarına bakarak sen karar verirsin.",
      ],
      links: [{ label: "Reels hook oluşturucu", href: "/tr/araclar/reels-hook-olusturucu" }],
    },
    {
      h2: "2. Senaryo: çekim listesi olarak yaz",
      body: [
        "Senaryoyu düz metin olarak değil, çekim listesi olarak iste. Her satırda ne görüneceği, ne söyleneceği ve ekranda hangi yazının duracağı ayrı olsun. Bu liste hem video modeline yazacağın promptların hem de kurgunun planıdır.",
      ],
      code: {
        lang: "text",
        text: "20 saniyelik dikey (9:16) bir Reels için çekim listesi yaz.\nKonu: [KONU]\nKitle: [KİTLE]\nTek fikir: [TEK CÜMLE]\nHer çekim için ayrı satırda ver: süre (sn), görüntü (kamera sabit mi hareketli mi, ne görünüyor), seslendirme cümlesi, ekrandaki yazı (en fazla 5 kelime).\nİlk çekim 2 saniyeyi geçmesin ve hook'u taşısın. Son çekimde tek bir çağrı olsun.",
      },
    },
    {
      h2: "3. Görüntü: dikey başla, kısa çekimler üret",
      body: [
        "Görüntüyü iki yoldan üretirsin: metinden video ya da önce bir görsel hazırlayıp onu hareketlendirmek. Marka, ürün ya da mekân tutarlılığı önemliyse ikinci yol daha az deneme ister.",
        "Oranı en başta 9:16 kur. Bazı araçlarda görselden videoda oran giriş görselinden gelir, bazılarında dikey oran her modda açık değildir: Runway'in belgesine göre Gen-4.5 web uygulamasında metinden videoyu yalnızca 16:9 üretiyor, 9:16 görselden videoda seçilebiliyor. Kling ise metinden ve görselden üretimi, diyalog ve efekt sesini promptta tarif etmeyi belgeliyor.",
        "Her çekimi ayrı üret, 3-5 saniyelik temiz bölümleri kullan. Konut projeleri için ürettiğim dikey tanıtım filmlerinde de düzen aynı: kısa çekimler ayrı üretilir, film kurguda kurulur.",
      ],
      links: [
        { label: "En iyi yapay zekâ video araçları: işe göre seçim", href: "/tr/rehber/en-iyi-yapay-zeka-video-olusturma-araclari" },
        { label: "Video promptu oluştur", href: "/tr/araclar/ai-video-prompt-olusturucu" },
        { label: "Dikey tanıtım filmlerini izle", href: "/tr/filmler" },
      ],
    },
    {
      h2: "4. Ses ve seslendirme",
      body: [
        "Üç seçeneğin var: kendi sesini kaydetmek, bir seslendirme aracı kullanmak ya da Instagram'ın kendi metin okuma özelliği. Instagram Yardım Merkezi'nde Reels videosuna metin ve metin okuma eklemeyi anlatan bir sayfa var; özellik mobil uygulamada çalışıyor.",
        "Harici bir araç kullanacaksan lisansa bak. ElevenLabs'in fiyat sayfası ücretsiz planda metinden sese, ses efekti ve müzik özelliklerini listeliyor; ticari lisans ise Starter planından itibaren yazıyor. Marka hesabı için üretiyorsan bu fark önemli.",
      ],
    },
    {
      h2: "5. Altyazı, ekran yazısı ve kapak",
      body: [
        "Reels'i sessiz izleyenler için altyazı şart. İki yol var: Instagram'ın kendi altyazı özelliği (Yardım Merkezi'nde Reels videolarında altyazıları yönetmeyi anlatan bir sayfa var, mobil uygulamada çalışıyor) ya da kurgu uygulamasında yakılmış altyazı. CapCut, otomatik altyazı aracının konuşmayı zamanlanmış ve düzenlenebilir altyazıya çevirdiğini ve ücretsiz olduğunu yazıyor.",
        "Otomatik altyazıyı yayınlamadan önce oku: özel adlar, marka adı ve Türkçe karakterler en sık bozulan yerlerdir. Ekran yazısını ve logoyu video modeline çizdirme; kurguda gerçek font ve gerçek logo dosyasıyla ekle.",
        "Kapağı ayrıca tasarla. Instagram kapak için 420 x 654 piksel öneriyor ve kapağın yüklendikten sonra düzenlenemediğini belirtiyor.",
      ],
      links: [{ label: "Paylaşım açıklaması oluştur", href: "/tr/araclar/instagram-aciklama-olusturucu" }],
    },
    {
      h2: "6. Dışa aktarım ve yapay zekâ etiketi",
      body: [
        "Dosyayı 9:16, en az 720 piksel ve en az 30 FPS olarak dışa aktar. Video modelinin 24 FPS ürettiği durumlarda kurgu projesini 30 FPS kur ve çıktıyı telefonda, uygulamanın dışında bir kez izle.",
        "Gerçekçi görünen yapay zekâ içeriğini etiketle. Meta, yapay zekâ ile üretildiğini saptadığı ya da kullanıcının beyan ettiği içeriğe “AI info” etiketi koyuyor. 2 Aralık 2026 tarihli güncellemeye göre etiketsiz gerçekçi yapay zekâ içeriği, bazı durumlarda onu paylaşan profil de, Instagram ve Facebook'ta önerilere uygun olmaktan çıkabiliyor; içerik sahibi yapay zekâ kullanımını beyan ederek ya da inceleme isteyerek uygunluğu geri kazanabiliyor.",
      ],
      steps: [
        "Kurguyu 9:16 ve 30 FPS olarak kur, çekimleri çekim listesindeki sırayla diz.",
        "Seslendirmeyi yerleştir, kesimleri cümle sonlarına oturt.",
        "Altyazıyı ekle ve baştan sona oku.",
        "Ekran yazısını ve logoyu gerçek dosyalarla ekle; alt ve üst kenarda arayüzün kapatacağı alanı boş bırak.",
        "Dışa aktar, telefonda izle, kapağı hazırla.",
        "Paylaşırken gerçekçi yapay zekâ içeriği için yapay zekâ kullanımını beyan et.",
      ],
    },
    {
      h2: "Sık yapılan hatalar",
      body: ["Yapay zekâ ile hazırlanan Reels'lerde en çok tekrarlanan hatalar:"],
      list: [
        "Yatay üretip dikeye kırpmak. Kompozisyon bozulur; oranı ilk üretimde 9:16 kur.",
        "Tek uzun üretimle bütün videoyu çıkarmaya çalışmak. Kısa çekimler hem daha temiz çıkar hem kurguda ritim verir.",
        "Modelin yazdığı senaryoyu olduğu gibi okumak. Metni kendi konuşma dilinle yeniden yaz.",
        "Yazıyı kenara dayamak. Uygulamanın düğmeleri ve açıklama alanı yazının üstüne gelebilir; paylaşmadan önce önizlemede kontrol et.",
        "Etiketi atlamak. Gerçekçi yapay zekâ içeriğinde beyan, erişimi korumanın da parçası.",
      ],
      links: [{ label: "AI reklam filmi nasıl üretilir?", href: "/tr/rehber/ai-reklam-filmi-nasil-uretilir" }],
    },
  ],
  faq: [
    {
      q: "Reels için ideal boyut nedir?",
      a: "Instagram 1,91:1 ile 9:16 arasındaki oranları kabul ediyor; kırpma ve boşluk olmaması için 9:16 öneriyor. Yardım Merkezi en az 720 piksel çözünürlük ve en az 30 FPS istiyor. Pratikte 1080 x 1920 piksel bu koşulları karşılar.",
    },
    {
      q: "Yapay zekâ ile üretilen Reels'i etiketlemek zorunda mıyım?",
      a: "Meta, gerçekçi görünen yapay zekâ içeriğinin beyan edilmesini istiyor. 2 Aralık 2026 güncellemesine göre etiketsiz gerçekçi yapay zekâ içeriği önerilere uygun olmaktan çıkabiliyor. Yapay zekâyı yalnızca fikir ya da metin için kullandıysan durum farklıdır; Meta'nın güncel sayfasını oku.",
    },
    {
      q: "Tek bir araçla baştan sona Reels yapılabilir mi?",
      a: "Bazı araçlar birkaç adımı birleştiriyor. CapCut, AI video oluşturucusunun senaryodan video ürettiğini, seslendirme ve senkron altyazı eklediğini yazıyor. Yine de fikri, metni ve son kontrolü senin yapman gerekir.",
    },
    {
      q: "Ücretsiz araçlarla Reels yapılır mı?",
      a: "Evet, sınırlarıyla. Ücretsiz planlarda kredi, filigran ve ticari kullanım koşulları araca göre değişir. Marka hesabı için üretiyorsan her aracın şartlarını yayından önce kontrol et.",
    },
  ],
};

const reelsEn: Guide = {
  ...reels,
  slug: "ai-tools-for-instagram-reels",
  title: "AI tools for Instagram Reels: a step-by-step workflow",
  h1: "Which AI tools do you need for Instagram Reels?",
  description:
    "An AI workflow for Reels: idea, hook, script, visuals, voice, captions and 9:16 export, with Instagram's official format facts and the AI label rules.",
  keywords: ["AI tools for Instagram Reels", "make Reels with AI", "AI Reels generator", "Instagram Reels size 9:16", "Reels captions", "Instagram AI label"],
  lead: "No single AI tool makes a reel. Each stage has its own: a chat model for the idea and script, an image and video model for the pictures, a voice tool for narration, and an editing app for captions and the cut. This guide walks through that workflow from idea to export, with the format rules Instagram states on its own pages.",
  sections: [
    {
      h2: "Format first: what Instagram asks for",
      body: [
        "Know the file you have to deliver before choosing tools. The facts below are stated in the Instagram Help Center and the Instagram Platform documentation (19 December 2026).",
      ],
      table: {
        caption: "Reel specifications documented by Instagram",
        rows: [
          ["Property", "What Instagram states", "Source"],
          ["Aspect ratio", "Anything between 1.91:1 and 9:16 can be uploaded; 9:16 is recommended to avoid cropping or blank space", "Help Center, Platform docs"],
          ["Frame rate", "Minimum 30 FPS", "Help Center"],
          ["Resolution", "Minimum 720 pixels", "Help Center"],
          ["Cover photo", "420 x 654 pixels recommended (1:1.55); it cannot be edited after upload", "Help Center"],
          ["File (publishing through the API)", "MOV or MP4, H264 or HEVC video, AAC audio, at least 3 seconds", "Platform docs"],
        ],
      },
      links: [{ label: "Work out ratio and resolution", href: "/en/tools/aspect-ratio-resolution-calculator" }],
    },
    {
      h2: "1. Idea and hook",
      body: [
        "A reel is decided by its first line. Ask a chat model for ten different openings on one idea, not one hook, then pick the one closest to your own voice and rewrite it by hand. Tell the model who you are speaking to, the single idea of the video and what the viewer should do at the end.",
        "AI is good at producing variety here and poor at knowing your audience. Which opening will hold is your call, made from how your past posts performed.",
      ],
      links: [{ label: "Reels hook generator", href: "/en/tools/reels-hook-generator" }],
    },
    {
      h2: "2. Script: write it as a shot list",
      body: [
        "Ask for a shot list, not a block of prose. Each line should separate what is seen, what is said and what text sits on screen. That list is the plan for both the prompts you write for the video model and the edit.",
      ],
      code: {
        lang: "text",
        text: "Write a shot list for a 20-second vertical (9:16) reel.\nTopic: [TOPIC]\nAudience: [AUDIENCE]\nSingle idea: [ONE SENTENCE]\nFor each shot give, on separate lines: length (s), picture (camera static or moving, what is visible), voiceover line, on-screen text (5 words at most).\nKeep the first shot under 2 seconds and make it carry the hook. End with one call to action.",
      },
    },
    {
      h2: "3. Visuals: start vertical, generate short shots",
      body: [
        "There are two routes to the pictures: text to video, or preparing a still first and animating it. Where a brand, product or place has to stay consistent, the second route takes fewer attempts.",
        "Set 9:16 at the very start. In some tools image to video takes its ratio from the input image, and in some a vertical ratio is not open in every mode: Runway's documentation says Gen-4.5 outputs text to video in 16:9 only in the web app, with 9:16 selectable in image to video. Kling documents generating from text and from images, and describing dialogue and sound effects in the prompt.",
        "Generate each shot separately and use the clean three to five seconds of each. The vertical brand films I produce for residential projects follow the same order: short shots made one by one, the film built in the edit.",
      ],
      links: [
        { label: "Guide: AI video generators by job", href: "/en/guides/best-ai-video-generators" },
        { label: "Build a video prompt", href: "/en/tools/ai-video-prompt-generator" },
        { label: "Watch the vertical brand films", href: "/en/films" },
      ],
    },
    {
      h2: "4. Voice and sound",
      body: [
        "You have three options: record your own voice, use a voice tool, or use Instagram's own text-to-speech. The Instagram Help Center has a page on adding text and text-to-speech to a reel; the feature works in the mobile app.",
        "If you use an outside tool, check the licence. The ElevenLabs pricing page lists text to speech, sound effects and music on the Free plan, and lists the commercial licence from the Starter plan up. That difference matters when you produce for a brand account.",
      ],
    },
    {
      h2: "5. Captions, on-screen text and cover",
      body: [
        "Captions are essential for people watching without sound. There are two routes: Instagram's own captions (the Help Center has a page on managing closed captions for reels, a mobile app feature) or captions burned in by your editing app. CapCut says its auto captions tool turns speech into timed, editable captions and is free of charge.",
        "Read automatic captions before publishing: proper names, brand names and non-English characters are where they break most often. Do not ask the video model to draw on-screen text or a logo. Add them in the edit with the real font and the real logo file.",
        "Design the cover separately. Instagram recommends 420 x 654 pixels for it and notes that the cover cannot be edited after upload.",
      ],
      links: [{ label: "Write the post caption", href: "/en/tools/instagram-caption-generator" }],
    },
    {
      h2: "6. Export and the AI label",
      body: [
        "Export at 9:16, at least 720 pixels and at least 30 FPS. Where the video model outputs 24 FPS, set the edit project to 30 FPS and watch the exported file once on a phone, outside the editing app.",
        "Label realistic AI content. Meta applies an “AI info” label to content it detects as AI-generated or that the creator discloses. Under its update of 2 December 2026, unlabeled realistic AI content, and in some cases the profile posting it, can become ineligible for recommendations on Instagram and Facebook. Creators can regain eligibility by disclosing the AI use or requesting a review.",
      ],
      steps: [
        "Set the edit to 9:16 and 30 FPS and lay the shots out in shot-list order.",
        "Place the voiceover and land the cuts on the ends of sentences.",
        "Add captions and read them through from start to finish.",
        "Add on-screen text and the logo from real files, keeping clear of the top and bottom areas the interface covers.",
        "Export, watch it on a phone, prepare the cover.",
        "When sharing realistic AI content, disclose the AI use.",
      ],
    },
    {
      h2: "Common mistakes",
      body: ["The mistakes repeated most in reels made with AI:"],
      list: [
        "Generating horizontal and cropping to vertical. The composition falls apart, so set 9:16 on the first generation.",
        "Trying to get the whole video from one long generation. Short shots come out cleaner and give the edit its rhythm.",
        "Reading the model's script as written. Rewrite it in the way you actually speak.",
        "Pushing text to the edges. The app's buttons and caption area can sit on top of it, so check the preview before sharing.",
        "Skipping the label. On realistic AI content, disclosure is also part of protecting reach.",
      ],
      links: [{ label: "Guide: how AI commercials are made", href: "/en/guides/how-ai-commercials-are-made" }],
    },
  ],
  faq: [
    {
      q: "What is the right size for a reel?",
      a: "Instagram accepts ratios between 1.91:1 and 9:16 and recommends 9:16 to avoid cropping or blank space. The Help Center asks for at least 720 pixels and at least 30 FPS. In practice 1080 x 1920 pixels meets those conditions.",
    },
    {
      q: "Do I have to label a reel made with AI?",
      a: "Meta asks creators to disclose realistic-looking AI content. Under its update of 2 December 2026, unlabeled realistic AI content can become ineligible for recommendations. Using AI only for ideas or text is a different case; read Meta's current page.",
    },
    {
      q: "Can one tool make a reel from start to finish?",
      a: "Some tools combine several steps. CapCut says its AI video generator creates a video from a script and adds voiceover and synced subtitles. The idea, the wording and the final check still have to be yours.",
    },
    {
      q: "Can I make reels with free tools?",
      a: "Yes, within limits. Credits, watermarks and commercial-use terms on free plans differ by tool. When producing for a brand account, check each tool's terms before publishing.",
    },
  ],
};

export const trafficGuidesA: { tr: Guide[]; en: Guide[] } = {
  tr: [freeTr, photoTr, generatorsTr, imagesTr, reelsTr],
  en: [freeEn, photoEn, generatorsEn, imagesEn, reelsEn],
};

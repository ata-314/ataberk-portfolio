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

export const trafficGuidesA: { tr: Guide[]; en: Guide[] } = { tr: [freeTr, photoTr], en: [freeEn, photoEn] };

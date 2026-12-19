import type { Locale } from "@/lib/i18n";
import type { Topic } from "@/content/hub/types";

// What each AI brand film shows, written from its own frames
// (public/strip/<slug>-1..3.jpg). Only what is visible in the film or already
// stated elsewhere on this site goes here: no budgets, results or client
// quotes. A film without a note still has its watch page, with the generic
// description from content/films.ts.
type L<T> = Record<Locale, T>;

export type FilmNote = {
  // What the film is, in a few words ("Konut projesi tanıtım filmi").
  kind: L<string>;
  // Two or three sentences: what the viewer sees, in order.
  summary: L<string>;
  // One line per strip shot (1, 2, 3): what is on screen and how the camera moves.
  shots: [L<string>, L<string>, L<string>];
  // Alt text of the three stills.
  alts: [L<string>, L<string>, L<string>];
  topics: Topic[];
  // Slug of the case study in content/work.ts this film belongs to, if any.
  work?: string;
};

export const filmNotes: Record<string, FilmNote> = {
  "piyes-levent": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Piyes Levent için üretilen film, turuncu bir gökyüzü altında su üzerindeki asma köprüyle açılıyor. Ardından yüksek binaların havadan görüntüsü, bir elin kalemle çizdiği karakalem bir eskize dönüşüyor. Son karede ağaçların arasındaki iki az katlı blok tam tepeden görülüyor.",
      en: "The film for Piyes Levent opens on a suspension bridge over water under an orange sky. An aerial view of high-rise buildings then turns into a line sketch being drawn by a hand holding a pen. The last frame looks straight down on two low-rise blocks set among trees.",
    },
    shots: [
      { tr: "Turuncu gökyüzü altında asma köprü ve arkasında kent silueti, yüksekten geniş plan.", en: "A suspension bridge under an orange sky with a city skyline behind it, in a high wide shot." },
      { tr: "Yüksek binaların ve yolun havadan görüntüsü, sağ yarıda bir elin kalemle çizdiği eskize dönüşüyor.", en: "An aerial view of high-rises and a road, the right half becoming a sketch drawn by a hand with a pen." },
      { tr: "Ağaçlarla çevrili iki dikdörtgen blok ve aralarındaki bahçe, tam tepeden plan.", en: "Two rectangular blocks surrounded by trees with a garden between them, seen from directly above." },
    ],
    alts: [
      { tr: "Turuncu gökyüzü altında su üzerinde asma köprü ve arkada kent silueti", en: "Suspension bridge over water under an orange sky with a city skyline behind" },
      { tr: "Yüksek binaların havadan görüntüsü, yarısı bir elin çizdiği karakalem eskiz", en: "Aerial view of high-rises, half of it a line sketch drawn by a hand" },
      { tr: "Ağaçlar arasında iki az katlı konut bloğunun tepeden görünümü", en: "Top-down view of two low-rise residential blocks among trees" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  "elega-gunesli": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Elega Güneşli için üretilen film, bir cephedeki pencereden salonda oturan aileye bakarak başlıyor; ekranda \"HERKES İÇİN ELEGA GÜNEŞLİ\" yazısı ve proje logosu var. Sonraki karelerde mermer tezgâhlı bir mutfakta sebze doğrayan bir kadın ve kent manzaralı bir odada dambıllarla çalışan bir adam görülüyor.",
      en: "The film for Elega Güneşli starts by looking through a window in a facade at a family sitting in their living room, with the caption \"HERKES İÇİN ELEGA GÜNEŞLİ\" and the project logo on screen. The next frames show a woman chopping vegetables in a kitchen with a marble counter and a man training with dumbbells in a room with a city view.",
    },
    shots: [
      { tr: "Koyu cephede bir pencere, içeride koltukta oturan dört kişilik aile; dışarıdan cepheye dik plan.", en: "A window in a dark facade with a family of four on the sofa inside, framed square-on from outside." },
      { tr: "Mermer adada sebze doğrayan kadın, arkada ahşap dolaplar ve ankastre fırınlar; orta plan iç mekân.", en: "A woman chopping vegetables at a marble island, wooden cabinets and built-in ovens behind her, in a medium interior shot." },
      { tr: "Tavana kadar pencerelerin önünde sehpaya oturmuş, dambıl tutan adam; geniş iç mekân planı.", en: "A man seated on a bench holding a dumbbell in front of floor-to-ceiling windows, in a wide interior shot." },
    ],
    alts: [
      { tr: "Cephedeki pencereden görülen, salonda koltukta oturan aile", en: "A family on a sofa seen through a window in a building facade" },
      { tr: "Mermer tezgâhlı mutfakta sebze doğrayan kadın", en: "A woman chopping vegetables in a kitchen with a marble counter" },
      { tr: "Kent manzaralı pencerelerin önünde dambılla çalışan adam", en: "A man training with a dumbbell in front of windows with a city view" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  "eska-edition": {
    kind: { tr: "Proje tanıtım filmi", en: "Project film" },
    summary: {
      tr: "Eska Édition için üretilen film, bir şantiyeye tepeden bakıyor; arsanın çevresi mavi ışıklı bir tel kafes çizimle işaretlenmiş. Ardından sıcak ışıkta bir kadının yüzü çok yakından görülüyor. Son karede alt katlarında vitrinler olan cam cepheli bir yapı, pembe ve mor bir akşam göğünün altında duruyor.",
      en: "The film for Eska Édition looks down on a construction site whose plot is outlined by a glowing blue wireframe. A woman's face then appears in a tight close-up in warm light. The last frame shows a glass-fronted building with shopfronts at street level under a pink and purple evening sky.",
    },
    shots: [
      { tr: "İş makineleri ve malzeme yığınlarıyla şantiye, çevresinde mavi tel kafes çizim; tepeden hava planı.", en: "A construction site with machinery and stacked materials, outlined by a blue wireframe, in a top-down aerial shot." },
      { tr: "Sıcak ışıkta hafifçe gülümseyen bir kadının yüzü, çok yakın plan.", en: "The face of a woman smiling slightly in warm light, in an extreme close-up." },
      { tr: "Islak yolun kenarında, içi aydınlık cam cepheli yapı ve alt kattaki vitrinler; yüksekten geniş dış plan.", en: "A lit glass-fronted building with shopfronts at ground level beside a wet road, in a high wide exterior shot." },
    ],
    alts: [
      { tr: "Çevresi mavi tel kafes çizimle işaretlenmiş şantiyenin tepeden görünümü", en: "Top-down view of a construction site outlined by a blue wireframe" },
      { tr: "Sıcak ışıkta bir kadının yüzü, çok yakın plan", en: "Extreme close-up of a woman's face in warm light" },
      { tr: "Pembe ve mor akşam göğü altında cam cepheli, vitrinli yapı", en: "Glass-fronted building with shopfronts under a pink and purple evening sky" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  "en-bostanci": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "eN Bostancı için üretilen film, açık tonlu bir yaşam alanında geçiyor. Beyaz gömlekli bir kadın yemek masasının yanından mutfağa doğru yürüyor, sonra elinde fincanla profilden görülüyor. Son kare, ahşap masadaki tabak ve kâseye yakından bakıyor.",
      en: "The film for eN Bostancı takes place in a light-toned living space. A woman in a white shirt walks past the dining table towards the kitchen, then appears in profile holding a cup. The last frame is a close look at a plate and bowl on a wooden table.",
    },
    shots: [
      { tr: "Mermer yemek masası ve sarkıt lambanın olduğu salonda, sırtı dönük mutfağa yürüyen kadın; geniş iç mekân planı.", en: "A woman seen from behind walking towards the kitchen in a living room with a marble dining table and pendant lamp, in a wide interior shot." },
      { tr: "Ahşap dolapların önünde fincan tutan, saçı topuzlu kadın; profilden yakın plan.", en: "A woman with her hair in a bun holding a cup in front of wooden cabinets, in a close profile shot." },
      { tr: "Ahşap masada üst üste tabaklar ve kâse, arkada cam vazo ve yeşil elma; alçak açıdan yakın plan.", en: "Stacked plates and a bowl on a wooden table with a glass vase and a green apple behind, in a low close-up." },
    ],
    alts: [
      { tr: "Açık tonlu salonda mutfağa doğru yürüyen beyaz gömlekli kadın", en: "A woman in a white shirt walking towards the kitchen in a light-toned living room" },
      { tr: "Elinde fincan tutan kadının profilden yakın planı", en: "Close profile shot of a woman holding a cup" },
      { tr: "Ahşap masada krem rengi tabaklar ve kâse", en: "Cream plates and a bowl on a wooden table" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  "aydur-nezih-park": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Aydur Nezih Park için üretilen film, ağaçlarla çevrili az katlı konut bloklarını gün batımı ışığında havadan gösteriyor. Zemin kattaki dükkânların önünde, gölgeliklerin altında oturan ve yürüyen insanlar var. Karelerin altında \"EMLAK KONUT\", \"NEZİHPARK\" ve \"AYDUR\" logoları, ilk karede ödeme koşulu yazıları yer alıyor.",
      en: "The film for Aydur Nezih Park shows low-rise residential blocks surrounded by trees from the air in sunset light. People sit and walk under shade sails in front of the ground-floor shops. The \"EMLAK KONUT\", \"NEZİHPARK\" and \"AYDUR\" logos sit at the bottom of the frames, with payment-term captions in the first.",
    },
    shots: [
      { tr: "Bahçe çevresine dizilmiş konut blokları ve arkada orman, üstte ödeme koşulu yazıları; hava planı.", en: "Residential blocks arranged around a garden with forest behind and payment-term captions above, in an aerial shot." },
      { tr: "Gölgelikler altında kafe masaları, \"DÜKKAN\" tabelalı vitrin ve yürüyen insanlar; göz hizasında dış plan.", en: "Café tables under shade sails, a shopfront with a \"DÜKKAN\" sign and people walking, in an eye-level exterior shot." },
      { tr: "Batan güneşe karşı konut blokları, ufukta düzlük; yüksekten geniş hava planı.", en: "The residential blocks against the setting sun with flat land to the horizon, in a high wide aerial shot." },
    ],
    alts: [
      { tr: "Ağaçlarla çevrili az katlı konut bloklarının gün batımında havadan görünümü", en: "Aerial view of low-rise residential blocks among trees at sunset" },
      { tr: "Gölgelikler altında kafe masaları ve dükkân vitrinleri önünde insanlar", en: "People at café tables under shade sails in front of shopfronts" },
      { tr: "Batan güneşe karşı konut bloklarının geniş hava görünümü", en: "Wide aerial view of residential blocks against the setting sun" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
  },
  kaia: {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Kaia için üretilen film, deniz ve kent manzaralı ahşap bir terasta oturan bir çiftle başlıyor; ekranda \"DENİZ MANZARALI AYRICALIKLI YAŞAM\" yazıyor. Ardından \"ULAŞILABİLİR LÜKS\" yazısıyla bir yatak odası, son karede de girişinde \"KAIA RESIDENCES\" yazan binanın gündüz dış görünümü geliyor.",
      en: "The film for Kaia starts with a couple sitting on a wooden terrace overlooking the sea and the city, with the caption \"DENİZ MANZARALI AYRICALIKLI YAŞAM\". A bedroom follows under the caption \"ULAŞILABİLİR LÜKS\", and the last frame is a daytime exterior of the building with \"KAIA RESIDENCES\" at its entrance.",
    },
    shots: [
      { tr: "Pergolalı ahşap terasta koltuklarda oturan çift, karşıda deniz ve adalar; arkadan geniş plan.", en: "A couple in armchairs on a wooden terrace under a pergola, facing the sea and islands, in a wide shot from behind." },
      { tr: "Yatak odasında makyaj masasında oturan kadın, önde yatak ve halı; geniş iç mekân planı.", en: "A woman seated at a dressing table in a bedroom with the bed and rug in front, in a wide interior shot." },
      { tr: "Cam balkonlu binanın girişi, önünde heykelli havuz ve araçlar; alçak açıdan dış plan.", en: "The entrance of a building with glass balconies, a sculpture fountain and cars in front, in a low-angle exterior shot." },
    ],
    alts: [
      { tr: "Deniz manzaralı ahşap terasta koltuklarda oturan çift", en: "A couple in armchairs on a wooden terrace with a sea view" },
      { tr: "Sıcak ışıklı yatak odasında makyaj masasında oturan kadın", en: "A woman at a dressing table in a warmly lit bedroom" },
      { tr: "Girişinde KAIA RESIDENCES yazan binanın gündüz dış görünümü", en: "Daytime exterior of a building with KAIA RESIDENCES at its entrance" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
  },
  "ala-cekmekoy-nefes": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "ALA Çekmeköy Nefes için üretilen film, ormanın içindeki az katlı konut bloklarını ve ortalarındaki havuzu havadan gösteriyor; ilk karede ödeme koşulu yazısı var. Ardından gün batımında parke yolda bisiklet süren çocuklar, son karede de sitenin arkasındaki ormanlık tepeler ve öndeki yol geniş bir hava planında görülüyor.",
      en: "The film for ALA Çekmeköy Nefes shows low-rise residential blocks set in forest, with a pool at their centre, from the air; the first frame carries a payment-term caption. Children then ride bicycles along a paved path at sunset, and the last frame is a wide aerial of the site with wooded hills behind and a road in front.",
    },
    shots: [
      { tr: "Ağaçlarla çevrili konut blokları ve ortada havuz, üstte ödeme koşulu yazısı; hava planı.", en: "Residential blocks surrounded by trees with a pool in the middle and a payment-term caption above, in an aerial shot." },
      { tr: "Oyun alanı ve basketbol sahasının yanında bisiklet süren kasklı çocuklar; alçak açıdan dış plan.", en: "Children in helmets riding bicycles past a playground and a basketball court, in a low-angle exterior shot." },
      { tr: "Konut blokları, önde çarşı yapısı ve yol, arkada ormanlık tepeler; yüksekten geniş hava planı.", en: "The residential blocks with a retail building and a road in front and wooded hills behind, in a high wide aerial shot." },
    ],
    alts: [
      { tr: "Orman içinde, ortasında havuz olan az katlı konut bloklarının havadan görünümü", en: "Aerial view of low-rise residential blocks in forest with a pool at the centre" },
      { tr: "Gün batımında parke yolda bisiklet süren kasklı çocuklar", en: "Children in helmets riding bicycles on a paved path at sunset" },
      { tr: "Ormanlık tepelerin önünde konut sitesi ve yolun geniş hava görünümü", en: "Wide aerial view of a residential site and road in front of wooded hills" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
    work: "ala-cekmekoy",
  },
  "aydur-arkent": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Aydur Arkent için üretilen film, kiremit rengi cepheli konut bloklarının arasında havuz kenarında yürüyen bir çiftle açılıyor; karelerde \"ARNAVUTKÖY\" konum etiketi ve \"ARKENT AYDUR PARK\" logosu yer alıyor. Ardından site havadan, son karede de balkonlu bloklar bahçeden görülüyor; bu karede fiyat ve ödeme yazıları var.",
      en: "The film for Aydur Arkent opens with a couple walking beside a pool between residential blocks with terracotta facades; the frames carry an \"ARNAVUTKÖY\" location tag and the \"ARKENT AYDUR PARK\" logo. The site is then seen from the air, and in the last frame the balconied blocks are seen from the garden, with price and payment captions.",
    },
    shots: [
      { tr: "Havuz kenarındaki ahşap yolda yürüyen çift, arkada kiremit rengi konut blokları; göz hizasında dış plan.", en: "A couple walking on a wooden deck beside a pool with terracotta residential blocks behind, in an eye-level exterior shot." },
      { tr: "Yolun kenarında, iç bahçeleri ve havuzları olan konut sitesi; yüksekten hava planı.", en: "A residential site with inner gardens and pools beside a road, in a high aerial shot." },
      { tr: "Balkonlu konut blokları ve öndeki çiçekli bahçe, üzerinde fiyat ve ödeme yazıları; alçak açıdan dış plan.", en: "Balconied residential blocks and a flowering garden in front, with price and payment captions, in a low-angle exterior shot." },
    ],
    alts: [
      { tr: "Kiremit rengi konut blokları arasında havuz kenarında yürüyen çift", en: "A couple walking beside a pool between terracotta residential blocks" },
      { tr: "İç bahçeli ve havuzlu konut sitesinin havadan görünümü", en: "Aerial view of a residential site with inner gardens and pools" },
      { tr: "Balkonlu konut bloklarının bahçeden alçak açılı görünümü", en: "Low-angle view of balconied residential blocks from the garden" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
  },
  "regnum-riva": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Regnum Riva için üretilen film, taş duvarlı bir salonda yaka mikrofonuyla oturan, konuşan bir kadınla başlıyor; ön planda bir kamera görülüyor. Ardından aynı açık renk keten kıyafetle terasa adım atan ayaklar, son karede de şömineli ve bahçe manzaralı salon geliyor.",
      en: "The film for Regnum Riva starts with a woman wearing a lapel microphone, seated and speaking in a living room with a stone wall; a camera is visible in the foreground. Feet in the same pale linen outfit then step onto a terrace, and the last frame shows the living room with its fireplace and garden view.",
    },
    shots: [
      { tr: "Beyaz keten giysili, yaka mikrofonlu kadın taburede oturuyor, ön planda bulanık kamera; orta plan iç mekân.", en: "A woman in white linen with a lapel microphone seated on a stool, a blurred camera in the foreground, in a medium interior shot." },
      { tr: "Sürgülü cam kapının yanında taş zemine basan sandaletli ayaklar ve keten pantolon; alçak yakın plan.", en: "Sandalled feet and linen trousers on a stone floor beside a sliding glass door, in a low close shot." },
      { tr: "Taş kaplı şömine, yuvarlak sehpalar ve açık renk koltuklar, pencerelerde bahçe; geniş iç mekân planı.", en: "A stone-clad fireplace, round coffee tables and pale sofas with a garden through the windows, in a wide interior shot." },
    ],
    alts: [
      { tr: "Taş duvarlı salonda yaka mikrofonuyla oturan beyaz giysili kadın", en: "A woman in white with a lapel microphone seated in a living room with a stone wall" },
      { tr: "Cam kapının yanında terasa basan sandaletli ayaklar", en: "Sandalled feet stepping onto a terrace beside a glass door" },
      { tr: "Taş şömineli, bahçe manzaralı aydınlık salon", en: "Bright living room with a stone fireplace and a garden view" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  "mab-maslak": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "MAB Maslak için üretilen film, bulanıklaştırılmış bir kule görüntüsünün üzerinde \"KİPTAŞ MASLAK MODERN\" logosuyla açılıyor. Ardından gün batımı ışığında balkonunda duran bir adam ve \"PEYZAJ ALANLARI\" etiketi, son karede de yol kenarındaki iki yüksek konut kulesi ve ödeme koşulu yazıları görülüyor.",
      en: "The film for MAB Maslak opens with the \"KİPTAŞ MASLAK MODERN\" logo over a blurred view of towers. A man then stands on his balcony in sunset light beside a \"PEYZAJ ALANLARI\" label, and the last frame shows two residential towers by a road with payment-term captions.",
    },
    shots: [
      { tr: "Bulanık kule görüntüsü üzerinde ortalanmış \"KİPTAŞ MASLAK MODERN\" logosu; logo karesi.", en: "The \"KİPTAŞ MASLAK MODERN\" logo centred over a blurred view of towers, as a title frame." },
      { tr: "Cam korkuluklu balkonda duran adam, yukarı uzanan taş ve cam cephe; alçak açıdan dış plan.", en: "A man on a balcony with a glass balustrade, the stone and glass facade rising above, in a low-angle exterior shot." },
      { tr: "Yol kenarında iki yüksek konut kulesi, üstte ödeme koşulu yazıları; geniş dış plan.", en: "Two tall residential towers beside a road with payment-term captions above, in a wide exterior shot." },
    ],
    alts: [
      { tr: "Bulanık kule görüntüsü üzerinde KİPTAŞ MASLAK MODERN logosu", en: "KİPTAŞ MASLAK MODERN logo over a blurred view of towers" },
      { tr: "Gün batımında taş ve cam cepheli binanın balkonunda duran adam", en: "A man on the balcony of a stone and glass building at sunset" },
      { tr: "Yol kenarında iki yüksek konut kulesinin dış görünümü", en: "Exterior view of two tall residential towers beside a road" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
  },
  "the-lock": {
    kind: { tr: "Karma proje tanıtım filmi", en: "Mixed-use project film" },
    summary: {
      tr: "The Lock için üretilen film, yaprakların arasından alçak güneşin vurduğu taş cepheye aşağıdan bakarak başlıyor. Ardından ahşap kaplı bir iç mekânda, içinde çanta duran cam vitrine dokunan bir kadın görülüyor. Son karede yeşil elbiseli bir kadının görüntüsü, köprülü bir gece kent manzarası ve bir merdivenle üst üste biniyor.",
      en: "The film for The Lock starts by looking up at a stone facade lit by a low sun through leaves. A woman then touches a glass display case holding a bag in a wood-panelled interior. In the last frame a woman in a green dress is superimposed with a night city view with a bridge and a staircase.",
    },
    shots: [
      { tr: "Yaprakların arasından görülen çok katlı taş cephe, üzerinde alçak güneş ışığı; alçak açıdan dış plan.", en: "A multi-storey stone facade seen through leaves with low sunlight on it, in a low-angle exterior shot." },
      { tr: "Krem ceketli kadın, içinde deri çanta olan cam vitrine elini koyuyor; profilden yakın plan.", en: "A woman in a cream jacket rests her hand on a glass case holding a leather bag, in a close profile shot." },
      { tr: "Sırtı dönük, yeşil elbiseli kadın; üzerine gece kent ışıkları, köprü ve merdiven bindirilmiş orta plan.", en: "A woman in a green dress seen from behind, overlaid with night city lights, a bridge and a staircase, in a medium shot." },
    ],
    alts: [
      { tr: "Yaprakların arasından alçak açıyla görülen güneşli taş cephe", en: "Sunlit stone facade seen from a low angle through leaves" },
      { tr: "Ahşap kaplı mekânda cam vitrine dokunan krem ceketli kadın", en: "A woman in a cream jacket touching a glass display case in a wood-panelled room" },
      { tr: "Yeşil elbiseli kadın ve üzerine bindirilmiş gece kent manzarası", en: "A woman in a green dress overlaid with a night city view" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
    work: "the-lock",
  },
  motim: {
    kind: { tr: "Ticari proje tanıtım filmi", en: "Commercial project film" },
    summary: {
      tr: "Motim için üretilen film, çatısında \"MOTİM İSTANBUL\" yazan uzun, çok katlı bir yapıyı gün batımında yol kenarından gösteriyor; üstte bir peşinat rozeti var. Ardından forkliftlerin ve kolilerin olduğu raflı bir depo \"6 METRE Tavan Yüksekliği\" yazısıyla, son karede de yapı \"Ticaretin Stratejik Konumu\" başlığı ve çevredeki yolları gösteren dairelerle görülüyor.",
      en: "The film for Motim shows a long multi-storey building with \"MOTİM İSTANBUL\" on its roof from the roadside at sunset, under a down-payment badge. A racked warehouse with forklifts and boxes follows with the caption \"6 METRE Tavan Yüksekliği\", and the last frame shows the building under the title \"Ticaretin Stratejik Konumu\" with circles picturing nearby roads.",
    },
    shots: [
      { tr: "Yol kenarında uzun, çok katlı yapı ve çatısında \"MOTİM İSTANBUL\" yazısı, üstte peşinat rozeti; geniş dış plan.", en: "A long multi-storey building by a road with \"MOTİM İSTANBUL\" on its roof and a down-payment badge above, in a wide exterior shot." },
      { tr: "Yüksek raflar, forklift, koli taşıyan bant ve yüklenen kamyon; yüksekten geniş iç mekân planı.", en: "High racking, a forklift, a conveyor carrying boxes and a truck being loaded, in a high wide interior shot." },
      { tr: "Yapının havadan görünümü; \"TEM Otoyolu\", \"İSTOÇ\", \"İkitelli OSB\" ve \"Kuzey Marmara Otoyolu\" etiketli daireler.", en: "An aerial view of the building with circles labelled \"TEM Otoyolu\", \"İSTOÇ\", \"İkitelli OSB\" and \"Kuzey Marmara Otoyolu\"." },
    ],
    alts: [
      { tr: "Gün batımında çatısında MOTİM İSTANBUL yazan uzun, çok katlı yapı", en: "Long multi-storey building with MOTİM İSTANBUL on its roof at sunset" },
      { tr: "Yüksek raflı depoda forklift, koliler ve yüklenen kamyon", en: "Forklift, boxes and a truck being loaded in a warehouse with high racking" },
      { tr: "Yapının havadan görünümü ve çevredeki yolları gösteren etiketli daireler", en: "Aerial view of the building with labelled circles showing nearby roads" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
  },
  "ala-cekmekoy": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "ALA Çekmeköy için üretilen film, ormanın içindeki az katlı konut bloklarını ve ortadaki havuzu havadan göstererek açılıyor; karelerde \"A'lâ Çekmeköy Nefes\" logosu var. Ardından akşam ışığında site girişi ve önündeki araçlar, lansman fiyat ve ödeme yazılarıyla görülüyor. Son karede bir kadın, havuza ve kafeye bakan balkonda kitap okuyor.",
      en: "The film for ALA Çekmeköy opens with an aerial view of low-rise residential blocks in forest with a pool at the centre; the frames carry the \"A'lâ Çekmeköy Nefes\" logo. The site entrance and the cars in front of it follow in evening light, with launch price and payment captions. In the last frame a woman reads a book on a balcony overlooking the pool and a café.",
    },
    shots: [
      { tr: "Ağaçlarla çevrili konut blokları, ortada havuz ve önde giriş yapısı; hava planı.", en: "Residential blocks surrounded by trees with a pool in the middle and the gatehouse in front, in an aerial shot." },
      { tr: "Ahşap saçaklı site girişi ve önünden geçen araçlar, üstte lansman yazıları; göz hizasında dış plan.", en: "The site entrance with its timber canopy and cars passing in front, launch captions above, in an eye-level exterior shot." },
      { tr: "Cam korkuluklu balkonda koltukta kitap okuyan kadın, aşağıda havuz ve kafe masaları; geniş plan.", en: "A woman reading in an armchair on a balcony with a glass balustrade, the pool and café tables below, in a wide shot." },
    ],
    alts: [
      { tr: "Orman içinde, ortasında havuz olan konut bloklarının havadan görünümü", en: "Aerial view of residential blocks in forest with a pool at the centre" },
      { tr: "Akşam ışığında ahşap saçaklı site girişi ve önündeki araçlar", en: "Site entrance with a timber canopy and cars in front in evening light" },
      { tr: "Havuza bakan balkonda kitap okuyan kadın, gün batımı", en: "A woman reading on a balcony overlooking a pool at sunset" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
    work: "ala-cekmekoy",
  },
  bexpres: {
    kind: { tr: "Ofis projesi tanıtım filmi", en: "Office project film" },
    summary: {
      tr: "Bexpres için üretilen film, yapımı süren çok katlı bir binayı ve yanındaki kule vinci gündüz ışığında havadan gösteriyor; ilk karede \"BASIN EKSPRES'TE Yeni Nesil Ofis\" yazıyor. Ardından bina, çevresindeki yollar ve yoğun kent dokusuyla birlikte daha yüksekten görülüyor. Son karede kaba yapının cephesi ve \"230–1.114 m² OFİS VE MAĞAZA SEÇENEKLERİ\" yazısı var.",
      en: "The film for Bexpres shows a multi-storey building under construction and the tower crane beside it from the air in daylight; the first frame reads \"BASIN EKSPRES'TE Yeni Nesil Ofis\". The building is then seen from higher up with the surrounding roads and dense city fabric. The last frame shows the facade of the concrete frame with the caption \"230–1.114 m² OFİS VE MAĞAZA SEÇENEKLERİ\".",
    },
    shots: [
      { tr: "Yapımı süren bina ve sarı kule vinç, çevrede kent blokları, üstte başlık yazısı; yüksekten hava planı.", en: "The building under construction and a yellow tower crane among city blocks, with the title caption above, in a high aerial shot." },
      { tr: "Bina, arkasındaki çok şeritli yol ve ufka uzanan kent; mavi gökyüzü altında geniş hava planı.", en: "The building with a multi-lane road behind it and the city stretching to the horizon, in a wide aerial shot under a blue sky." },
      { tr: "Betonarme karkasın cephesi ve yanında kule vinç, üstte metrekare yazısı; cepheye dik hava planı.", en: "The facade of the concrete frame with the tower crane beside it and a floor-area caption above, in a square-on aerial shot." },
    ],
    alts: [
      { tr: "Yapımı süren çok katlı bina ve kule vincin havadan görünümü", en: "Aerial view of a multi-storey building under construction with a tower crane" },
      { tr: "İnşaat hâlindeki bina, çok şeritli yol ve ufka uzanan kent", en: "Building under construction with a multi-lane road and the city to the horizon" },
      { tr: "Betonarme karkas binanın cephesi ve sarı kule vinç", en: "Facade of a concrete-frame building with a yellow tower crane" },
    ],
    topics: ["ai-video", "real-estate", "architecture"],
  },
  "ucay-360": {
    kind: { tr: "Marka filmi", en: "Brand film" },
    summary: {
      tr: "Üçay 360 için üretilen film, akşam ışığında çatısında güneş panelleri olan bir evin mutfağına dışarıdan bakarak başlıyor; duvarda bir cihaz asılı. Ardından evin dışındaki batarya dolabı ve yanındaki dış ünite görülüyor. Son karede tabelasında \"İklimlendirme | Enerji | E-Mobilite\" yazan üçay 360 mağazası, önünde markalı bir araç ve şarj istasyonuyla gün batımında duruyor.",
      en: "The film for Üçay 360 starts by looking from outside into the kitchen of a house with solar panels on its roof in evening light, with a unit mounted on the wall. A battery cabinet outside the house and the outdoor unit beside it follow. The last frame shows an üçay 360 store whose sign reads \"İklimlendirme | Enerji | E-Mobilite\", with a branded car and a charging station in front at sunset.",
    },
    shots: [
      { tr: "Açık sürgülü kapıdan görülen ahşap mutfak ve duvardaki cihaz, saçakta güneş panelleri; bahçeden dış plan.", en: "A wooden kitchen and a wall-mounted unit seen through an open sliding door, solar panels on the eaves, in an exterior shot from the garden." },
      { tr: "Ev duvarının önünde modülleri görünen batarya dolabı ve yanında dış ünite; orta plan.", en: "A battery cabinet with its modules visible in front of the house wall, an outdoor unit beside it, in a medium shot." },
      { tr: "Cam cepheli üçay 360 mağazası, önünde markalı araç ve şarj istasyonu, turuncu bulutlu gökyüzü; geniş dış plan.", en: "The glass-fronted üçay 360 store with a branded car and a charging station in front under orange clouds, in a wide exterior shot." },
    ],
    alts: [
      { tr: "Çatısında güneş paneli olan evin akşam ışığında dışarıdan görülen mutfağı", en: "Kitchen of a house with rooftop solar panels seen from outside in evening light" },
      { tr: "Ev duvarının önünde batarya dolabı ve dış ünite", en: "Battery cabinet and outdoor unit in front of a house wall" },
      { tr: "Gün batımında üçay 360 mağazası, markalı araç ve şarj istasyonu", en: "üçay 360 store with a branded car and a charging station at sunset" },
    ],
    topics: ["ai-video", "branding", "cinematic"],
    work: "ucay-360",
  },
  "sega-atakent": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Sega Atakent için üretilen film, güneşli bir salonda sehpanın başında resim boyayan bir kız çocuğuyla başlıyor; koltukta bir köpek yatıyor. Ardından kuru boyayla çizilmiş bir teras resmi yakından görülüyor. Son karede aynı teras, koltukları, şemsiyesi ve bitkileriyle akşam ışığında gerçekçi bir görüntü olarak karşımıza çıkıyor.",
      en: "The film for Sega Atakent starts with a girl colouring a picture at a coffee table in a sunlit living room while a dog lies on the sofa. A coloured-pencil drawing of a terrace is then seen up close. In the last frame the same terrace appears as a realistic image in evening light, with its sofas, parasol and plants.",
    },
    shots: [
      { tr: "Halıda oturmuş, sehpada resim boyayan kız çocuğu; arkada yemek masası ve koltukta köpek, geniş iç mekân planı.", en: "A girl sitting on the rug colouring at a coffee table, the dining table behind and a dog on the sofa, in a wide interior shot." },
      { tr: "Kuru boyayla çizilmiş teras: koltuklar, sehpa, şemsiye ve saksılar; kâğıda yakın plan.", en: "A terrace drawn in coloured pencil with sofas, a table, a parasol and plant pots, in a close shot of the paper." },
      { tr: "Ahşap zeminli teras, beyaz koltuklar, şemsiye ve bitkiler, arkada aydınlık oda; yüksekten dış plan.", en: "A timber-decked terrace with white sofas, a parasol and plants, a lit room behind, in a high exterior shot." },
    ],
    alts: [
      { tr: "Güneşli salonda sehpada resim boyayan kız çocuğu ve koltukta köpek", en: "A girl colouring at a coffee table in a sunlit living room with a dog on the sofa" },
      { tr: "Kuru boyayla çizilmiş koltuklu ve şemsiyeli teras resmi", en: "Coloured-pencil drawing of a terrace with sofas and a parasol" },
      { tr: "Akşam ışığında beyaz koltuklu, şemsiyeli ahşap teras", en: "Timber terrace with white sofas and a parasol in evening light" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  bayraktar: {
    kind: { tr: "Mimari proje tanıtım filmi", en: "Architectural project film" },
    summary: {
      tr: "Bayraktar için üretilen film, alçak güneşin vurduğu taş bir kemerin ayrıntısıyla açılıyor. Ardından zemin katında kemerli vitrinler olan çok katlı taş cepheli yapı ve önündeki basamaklarda yürüyen insanlar görülüyor. Son karede çift yükseklikte, avizeli bir salon ve camların ardında su üzerindeki asma köprü var.",
      en: "The film for Bayraktar opens on a detail of a stone arch lit by a low sun. A multi-storey stone-fronted building with arched shopfronts at street level follows, with people walking on the steps in front. The last frame shows a double-height living room with a chandelier and, beyond the glazing, a suspension bridge over water.",
    },
    shots: [
      { tr: "Taş kemerin profili ve altındaki koyu doğramalı pencere, üzerinde yaprak gölgeleri; yakın plan.", en: "The moulding of a stone arch and the dark-framed window below it, with leaf shadows across the stone, in a close-up." },
      { tr: "Kemerli vitrinli alt yapı ve arkasında yükselen çok katlı bina, basamaklarda insanlar; alçak açıdan dış plan.", en: "A podium with arched shopfronts and a multi-storey building rising behind it, people on the steps, in a low-angle exterior shot." },
      { tr: "Tavandan sarkan avize, karşılıklı koltuklar ve şömine, camların ardında köprü; simetrik geniş iç mekân planı.", en: "A hanging chandelier, facing sofas and a fireplace, with a bridge beyond the glazing, in a symmetrical wide interior shot." },
    ],
    alts: [
      { tr: "Alçak güneş ışığında taş kemer ayrıntısı", en: "Detail of a stone arch in low sunlight" },
      { tr: "Kemerli vitrinleri olan çok katlı taş cepheli yapı ve önünde yürüyen insanlar", en: "Multi-storey stone-fronted building with arched shopfronts and people walking in front" },
      { tr: "Avizeli, çift yükseklikte salon ve camların ardında asma köprü", en: "Double-height living room with a chandelier and a suspension bridge beyond the glazing" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  "sega-metropark": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "Sega Metropark için üretilen film, mermer bir masadaki siyah deri kapaklı dosyayla açılıyor; kapakta \"SEGA YAPI\" yazıyor, arkada konut bloklarının maketi duruyor. Ardından bir dairenin iç maketi yakından görülüyor. Son karede bir kadın, açık kapıdan sıcak ışıklı bir salona doğru yürüyor.",
      en: "The film for Sega Metropark opens on a black leather-bound folder on a marble table with \"SEGA YAPI\" on its cover and a scale model of residential blocks behind it. A scale model of an apartment interior is then seen up close. In the last frame a woman walks through an open door into a warmly lit living room.",
    },
    shots: [
      { tr: "\"SEGA YAPI\" yazılı siyah dosya, arkada konut maketi ve mum, önde malzeme örnekleri; yüksekten yakın plan.", en: "A black folder reading \"SEGA YAPI\" with a housing model and a candle behind and material samples in front, in a high close shot." },
      { tr: "Daire iç maketi: yatak odası, mutfak tezgâhı ve yanan küçük lamba; sığ alan derinliğiyle yakın plan.", en: "An apartment interior model with a bedroom, a kitchen counter and a small lit lamp, in a close shot with shallow depth of field." },
      { tr: "Sırtı dönük kadın açık renk koltuklu salona yürüyor, arkada yemek masası ve pencereler; geniş iç mekân planı.", en: "A woman seen from behind walks into a living room with pale sofas, the dining table and windows beyond, in a wide interior shot." },
    ],
    alts: [
      { tr: "SEGA YAPI yazılı siyah dosya ve arkasında konut bloklarının maketi", en: "Black folder reading SEGA YAPI with a scale model of residential blocks behind" },
      { tr: "Yatak odası ve mutfağı görünen daire iç maketi, yakın plan", en: "Close view of an apartment interior model showing a bedroom and kitchen" },
      { tr: "Sıcak ışıklı salona doğru yürüyen beyaz gömlekli kadın", en: "A woman in a white shirt walking into a warmly lit living room" },
    ],
    topics: ["ai-video", "real-estate", "architecture", "cinematic"],
  },
  "ala-cekmekoy-eylul": {
    kind: { tr: "Konut projesi tanıtım filmi", en: "Residential project film" },
    summary: {
      tr: "ALA Çekmeköy Eylül için üretilen film, gün batımı ışığında dış mekânda geçen üç anı gösteriyor. Bir aile terastan çimenlere doğru yürüyor, önde bir erkek çocuk koşuyor. Ardından çocuklar parke yolda bisiklet sürüyor, son karede de dört arkadaş cam cepheli bir kafenin önündeki masada çay ve kahve içiyor.",
      en: "The film for ALA Çekmeköy Eylül shows three outdoor moments in sunset light. A family walks from a terrace onto the lawn with a boy running ahead. Children then ride bicycles along a paved path, and in the last frame four friends have tea and coffee at a table outside a glass-fronted café.",
    },
    shots: [
      { tr: "Terastan çimenlere yürüyen kadın, erkek ve önde koşan çocuk; hareket bulanıklığı olan orta plan.", en: "A woman and a man walking from a terrace onto grass with a child running ahead, in a medium shot with motion blur." },
      { tr: "Oyun alanı ve basketbol sahasının yanında bisiklet süren dört kasklı çocuk; alçak açıdan dış plan.", en: "Four children in helmets riding bicycles past a playground and a basketball court, in a low-angle exterior shot." },
      { tr: "Yuvarlak masada oturan iki kadın ve iki erkek, arkada cam cepheli kafe ve şemsiyeler; orta plan.", en: "Two women and two men at a round table with a glass-fronted café and parasols behind, in a medium shot." },
    ],
    alts: [
      { tr: "Gün batımında terastan çimenlere yürüyen aile, önde koşan çocuk", en: "A family walking from a terrace onto grass at sunset, a child running ahead" },
      { tr: "Gün batımında parke yolda bisiklet süren dört kasklı çocuk", en: "Four children in helmets riding bicycles on a paved path at sunset" },
      { tr: "Cam cepheli kafenin önünde masada oturan dört arkadaş", en: "Four friends at a table outside a glass-fronted café" },
    ],
    topics: ["ai-video", "real-estate", "cinematic"],
    work: "ala-cekmekoy",
  },
  "intaya-inox": {
    kind: { tr: "Marka filmi", en: "Brand film" },
    summary: {
      tr: "İntaya Inox için üretilen film, ufukta alçak güneşin olduğu açık bir arazide havalanan tozla açılıyor. Ardından çelik kolonları ve oluklu çatısı olan, duvarları henüz kapanmamış bir yapının içi görülüyor. Son karede cam cepheli, geniş saçaklı bir bina yol kenarından hareket bulanıklığıyla geçiyor.",
      en: "The film for İntaya Inox opens on dust rising over open ground with a low sun on the horizon. The inside of a structure with steel columns and a corrugated roof, its walls not yet closed, follows. In the last frame a glass-fronted building with a deep canopy passes by the roadside in motion blur.",
    },
    shots: [
      { tr: "Açık arazide yerden kalkan toz, ufukta güneş ve ağaçlar; yere yakın geniş plan.", en: "Dust lifting off open ground with the sun and trees on the horizon, in a wide shot close to the ground." },
      { tr: "Çelik kolonlar ve oluklu çatı altında boş beton zemin, kolonların arasında güneş; geniş iç plan.", en: "An empty concrete floor under steel columns and a corrugated roof with the sun between the columns, in a wide interior shot." },
      { tr: "Yol kenarında cam cepheli, saçaklı bina; hareket bulanıklığı olan alçak açılı dış plan.", en: "A glass-fronted building with a canopy beside a road, in a low-angle exterior shot with motion blur." },
    ],
    alts: [
      { tr: "Alçak güneşin önünde açık arazide havalanan toz", en: "Dust rising over open ground in front of a low sun" },
      { tr: "Çelik kolonlu, oluklu çatılı yapının içinden görülen güneş", en: "The sun seen from inside a structure with steel columns and a corrugated roof" },
      { tr: "Yol kenarında cam cepheli binanın hareket bulanıklığıyla görünümü", en: "Motion-blurred view of a glass-fronted building beside a road" },
    ],
    topics: ["ai-video", "architecture", "cinematic"],
  },
};

export const filmHub: L<{ name: string; title: string; h1: string; description: string; lead: string; answer: string }> = {
  tr: {
    name: "Filmler",
    title: "Yapay zekâ tanıtım filmleri",
    h1: "Yapay zekâ tanıtım filmleri",
    description: "Ataberk Soylu'nun konut projeleri ve markalar için ürettiği yapay zekâ destekli dikey tanıtım filmleri. Her filmin kendi izleme sayfası var.",
    lead: "Konut projeleri ve markalar için ürettiğim dikey tanıtım filmleri. Kamera ve set yerine render, fotoğraf ve logodan yola çıkılarak yapay zekâ ile üretildi.",
    answer: "Yapay zekâ tanıtım filmi; bir projenin render, fotoğraf ve logo gibi mevcut görsellerinden yola çıkarak, çekim yapmadan üretilen kısa filmdir. Bu sayfadaki filmlerin tamamı dikey formatta (720×1280) ve seslidir.",
  },
  en: {
    name: "Films",
    title: "AI brand films",
    h1: "AI brand films",
    description: "Vertical AI-assisted brand films Ataberk Soylu has produced for residential projects and brands. Each film has its own watch page.",
    lead: "Vertical brand films I have produced for residential projects and brands. Made with AI from renders, photographs and logos instead of a camera and a set.",
    answer: "An AI brand film is a short film produced without a shoot, starting from a project's existing visuals such as renders, photographs and its logo. Every film on this page is vertical (720×1280) and has sound.",
  },
};

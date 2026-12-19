import type { CameraMove } from "@/components/tools/video-prompt/state";

// What each camera move is, what it does to the viewer, when it fits and when
// it does not, and the phrase that asks an AI video model for it. The phrases
// are English (the language video models follow most reliably); {s} is the
// subject and {v} the speed.

type L<T> = { tr: T; en: T };

export type MoveInfo = {
  name: L<string>;
  what: L<string>;
  feel: L<string>;
  use: L<string>;
  avoid: L<string>;
  // subtle, standard, dramatic
  phrase: [string, string, string];
};

export const MOVES: Record<CameraMove, MoveInfo> = {
  "dolly-in": {
    name: { tr: "Dolly in", en: "Dolly in" },
    what: {
      tr: "Kamera ray ya da sabitleyici üzerinde özneye doğru fiziksel olarak ilerler. Hareket sırasında perspektif değişir: yakındaki nesneler kadrajın kenarından geçer, arka plan açılır.",
      en: "The camera physically travels toward the subject on a track or a stabiliser. Perspective changes as it goes: near objects slide past the frame edges and the background opens up.",
    },
    feel: { tr: "İzleyiciyi öznenin alanına çeker. Dikkati, yakınlığı ya da bir farkına varma anını büyütür.", en: "It pulls the viewer into the subject's space and builds attention, closeness or a moment of realisation." },
    use: { tr: "Bir karar anı, bir yüze ya da ana ürüne yaklaşma, sahnenin önem kazandığı yer.", en: "A decision, an approach to a face or a hero product, the point where a scene starts to matter." },
    avoid: { tr: "Çevresinde derinlik olmayan düz bir öznede; orada zoom gibi görünür ve etkisini kaybeder.", en: "On a flat subject with no depth around it, where it reads like a zoom and loses its effect." },
    phrase: [
      "The camera dollies in a short distance toward {s}, {v}, with the background shifting slightly in perspective.",
      "The camera dollies in {v} toward {s} on a smooth track, foreground elements passing the edges of the frame.",
      "The camera dollies in a long way toward {s}, {v}, travelling through the foreground until {s} fills the frame.",
    ],
  },
  "dolly-out": {
    name: { tr: "Dolly out", en: "Dolly out" },
    what: { tr: "Kamera özneden geriye doğru fiziksel olarak uzaklaşır; kadraja çevre girer.", en: "The camera physically travels back from the subject and the surroundings enter the frame." },
    feel: { tr: "Özneyi bağlamına yerleştirir, mesafe koyar. Bir sahneyi kapatmanın ya da özneyi yalnız bırakmanın yoludur.", en: "It places the subject in context and adds distance. It is a way to close a scene or leave the subject alone in it." },
    use: { tr: "Kapanış planı, mekânı sonradan gösterme, bir anın ardından geri çekilme.", en: "A closing shot, showing the space after the subject, stepping back after a moment has landed." },
    avoid: { tr: "Çevreyi tarif etmediysen: model kadraja giren alanı kendi uydurur.", en: "When you have not described the surroundings: the model will invent whatever enters the frame." },
    phrase: [
      "The camera dollies back a short distance from {s}, {v}, letting a little more of the setting into frame.",
      "The camera dollies out {v} from {s} on a smooth track, the surrounding space gradually entering the frame.",
      "The camera dollies out a long way from {s}, {v}, until {s} is small within the full setting.",
    ],
  },
  "push-in": {
    name: { tr: "Push in", en: "Push in" },
    what: { tr: "Kısa ve yavaş bir dolly in: kamera yalnızca birkaç adım yaklaşır, hareket neredeyse fark edilmez.", en: "A short, slow dolly in: the camera closes only a few steps and the move is barely noticed." },
    feel: { tr: "Kamerayı göstermeden vurgu yapar. Sessizce yoğunlaşan bir dikkat hissi verir.", en: "It adds emphasis without showing the camera: a quiet tightening of attention." },
    use: { tr: "Diyalog, düşünme anı, ürünün tek planda sergilendiği sakin çekimler.", en: "Dialogue, a moment of thought, calm single-shot product hero frames." },
    avoid: { tr: "Hızlı kesilen enerjik kurgularda; bir iki saniyede fark edilmez.", en: "In fast-cut, energetic edits, where it does not register in a second or two." },
    phrase: [
      "An almost imperceptible push-in on {s}, {v}, the framing tightening only slightly.",
      "A gentle push-in on {s}, {v}, the camera easing forward in a straight line.",
      "A committed push-in on {s}, {v}, ending tight on the key detail.",
    ],
  },
  "pull-back": {
    name: { tr: "Pull back", en: "Pull back" },
    what: { tr: "Plan bir detayda dar başlar; kamera geri çekildikçe sahnenin tamamı ortaya çıkar. Bir açığa çıkarma hareketidir.", en: "The shot starts tight on a detail and the camera travels back until the whole scene is revealed. It is a reveal move." },
    feel: { tr: "Sürpriz ve ölçek: gördüğün şeyin daha büyük bir bütünün parçası olduğunu söyler.", en: "Surprise and scale: it says that what you were looking at is part of something larger." },
    use: { tr: "Açılış planı, detaydan mekâna geçiş, ölçeği sonradan gösterme.", en: "An opening shot, going from a detail to a space, showing scale late." },
    avoid: { tr: "Geniş planın söyleyecek yeni bir şeyi yoksa; açığa çıkan şey ödül olmalı.", en: "When the wide frame has nothing new to say; what is revealed has to be the reward." },
    phrase: [
      "Starting close on {s}, the camera pulls back a little, {v}, revealing its immediate surroundings.",
      "Starting tight on a detail of {s}, the camera pulls back {v} to reveal the whole scene around it.",
      "Starting on an extreme close-up of {s}, the camera pulls back a long way, {v}, until the full scale of the setting is revealed.",
    ],
  },
  orbit: {
    name: { tr: "Orbit", en: "Orbit" },
    what: { tr: "Kamera özneyi merkezde tutarak çevresinde döner; arka plan öznenin arkasından kayar.", en: "The camera circles the subject while keeping it centred, and the background sweeps past behind it." },
    feel: { tr: "Özneyi önemli bir nesne gibi sunar, formunu üç boyutlu gösterir. Kahramanlık ve gösteriş hissi taşır.", en: "It presents the subject as something that matters and shows its form in three dimensions. It reads as heroic." },
    use: { tr: "Ürün, otomobil, bina ya da bir karakterin öne çıktığı an.", en: "A product, a car, a building, or a character's hero moment." },
    avoid: { tr: "Okunması gereken yazı ya da logo varsa ve uzun turlarda: model öznenin görmediği yüzünü uydurmak zorunda kalır.", en: "With text or a logo that must stay readable, and on long arcs: the model has to invent the sides of the subject it has not seen." },
    phrase: [
      "The camera arcs slightly around {s}, {v}, about a quarter turn, keeping it centred.",
      "The camera orbits {v} around {s} in a smooth half circle, keeping it centred while the background sweeps behind.",
      "The camera makes a full 360-degree orbit around {s}, {v}, keeping it locked in the centre of the frame.",
    ],
  },
  tracking: {
    name: { tr: "Takip (tracking)", en: "Tracking shot" },
    what: { tr: "Kamera hareket eden özneyle aynı hızda, yanında, önünde ya da arkasında ilerler.", en: "The camera travels with a moving subject at the same speed: beside it, ahead of it or behind it." },
    feel: { tr: "İzleyiciyi özneyle aynı adıma sokar. Yolculuk ve enerji hissi verir.", en: "It puts the viewer in step with the subject and carries a sense of journey and energy." },
    use: { tr: "Yürüyen biri, hareket hâlindeki araç, spor, bir mekânda ilerleyiş.", en: "Someone walking, a vehicle in motion, sport, progress through a place." },
    avoid: { tr: "Özne duruyorsa; o zaman takip edilecek bir şey yoktur, yanal kaydırma (parallax) daha doğrudur.", en: "When the subject is still: there is nothing to track, and a lateral slide (parallax) is the right call." },
    phrase: [
      "The camera tracks alongside {s}, {v}, holding the same framing as it moves.",
      "A tracking shot follows {s} from the side, {v}, matching its speed while the background streams past.",
      "A low, close tracking shot races alongside {s}, {v}, with strong motion blur in the background.",
    ],
  },
  "drone-forward": {
    name: { tr: "Drone ileri", en: "Drone forward" },
    what: { tr: "Hava kamerası arazinin üzerinden ileri, çoğu zaman özneye doğru uçar.", en: "An aerial camera flies forward over the terrain, usually toward the subject." },
    feel: { tr: "Ölçek ve varış: coğrafyayı açar, izleyiciyi mekâna getirir.", en: "Scale and arrival: it opens up the geography and brings the viewer to the place." },
    use: { tr: "Mekân tanıtan açılış planı, bir yapıya ya da siteye yaklaşma, manzara.", en: "An establishing shot, the approach to a building or a site, landscape." },
    avoid: { tr: "İç mekânda ve küçük ürünlerde; ölçek hissi yanlış olur.", en: "Indoors and with small products, where the sense of scale is wrong." },
    phrase: [
      "A high aerial drone shot drifts forward {v} toward {s}.",
      "An aerial drone shot flies forward {v} over the landscape toward {s}, horizon level.",
      "A low aerial drone shot rushes forward {v}, skimming the ground toward {s} and rising at the last moment.",
    ],
  },
  "drone-ascending": {
    name: { tr: "Drone yükselme", en: "Drone ascending" },
    what: { tr: "Hava kamerası yükselir; çoğu zaman aşağı eğilerek özneyi kadrajda tutar ve çevrenin tamamı görünür.", en: "An aerial camera rises, often tilting down to keep the subject in frame, until the whole area is visible." },
    feel: { tr: "Ferahlama ve büyük resim. Bir filmi ya da bölümü kapatmak için doğal bir harekettir.", en: "Release and the bigger picture. It is a natural way to end a film or a chapter." },
    use: { tr: "Bir arazinin ya da projenin kapsamını gösterme, final planı.", en: "Showing the extent of a site or a development, a final shot." },
    avoid: { tr: "Yukarıdan görünecek alan (çatı, çevre) tarif edilmediyse; model orayı uydurur.", en: "When what is seen from above (the roof, the surroundings) is not described: the model will make it up." },
    phrase: [
      "An aerial drone shot rises gently above {s}, {v}, revealing a little more of the surroundings.",
      "An aerial drone shot ascends {v} above {s}, tilting down to keep it in frame as the surroundings are revealed.",
      "An aerial drone shot climbs high above {s}, {v}, until it is small within the vast landscape.",
    ],
  },
  "drone-descending": {
    name: { tr: "Drone alçalma", en: "Drone descending" },
    what: { tr: "Hava kamerası yüksekten özneye doğru alçalır.", en: "An aerial camera comes down from height toward the subject." },
    feel: { tr: "Genelden özele iniş: izleyiciyi bir noktaya getirir, varış hissi verir.", en: "From the general to the particular: it lands the viewer on one point and feels like an arrival." },
    use: { tr: "Bir mekâna, girişe ya da kişiye inen açılış planı.", en: "An opening that lands on a location, an entrance or a person." },
    avoid: { tr: "İnilecek nokta belli değilse; alçalma net bir son kadraj ister.", en: "When the landing point is not defined: a descent needs a clear end frame." },
    phrase: [
      "An aerial drone shot lowers gently toward {s}, {v}.",
      "An aerial drone shot descends {v} from high above toward {s}, levelling out as it arrives.",
      "An aerial drone shot drops from the sky toward {s}, {v}, ending close at eye level.",
    ],
  },
  crane: {
    name: { tr: "Crane (vinç)", en: "Crane shot" },
    what: { tr: "Kamera bir kolun ucunda yükselir ya da alçalır; çoğu zaman yay çizer. Drone'dan küçük, insan boyundan çatıya kadar bir ölçektir.", en: "The camera rises or lowers on an arm, often in an arc. The scale is smaller than a drone: from head height to rooftop." },
    feel: { tr: "Yükselirken ferahlık ve genel bakış, alçalırken sahneye giriş hissi verir.", en: "Rising gives lift and overview; lowering feels like entering the scene." },
    use: { tr: "Sahne açılışı ve kapanışı, bir duvarın ya da kalabalığın üzerinden açılma.", en: "Opening and closing a scene, rising over a wall or a crowd to open the view." },
    avoid: { tr: "Alçak tavanlı dar iç mekânlarda; hareket için yer yoktur.", en: "In tight interiors with low ceilings, where there is no room for the move." },
    phrase: [
      "A small crane move lifts the camera slightly above {s}, {v}.",
      "A crane shot rises {v} from ground level up and over {s}, revealing the space beyond.",
      "A sweeping crane shot rises high above {s}, {v}, arcing as it climbs to reveal the entire scene.",
    ],
  },
  fpv: {
    name: { tr: "FPV drone", en: "FPV drone" },
    what: { tr: "Küçük bir birinci şahıs drone'u mekânların içinden hızlı ve yakın uçar; yatar, dalar, dar aralıklardan geçer.", en: "A small first-person drone flies fast and close through spaces, banking, diving and threading gaps." },
    feel: { tr: "Hız, içine çekilme ve adrenalin. Tek planda bir mekân turu hissi verir.", en: "Speed, immersion and adrenaline, with the feel of a one-take tour." },
    use: { tr: "Mekân içinden uçuş, aksiyon sporları, enerjik marka filmleri.", en: "Fly-throughs of a venue, action sports, energetic brand films." },
    avoid: { tr: "Sakin ve lüks bir ton istiyorsan ya da ürünün dikkatle görülmesi gerekiyorsa.", en: "When the tone is calm and premium, or when a product needs to be looked at carefully." },
    phrase: [
      "A smooth FPV drone shot glides toward {s}, {v}, with gentle banking.",
      "An FPV drone shot flies {v} through the scene toward {s}, banking through turns in one continuous take.",
      "An aggressive FPV drone shot dives and weaves {v} through tight gaps toward {s}, with fast banking and a wide-angle view.",
    ],
  },
  handheld: {
    name: { tr: "El kamerası", en: "Handheld" },
    what: { tr: "Kamerayı operatör elinde taşır; kadrajda küçük, organik bir titreme ve kayma olur.", en: "The operator carries the camera, so the frame has a small, organic shake and drift." },
    feel: { tr: "Orada olma hissi ve belgesel gerçekliği. Sarsıntı arttıkça gerginlik ve tedirginlik verir.", en: "Presence and documentary realism. As the shake grows it reads as tension and unease." },
    use: { tr: "Kamera arkası, insan anları, gerilimli sahneler.", en: "Behind the scenes, human moments, tense scenes." },
    avoid: { tr: "Mimari ve ürün çekiminde; çizgilerin sabit kalması gerekir.", en: "In architecture and product work, where lines have to stay still." },
    phrase: [
      "A steady handheld shot of {s} with only a slight natural sway.",
      "A handheld shot follows {s}, {v}, with natural shake and small reframing movements.",
      "A raw, shaky handheld shot stays close on {s}, moving {v} with urgent, unstable framing.",
    ],
  },
  "whip-pan": {
    name: { tr: "Whip pan", en: "Whip pan" },
    what: { tr: "Kadrajı bulanıklaştıran çok hızlı bir çevirme. Geçiş olarak ya da yeni bir özneye aniden dönmek için kullanılır.", en: "A very fast pan that blurs the frame, used as a transition or to snap to a new subject." },
    feel: { tr: "Enerji, sürpriz ve ritim. Komik ya da vurucu bir etki yaratır.", en: "Energy, surprise and rhythm, with a comic or punchy effect." },
    use: { tr: "İki özne ya da mekân arası geçiş, hızlı sosyal medya kurguları.", en: "Transitions between two subjects or places, fast social edits." },
    avoid: { tr: "Yavaş ve zarif işlerde; kısa bir filmde bir iki defadan fazla kullanma.", en: "In slow, elegant pieces, and more than once or twice in a short film." },
    phrase: [
      "The camera makes a quick pan to land on {s}, with light motion blur.",
      "The camera whip-pans to {s}, the frame streaking into motion blur before settling sharply on it.",
      "A violent whip pan smears the whole frame into horizontal motion blur and snaps to a stop on {s}.",
    ],
  },
  "optical-zoom": {
    name: { tr: "Optik zoom", en: "Optical zoom" },
    what: { tr: "Kamera yerinden kıpırdamaz, merceğin odak uzaklığı değişir. Görüntü büyür ama perspektif değişmez: arka plan özneye göre kaymaz.", en: "The camera stays where it is and the lens changes focal length. The image magnifies but perspective does not change: the background does not shift against the subject." },
    feel: { tr: "Uzaktan gözlem ve bilinçli işaret etme. Yavaşı gözetleme hissi, hızlısı (crash zoom) sert ve retro bir vurgu verir.", en: "Observation from a distance and deliberate pointing. Slow, it feels like surveillance; fast (a crash zoom), it is a hard, retro accent." },
    use: { tr: "Uzaktaki bir detayı gösterme, belgesel hissi, retro üslup.", en: "Picking out a distant detail, a documentary feel, a retro style." },
    avoid: { tr: "Derinlik hissi istiyorsan; onu kameranın gerçekten ilerlediği dolly verir.", en: "When you want a sense of depth: that comes from a dolly, where the camera really travels." },
    phrase: [
      "From a fixed position, the lens zooms in slightly on {s}, {v}, with no change in perspective.",
      "From a fixed camera position, a smooth optical zoom moves in {v} on {s}, the background flattening behind it.",
      "From a fixed position, a crash zoom snaps in on {s}, ending in a tight close-up.",
    ],
  },
  static: {
    name: { tr: "Sabit kamera", en: "Static shot" },
    what: { tr: "Kamera sehpada kilitlidir; yalnızca kadrajın içindekiler hareket eder.", en: "The camera is locked off on a tripod; only what is inside the frame moves." },
    feel: { tr: "Sakin, dengeli ve gözlemci. Yükü kompozisyon ve oyunculuk taşır.", en: "Calm, composed and observant. Composition and performance carry the shot." },
    use: { tr: "Mimari, ürün natürmortu, diyalog; kadraj içindeki hareketin yettiği her yer.", en: "Architecture, product still life, dialogue; anywhere the motion inside the frame is enough." },
    avoid: { tr: "Kadrajda hiçbir şey kıpırdamıyorsa; fotoğraf gibi görünür.", en: "When nothing in the frame moves at all, because it then looks like a photograph." },
    phrase: [
      "A locked-off static shot of {s}, the camera completely still, with subtle natural motion in the scene.",
      "A static tripod shot of {s}, the camera fixed while {s} moves within the frame.",
      "A locked-off symmetrical static shot of {s}, perfectly still camera, all the motion coming from within the frame.",
    ],
  },
  parallax: {
    name: { tr: "Parallax (yanal kaydırma)", en: "Parallax slide" },
    what: { tr: "Kamera ön, orta ve arka katmanların önünden yana kayar; yakındaki katman hızlı, uzaktaki yavaş hareket eder.", en: "The camera slides sideways past layered foreground, middle ground and background, so near layers move fast and far ones slowly." },
    feel: { tr: "Küçük bir hareketle derinlik, zarafet ve üç boyut hissi verir.", en: "Depth, elegance and a three-dimensional feel from a small move." },
    use: { tr: "İç mekân, ön planında öge olan ürün seti, katmanlı manzara.", en: "Interiors, a product set with something in the foreground, layered landscapes." },
    avoid: { tr: "Ön planı olmayan düz sahnelerde; kayacak katman yoksa etki de yoktur.", en: "In flat scenes with no foreground: without layers to shift there is no effect." },
    phrase: [
      "The camera slides slightly sideways past {s}, {v}, with gentle parallax between foreground and background.",
      "The camera slides sideways {v} past {s}, foreground elements crossing the frame faster than the background for clear parallax.",
      "The camera makes a long lateral slide past {s}, {v}, with out-of-focus foreground objects sweeping across the frame and strong parallax depth.",
    ],
  },
  "rack-focus": {
    name: { tr: "Rack focus", en: "Rack focus" },
    what: { tr: "Aynı plan içinde netlik bir mesafeden diğerine kayar; kamera yerinde kalabilir.", en: "Within one shot the focus shifts from one distance to another; the camera can stay where it is." },
    feel: { tr: "Dikkati yönlendirir, iki şeyi birbirine bağlar ya da birini açığa çıkarır.", en: "It redirects attention, connects two things or reveals one of them." },
    use: { tr: "Öndeki nesneden arkadaki kişiye, ürün detayından logoya geçiş.", en: "From an object in front to a person behind, from a product detail to the logo." },
    avoid: { tr: "Geniş açıda ve her şeyin net olduğu sahnelerde; sığ alan derinliği gerekir.", en: "On wide lenses and in scenes where everything is sharp: it needs a shallow depth of field." },
    phrase: [
      "Shallow depth of field. The focus shifts gently from the foreground to {s}.",
      "Shallow depth of field. Rack focus: the sharp foreground blurs {v} while {s} in the background comes into crisp focus.",
      "Extremely shallow depth of field. A pronounced rack focus: the foreground melts into soft bokeh as {s} snaps into sharp focus.",
    ],
  },
  vertigo: {
    name: { tr: "Vertigo (dolly zoom)", en: "Vertigo (dolly zoom)" },
    what: { tr: "Kamera özneye yaklaşırken mercek geri zoom yapar (ya da tersi). Özne aynı boyutta kalır, arka plan uzar ya da sıkışır.", en: "The camera dollies in while the lens zooms out, or the reverse. The subject stays the same size while the background stretches or compresses." },
    feel: { tr: "Tedirginlik ve sarsılma: dünyanın bir anda yer değiştirdiği his.", en: "Unease and shock: the feeling that the world has just shifted." },
    use: { tr: "Tek bir dramatik farkına varma ya da şok anı.", en: "A single dramatic moment of realisation or shock." },
    avoid: { tr: "Bir filmde birden fazla; ürün ve kurumsal işlerde. İki yarısını da yaz, yoksa model düz zoom yapabilir.", en: "More than once in a film, and in product or corporate work. Describe both halves, or the model may give a plain zoom." },
    phrase: [
      "A subtle dolly zoom on {s}: the camera moves in slightly while the lens zooms out, {s} staying the same size as the background shifts.",
      "A dolly zoom (vertigo effect) on {s}: the camera dollies in {v} while the lens zooms out, {s} staying the same size as the background stretches away.",
      "An intense dolly zoom (vertigo effect) on {s}: the camera pushes in fast while the lens zooms out wide, the background warping and stretching dramatically while {s} stays exactly the same size.",
    ],
  },
};

export const SPEEDS = ["slow", "medium", "fast"] as const;
export type Speed = (typeof SPEEDS)[number];
export const SPEED_PHRASE: Record<Speed, string> = { slow: "slowly", medium: "at a steady pace", fast: "quickly" };

export const LENS_PHRASE: Record<string, string> = {
  "14mm": "Shot on a 14mm ultra-wide lens.",
  "24mm": "Shot on a 24mm wide-angle lens.",
  "35mm": "Shot on a 35mm lens.",
  "50mm": "Shot on a 50mm lens.",
  "85mm": "Shot on an 85mm lens with a shallow depth of field.",
  "135mm": "Shot on a 135mm telephoto lens with a compressed background.",
  anamorphic: "Shot on an anamorphic lens with oval bokeh and horizontal flares.",
  macro: "Shot on a macro lens with a very shallow depth of field.",
};

export const FRAMINGS = ["extreme-wide", "wide", "medium", "medium-close", "close", "detail"] as const;
export type Framing = (typeof FRAMINGS)[number];
export const FRAMING_PHRASE: Record<Framing, string> = {
  "extreme-wide": "an extreme wide shot",
  wide: "a wide shot",
  medium: "a medium shot",
  "medium-close": "a medium close-up",
  close: "a close-up",
  detail: "an extreme close-up on a detail",
};

// ── Suggest a move ────────────────────────────────────────────────────────

export const GOALS = ["reveal-scale", "tension", "product-detail", "follow", "establish", "end-logo", "energy"] as const;
export type Goal = (typeof GOALS)[number];
export const SCENES = ["architecture", "product", "person", "vehicle", "landscape"] as const;
export type Scene = (typeof SCENES)[number];

// Moves that serve each goal, best first, each with the reason.
export const GOAL_MOVES: Record<Goal, { move: CameraMove; why: L<string> }[]> = {
  "reveal-scale": [
    { move: "pull-back", why: { tr: "Bir detayda başlar ve boyut anlaşılana kadar açılır; ölçek bir sürpriz olarak gelir.", en: "It starts on a detail and keeps widening until the size is clear, so scale arrives as a surprise." } },
    { move: "drone-ascending", why: { tr: "Yükseklik, alanın tamamını tek planda gösterir.", en: "Height shows the whole extent in a single shot." } },
    { move: "crane", why: { tr: "Ön plandaki engelin üzerinden yükselip görüşü açar; drone'un sığmadığı ölçekte çalışır.", en: "It rises over what is in front to open the view, at a scale where a drone does not fit." } },
    { move: "dolly-out", why: { tr: "Geri çekildikçe çevre kadraja girer ve özne içinde küçülür.", en: "As it travels back the surroundings enter the frame and the subject shrinks inside them." } },
    { move: "drone-forward", why: { tr: "Arazinin üzerinden ilerlemek mesafeyi ve büyüklüğü hissettirir.", en: "Flying over the ground makes distance and size felt." } },
    { move: "orbit", why: { tr: "Çevresinde dönmek hacmi ve çevreyle ilişkisini gösterir.", en: "Circling it shows its volume and how it sits in its surroundings." } },
  ],
  tension: [
    { move: "push-in", why: { tr: "Yavaş bir yaklaşma, kamerayı belli etmeden dikkati sıkıştırır.", en: "A slow creep tightens attention without showing the camera." } },
    { move: "vertigo", why: { tr: "Özne sabit kalırken arka plan uzar; bir şeylerin ters gittiği hissini verir.", en: "The background stretches while the subject holds, which feels like something has gone wrong." } },
    { move: "handheld", why: { tr: "Hafif dengesizlik kadrajı güvensiz kılar.", en: "A slight instability makes the frame feel unsafe." } },
    { move: "optical-zoom", why: { tr: "Yavaş zoom, uzaktan izlenme hissi yaratır.", en: "A slow zoom feels like being watched from a distance." } },
    { move: "static", why: { tr: "Kıpırdamayan bir kadraj, bir şeyin olmasını bekletir.", en: "A frame that refuses to move makes the viewer wait for something to happen." } },
    { move: "dolly-in", why: { tr: "Kararlı bir yaklaşma, kaçınılmaz bir karşılaşma hissi verir.", en: "A steady approach feels like an encounter that cannot be avoided." } },
  ],
  "product-detail": [
    { move: "rack-focus", why: { tr: "Kesme yapmadan gözü bir özellikten diğerine taşır.", en: "It moves the eye from one feature to the next without a cut." } },
    { move: "push-in", why: { tr: "Detaya kalan son mesafeyi kapatır ve bakışı orada tutar.", en: "It closes the last distance to the detail and holds the eye there." } },
    { move: "orbit", why: { tr: "Formu, malzemeyi ve yüzeyi her açıdan gösterir.", en: "It shows form, material and finish from every side." } },
    { move: "parallax", why: { tr: "Duran bir sete derinlik katar; ışık yüzeyde gezinir.", en: "It gives a still set depth and lets the light travel across the surface." } },
    { move: "static", why: { tr: "Sabit kadraj dokuyu ve yazıyı okunur bırakır.", en: "A locked frame keeps texture and lettering readable." } },
    { move: "dolly-in", why: { tr: "Genel görünümden detaya tek planda iner.", en: "It goes from the whole object to the detail in one shot." } },
  ],
  follow: [
    { move: "tracking", why: { tr: "Özneyle aynı hızda gider; kadraj sabit kalır, dünya akar.", en: "It moves at the subject's speed: the framing holds and the world streams past." } },
    { move: "handheld", why: { tr: "Öznenin peşinden gitme hissini en doğrudan veren harekettir.", en: "It is the most direct way to feel that you are going after the subject." } },
    { move: "fpv", why: { tr: "Hızlı özneyi dar alanlarda bile kesintisiz izler.", en: "It keeps up with a fast subject, even through tight spaces, without a cut." } },
    { move: "drone-forward", why: { tr: "Özneyi yukarıdan izler ve gittiği yolu gösterir.", en: "It follows from above and shows the route ahead." } },
    { move: "orbit", why: { tr: "Özne ilerlerken çevresinde dönmek hem hareketi hem formu gösterir.", en: "Circling while the subject moves shows both the motion and the form." } },
    { move: "parallax", why: { tr: "Yavaş bir özneye yandan eşlik eder, ön plan derinlik katar.", en: "It keeps pace beside a slow subject while the foreground adds depth." } },
  ],
  establish: [
    { move: "drone-forward", why: { tr: "Mekâna havadan yaklaşmak, nerede olduğumuzu ilk saniyede söyler.", en: "Approaching from the air says where we are in the first second." } },
    { move: "drone-descending", why: { tr: "Genel görünümden başlar ve hikâyenin geçeceği noktaya iner.", en: "It starts on the overview and lands on the spot where the story happens." } },
    { move: "crane", why: { tr: "Yerden yükselerek mekânı açar; şehir içinde ve bahçede drone'dan daha doğaldır.", en: "It opens the place by rising from the ground, and feels more natural than a drone in a street or a garden." } },
    { move: "static", why: { tr: "Sabit bir geniş plan, mekânın okunmasına zaman tanır.", en: "A held wide shot gives the place time to be read." } },
    { move: "parallax", why: { tr: "Ön plandaki ögenin arkasından mekân belirir; derinlik hemen kurulur.", en: "The place appears from behind something in the foreground, so depth is set at once." } },
    { move: "pull-back", why: { tr: "Bir detaydan başlayıp mekâna açılmak, açılışa merak katar.", en: "Starting on a detail and widening to the place adds curiosity to the opening." } },
  ],
  "end-logo": [
    { move: "push-in", why: { tr: "Logoya yavaşça yaklaşıp durur; bakış son karede toplanır.", en: "It eases toward the logo and settles, gathering the eye on the last frame." } },
    { move: "static", why: { tr: "Sabit kadraj logonun ve yazının okunmasını garanti eder.", en: "A locked frame makes sure the logo and the line can be read." } },
    { move: "rack-focus", why: { tr: "Netlik üründen logoya geçer; kesmeye gerek kalmaz.", en: "Focus passes from the product to the logo, so no cut is needed." } },
    { move: "pull-back", why: { tr: "Bir detaydan geri çekilip logoyu bütün hâlinde gösterir.", en: "It pulls back from a detail to show the logo whole." } },
    { move: "dolly-out", why: { tr: "Geri çekilirken logonun çevresinde boşluk açar; kapanış hissi verir.", en: "Travelling back opens space around the logo and feels like a close." } },
    { move: "optical-zoom", why: { tr: "Perspektifi bozmadan logoyu büyütür; yazı düz kalır.", en: "It enlarges the logo without changing perspective, so the lettering stays flat." } },
  ],
  energy: [
    { move: "whip-pan", why: { tr: "Bulanık bir çevirme, planlar arasında ritim ve hız kurar.", en: "A blurred pan sets rhythm and speed between shots." } },
    { move: "fpv", why: { tr: "Yakın ve hızlı uçuş, hızın kendisini hissettirir.", en: "Flying close and fast makes speed itself felt." } },
    { move: "tracking", why: { tr: "Özneyle yarışan kamera, arka planı harekete çevirir.", en: "A camera racing the subject turns the background into motion." } },
    { move: "handheld", why: { tr: "Sarsıntı anın içinde olma hissi ve aciliyet verir.", en: "The shake gives urgency and the sense of being inside the moment." } },
    { move: "orbit", why: { tr: "Hızlı bir tur, duran özneye bile hareket katar.", en: "A fast circle adds motion even to a subject that is standing still." } },
    { move: "optical-zoom", why: { tr: "Ani bir crash zoom, vuruş gibi bir vurgu yapar.", en: "A sudden crash zoom lands like a beat." } },
  ],
};

// What a kind of scene favours and what rarely suits it.
export const SCENE_FIT: Record<Scene, { prefer: CameraMove[]; avoid: CameraMove[] }> = {
  architecture: { prefer: ["drone-forward", "drone-ascending", "drone-descending", "crane", "parallax", "static", "dolly-in", "orbit"], avoid: ["handheld", "whip-pan", "vertigo", "fpv"] },
  product: { prefer: ["orbit", "push-in", "rack-focus", "parallax", "static"], avoid: ["drone-forward", "drone-ascending", "drone-descending", "fpv", "crane"] },
  person: { prefer: ["push-in", "handheld", "tracking", "rack-focus", "dolly-in"], avoid: ["drone-descending", "fpv"] },
  vehicle: { prefer: ["tracking", "orbit", "drone-forward", "fpv", "whip-pan"], avoid: ["rack-focus", "vertigo"] },
  landscape: { prefer: ["drone-forward", "drone-ascending", "drone-descending", "crane", "parallax", "pull-back"], avoid: ["rack-focus", "whip-pan", "handheld", "vertigo"] },
};

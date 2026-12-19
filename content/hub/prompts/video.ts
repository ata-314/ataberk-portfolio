import type { PromptEntry } from "@/content/hub/types";
import type { VideoPromptState } from "@/components/tools/video-prompt/state";

// AI video prompts of the library: ai-video, cinematic, architecture,
// real-estate, drone and camera-moves. Model names carry no version numbers
// on purpose: capabilities change, so feature-dependent prompts tell the
// reader to check the chosen model's current documentation.

const DAY = "2026-12-18";

const base = { kind: "video", published: DAY, updated: DAY, status: "published" } as const;

// Presets for the video prompt generator: only VideoPromptState fields and ids.
const gen = (g: Partial<VideoPromptState>) => ({ output: "detailed", ...g }) as NonNullable<PromptEntry["generator"]>;

const set = (trLabel: string, enLabel: string, trValue: string, enValue: string) => ({
  label: { tr: trLabel, en: enLabel },
  value: { tr: trValue, en: enValue },
});

const v = (name: string, tr: string, en: string) => ({ name, hint: { tr, en } });

export const videoPrompts: PromptEntry[] = [
  // ── Architecture ────────────────────────────────────────────────────────
  {
    ...base,
    key: "v-arch-render-cinematic",
    category: "architecture",
    featured: 1,
    slug: { tr: "mimari-render-sinematik-video", en: "architectural-render-cinematic-video" },
    title: { tr: "Mimari renderdan sinematik video", en: "Architectural render to cinematic video" },
    seoTitle: { tr: "Mimari render video promptu: binayı bozmadan", en: "Architectural render to video prompt, building intact" },
    description: {
      tr: "Dış cephe renderını image-to-video ile sinematik bir plana çeviren prompt. Bina aynı kalır; kamera, ışık ve sahnedeki hayat hareket eder.",
      en: "An image-to-video prompt that turns an exterior render into a cinematic shot. The building stays exact; camera, light and life in the scene move.",
    },
    topics: ["architecture", "ai-video", "real-estate", "prompting", "camera"],
    models: ["Kling", "Veo", "Seedance", "Runway"],
    purpose: {
      tr: "Elindeki dış cephe renderını, binanın tek bir çizgisi değişmeden birkaç saniyelik sinematik bir plana çevirmek için. Proje filmlerinin açılış ve cephe planlarında kullanılır.",
      en: "For turning an exterior render into a few seconds of cinematic footage without a single line of the building changing. Suited to opening and facade shots in project films.",
    },
    prompt: `Image-to-video. Use the input image as the first frame and as the exact reference for the building: [BUILDING DESCRIPTION].

Keep the architecture identical for the whole shot: same massing, floor count, facade materials, window grid, balconies and proportions. Do not add, remove or reshape any part of the building or its site.

Camera: a slow, steady push-in at eye level, travelling about two metres toward the entrance on a 35mm lens. Gentle parallax between the foreground planting and the facade. No rotation, no zoom, no shake.

Life in the scene: leaves move in a light breeze, soft clouds drift, reflections shift slightly across the glass, and [FOREGROUND ACTION] at a natural walking pace.

Light: [TIME OF DAY] light exactly as in the image, with the same direction and colour and natural, stable shadows.

Look: photoreal architectural film, vertical lines stay vertical, real material texture on stone, glass and metal.

Avoid: warped geometry, melting or multiplying windows, new buildings, changing signage, on-screen text, flicker, fast motion.`,
    explanation: {
      tr: [
        "Prompt önce modele rolünü söyler: girdi görseli hem ilk kare hem de binanın birebir referansıdır. Ardından korunacak şeyler tek tek sayılır (kütle, kat sayısı, cephe malzemesi, pencere düzeni, balkonlar). Model \"binayı koru\" gibi genel bir cümleyi kolayca atlar; sayılmış bir listeyi atlaması daha zordur.",
        "Kamera bölümü bilerek küçük tutuldu: göz hizasında, yaklaşık iki metrelik yavaş bir push-in ve 35mm lens. Mimaride hareket ne kadar büyürse bina o kadar bozulur, çünkü model görselde olmayan yüzeyleri uydurmak zorunda kalır. Paralaks cümlesi, hareketin derinlik hissi vermesini ön plandaki bitkilerle cephe arasındaki farktan ister.",
        "\"Life in the scene\" satırı kareyi canlı tutan şeyleri binanın dışına taşır: yapraklar, bulutlar, cam yansımaları ve ön plandaki bir figür. Böylece modelin hareket ihtiyacı bu ögelerle doyar, cepheye dokunmaz.",
        "Son iki blok ışığı görseldeki hâline kilitler ve en sık görülen hataları adıyla yasaklar: eriyen pencereler, yeni binalar, değişen tabela, titreme.",
      ],
      en: [
        "The prompt first gives the model its role: the input image is both the first frame and the exact reference for the building. Then it lists what must be preserved one by one (massing, floor count, facade materials, window grid, balconies). A general line like \"keep the building\" is easy for a model to ignore; an itemised list is harder to skip.",
        "The camera block is deliberately small: an eye-level push-in of about two metres on a 35mm lens. In architecture, the bigger the move, the more the building breaks, because the model has to invent surfaces that are not in the image. The parallax line asks for depth from the difference between the foreground planting and the facade.",
        "The \"Life in the scene\" line moves everything that animates the frame outside the building: leaves, clouds, glass reflections and one foreground figure. The model's appetite for motion is fed by those elements and leaves the facade alone.",
        "The last two blocks lock the light to what the image already shows and ban the most common failures by name: melting windows, new buildings, changing signage, flicker.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Image-to-video, render başlangıç karesi olarak", "Image-to-video, with the render as the start frame"),
      set("En-boy oranı", "Aspect ratio", "Renderın kendi oranı; sonradan kırpmak yeniden üretmekten güvenlidir", "The render's own ratio; cropping afterwards is safer than regenerating"),
      set("Süre", "Duration", "5 saniye ile başla; uzadıkça geometri kayması artar", "Start with 5 seconds; geometry drift grows with length"),
      set("Hareket şiddeti", "Motion strength", "Varsa düşük ya da orta altı", "Low to lower-middle, where the control exists"),
    ],
    variables: [
      v("BUILDING DESCRIPTION", "Binayı bir cümleyle tarif et: kat sayısı, cephe malzemesi, belirgin ögeler. Görselde ne varsa o, fazlası değil.", "One sentence on the building: floors, facade materials, distinctive elements. Only what the image shows."),
      v("FOREGROUND ACTION", "Ön plandaki küçük hareket: \"a couple walks along the pavement\", \"a car passes slowly\".", "A small foreground action: \"a couple walks along the pavement\", \"a car passes slowly\"."),
      v("TIME OF DAY", "Renderdaki ışık: \"late afternoon\", \"golden hour\", \"overcast noon\". Görselle çelişmemeli.", "The light in the render: \"late afternoon\", \"golden hour\", \"overcast noon\". It must not contradict the image."),
    ],
    tips: {
      tr: [
        "En sık hata: klibin sonuna doğru pencerelerin kayması ya da çoğalması. Çözüm sırasıyla şu: süreyi kısalt, hareket şiddetini düşür, push-in mesafesini \"one metre\" yap.",
        "Renderda insan yoksa [FOREGROUND ACTION] satırını sil. Model olmayan bir figürü sahneye sokarken çoğu zaman girişi ya da peyzajı da değiştirir.",
        "Geniş açılı (14-18mm hissi veren) renderlarda kenarlardaki esneme hareketle birlikte büyür. Mümkünse 24-35mm bakışlı bir render kullan.",
        "Renderdaki logo ve yazılar videoda neredeyse her zaman bozulur. Yazısız bir kare üret, logoyu kurguda ekle.",
        "Aynı görselden 3-4 üretim al ve en temiz olanı seç. Tek üretimden kusursuz sonuç beklemek yerine seçmek daha hızlıdır.",
      ],
      en: [
        "The usual failure is windows sliding or multiplying toward the end of the clip. Fix it in this order: shorten the duration, lower the motion strength, change the push-in distance to \"one metre\".",
        "If the render has no people, delete the [FOREGROUND ACTION] line. When a model introduces a figure that is not there, it often alters the entrance or the landscaping as well.",
        "On very wide renders (a 14-18mm feel) the stretching at the edges grows with motion. Use a render with a 24-35mm view where you can.",
        "Logos and lettering in a render almost always break in video. Generate from a clean frame and add the logo in the edit.",
        "Take three or four generations from the same image and pick the cleanest. Selecting is faster than waiting for one perfect run.",
      ],
    },
    generator: gen({
      subject: "the building in the input image, architecture kept identical",
      environment: "its real site with foreground planting and street",
      action: "leaves move in a light breeze, clouds drift, reflections shift across the glass, a couple walks along the pavement",
      timeOfDay: "afternoon",
      style: "architectural-viz",
      mood: "calm",
      camera: ["push-in", "parallax"],
      lens: "35mm",
      lighting: ["daylight", "soft-shadows"],
      format: "16:9",
      duration: 5,
      motion: 2,
      cameraSpeed: "slow",
      realism: 5,
      architecturalConsistency: true,
      reference: "Input image is the first frame and the exact reference for the building; preserve massing, floors, materials and window grid",
      negative: "warped geometry, melting windows, new buildings, changing signage, text, flicker, fast motion",
    }),
  },
  {
    ...base,
    key: "v-interior-render-push-in",
    category: "architecture",
    slug: { tr: "ic-mekan-render-yavas-push-in", en: "interior-render-slow-push-in" },
    title: { tr: "İç mekân renderında yavaş push-in", en: "Slow push-in through an interior render" },
    seoTitle: { tr: "İç mekân render video promptu: yavaş push-in", en: "Interior render video prompt: slow push-in" },
    description: {
      tr: "İç mekân renderını slider üzerindeymiş gibi ilerleyen sakin bir plana çeviren prompt. Mobilya ve yerleşim aynen kalır, yalnızca perde ve ışık yaşar.",
      en: "A prompt that turns an interior render into a calm slider-style move. Furniture and layout stay as rendered; only the curtains and the light are alive.",
    },
    topics: ["architecture", "ai-video", "real-estate", "camera"],
    models: ["Kling", "Veo", "Seedance", "Runway"],
    purpose: {
      tr: "Salon, mutfak ya da yatak odası renderını, kapıdan içeri doğru süzülen kısa bir iç mekân planına çevirmek için. Örnek daire çekimi yapılmadan önce iç mekân hissini vermeye yarar.",
      en: "For turning a living room, kitchen or bedroom render into a short shot that glides in from the doorway. Useful for giving a sense of the interior before a show flat exists to film.",
    },
    prompt: `Start from the input image, an interior render of [ROOM TYPE]. The camera glides forward at chest height, slowly and smoothly as if on a slider, from the doorway toward [FOCAL POINT], covering roughly one and a half metres over the whole clip. 24mm lens, level horizon, vertical lines stay vertical. As the camera advances, the nearest furniture slides past the edges of the frame and the view through the window holds steady. The only things that move besides the camera are sheer curtains breathing in a light draft, [SUBTLE MOTION], and fine dust catching the sunlight. Daylight stays soft and directional from the windows, at the same colour temperature as the image. Preserve every piece of furniture, the layout, the materials and the artwork exactly as rendered: nothing appears, disappears or changes shape. No people, no camera rotation, no zoom, no fisheye stretch at the edges, no flicker in mirrors or glossy surfaces.`,
    explanation: {
      tr: [
        "Bu prompt tek paragraf hâlinde yazıldı, çünkü tek bir kesintisiz hareketi anlatıyor: kamera kapıdan odak noktasına doğru, göğüs hizasında ve yaklaşık bir buçuk metre ilerliyor. Mesafeyi sayıyla vermek önemli. \"Walkthrough\" gibi bir kelime modeli odanın içinde dolaşmaya iter; görselde olmayan köşeleri uydurmaya başlar.",
        "\"As if on a slider\" ifadesi hareketin karakterini tarif eder: düz, titreşimsiz, dönüşsüz. 24mm iç mekânı geniş gösterir ama kenarları esnetmez; \"vertical lines stay vertical\" cümlesi duvar ve dolap kenarlarının eğilmesini engeller.",
        "Hareket eden şeyler kasıtlı olarak üçle sınırlandı: tül perde, senin seçeceğin küçük bir hareket ve ışıkta görünen toz. Oda canlı görünür ama mobilyanın yeri değişmez. Son cümleler korunacakları ve yasakları sayar; aynalar ve parlak yüzeyler ayrıca anıldı, çünkü titreme en çok orada çıkar.",
      ],
      en: [
        "The prompt is written as one paragraph because it describes one continuous move: the camera travels from the doorway toward the focal point at chest height, about a metre and a half in total. Giving the distance as a number matters. A word like \"walkthrough\" pushes the model to wander the room and invent corners the image never showed.",
        "\"As if on a slider\" describes the character of the move: straight, free of vibration, without rotation. A 24mm lens shows an interior generously without stretching its edges, and \"vertical lines stay vertical\" stops walls and cabinet edges from leaning.",
        "What moves is limited to three things on purpose: the sheer curtains, one small motion of your choice, and dust in the light. The room feels alive while the furniture stays put. The closing sentences list what to preserve and what to avoid; mirrors and glossy surfaces are named because that is where flicker shows first.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Image-to-video, render başlangıç karesi", "Image-to-video, render as the start frame"),
      set("En-boy oranı", "Aspect ratio", "Renderın oranı; sosyal medya için 9:16 kırpımı kurguda yap", "The render's ratio; make the 9:16 crop for social in the edit"),
      set("Süre", "Duration", "5 ile 6 saniye", "5 to 6 seconds"),
      set("Hareket şiddeti", "Motion strength", "Düşük", "Low"),
    ],
    variables: [
      v("ROOM TYPE", "Odanın türü ve karakteri: \"a bright open-plan living room with a kitchen island\".", "The room and its character: \"a bright open-plan living room with a kitchen island\"."),
      v("FOCAL POINT", "Kameranın yöneldiği yer: \"the sofa by the window\", \"the dining table\". Görselin ortasına yakın bir şey seç.", "Where the camera heads: \"the sofa by the window\", \"the dining table\". Choose something near the centre of the image."),
      v("SUBTLE MOTION", "Tek bir küçük hareket: \"steam rising from a cup on the table\", \"a plant leaf swaying\".", "One small motion: \"steam rising from a cup on the table\", \"a plant leaf swaying\"."),
    ],
    tips: {
      tr: [
        "En sık hata: kameranın ilerlerken yana dönmesi ve görselde olmayan bir duvarı uydurması. \"The camera never turns, it only moves straight forward\" cümlesini ekle ve mesafeyi bir metreye indir.",
        "Odak noktası görselin kenarındaysa model kadrajı oraya çevirmeye çalışır. Renderı odak ortaya gelecek şekilde kırpıp öyle yükle.",
        "Televizyon ekranı, ayna ve camlı vitrinler en riskli yüzeylerdir. Renderda televizyon kapalı olsun; açık ekran videoda neredeyse her zaman kaynar.",
        "Pencereden görünen manzara önemliyse onu da tarif et (\"the sea view outside stays unchanged\"). Tarif edilmeyen dış görünüm kayabilir.",
      ],
      en: [
        "The usual failure is the camera turning sideways as it advances and inventing a wall the image never had. Add \"The camera never turns, it only moves straight forward\" and cut the distance to one metre.",
        "If the focal point sits at the edge of the image, the model tries to swing the frame toward it. Crop the render so the focal point is central before uploading.",
        "TV screens, mirrors and glass cabinets are the riskiest surfaces. Keep the TV off in the render; a lit screen almost always boils in video.",
        "If the view through the window matters, describe it too (\"the sea view outside stays unchanged\"). An undescribed exterior may drift.",
      ],
    },
    generator: gen({
      subject: "the interior in the input image, a bright open-plan living room",
      environment: "furnished interior exactly as rendered, windows with daylight",
      action: "sheer curtains breathe in a light draft, fine dust catches the sunlight",
      timeOfDay: "morning",
      style: "architectural-viz",
      mood: "calm",
      camera: ["push-in"],
      lens: "24mm",
      lighting: ["daylight", "soft-shadows"],
      format: "16:9",
      duration: 5,
      motion: 1,
      cameraSpeed: "slow",
      realism: 5,
      architecturalConsistency: true,
      objectConsistency: true,
      reference: "Input image is the first frame; preserve all furniture, layout, materials and artwork exactly",
      negative: "people, camera rotation, zoom, fisheye stretch, flicker in mirrors or glossy surfaces, objects appearing or disappearing",
    }),
  },
  {
    ...base,
    key: "v-facade-day-to-dusk",
    category: "architecture",
    slug: { tr: "cephe-gunduzden-aksama-isik-gecisi", en: "facade-day-to-dusk-light-transition" },
    title: { tr: "Cephede gündüzden akşama ışık geçişi", en: "Day-to-dusk light transition on a facade" },
    seoTitle: { tr: "Gündüzden akşama cephe geçişi video promptu", en: "Day-to-dusk facade time-lapse video prompt" },
    description: {
      tr: "Sabit kamerada, bina hiç değişmeden gündüzden mavi saate geçen time-lapse hissinde bir plan için prompt. Işıklar pencere pencere yanar.",
      en: "A prompt for a locked-off, time-lapse style shot that moves from daylight to blue hour while the building stays fixed. Lights come on window by window.",
    },
    topics: ["architecture", "ai-video", "real-estate", "cinematic", "color"],
    models: ["Kling", "Veo", "Seedance", "Runway"],
    purpose: {
      tr: "Tek bir gündüz renderından, binanın gün içindeki hâlini anlatan bir geçiş planı çıkarmak için. Projenin akşam atmosferini ayrı bir render almadan göstermeye yarar.",
      en: "For getting a transition shot out of a single daytime render that shows the building across the day. It conveys the evening atmosphere of a project without a second render.",
    },
    prompt: `Image-to-video, locked-off camera. The input image shows [BUILDING DESCRIPTION] in daylight.

The camera does not move at all: a tripod shot with no push, no pan, no tilt and no zoom. Only the light and the sky change, as one smooth time-lapse from late afternoon to dusk.

First third: afternoon sun. Shadows lengthen and slide across the facade, clouds travel quickly across the sky.
Middle third: the sun drops out of frame. The sky turns warm orange, then pink, and the facade takes on a soft warm tone.
Final third: blue hour. Interior lights come on window by window in a [INTERIOR LIGHT COLOUR] glow, entrance and landscape lighting switch on, the sky settles into deep blue.

The building is completely stable throughout: identical geometry, materials, window positions and proportions in every frame. Trees and planting keep their shape and only sway slightly.

Avoid: camera movement, changes to the architecture, windows shifting position, people or cars popping in and out, strobing light, sudden jumps in exposure, text.`,
    explanation: {
      tr: [
        "Bu promptta hareket eden tek şey zamandır. İlk iki cümle kamerayı tripoda kilitler ve bunu dört ayrı yasakla pekiştirir (push, pan, tilt, zoom). Kamera sabit olduğunda modelin binayı yeniden çizmesi için bir neden kalmaz; bütün değişim ışığa ve gökyüzüne gider.",
        "Geçiş saniyeyle değil üç eşit bölümle yazıldı: öğleden sonra, gün batımı, mavi saat. Böylece prompt 5 saniyelik klipte de 10 saniyelik klipte de aynı şekilde çalışır. Her bölüm gözle görülen somut bir olayı tarif eder: uzayan gölgeler, turuncudan pembeye dönen gökyüzü, tek tek yanan pencereler.",
        "\"Window by window\" ifadesi önemlidir. Bütün ışıkların aynı anda yanması yapay görünür; sırayla yanması binada yaşam olduğunu anlatır. Son blok binanın her karede aynı kalmasını ister ve time-lapse'e özgü hataları sayar: ışık çakması, pozlama sıçraması, belirip kaybolan araçlar.",
      ],
      en: [
        "Time is the only thing that moves in this prompt. The first two sentences lock the camera to a tripod and back that up with four separate bans (push, pan, tilt, zoom). With a fixed camera the model has no reason to redraw the building, so all the change goes into the light and the sky.",
        "The transition is written in three equal parts rather than in seconds: afternoon, sunset, blue hour. That way the prompt behaves the same on a 5-second clip and a 10-second one. Each part describes something concrete and visible: lengthening shadows, a sky going from orange to pink, windows lighting one after another.",
        "\"Window by window\" carries weight. All lights switching on at once looks artificial; a staggered sequence says people live there. The last block asks for an identical building in every frame and names the failures typical of time-lapse: strobing light, exposure jumps, cars popping in and out.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Image-to-video; model destekliyorsa akşam renderı son kare olarak verilebilir", "Image-to-video; a dusk render can be given as the last frame where the model supports it"),
      set("Süre", "Duration", "8 ile 10 saniye; geçişin nefes alması için kısa klip yetmez", "8 to 10 seconds; a short clip does not give the transition room"),
      set("En-boy oranı", "Aspect ratio", "Renderın kendi oranı", "The render's own ratio"),
      set("Hareket şiddeti", "Motion strength", "En düşük seviye", "The lowest level"),
    ],
    variables: [
      v("BUILDING DESCRIPTION", "Binanın kısa tarifi: \"a twelve-storey residential tower with white stone cladding and glass balconies\".", "A short description of the building: \"a twelve-storey residential tower with white stone cladding and glass balconies\"."),
      v("INTERIOR LIGHT COLOUR", "İç ışığın tonu: \"warm white\", \"soft amber\". Konut için sıcak tonlar doğal durur.", "The tone of the interior light: \"warm white\", \"soft amber\". Warm tones read as natural for housing."),
    ],
    tips: {
      tr: [
        "En sık hata: gece bölümünde pencerelerin yer değiştirmesi ya da cephenin başka bir binaya dönmesi. Elinde aynı açıdan bir akşam renderı varsa onu son kare olarak ver; ilk ve son kare özelliğinin seçtiğin modelde bulunduğunu güncel dokümantasyondan kontrol et.",
        "Son kare veremiyorsan geçişi kısalt: son bölümü \"early dusk, the first few windows light up\" diye yumuşat. Tam geceye gitmek en riskli kısımdır.",
        "Gökyüzü renderda çok az yer kaplıyorsa geçiş zayıf görünür. Gökyüzünün kadrajın en az dörtte birini kapladığı bir render seç.",
        "Klibi kurguda hızlandırmak ya da yavaşlatmak serbesttir; kamera sabit olduğu için hız değişimi göze batmaz.",
      ],
      en: [
        "The usual failure is windows changing position in the night section, or the facade turning into a different building. If you have a dusk render from the same angle, give it as the last frame; check the current documentation to confirm the model you chose supports first and last frames.",
        "Without a last frame, shorten the journey: soften the final part to \"early dusk, the first few windows light up\". Going to full night is the riskiest stretch.",
        "If the sky takes up very little of the render, the transition reads weakly. Choose a render where the sky fills at least a quarter of the frame.",
        "You are free to speed the clip up or slow it down in the edit; with a fixed camera a speed change does not show.",
      ],
    },
    generator: gen({
      subject: "the building in the input image, architecture unchanged",
      environment: "its site with trees and sky",
      action: "time-lapse from late afternoon to blue hour, shadows lengthen, sky turns orange then deep blue, interior lights come on window by window",
      timeOfDay: "dusk",
      style: "architectural-viz",
      mood: "calm",
      camera: ["static"],
      lens: "35mm",
      lighting: ["golden-hour", "blue-hour"],
      format: "16:9",
      duration: 10,
      motion: 1,
      cameraSpeed: "slow",
      realism: 5,
      architecturalConsistency: true,
      reference: "Input image is the daytime first frame; the building must stay identical in every frame",
      startFrame: "the building in late afternoon daylight",
      endFrame: "the same building at blue hour with warm interior lights on",
      negative: "camera movement, changes to the architecture, shifting windows, strobing light, exposure jumps, text",
    }),
  },

  // ── Real estate ─────────────────────────────────────────────────────────
  {
    ...base,
    key: "v-amenity-crane-reveal",
    category: "real-estate",
    slug: { tr: "havuz-ve-bahce-crane-acilisi", en: "pool-and-garden-crane-reveal" },
    title: { tr: "Havuz ve bahçe için crane açılışı", en: "Crane reveal of a pool and garden" },
    seoTitle: { tr: "Havuz ve peyzaj crane video promptu", en: "Pool and landscape crane reveal video prompt" },
    description: {
      tr: "Bitkilerin arkasından yükselip havuzu ve bahçeyi açan crane planı için prompt. Sosyal alan tanıtımlarında tek planla ölçek ve atmosfer verir.",
      en: "A prompt for a crane shot that rises from behind planting to reveal the pool and garden. One shot that gives scale and atmosphere to an amenity reveal.",
    },
    topics: ["real-estate", "ai-video", "camera", "architecture"],
    models: ["Veo", "Kling", "Seedance", "Sora", "Runway"],
    purpose: {
      tr: "Bir konut projesinin havuz, bahçe ya da sosyal alanını gizleyip açan tek bir plan üretmek için. Ön plandaki bitki örtüsü perde görevi görür, kamera yükseldikçe alan ortaya çıkar.",
      en: "For a single shot that hides and then reveals a residential project's pool, garden or shared grounds. Foreground planting works as a curtain; the space appears as the camera rises.",
    },
    prompt: `A crane shot that reveals [AMENITY DESCRIPTION] in the grounds of a residential development.

Opening position: the camera sits low, about half a metre above the ground, directly behind [FOREGROUND ELEMENT], which fills the lower two thirds of the frame, soft and out of focus.

The move: the camera rises vertically at a slow, constant speed to about four metres while tilting down slightly. The foreground drops out of the bottom of the frame and the full space comes into view, sharp from front to back. The move eases to a stop and holds for the last second.

In the revealed space: calm water with small ripples and sun glints, [LIFE IN THE SCENE], loungers and parasols neatly arranged, residential facades softly visible behind the trees.

Time and light: [TIME OF DAY], warm low sun from the side, long soft shadows, a light breeze in the planting.

24mm lens, stabilised and smooth, photoreal commercial look with natural colour. No sideways drift, no fast motion, no crowds, no distorted water, no text or logos.`,
    explanation: {
      tr: [
        "Crane planının işi gizleyip göstermektir, bu yüzden prompt üç duruma bölündü: açılış konumu, hareket ve açılan alan. Açılışta kamera yerden yarım metre yüksekte ve bir bitkinin hemen arkasında durur; kadrajın alt üçte ikisi bulanık ön planla kaplıdır. İzleyici ilk saniyede ne göreceğini bilmez.",
        "Hareket bölümü yükseklikleri sayıyla verir (yarım metreden dört metreye) ve hızı sabitler. \"Eases to a stop and holds for the last second\" cümlesi kurgu için eklendi: plan hareketin ortasında biterse kesmek zorlaşır, son saniyede duran bir kare ise üstüne yazı ya da logo koymaya uygundur.",
        "Açılan alan bölümü, modelin boş bir havuz yerine yaşayan bir yer üretmesi için küçük ayrıntılar sayar: su yüzeyindeki pırıltı, düzgün dizilmiş şezlonglar, ağaçların arkasında cepheler. Yasaklar listesinde suyun bozulması ve kalabalık ayrıca anılır; bu tür sahnelerde en sık bunlar çıkar.",
      ],
      en: [
        "A crane shot exists to hide and then show, so the prompt is split into three states: opening position, the move, and the revealed space. At the start the camera sits half a metre off the ground right behind a plant, and the lower two thirds of the frame are soft foreground. In the first second the viewer does not know what is coming.",
        "The move gives heights as numbers (half a metre to four metres) and fixes the speed. \"Eases to a stop and holds for the last second\" is there for the edit: a shot that ends mid-move is hard to cut, while a frame that settles in its final second is ready for a title or a logo.",
        "The revealed-space block lists small details so the model builds a lived-in place rather than an empty pool: glints on the water, neatly set loungers, facades behind the trees. Distorted water and crowds are named in the avoid list because those are what this kind of scene produces most often.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video; gerçek bir proje için peyzaj renderıyla image-to-video", "Text-to-video; image-to-video from a landscape render for a real project"),
      set("En-boy oranı", "Aspect ratio", "16:9; dikey kullanım için 9:16 da uygundur, yükselme hareketi dikeyde güçlü durur", "16:9; 9:16 also works, since a rising move reads strongly in vertical"),
      set("Süre", "Duration", "6 ile 8 saniye", "6 to 8 seconds"),
      set("Kamera hızı", "Camera speed", "Yavaş ve sabit", "Slow and constant"),
    ],
    variables: [
      v("AMENITY DESCRIPTION", "Açılacak alan: \"a long outdoor swimming pool surrounded by a landscaped garden\".", "The space to reveal: \"a long outdoor swimming pool surrounded by a landscaped garden\"."),
      v("FOREGROUND ELEMENT", "Kameranın arkasından yükseldiği şey: \"tall ornamental grasses\", \"a low hedge\", \"olive tree branches\".", "What the camera rises from behind: \"tall ornamental grasses\", \"a low hedge\", \"olive tree branches\"."),
      v("LIFE IN THE SCENE", "Bir iki sakin figür: \"a woman reading on a lounger, a child sitting at the pool edge\".", "One or two calm figures: \"a woman reading on a lounger, a child sitting at the pool edge\"."),
      v("TIME OF DAY", "Günün saati: \"late afternoon\", \"early morning\".", "Time of day: \"late afternoon\", \"early morning\"."),
    ],
    tips: {
      tr: [
        "En sık hata: kameranın yükselmek yerine ileri uçması, yani planın drone planına dönmesi. \"The camera does not travel forward, it only rises\" cümlesini hareket bölümüne ekle.",
        "Gerçek bir projeyi gösteriyorsan text-to-video ile üretilen alan projeye benzemez. Peyzaj renderını başlangıç karesi olarak ver ve promptun ilk satırına \"preserve the layout of the pool and garden exactly\" ekle.",
        "Yüzen ya da suya atlayan insanlar bu planda risklidir, uzuvlar ve su birlikte bozulur. Figürleri havuz kenarında ve sakin tut.",
        "Ön plandaki bitkiyi net istersen açılış etkisi azalır. Bulanık ön plan, açılan alanın netliğini daha güçlü gösterir.",
      ],
      en: [
        "The usual failure is the camera flying forward instead of rising, which turns the shot into a drone pass. Add \"The camera does not travel forward, it only rises\" to the move block.",
        "If you are showing a real project, a space generated from text will not match it. Give the landscape render as the start frame and add \"preserve the layout of the pool and garden exactly\" to the first line.",
        "People swimming or diving are risky here: limbs and water break together. Keep figures calm and at the pool edge.",
        "Asking for a sharp foreground plant weakens the reveal. A soft foreground makes the sharpness of the revealed space land harder.",
      ],
    },
    generator: gen({
      subject: "a long outdoor swimming pool surrounded by a landscaped garden in a residential development",
      environment: "landscaped grounds with loungers and parasols, residential facades behind trees",
      action: "the camera rises from behind tall ornamental grasses and the full pool and garden come into view, then the move settles",
      timeOfDay: "afternoon",
      weather: "clear",
      mood: "luxurious",
      style: "commercial",
      camera: ["crane"],
      lens: "24mm",
      lighting: ["golden-hour", "soft-shadows"],
      format: "16:9",
      duration: 8,
      motion: 3,
      cameraSpeed: "slow",
      realism: 5,
      negative: "sideways drift, forward flight, fast motion, crowds, distorted water, text, logos",
    }),
  },
  {
    ...base,
    key: "v-terrace-family-handheld",
    category: "real-estate",
    slug: { tr: "terasta-aile-ani-el-kamerasi", en: "family-terrace-moment-handheld" },
    title: { tr: "Terasta aile ânı, el kamerası sıcaklığıyla", en: "A family moment on the terrace, handheld" },
    seoTitle: { tr: "Gayrimenkul yaşam sahnesi video promptu", en: "Real estate lifestyle video prompt: terrace" },
    description: {
      tr: "Terasta geçen sıcak bir aile ânını el kamerası hissiyle anlatan prompt. Konut filmlerinde mimariyi değil, orada yaşamanın nasıl olduğunu gösterir.",
      en: "A prompt for a warm family moment on a terrace with a handheld feel. In a property film it shows what living there is like rather than the architecture.",
    },
    topics: ["real-estate", "ai-video", "cinematic", "camera"],
    models: ["Veo", "Kling", "Sora", "Seedance"],
    purpose: {
      tr: "Konut tanıtımlarında render planlarının arasına girecek kısa bir yaşam sahnesi üretmek için. Amaç poz veren bir reklam ailesi değil, yakalanmış gibi duran doğal bir an.",
      en: "For a short lifestyle scene to sit between render shots in a property film. The aim is a moment that feels caught, not an advertising family posing.",
    },
    prompt: `A family of three on the terrace of their home in the early evening: a mother and father in their thirties and their [CHILD DESCRIPTION]. They are [ACTIVITY]. Nobody looks at the camera. Small, unforced gestures: a quiet laugh, a hand resting on a shoulder, the child reaching across the table.

The terrace: [TERRACE DESCRIPTION], with [VIEW] behind them, soft and out of focus.

Camera: handheld at seated eye level on a 50mm lens, close enough to feel part of the moment. Gentle natural sway and breathing, never shaky. It drifts slowly from the child's hands up to the parents' faces and settles there.

Light: the last warm sun of the day from behind and to one side, a soft rim on hair and shoulders, faces lit by bounce from the table. Shallow depth of field, natural skin texture, slightly warm colour with gentle film grain.

Keep faces, clothing and the number of people consistent from start to finish. Avoid: posed smiles at the camera, stiff stock-footage acting, extra fingers or hands, a fast or jerky camera, lens flare covering faces, text.`,
    explanation: {
      tr: [
        "Prompt karakterlerle ve yaptıkları şeyle başlar, çünkü bu planın konusu mimari değil insanlardır. \"Nobody looks at the camera\" ve küçük jestlerin sayılması (sessiz bir gülüş, omuza konan el) sahneyi stok video havasından uzaklaştırır. Model ayrıntı verilmediğinde kameraya gülümseyen bir aile üretmeye yatkındır.",
        "Kamera bölümü el kamerasını sınırlar: oturan birinin göz hizası, 50mm, hafif salınım ama titreme yok. 50mm insan gözüne yakın bir bakış verir ve arka planı yumuşatır; teras ve manzara görünür ama dikkat çekmez. Kameranın çocuğun ellerinden ebeveynlerin yüzüne kayması plana küçük bir başlangıç ve son verir.",
        "Işık tarifi sıcaklığın kaynağıdır: güneş arkadan ve yandan gelir, saçta ve omuzda ince bir kontur oluşur, yüzler masadan yansıyan ışıkla aydınlanır. Son blok tutarlılık ister (yüzler, kıyafet, kişi sayısı) ve insanlı sahnelerin bilinen hatalarını sayar.",
      ],
      en: [
        "The prompt opens with the characters and what they are doing, because this shot is about people, not architecture. \"Nobody looks at the camera\" and the list of small gestures (a quiet laugh, a hand on a shoulder) pull the scene away from stock footage. Left without detail, a model tends to produce a family smiling at the lens.",
        "The camera block puts limits on the handheld feel: seated eye level, 50mm, gentle sway and no shake. A 50mm lens sits close to how the eye sees and softens the background, so the terrace and the view are present without competing. The drift from the child's hands to the parents' faces gives the shot a small beginning and end.",
        "The lighting description is where the warmth comes from: sun from behind and to one side, a thin rim on hair and shoulders, faces lit by bounce off the table. The last block asks for consistency (faces, clothing, number of people) and lists the known failures of scenes with people.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video", "Text-to-video"),
      set("En-boy oranı", "Aspect ratio", "9:16 sosyal medya için, 16:9 film için", "9:16 for social, 16:9 for a film"),
      set("Süre", "Duration", "5 ile 8 saniye", "5 to 8 seconds"),
      set("Ses", "Sound", "Model ses üretiyorsa: hafif akşam ortamı, çatal bıçak sesi, anlaşılmayan mırıltı; konuşma yok", "If the model generates sound: light evening ambience, cutlery, indistinct murmur; no dialogue"),
    ],
    variables: [
      v("CHILD DESCRIPTION", "Çocuğun yaşı ve görünümü: \"six-year-old daughter with curly hair\".", "The child's age and look: \"six-year-old daughter with curly hair\"."),
      v("ACTIVITY", "Sade bir etkinlik: \"sharing a simple dinner at a wooden table\", \"playing a board game\".", "A simple activity: \"sharing a simple dinner at a wooden table\", \"playing a board game\"."),
      v("TERRACE DESCRIPTION", "Terasın malzemesi ve eşyaları: \"a wide terrace with a glass balustrade, timber decking and potted olive trees\".", "The terrace's materials and furniture: \"a wide terrace with a glass balustrade, timber decking and potted olive trees\"."),
      v("VIEW", "Arkadaki manzara: \"a city skyline\", \"a wooded valley\", \"the sea\".", "The view behind: \"a city skyline\", \"a wooded valley\", \"the sea\"."),
    ],
    tips: {
      tr: [
        "En sık hata: eller ve çatal bıçak. Sofrada karmaşık hareketler (yemek kesmek, bardak doldurmak) bozulur. Etkinliği sadeleştir: sohbet etmek, meyve uzatmak, kart çevirmek.",
        "Kişi sayısı klip içinde değişiyorsa kadrajı daralt: \"medium close shot of the three of them at one corner of the table\". Geniş kadrajda model figür eklemeye daha yatkındır.",
        "Aynı aileyi birden fazla planda kullanacaksan referans görsel gerekir. Önce aileyi tek bir görsel olarak üret, sonra o görselden image-to-video al; referans görsel desteğini modelin güncel dokümantasyonundan kontrol et.",
        "Üretilen insanlar gerçek kişilere benzememeli. Belirli bir kişiyi tarif etme; yaş, saç ve kıyafet gibi genel özelliklerle yetin.",
      ],
      en: [
        "The usual failure is hands and cutlery. Complex table actions (cutting food, pouring a glass) break. Simplify the activity: talking, passing fruit, turning over a card.",
        "If the number of people changes during the clip, tighten the frame: \"medium close shot of the three of them at one corner of the table\". In a wide frame the model is more inclined to add figures.",
        "Using the same family across several shots needs a reference image. Generate the family as one still first, then run image-to-video from it; check the model's current documentation for reference image support.",
        "Generated people should not resemble real individuals. Do not describe a specific person; stay with general traits such as age, hair and clothing.",
      ],
    },
    generator: gen({
      subject: "a family of three, a mother and father in their thirties and their six-year-old daughter",
      environment: "a wide home terrace with a glass balustrade, timber decking and potted olive trees",
      action: "sharing a simple dinner at a wooden table, small unforced gestures, nobody looks at the camera",
      background: "a city skyline, soft and out of focus",
      timeOfDay: "sunset",
      weather: "clear",
      mood: "warm",
      style: "cinematic-film",
      camera: ["handheld"],
      lens: "50mm",
      lighting: ["golden-hour"],
      format: "9:16",
      duration: 8,
      motion: 2,
      cameraSpeed: "slow",
      realism: 5,
      characterConsistency: true,
      sound: "light evening ambience, cutlery, indistinct murmur, no dialogue",
      negative: "posed smiles at the camera, stiff stock-footage acting, extra fingers, jerky camera, lens flare over faces, text",
    }),
  },
  {
    ...base,
    key: "v-show-flat-rack-focus",
    category: "real-estate",
    slug: { tr: "ornek-daire-detaylari-rack-focus", en: "show-flat-details-rack-focus" },
    title: { tr: "Örnek daire detayları: rack focus şablonu", en: "Show flat details: a rack focus template" },
    seoTitle: { tr: "Örnek daire detay montajı video promptu", en: "Show flat detail montage video prompt" },
    description: {
      tr: "Örnek daire detay montajı için tekrar kullanılan tek planlık şablon: netlik ön plandaki detaydan arkadakine geçer. Dört kez üret, kurguda birleştir.",
      en: "A reusable one-shot template for a show flat detail montage: focus pulls from a foreground detail to one behind it. Generate four, cut them together.",
    },
    topics: ["real-estate", "ai-video", "camera", "cinematic"],
    models: ["Veo", "Kling", "Seedance", "Runway", "Sora"],
    purpose: {
      tr: "Malzeme ve işçilik kalitesini anlatan kısa bir detay montajı kurmak için. Her üretim tek bir netlik geçişidir; aynı şablonu farklı detay çiftleriyle çalıştırıp planları kurguda sıralarsın.",
      en: "For building a short detail montage that speaks about materials and finish. Each generation is one focus pull; you run the same template with different pairs of details and order the shots in the edit.",
    },
    prompt: `Close detail shot inside a newly finished apartment, one continuous take.

Foreground, 30 cm from the lens: [DETAIL A].
Background, about two metres behind it: [DETAIL B].

Start with the foreground perfectly sharp and the background a soft blur of shapes and light. Hold for one second. Then pull focus smoothly to the background over about two seconds until it is crisp and the foreground has melted into blur. Hold on the background until the end.

Camera: locked on a tripod, 85mm lens, very shallow depth of field. No camera movement at all; the focus change is the only action.

Light: soft daylight from a window to the side, gentle highlights on [MATERIAL], clean neutral colour, no harsh shadows.

Look: photoreal interior commercial with true material texture and round, natural bokeh.

Avoid: zooming, breathing or wobbling frame, objects changing shape while out of focus, people, text or brand marks on products, flicker.`,
    explanation: {
      tr: [
        "Bu bir şablondur: tek bir plan üretir ve montaj, aynı promptun farklı detay çiftleriyle birkaç kez çalıştırılmasıyla oluşur. Böyle kurulmasının nedeni kontrol. Tek promptta dört detay istersen model hangisinin ne kadar süreceğine kendi karar verir; ayrı ayrı ürettiğinde her planı kurguda sen kesersin.",
        "Ön plan ve arka plan mesafeleriyle birlikte iki ayrı satırda verilir (30 santimetre ve yaklaşık iki metre). Rack focus'un çalışması için iki nesne arasında gerçek bir derinlik farkı gerekir; mesafe yazılmazsa model ikisini aynı düzleme koyabilir ve netlik geçişi görünmez.",
        "Geçişin zamanlaması açıkça yazıldı: bir saniye bekle, yaklaşık iki saniyede netliği aktar, sonra arka planda kal. Kamera tripodda kilitlidir ve 85mm kullanılır, çünkü alan derinliği dar olmalı ve kadrajda netlikten başka hiçbir şey hareket etmemelidir. Yasaklar arasında \"bulanıkken şekil değiştiren nesneler\" özellikle yer alır; modeller bulanık alanı serbest bölge gibi görmeye yatkındır.",
      ],
      en: [
        "This is a template: it produces one shot, and the montage comes from running the same prompt several times with different pairs of details. It is built this way for control. Ask for four details in one prompt and the model decides how long each one lasts; generate them separately and you cut each shot yourself.",
        "Foreground and background get their own lines with distances (30 cm and about two metres). A rack focus needs real depth between two objects; without distances the model may put both on the same plane and the focus pull will not show.",
        "The timing of the pull is spelled out: hold a second, shift focus over about two seconds, then stay on the background. The camera is locked on a tripod with an 85mm lens because depth of field has to be shallow and nothing but focus should move in the frame. \"Objects changing shape while out of focus\" is in the avoid list on purpose: models tend to treat blurred areas as free territory.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video; gerçek daire için detay fotoğrafıyla image-to-video", "Text-to-video; image-to-video from a detail photo for a real flat"),
      set("En-boy oranı", "Aspect ratio", "Montajın tamamında aynı oran: 9:16 ya da 16:9", "One ratio across the whole montage: 9:16 or 16:9"),
      set("Süre", "Duration", "Plan başına 5 saniye; kurguda 2-3 saniyeye kesilir", "5 seconds per shot; cut to 2-3 seconds in the edit"),
      set("Üretim sayısı", "Number of runs", "4 detay çifti, her biri için 2 üretim", "4 pairs of details, 2 generations for each"),
    ],
    variables: [
      v("DETAIL A", "Öndeki detay: \"a brushed brass tap over a marble basin\", \"the edge of an oak kitchen worktop\".", "The near detail: \"a brushed brass tap over a marble basin\", \"the edge of an oak kitchen worktop\"."),
      v("DETAIL B", "Arkadaki detay: \"a walk-in shower with fluted glass\", \"pendant lights above a dining table\".", "The far detail: \"a walk-in shower with fluted glass\", \"pendant lights above a dining table\"."),
      v("MATERIAL", "Işığın vurgulayacağı malzeme: \"the brass and the marble veining\".", "The material the light should pick out: \"the brass and the marble veining\"."),
    ],
    tips: {
      tr: [
        "En sık hata: netlik geçişi yerine kameranın zoom yapması ya da ileri kayması. \"The framing does not change by a single pixel\" cümlesini kamera satırına ekle.",
        "Detay çiftlerini odadan odaya ilerleyecek şekilde seç: mutfak, banyo, yatak odası, salon. Montaj kendiliğinden bir gezinti hissi verir.",
        "Geçiş yönünü planlar arasında değiştir. İki planda önden arkaya, bir planda arkadan öne geçersen kurgu tekdüze durmaz; bunun için promptta başlangıç ve bitiş cümlelerinin yerini değiştirmen yeter.",
        "Armatür ve beyaz eşyalarda marka yazısı çıkarsa o üretimi kullanma. Başkasının markasını taşıyan bir kare tanıtım filminde sorun yaratır.",
      ],
      en: [
        "The usual failure is the camera zooming or creeping forward instead of pulling focus. Add \"The framing does not change by a single pixel\" to the camera line.",
        "Choose pairs of details that move from room to room: kitchen, bathroom, bedroom, living room. The montage then reads as a walk through the flat.",
        "Vary the direction of the pull between shots. Two shots going near to far and one going far to near keep the edit from feeling uniform; swapping the start and end sentences in the prompt is enough.",
        "If lettering from a brand shows up on fittings or appliances, discard that generation. A frame carrying someone else's mark causes trouble in a promotional film.",
      ],
    },
    generator: gen({
      subject: "a brushed brass tap over a marble basin in the foreground",
      environment: "a newly finished apartment bathroom",
      action: "focus pulls smoothly from the tap to the walk-in shower with fluted glass two metres behind it",
      background: "a walk-in shower with fluted glass",
      timeOfDay: "morning",
      mood: "luxurious",
      style: "commercial",
      camera: ["rack-focus", "static"],
      lens: "85mm",
      lighting: ["daylight", "soft-shadows"],
      format: "9:16",
      duration: 5,
      motion: 1,
      cameraSpeed: "slow",
      realism: 5,
      objectConsistency: true,
      negative: "zooming, wobbling frame, objects changing shape while out of focus, people, brand marks, text, flicker",
    }),
  },

  // ── Drone ───────────────────────────────────────────────────────────────
  {
    ...base,
    key: "v-drone-sunset-pass",
    category: "drone",
    featured: 3,
    slug: { tr: "drone-gun-batimi-gecisi", en: "drone-sunset-flyover" },
    title: { tr: "Gün batımında drone geçişi", en: "Drone flyover at sunset" },
    seoTitle: { tr: "Drone gün batımı video promptu: proje ve çevresi", en: "Drone sunset flyover video prompt for a project" },
    description: {
      tr: "Gün batımında bir konut projesine ve çevresine doğru alçalan drone planı için prompt. Proje, mahallesiyle birlikte tek bir açılış planında görünür.",
      en: "A prompt for a drone shot descending toward a residential project and its neighbourhood at sunset. One establishing shot shows the project in its setting.",
    },
    topics: ["drone", "ai-video", "real-estate", "cinematic", "architecture"],
    models: ["Veo", "Kling", "Sora", "Seedance", "Runway"],
    purpose: {
      tr: "Bir projenin nerede durduğunu anlatan açılış planı için: yüksekten ve genişten başlayıp projeye doğru alçalan, gün batımı ışığında bir drone geçişi.",
      en: "For the establishing shot that says where a project stands: a drone pass in sunset light that starts high and wide and descends toward the project.",
    },
    prompt: `Aerial establishing shot at sunset. A drone flies forward and gently downward at a slow, constant speed toward [PROJECT DESCRIPTION], which stands in [NEIGHBOURHOOD DESCRIPTION] in [CITY].

Start: high and wide, about 120 metres up, the horizon in the upper third of the frame and the project small but clearly placed among the streets around it.
End: lower and closer, the project filling the centre of the frame, the horizon just leaving the top edge.

The flight path is one straight line with a slow downward tilt of the gimbal. No turns, no orbit, no sudden acceleration.

Light: low sun from the left, about ten minutes before sunset. Long shadows fall across roofs and streets, the facades facing the sun glow warm, thin haze softens the distance, the first windows and street lights begin to show.

Ground detail: cars moving at real speed on the roads, trees of different sizes, rooftops of mixed age and colour, [LANDMARK OR NATURAL FEATURE] visible in the distance.

24mm equivalent, stabilised, photoreal aerial footage with natural colour. Avoid: toy-like miniature look, repeated copy-paste buildings, warped roads, oversaturated orange sky, lens distortion at the edges, text.`,
    explanation: {
      tr: [
        "Bir drone planını tarif etmenin en güvenli yolu başlangıç ve bitiş karesini ayrı ayrı yazmaktır. Burada \"Start\" ve \"End\" satırları tam bunu yapar: yükseklik, ufkun kadrajdaki yeri ve projenin karede kapladığı alan. Model iki nokta arasındaki yolu kendisi kurar, sen de nereye varacağını bilirsin.",
        "Uçuş yolu tek cümleyle sınırlandı: düz bir hat ve gimbalin yavaşça aşağı eğilmesi. Dönüş, yörünge ve ani hızlanma yasak. Hava planlarında modeller hareketi abartmaya yatkındır; düz ve yavaş bir hat hem daha gerçekçi durur hem de binaların bozulma riskini azaltır.",
        "Işık bölümü \"sunset\" demekle yetinmez. Güneşin yönünü, batmasına kaç dakika kaldığını ve bunun sahnede ne yaptığını söyler: uzun gölgeler, güneşe bakan cephelerde sıcak ton, uzakta ince pus. Zemin ayrıntıları (gerçek hızda araçlar, farklı yaşta çatılar) maket görüntüsünü engellemek içindir; yasaklar listesi de aynı riski adıyla anar.",
      ],
      en: [
        "The safest way to describe a drone shot is to write its first and last frame separately. The \"Start\" and \"End\" lines do that here: altitude, where the horizon sits, and how much of the frame the project fills. The model builds the path between the two points and you know where it will arrive.",
        "The flight path is held to one sentence: a straight line with a slow downward tilt of the gimbal. Turns, orbits and sudden acceleration are ruled out. Models tend to overdo movement in aerials; a straight, slow line looks more real and lowers the risk of buildings breaking.",
        "The lighting block does not stop at \"sunset\". It gives the direction of the sun, how many minutes remain, and what that does to the scene: long shadows, warm tone on sun-facing facades, thin haze in the distance. The ground details (cars at real speed, rooftops of mixed age) are there to prevent a scale-model look, and the avoid list names the same risk.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video; gerçek proje için hava renderı ya da drone fotoğrafıyla image-to-video", "Text-to-video; image-to-video from an aerial render or drone photo for a real project"),
      set("En-boy oranı", "Aspect ratio", "16:9; geniş manzara için 21:9", "16:9; 21:9 for a wide landscape"),
      set("Süre", "Duration", "8 ile 10 saniye", "8 to 10 seconds"),
      set("Kamera hızı", "Camera speed", "Yavaş ve sabit", "Slow and constant"),
      set("Çözünürlük", "Resolution", "Modelin sunduğu en yüksek seviye; hava planında ince ayrıntı çoktur", "The highest the model offers; aerials carry a lot of fine detail"),
    ],
    variables: [
      v("PROJECT DESCRIPTION", "Projenin kısa tarifi: \"a group of four mid-rise residential blocks with green roofs around a central courtyard\".", "A short description of the project: \"a group of four mid-rise residential blocks with green roofs around a central courtyard\"."),
      v("NEIGHBOURHOOD DESCRIPTION", "Çevrenin dokusu: \"a leafy residential district of low apartment buildings and a main avenue\".", "The surrounding fabric: \"a leafy residential district of low apartment buildings and a main avenue\"."),
      v("CITY", "Şehir ya da bölge; mimari dokuyu ve bitki örtüsünü belirler.", "City or region; it sets the building fabric and vegetation."),
      v("LANDMARK OR NATURAL FEATURE", "Uzakta görünen genel bir öge: \"the sea\", \"a forested ridge\", \"a river\".", "A general feature in the distance: \"the sea\", \"a forested ridge\", \"a river\"."),
    ],
    tips: {
      tr: [
        "En sık hata: text-to-video ile üretilen mahallenin gerçeğe benzememesi. Bu beklenen bir sonuç, model şehri tanımaz. Gerçek konum önemliyse gerçek bir hava fotoğrafını ya da hava renderını başlangıç karesi yap ve ilk satıra \"preserve the project and the surrounding streets exactly as in the image\" ekle.",
        "Binalar kopyalanmış gibi tekrar ediyorsa çevre tarifini zenginleştir: farklı kat yükseklikleri, bir park, bir okul avlusu ya da küçük bir meydan gibi genel ögeler ekle.",
        "Gökyüzü fazla turuncu çıkıyorsa güneşi kadrajın dışına al (\"the sun is outside the frame\") ve \"muted, natural sunset colour\" yaz.",
        "Bu planı filmde ilk plan olarak kullanacaksan son saniyeyi sakin bırak; üstüne proje adını kurguda yazarsın. Modelden yazı isteme.",
      ],
      en: [
        "The usual failure is that a neighbourhood generated from text does not match the real one. That is expected: the model does not know the city. If the true location matters, make a real aerial photo or aerial render the start frame and add \"preserve the project and the surrounding streets exactly as in the image\" to the first line.",
        "If buildings repeat like copies, enrich the surroundings: varied building heights, a park, and general features such as a school yard or a small square.",
        "If the sky comes out too orange, move the sun out of frame (\"the sun is outside the frame\") and write \"muted, natural sunset colour\".",
        "If this opens your film, leave the last second calm so you can set the project name over it in the edit. Do not ask the model for lettering.",
      ],
    },
    generator: gen({
      subject: "a group of four mid-rise residential blocks with green roofs around a central courtyard",
      environment: "a leafy residential district of low apartment buildings and a main avenue",
      action: "the drone flies forward and gently downward in one straight line toward the project, cars move on the roads",
      background: "the sea visible in the distance under thin haze",
      timeOfDay: "sunset",
      weather: "clear",
      mood: "epic",
      style: "photoreal",
      camera: ["drone-forward", "drone-descending"],
      lens: "24mm",
      lighting: ["golden-hour"],
      format: "16:9",
      duration: 10,
      motion: 3,
      cameraSpeed: "slow",
      realism: 5,
      architecturalConsistency: true,
      startFrame: "high and wide, horizon in the upper third, the project small among the surrounding streets",
      endFrame: "lower and closer, the project filling the centre of the frame",
      negative: "miniature toy look, repeated copy-paste buildings, warped roads, oversaturated orange sky, edge distortion, text",
    }),
  },
  {
    ...base,
    key: "v-fpv-fly-through",
    category: "drone",
    slug: { tr: "fpv-drone-mekan-ici-ucus", en: "fpv-drone-venue-fly-through" },
    title: { tr: "FPV drone ile mekânın içinden uçuş", en: "FPV drone fly-through of a venue" },
    seoTitle: { tr: "FPV drone mekân turu video promptu", en: "FPV drone fly-through video prompt for venues" },
    description: {
      tr: "Dışarıdan başlayıp kapıdan giren, mekânı geçip öbür taraftan çıkan tek planlık FPV uçuşu için prompt. Rota üç durakla tarif edilir.",
      en: "A prompt for a one-take FPV flight that starts outside, enters through the door, crosses the venue and exits the far side. The route is three waypoints.",
    },
    topics: ["drone", "ai-video", "camera", "cinematic"],
    models: ["Veo", "Sora", "Kling", "Seedance"],
    purpose: {
      tr: "Bir otel lobisini, restoranı ya da atölyeyi kesintisiz tek bir uçuşla gezdiren enerjik bir plan için. Kesme yoktur; mekânın bütünlüğünü rota anlatır.",
      en: "For an energetic shot that tours a hotel lobby, restaurant or workshop in one unbroken flight. There are no cuts; the route is what conveys the space as a whole.",
    },
    prompt: `One continuous FPV drone shot, no cuts, flown by a skilled pilot: fast but controlled, with smooth banking in the turns.

Route in three waypoints:
1. Approach: the drone dives from roof height toward [BUILDING EXTERIOR] and levels out one metre above the ground, heading straight for the open entrance.
2. Through: it passes through the doorway and flies across [INTERIOR SPACE] at chest height, banking left around [OBSTACLE] and skimming just above [INTERIOR FEATURE].
3. Exit: it flies out through the open terrace doors and climbs to reveal [EXIT VIEW].

Camera: ultra-wide 14mm action-camera look with mild barrel distortion, the horizon rolling with each bank, motion blur on the nearest surfaces, the centre of the frame sharp.

Light: bright daylight outside, warmer and dimmer inside, with the exposure adapting naturally at the doorway and again at the exit.

People inside carry on calmly with what they are doing and do not react to the drone. The space stays coherent: one room leads logically into the next. Avoid: cuts, teleporting between places, passing through walls or glass, people morphing, sudden stops, text.`,
    explanation: {
      tr: [
        "FPV planında en büyük sorun modelin rotayı kaybetmesidir. Bu yüzden prompt uçuşu numaralı üç durağa böler: yaklaşma, içinden geçiş, çıkış. Her durak bir yükseklik ve bir yön içerir (çatı hizasından dalış, yerden bir metre, göğüs hizası, tırmanış). Model sıralı ve somut adımları, \"mekânın içinde uç\" gibi genel bir isteğe göre çok daha iyi takip eder.",
        "İlk cümledeki \"flown by a skilled pilot: fast but controlled\" ifadesi hareketin karakterini belirler. FPV hızlıdır ama gelişigüzel değildir; dönüşlerde yatış, düzlüklerde sabit hat beklenir. Kamera satırı da bu dili tamamlar: 14mm aksiyon kamerası bakışı, yatışla dönen ufuk, yakın yüzeylerde hareket bulanıklığı.",
        "Işık bölümü kapıdaki pozlama değişimini ister, çünkü dışarıdan içeri giren gerçek bir kamerada bu olur ve planı inandırıcı yapan küçük ayrıntılardan biridir. Son blok mekânın tutarlılığını korur: odalar mantıklı biçimde birbirine açılmalı, drone duvardan ya da camdan geçmemelidir.",
      ],
      en: [
        "The main problem in an FPV shot is the model losing the route. So the prompt splits the flight into three numbered waypoints: approach, through, exit. Each one carries a height and a direction (a dive from roof height, one metre off the ground, chest height, a climb). A model follows ordered, concrete steps far better than a general request to \"fly through the venue\".",
        "\"Flown by a skilled pilot: fast but controlled\" in the first sentence sets the character of the motion. FPV is quick but not random; you expect banking in turns and a steady line on straights. The camera line continues in the same language: a 14mm action-camera view, a horizon that rolls with each bank, motion blur on near surfaces.",
        "The lighting block asks for the exposure shift at the doorway because a real camera going from outside to inside does that, and it is one of the small details that makes the shot believable. The final block protects the coherence of the space: rooms should open into each other logically, and the drone must not pass through walls or glass.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video", "Text-to-video"),
      set("En-boy oranı", "Aspect ratio", "16:9; FPV'nin geniş açısı yatay kadrajda daha iyi okunur", "16:9; the wide FPV view reads better in a horizontal frame"),
      set("Süre", "Duration", "Modelin izin verdiği en uzun süre, tercihen 10 saniye ve üzeri", "The longest the model allows, ideally 10 seconds or more"),
      set("Hareket şiddeti", "Motion strength", "Yüksek", "High"),
    ],
    variables: [
      v("BUILDING EXTERIOR", "Dış görünüş ve giriş: \"a stone boutique hotel with a wide arched entrance\".", "The exterior and its entrance: \"a stone boutique hotel with a wide arched entrance\"."),
      v("INTERIOR SPACE", "İçerideki ana hacim: \"a double-height lobby with a long reception desk and a lounge\".", "The main interior volume: \"a double-height lobby with a long reception desk and a lounge\"."),
      v("OBSTACLE", "Etrafından dönülecek şey: \"a central staircase\", \"a large column\".", "Something to bank around: \"a central staircase\", \"a large column\"."),
      v("INTERIOR FEATURE", "Üstünden alçak geçilecek öge: \"a long dining table set for lunch\", \"the bar counter\".", "Something to skim over: \"a long dining table set for lunch\", \"the bar counter\"."),
      v("EXIT VIEW", "Çıkışta açılan manzara: \"a terrace above the sea\", \"a courtyard garden with a pool\".", "The view revealed at the exit: \"a terrace above the sea\", \"a courtyard garden with a pool\"."),
    ],
    tips: {
      tr: [
        "En sık hata: planın ortasında mekânın başka bir yere dönüşmesi ya da görünmez bir kesme olması. Rotayı kısalt. Kısa kliplerde üç durak fazladır; \"Approach\" adımını silip kapıdan başlat.",
        "Gerçek bir mekânı birebir göstermek bu promptla mümkün değildir, model mekânı uydurur. Gerçek mekân için gerçek FPV çekimi gerekir; bu prompt konsept, moodboard ve hayalî mekânlar içindir.",
        "Uzun bir tur istiyorsan iki klip üret ve bir kapı ya da karanlık bir geçişte birleştir. Klibin son karesini sonraki üretimin başlangıç karesi olarak kullanabilirsin; bu özelliğin modelde bulunduğunu güncel dokümantasyondan kontrol et.",
        "Balıkgözü etkisi fazla gelirse \"mild barrel distortion\" yerine \"minimal distortion, 18mm\" yaz. Hız hissi biraz azalır ama mimari daha düzgün görünür.",
      ],
      en: [
        "The usual failure is the venue turning into somewhere else mid-shot, or an invisible cut. Shorten the route. Three waypoints are too many for a short clip; delete the \"Approach\" step and start at the doorway.",
        "This prompt cannot show a real venue faithfully: the model invents the space. A real venue needs a real FPV shoot; this is for concepts, mood boards and imagined places.",
        "For a longer tour, generate two clips and join them at a doorway or a dark passage. You can use the last frame of one clip as the start frame of the next; check the model's current documentation to confirm it supports that.",
        "If the fisheye look is too strong, replace \"mild barrel distortion\" with \"minimal distortion, 18mm\". You lose some sense of speed and the architecture looks straighter.",
      ],
    },
    generator: gen({
      subject: "a stone boutique hotel with a wide arched entrance",
      environment: "a double-height lobby with a long reception desk and a lounge, terrace doors open to the sea",
      action: "an FPV drone dives toward the entrance, flies through the lobby at chest height banking around a central staircase, then exits over the terrace and climbs",
      timeOfDay: "noon",
      weather: "clear",
      mood: "energetic",
      style: "photoreal",
      camera: ["fpv"],
      lens: "14mm",
      lighting: ["daylight"],
      format: "16:9",
      duration: 10,
      motion: 5,
      cameraSpeed: "fast",
      realism: 4,
      architecturalConsistency: true,
      negative: "cuts, teleporting between places, passing through walls or glass, people morphing, sudden stops, text",
    }),
  },

  // ── AI video ────────────────────────────────────────────────────────────
  {
    ...base,
    key: "v-micro-story-shot-list",
    category: "ai-video",
    featured: 2,
    slug: { tr: "uc-planli-mikro-hikaye-cekim-listesi", en: "three-beat-micro-story-shot-list" },
    title: { tr: "Üç planlı mikro hikâye: zamanlı çekim listesi", en: "Three-beat micro-story as a timed shot list" },
    seoTitle: { tr: "Çok planlı video promptu: 3 planlı mikro hikâye", en: "Multi-shot video prompt: three-beat micro-story" },
    description: {
      tr: "Tek üretimde üç planlı kısa bir hikâye için zamanlı çekim listesi promptu: süreklilik bloğu, plan plan kamera ve aksiyon, ses satırı.",
      en: "A timed shot list prompt for a three-shot story in one generation: a continuity block, camera and action for each shot, and a sound line.",
    },
    topics: ["ai-video", "prompting", "cinematic", "social-media"],
    models: ["Sora", "Veo", "Kling", "Seedance"],
    purpose: {
      tr: "Tek bir üretimden başı, ortası ve sonu olan 10 saniyelik bir mikro hikâye almak için. Reels ve Shorts açılışlarında ya da bir marka filminin giriş sekansında kullanılır.",
      en: "For getting a 10-second micro-story with a beginning, middle and end from a single generation. Suited to Reels and Shorts openers or the first sequence of a brand film.",
    },
    prompt: `A 10-second sequence of three shots joined by hard cuts. The same character, wardrobe, location and light in every shot.

CONTINUITY
Character: [CHARACTER DESCRIPTION].
Location: [LOCATION DESCRIPTION].
Light and grade: early morning, soft window light from the left, warm highlights and cool shadows, gentle film grain.

SHOT 1 (0-3s), wide, the setup
Static wide shot on a 24mm lens. The character enters the frame from the right and [OPENING ACTION]. The whole space is visible, calm and still.

SHOT 2 (3-7s), medium, the work
Cut to a medium shot on a 50mm lens with a slow push-in. The character [MAIN ACTION], concentrating. We see the hands and the face together.

SHOT 3 (7-10s), close, the payoff
Cut to a close-up on an 85mm lens, shallow depth of field. [PAYOFF MOMENT]. The character looks up with a small, satisfied smile. Hold on the final frame.

SOUND
Room tone, the natural sounds of the action, no music, no dialogue.

Avoid: a different face or outfit between shots, dissolves or morphing transitions, on-screen text, extra people, a jump in time of day.`,
    explanation: {
      tr: [
        "Çok planlı bir promptta en zor şey sürekliliktir: aynı yüz, aynı kıyafet, aynı mekân, aynı ışık. Bu yüzden prompt, planlardan önce bir \"CONTINUITY\" bloğuyla başlar. Karakter, mekân ve ışık bir kez ve ayrıntılı tarif edilir; planlar bu tarifleri tekrar etmez, yalnızca kamerayı ve aksiyonu anlatır. Tekrar edilen tarifler küçük farklarla yazılınca model her planda başka birini üretebilir.",
        "Her planın başlığı üç bilgi taşır: zaman aralığı, plan ölçeği ve hikâyedeki görevi (kurulum, iş, sonuç). Ölçekler genişten yakına daralır ve lensler buna eşlik eder: 24mm, 50mm, 85mm. Bu, klasik kurgu mantığıdır; izleyici önce nerede olduğunu, sonra ne yapıldığını, en son neden önemli olduğunu görür.",
        "\"Hard cuts\" ifadesi ve yasaklar listesindeki \"dissolves or morphing transitions\" birlikte çalışır. Modeller planlar arasında yumuşak geçiş ya da dönüşüm üretmeye yatkındır; sert kesme istediğini iki yerde söylemek gerekir. Ses bloğu, ses üreten modeller içindir; diğerlerinde yok sayılır.",
      ],
      en: [
        "The hardest thing in a multi-shot prompt is continuity: the same face, outfit, location and light. That is why the prompt opens with a \"CONTINUITY\" block before any shots. Character, location and light are described once and in detail; the shots do not repeat them and only cover camera and action. When descriptions are repeated with small differences, a model may produce a different person in each shot.",
        "Each shot heading carries three pieces of information: the time range, the shot size and its job in the story (setup, work, payoff). Sizes tighten from wide to close and the lenses follow: 24mm, 50mm, 85mm. This is classic editing logic: the viewer sees where they are, then what is being done, then why it matters.",
        "\"Hard cuts\" and the \"dissolves or morphing transitions\" entry in the avoid list work together. Models tend to produce soft transitions or morphs between shots, so the wish for a hard cut needs saying in two places. The sound block is for models that generate audio; the others ignore it.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video, tek üretimde çok planlı", "Text-to-video, multi-shot in one generation"),
      set("Süre", "Duration", "10 saniye; daha kısa kliplerde zaman aralıklarını orantılı küçült", "10 seconds; scale the time ranges down for shorter clips"),
      set("En-boy oranı", "Aspect ratio", "9:16 sosyal medya için, 16:9 film için", "9:16 for social, 16:9 for a film"),
      set("Ses", "Sound", "Model destekliyorsa açık; müziği kurguda ekle", "On where the model supports it; add music in the edit"),
    ],
    variables: [
      v("CHARACTER DESCRIPTION", "Yaş, saç, kıyafet, belirgin bir ayrıntı: \"a woman in her forties with short grey hair, a navy linen apron over a white shirt\".", "Age, hair, clothing, one distinctive detail: \"a woman in her forties with short grey hair, a navy linen apron over a white shirt\"."),
      v("LOCATION DESCRIPTION", "Tek bir mekân: \"a small ceramics studio with wooden shelves of unglazed pots and a large window\".", "A single location: \"a small ceramics studio with wooden shelves of unglazed pots and a large window\"."),
      v("OPENING ACTION", "Kurulum hareketi: \"switches on a lamp and sits down at the wheel\".", "The setup action: \"switches on a lamp and sits down at the wheel\"."),
      v("MAIN ACTION", "Ana iş: \"shapes a bowl on the spinning wheel with wet hands\".", "The main work: \"shapes a bowl on the spinning wheel with wet hands\"."),
      v("PAYOFF MOMENT", "Sonuç ânı: \"The finished bowl sits on the wheel as it slows to a stop\".", "The payoff: \"The finished bowl sits on the wheel as it slows to a stop\"."),
    ],
    tips: {
      tr: [
        "Tek promptta çok planlı üretimi her model desteklemez. Seçtiğin modelin bu özelliği sunduğunu güncel dokümantasyonundan kontrol et. Desteklemiyorsa her \"SHOT\" bloğunu \"CONTINUITY\" bloğuyla birlikte ayrı bir prompt olarak çalıştır ve kurguda birleştir.",
        "En sık hata: üçüncü planda karakterin yüzünün değişmesi. Karakter tarifine ayırt edici ama basit bir ayrıntı ekle (gözlük, belirgin renkli bir atkı). Model bu tür çapalara tutunur.",
        "Zaman aralıkları kesin bir komut değil, bir orandır. Model 3-4-3 yerine 2-5-3 verebilir. Kesin süre gerekiyorsa planları ayrı üret.",
        "Üç plandan fazlasını 10 saniyeye sığdırmaya çalışma. Plan başına üç saniyenin altı, izleyicinin ne gördüğünü anlamasına yetmez.",
        "Hikâyeyi önce tek cümleyle yaz: \"biri gelir, bir şey yapar, sonuç görünür\". Bu cümleyi kuramıyorsan promptu da kuramazsın.",
      ],
      en: [
        "Not every model supports several shots from one prompt. Check the current documentation of the model you choose for this feature. If it is not supported, run each \"SHOT\" block as its own prompt together with the \"CONTINUITY\" block and join them in the edit.",
        "The usual failure is the character's face changing in the third shot. Add a distinctive but simple detail to the character description (glasses, a scarf in a clear colour). Models hold on to anchors like that.",
        "The time ranges are a proportion, not a strict command. A model may give 2-5-3 instead of 3-4-3. If exact timing matters, generate the shots separately.",
        "Do not try to fit more than three shots into 10 seconds. Under three seconds a shot does not give the viewer time to read it.",
        "Write the story as one sentence first: \"someone arrives, does something, the result shows\". If you cannot write that sentence, the prompt will not hold either.",
      ],
    },
    generator: gen({
      subject: "a woman in her forties with short grey hair, a navy linen apron over a white shirt",
      environment: "a small ceramics studio with wooden shelves of unglazed pots and a large window",
      action: "she sits down at the wheel, shapes a bowl with wet hands, and looks up as the finished bowl slows to a stop",
      timeOfDay: "morning",
      mood: "calm",
      style: "cinematic-film",
      camera: ["static", "push-in"],
      lens: "50mm",
      lighting: ["soft-shadows", "cinematic"],
      format: "9:16",
      duration: 10,
      motion: 3,
      cameraSpeed: "slow",
      realism: 5,
      characterConsistency: true,
      multiScene: true,
      scenes: [
        "0-3s, static wide shot on 24mm: she enters from the right, switches on a lamp and sits down at the wheel",
        "3-7s, medium shot on 50mm with a slow push-in: she shapes a bowl on the spinning wheel with wet hands",
        "7-10s, close-up on 85mm: the finished bowl slows to a stop, she looks up with a small satisfied smile",
      ],
      sound: "room tone, natural sounds of the action, no music, no dialogue",
      negative: "different face or outfit between shots, dissolves, morphing transitions, text, extra people",
    }),
  },
  {
    ...base,
    key: "v-first-last-frame-staging",
    category: "ai-video",
    slug: { tr: "ilk-kare-son-kare-bos-odadan-dosenmis-odaya", en: "first-last-frame-empty-to-furnished-room" },
    title: { tr: "İlk kare, son kare: boş odadan döşenmiş odaya", en: "First frame, last frame: empty room to furnished" },
    seoTitle: { tr: "İlk kare son kare video promptu: oda dönüşümü", en: "First and last frame video prompt: room staging" },
    description: {
      tr: "İki görsel arasındaki geçişi tarif eden prompt: boş oda ilk kare, döşenmiş oda son kare. Mobilyalar sırayla yerine oturur, oda ve kamera sabit kalır.",
      en: "A prompt that describes the bridge between two images: empty room first, furnished room last. Furniture settles in turn; room and camera stay fixed.",
    },
    topics: ["ai-video", "prompting", "real-estate", "architecture"],
    models: ["Kling", "Veo", "Seedance", "Runway"],
    purpose: {
      tr: "İlk ve son karesi belli olan bir dönüşüm planı üretmek için. Örnek: aynı açıdan boş ve döşenmiş iki render arasında, mobilyaların yerine oturduğu bir geçiş.",
      en: "For a transformation shot whose first and last frames are fixed. Example: a transition between an empty and a furnished render from the same angle, with the furniture settling into place.",
    },
    prompt: `First frame: the provided image of an empty [ROOM DESCRIPTION].
Last frame: the provided image of the same room, fully furnished in [FURNITURE STYLE].

Describe only the transition between them:

The camera is locked off and identical in both frames. The room itself never changes: the walls, floor, windows, ceiling and the view outside stay exactly as they are.

Over the length of the clip the furniture arrives in a clear order, each piece gliding in from just outside the frame and settling gently into its final position with a slight, soft bounce: first the rug unrolls across the floor, then the largest pieces [LARGE PIECES], then the smaller ones [SMALL PIECES], and finally the lamps switch on and the curtains fall into place.

Each object is solid and keeps its true shape and size from the moment it appears. The daylight stays constant, and shadows appear under each piece as it lands.

Pacing: steady and unhurried, finishing half a second before the end so the last frame holds still.

Avoid: furniture morphing out of the floor or walls, objects melting into each other, the room stretching, camera movement, people, flicker.`,
    explanation: {
      tr: [
        "İlk ve son kare verildiğinde modelin iki uç noktası zaten bellidir. Promptun işi görselleri yeniden anlatmak değil, aradaki yolu tarif etmektir. \"Describe only the transition between them\" satırı bunu açıkça söyler ve promptun geri kalanı yalnızca nasıl sorusuna yanıt verir.",
        "En önemli karar, dönüşümün biçimidir. Tarif edilmezse model iki görseli birbirine eritir: mobilyalar zeminden kabarır, duvarlar dalgalanır. Burada bunun yerine fiziksel bir hareket istenir: her parça kadrajın dışından süzülerek gelir ve hafif bir esnemeyle yerine oturur. Sıra da verilir (halı, büyük parçalar, küçük parçalar, lambalar), böylece geçiş bir koreografi gibi okunur.",
        "\"The room itself never changes\" cümlesi ve sayılan ögeler (duvar, zemin, pencere, tavan, dış manzara) sabit kalacak çerçeveyi tanımlar. Son yarım saniyenin sabit bırakılması, son karenin verilen görselle tam örtüşmesine yardım eder ve kurguda temiz bir bitiş sağlar.",
      ],
      en: [
        "With a first and a last frame supplied, the model already has both end points. The prompt's job is not to describe the images again but to describe the path between them. The line \"Describe only the transition between them\" says so directly, and the rest of the prompt answers only the question of how.",
        "The key decision is the form of the transformation. Left undescribed, the model dissolves one image into the other: furniture swells out of the floor and walls ripple. Here a physical motion is requested instead: each piece glides in from outside the frame and settles with a slight bounce. An order is given too (rug, large pieces, small pieces, lamps), so the transition reads as choreography.",
        "\"The room itself never changes\" and the items listed after it (walls, floor, windows, ceiling, the view outside) define the frame that must stay fixed. Leaving the last half second still helps the final frame match the supplied image and gives a clean out point in the edit.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Image-to-video, ilk ve son kare birlikte", "Image-to-video with both a first and a last frame"),
      set("Görseller", "Images", "Aynı kamera açısı, aynı oran, aynı ışık; yalnızca mobilya farklı", "Same camera angle, same ratio, same light; only the furniture differs"),
      set("Süre", "Duration", "5 ile 8 saniye", "5 to 8 seconds"),
      set("En-boy oranı", "Aspect ratio", "İki görselin ortak oranı", "The ratio the two images share"),
    ],
    variables: [
      v("ROOM DESCRIPTION", "Odanın türü: \"living room with oak flooring and floor-to-ceiling windows\".", "The room: \"living room with oak flooring and floor-to-ceiling windows\"."),
      v("FURNITURE STYLE", "Son karedeki döşeme tarzı: \"a warm contemporary style with natural fabrics\".", "The furnishing style in the last frame: \"a warm contemporary style with natural fabrics\"."),
      v("LARGE PIECES", "Parantez içinde büyük parçalar: \"(the sofa, the dining table and the bookshelf)\". Son karede ne varsa onu yaz.", "The large pieces in brackets: \"(the sofa, the dining table and the bookshelf)\". Name what the last frame shows."),
      v("SMALL PIECES", "Küçük parçalar: \"(the armchair, the coffee table, the plants and the cushions)\".", "The small pieces: \"(the armchair, the coffee table, the plants and the cushions)\"."),
    ],
    tips: {
      tr: [
        "Bu prompt ilk ve son kare özelliğine dayanır. Seçtiğin modelin ikisini birlikte kabul ettiğini güncel dokümantasyonundan kontrol et; yalnızca başlangıç karesi alan bir modelde sonuç verilen son kareyle örtüşmez.",
        "En sık hata: iki görsel arasında küçük bir açı ya da perspektif farkı olması. Model bu farkı kamera hareketi olarak çözer ve oda kayar. İki görseli aynı sahneden, aynı kamerayla al; en güvenlisi döşenmiş renderdan mobilyayı kaldırarak boş hâli üretmektir.",
        "Mobilyalar hâlâ eriyerek beliriyorsa parça sayısını azalt ve sırayı kısalt. Sekiz parçanın tek tek gelmesi 5 saniyeye sığmaz.",
        "Aynı yapı başka dönüşümlerde de çalışır: kaba inşaattan bitmiş daireye, gündüzden geceye, boş araziden peyzaja. Sabit kalanı ve değişenin sırasını yeniden yazman yeterli.",
      ],
      en: [
        "This prompt depends on first and last frame control. Check the current documentation of the model you choose to confirm it accepts both; on a model that takes only a start frame, the result will not land on your last image.",
        "The usual failure is a small difference in angle or perspective between the two images. The model resolves it as camera movement and the room slides. Take both images from the same scene with the same camera; the safest route is to make the empty version by removing furniture from the furnished render.",
        "If furniture still melts into existence, reduce the number of pieces and shorten the order. Eight pieces arriving one by one do not fit into 5 seconds.",
        "The same structure works for other transformations: bare shell to finished flat, day to night, empty plot to landscaped garden. Rewrite what stays fixed and the order of what changes.",
      ],
    },
    generator: gen({
      subject: "a living room with oak flooring and floor-to-ceiling windows",
      environment: "the same room in both frames, walls, floor, windows and view unchanged",
      action: "furniture glides in from outside the frame in order and settles into place: rug, sofa and dining table, then armchair, plants and cushions, then the lamps switch on",
      timeOfDay: "morning",
      mood: "playful",
      style: "architectural-viz",
      camera: ["static"],
      lens: "24mm",
      lighting: ["daylight", "soft-shadows"],
      format: "16:9",
      duration: 8,
      motion: 3,
      cameraSpeed: "medium",
      realism: 5,
      architecturalConsistency: true,
      objectConsistency: true,
      startFrame: "the provided image of the empty living room",
      endFrame: "the provided image of the same room fully furnished in a warm contemporary style",
      negative: "furniture morphing out of the floor or walls, objects melting into each other, the room stretching, camera movement, people, flicker",
    }),
  },

  // ── Cinematic ───────────────────────────────────────────────────────────
  {
    ...base,
    key: "v-night-street-rain",
    category: "cinematic",
    slug: { tr: "yagmurlu-gece-sokagi-sinematik-sahne", en: "rainy-night-street-cinematic-scene" },
    title: { tr: "Yağmurlu gece sokağı: karanlık sinematik sahne", en: "Rainy night street: a moody cinematic scene" },
    seoTitle: { tr: "Gece sokak sahnesi sinematik video promptu", en: "Cinematic night street video prompt with rain" },
    description: {
      tr: "Yağmur sonrası ıslak bir sokakta yürüyen tek bir figür için atmosferik prompt: pratik ışık kaynakları, anamorfik bakış, yavaş takip.",
      en: "An atmospheric prompt for a single figure walking a wet street after rain: practical light sources, an anamorphic look and a slow follow.",
    },
    topics: ["cinematic", "ai-video", "camera", "color"],
    models: ["Veo", "Sora", "Kling", "Seedance", "Runway"],
    purpose: {
      tr: "Bir filmin ya da klibin tonunu kuran atmosferik bir gece planı için. Hikâye anlatmaz, bir ruh hâli kurar: yalnızlık, bekleyiş, şehir.",
      en: "For an atmospheric night shot that sets the tone of a film or music video. It does not tell a story; it builds a mood: solitude, waiting, the city.",
    },
    prompt: `A lone figure in [CHARACTER WARDROBE] walks away from the camera down a narrow street in [CITY OR DISTRICT TYPE] just after heavy rain, late at night. Unhurried steps, hands in pockets, seen from behind and never turning around.

The street: wet cobblestones that mirror every light, shuttered shopfronts, a single open [LIT PLACE] spilling warm light onto the pavement, steam rising from a grate, thin rain still falling through the beams of the street lamps.

Camera: follows behind at a slow walking pace, low at hip height, on an anamorphic lens. Oval bokeh in the background lights, faint horizontal flares from the lamps, the figure held in the centre third of the frame.

Light: only the sources that exist in the scene. Sodium-orange street lamps, [ACCENT COLOUR] light from a sign reflected in the puddles, deep shadows left truly dark. The figure is mostly a silhouette with a thin rim of light on the shoulders.

Texture: fine film grain, slight halation around bright lights, muted colour with one warm and one cool tone.

Avoid: a daylight-bright exposure, crowds, readable sign text, cars, a visible face, fast camera moves, a glossy over-clean look.`,
    explanation: {
      tr: [
        "Prompt figürle başlar ama onu bilinçli olarak anonim bırakır: arkadan görülür, dönmez, yüzü yoktur. Bunun iki nedeni var. Atmosfer planında yüz dikkati dağıtır; ayrıca yüz göstermeyen bir figür, modellerin en zayıf olduğu yerlerden birini (tutarlı yüz) devre dışı bırakır.",
        "Sokak bölümü ışığı yansıtacak ve taşıyacak yüzeyleri sayar: ıslak parke taşı, kapalı kepenkler, tek bir açık mekândan taşan sıcak ışık, ızgaradan yükselen buhar, lamba ışığında görünen ince yağmur. Gece sahnesini karanlık değil derin gösteren şey bu katmanlardır.",
        "Işık bölümünün ilk cümlesi kuralı koyar: yalnızca sahnede var olan kaynaklar. Sokak lambasının turuncusu ve bir tabeladan gelen tek vurgu rengi. \"Deep shadows left truly dark\" ifadesi kritik; modeller gece sahnelerini fazla aydınlatmaya yatkındır ve yasaklar listesi de bunu ayrıca anar. Anamorfik lens satırı oval bokeh ve yatay parlamayla sinema dokusunu verir; doku satırı gren ve halasyonla bunu tamamlar.",
      ],
      en: [
        "The prompt starts with the figure and deliberately keeps them anonymous: seen from behind, never turning, no face. There are two reasons. A face pulls attention in an atmosphere shot, and a figure without one sidesteps something models are weak at (a consistent face).",
        "The street block lists surfaces that reflect and carry light: wet cobblestones, closed shutters, warm light spilling from one open place, steam from a grate, thin rain visible in the lamp beams. Those layers are what make a night scene look deep instead of just dark.",
        "The first sentence of the lighting block sets the rule: only sources that exist in the scene. The orange of the street lamps and a single accent colour from a sign. \"Deep shadows left truly dark\" is critical, because models tend to overlight night scenes, and the avoid list says so again. The anamorphic line supplies the cinema texture through oval bokeh and horizontal flares; the texture line completes it with grain and halation.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video", "Text-to-video"),
      set("En-boy oranı", "Aspect ratio", "21:9 varsa; yoksa 16:9 üretip kurguda sinemaskop kırp", "21:9 where available; otherwise generate 16:9 and crop to widescreen in the edit"),
      set("Süre", "Duration", "6 ile 8 saniye", "6 to 8 seconds"),
      set("Kare hızı", "Frame rate", "24 fps", "24 fps"),
      set("Ses", "Sound", "Model destekliyorsa: yağmur damlaları, uzak şehir uğultusu, ıslak zeminde adımlar", "If supported: dripping rain, distant city hum, footsteps on wet stone"),
    ],
    variables: [
      v("CHARACTER WARDROBE", "Siluet veren bir kıyafet: \"a long dark overcoat with the collar up\".", "Clothing that gives a silhouette: \"a long dark overcoat with the collar up\"."),
      v("CITY OR DISTRICT TYPE", "Sokak dokusu: \"an old port district\", \"a hillside neighbourhood with steep lanes\". Belirli bir mekân adı gerekmez.", "The street fabric: \"an old port district\", \"a hillside neighbourhood with steep lanes\". A specific place name is not needed."),
      v("LIT PLACE", "Açık kalan tek yer: \"tea house\", \"late-night bakery\", \"corner kiosk\".", "The one place still open: \"tea house\", \"late-night bakery\", \"corner kiosk\"."),
      v("ACCENT COLOUR", "Tek vurgu rengi: \"teal\", \"deep red\", \"magenta\".", "A single accent colour: \"teal\", \"deep red\", \"magenta\"."),
    ],
    tips: {
      tr: [
        "En sık hata: sahnenin fazla aydınlık ve temiz çıkması. \"Underexposed by one stop\" ve \"most of the frame is in shadow\" ifadelerini ışık bölümüne ekle.",
        "Tabela yazıları anlamsız harflere döner. \"Readable sign text\" yasağı bunu azaltır; tamamen kurtulmak için tabelayı kadraj dışına al ve yalnızca ışığının yansımasını iste.",
        "Vurgu rengini tek tut. İki üç neon rengi birden istemek sahneyi bilim kurgu görseline çevirir ve gerçeklik hissi kaybolur.",
        "Figür kameraya dönüyorsa \"the camera never sees the face\" cümlesini ekle ve yürüyüşü kısalt; uzun kliplerde model bir olay yaratmak ister.",
      ],
      en: [
        "The usual failure is a scene that comes out too bright and clean. Add \"underexposed by one stop\" and \"most of the frame is in shadow\" to the lighting block.",
        "Sign lettering turns into nonsense characters. The \"readable sign text\" ban reduces it; to be rid of it, move the sign out of frame and ask only for the reflection of its light.",
        "Keep to one accent colour. Asking for two or three neon colours turns the scene into a science fiction image and the realism goes.",
        "If the figure turns to the camera, add \"the camera never sees the face\" and shorten the walk; in longer clips a model wants to make something happen.",
      ],
    },
    generator: gen({
      subject: "a lone figure in a long dark overcoat with the collar up, seen from behind",
      environment: "a narrow street in an old port district just after heavy rain, wet cobblestones, shuttered shopfronts, one open tea house spilling warm light",
      action: "walks away from the camera with unhurried steps, never turning around, steam rises from a grate, thin rain falls through the lamp beams",
      timeOfDay: "night",
      weather: "rain",
      mood: "mysterious",
      style: "cinematic-film",
      camera: ["tracking"],
      lens: "anamorphic",
      lighting: ["night", "neon", "cinematic"],
      format: "21:9",
      duration: 8,
      fps: "24",
      motion: 2,
      cameraSpeed: "slow",
      realism: 5,
      sound: "dripping rain, distant city hum, footsteps on wet stone",
      negative: "daylight-bright exposure, crowds, readable sign text, cars, a visible face, fast camera moves, glossy over-clean look",
    }),
  },
  {
    ...base,
    key: "v-macro-to-wide-nature",
    category: "cinematic",
    slug: { tr: "makrodan-genis-plana-doga-acilisi", en: "macro-to-wide-nature-reveal" },
    title: { tr: "Makrodan geniş plana doğa açılışı", en: "Macro-to-wide nature reveal" },
    seoTitle: { tr: "Makrodan genişe doğa video promptu", en: "Macro-to-wide nature reveal video prompt" },
    description: {
      tr: "Bir çiy damlasından başlayıp bütün vadiyi açan tek planlık geri çekilme için prompt. Ölçek, üç aşamada ve tek bir kesintisiz hareketle değişir.",
      en: "A prompt for a single pull-back that starts on a dew drop and opens onto the whole valley. Scale changes in three stages within one unbroken move.",
    },
    topics: ["cinematic", "ai-video", "camera", "photography"],
    models: ["Veo", "Sora", "Kling", "Seedance"],
    purpose: {
      tr: "Küçük bir ayrıntıdan büyük bir manzaraya açılan, ölçek değişimiyle etki yaratan bir açılış planı için. Doğa, turizm ve sürdürülebilirlik temalı işlerde giriş planı olarak kullanılır.",
      en: "For an opening shot that works through a change of scale, from a small detail out to a large landscape. Used as an opener in nature, travel and sustainability pieces.",
    },
    prompt: `One continuous shot that travels from extreme close-up to a vast landscape, with no cuts.

Stage 1, macro: the frame is filled by [MACRO SUBJECT], razor sharp, with the world behind it a soft wash of green and gold. A tiny movement: [MICRO ACTION].

Stage 2, pull-back: the camera glides backward and upward, slowly at first and then gathering speed. The macro subject shrinks into its surroundings: first the whole plant, then the patch of ground around it, then the edge of [MID-SCALE SETTING].

Stage 3, wide: the camera keeps rising and comes to rest high above [LANDSCAPE], the starting point now an invisible speck in the foreground. Hold the wide view for the last two seconds.

Light: sunrise. Low sun from the right, mist lying in the low ground, long shadows, dew glinting everywhere.

Depth of field grows with the move: paper-thin at the start, deep and sharp from front to back by the end.

Look: photoreal natural history footage, true colour, no stylisation. Avoid: cuts or dissolves, a sudden jump in scale, the landscape changing into a different place mid-move, insects or animals morphing, lens dirt, text.`,
    explanation: {
      tr: [
        "Bu planın zorluğu, tek bir harekette çok büyük bir ölçek farkını geçmektir. Prompt bunu üç aşamaya böler ve her aşamada kadrajda ne olduğunu söyler: önce damla, sonra bitki ve çevresindeki zemin, en son bütün manzara. Ara aşama en önemlisidir; o olmazsa model makrodan genişe sıçrar ya da iki ayrı görüntüyü birbirine eritir.",
        "Hareketin hızı da tarif edilir: yavaş başlar, hız kazanır ve geniş planda durur. Gerçek bir kamera hareketinin ivmesi vardır; sabit hızlı bir geri çekilme mekanik görünür. Son iki saniyenin sabit tutulması izleyiciye manzarayı okuma zamanı verir.",
        "Alan derinliği satırı bu promptu sıradan bir geri çekilmeden ayırır. Makroda netlik kâğıt inceliğindedir, geniş planda her şey nettir. Bunu yazmazsan model makro bulanıklığını geniş plana taşıyabilir ve manzara minyatür gibi görünür.",
      ],
      en: [
        "The difficulty of this shot is crossing a very large change of scale in one move. The prompt splits it into three stages and says what is in frame at each: first the drop, then the plant and the ground around it, finally the whole landscape. The middle stage matters most; without it the model jumps from macro to wide, or dissolves two separate images into each other.",
        "The speed of the move is described as well: it starts slowly, gathers pace and comes to rest on the wide view. A real camera move has acceleration; a pull-back at constant speed looks mechanical. Holding the last two seconds gives the viewer time to read the landscape.",
        "The depth of field line is what separates this prompt from an ordinary pull-back. In macro, focus is paper-thin; in the wide view everything is sharp. Leave that out and the model may carry macro blur into the wide shot, which makes the landscape look like a miniature.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video", "Text-to-video"),
      set("En-boy oranı", "Aspect ratio", "16:9", "16:9"),
      set("Süre", "Duration", "8 ile 10 saniye; kısa kliplerde ölçek geçişi sıçrar", "8 to 10 seconds; the scale change jumps in short clips"),
      set("Hareket şiddeti", "Motion strength", "Orta üstü", "Upper-middle"),
    ],
    variables: [
      v("MACRO SUBJECT", "Başlangıç ayrıntısı: \"a single dew drop hanging from the tip of a fern leaf\".", "The starting detail: \"a single dew drop hanging from the tip of a fern leaf\"."),
      v("MICRO ACTION", "Çok küçük bir hareket: \"the drop trembles and catches the first sunlight\".", "A very small motion: \"the drop trembles and catches the first sunlight\"."),
      v("MID-SCALE SETTING", "Ara ölçek: \"a forest clearing\", \"a terraced tea garden\".", "The middle scale: \"a forest clearing\", \"a terraced tea garden\"."),
      v("LANDSCAPE", "Son manzara: \"a deep green valley with a river winding through it and mountains beyond\".", "The final landscape: \"a deep green valley with a river winding through it and mountains beyond\"."),
    ],
    tips: {
      tr: [
        "En sık hata: ikinci aşamada görünmez bir kesme ya da erime. Ara ölçeği daha somut yaz ve damlanın durduğu bitkinin geniş planda da görünen bir türden olmasına dikkat et (eğrelti otu ormanda, çay yaprağı çay bahçesinde).",
        "Geçiş tek üretimde tutmuyorsa ilk ve son kare yöntemine geç: makro kareyi ve geniş kareyi ayrı ayrı görsel olarak üret, bu promptun ikinci aşamasını geçiş tarifi olarak kullan. Özelliğin seçtiğin modelde bulunduğunu güncel dokümantasyonundan kontrol et.",
        "Makro öznede hareketli bir canlı (arı, kelebek) seçme. Ölçek büyürken canlının biçimi bozulur. Damla, tohum, çiçek tozu, kırağı gibi durağan ayrıntılar daha güvenlidir.",
        "Planı tersine çevirerek genişten makroya inen bir kapanış planı elde edebilirsin: klibi kurguda ters oynat. Sis ve çiy ters oynatıldığında genellikle fark edilmez.",
      ],
      en: [
        "The usual failure is an invisible cut or dissolve in the second stage. Make the middle scale more concrete, and choose a plant for the drop that also belongs in the wide view (a fern in a forest, a tea leaf in a tea garden).",
        "If the transition does not hold in one generation, switch to first and last frames: generate the macro frame and the wide frame as separate images and use the second stage of this prompt as the transition description. Check the current documentation to confirm the model you chose has the feature.",
        "Do not pick a moving creature (a bee, a butterfly) as the macro subject. Its form breaks as the scale grows. Still details such as a drop, a seed, pollen or frost are safer.",
        "You can get a closing shot that descends from wide to macro by reversing the clip in the edit. Mist and dew usually pass unnoticed when played backwards.",
      ],
    },
    generator: gen({
      subject: "a single dew drop hanging from the tip of a fern leaf",
      environment: "a forest clearing above a deep green valley with a river winding through it and mountains beyond",
      action: "the drop trembles in the first sunlight, then the camera pulls back and rises until the whole valley is in view",
      timeOfDay: "dawn",
      weather: "fog",
      mood: "epic",
      style: "documentary",
      camera: ["pull-back", "drone-ascending"],
      lens: "macro",
      lighting: ["golden-hour", "volumetric"],
      format: "16:9",
      duration: 10,
      motion: 4,
      cameraSpeed: "medium",
      realism: 5,
      startFrame: "extreme close-up of the dew drop, razor sharp, background a soft wash of green and gold",
      endFrame: "high wide view of the valley at sunrise, sharp from front to back",
      negative: "cuts, dissolves, sudden jump in scale, landscape changing mid-move, morphing insects, lens dirt, text",
    }),
  },
  {
    ...base,
    key: "v-one-take-follow",
    category: "cinematic",
    slug: { tr: "tek-plan-takip-cekimi", en: "one-take-follow-shot" },
    title: { tr: "Tek plan takip çekimi: bir kişinin peşinden", en: "One-take follow shot behind a person" },
    seoTitle: { tr: "Tek plan takip çekimi video promptu", en: "One-take tracking shot video prompt" },
    description: {
      tr: "Bir kişiyi kalabalık bir mekândan açık bir alana kadar kesintisiz izleyen takip planı için prompt. Yol üç bölgeye ayrılır, kamera en sonda öne geçer.",
      en: "A prompt for an unbroken tracking shot that follows a person from a busy space out into the open. The path has three zones; the camera comes round at the end.",
    },
    topics: ["cinematic", "ai-video", "camera", "prompting"],
    models: ["Veo", "Sora", "Kling", "Seedance"],
    purpose: {
      tr: "Bir karakteri ve dünyasını tek planda tanıtmak için. Kamera karakterin arkasından ilerler, mekân değiştikçe atmosfer değişir ve plan karakterin yüzünde biter.",
      en: "For introducing a character and their world in one take. The camera travels behind them, the atmosphere shifts as the space changes, and the shot ends on their face.",
    },
    prompt: `A single unbroken tracking shot, no cuts. The camera follows [CHARACTER DESCRIPTION] from behind at a steady distance of about a metre and a half, at shoulder height, moving at their pace.

The path has three zones, and the character walks through them without stopping:
Zone one, enclosed and busy: [ZONE ONE]. People cross in front of and behind the character; the camera weaves gently to keep them centred.
Zone two, a threshold: [ZONE TWO]. The space narrows and darkens for a moment, and the sound of the first zone falls away.
Zone three, open and quiet: [ZONE THREE]. The frame opens up and light floods in.

In the last two seconds the character slows and stops. The camera keeps moving, arcs around their right shoulder and settles on a medium close-up of their face in profile as they look out at the view.

Camera feel: a stabilised gimbal with a slight human float, 35mm lens, the character sharp and the surroundings falling softly out of focus.

Light: natural and motivated by each zone, with the exposure adapting at the threshold.

Keep the character's clothing, hair and build identical from start to finish. Avoid: cuts, the character changing into someone else after the dark threshold, bystanders staring at the camera, warped faces in the crowd, speed ramps, text.`,
    explanation: {
      tr: [
        "Tek plan çekimde hikâyeyi kesmeler değil mekân anlatır. Bu yüzden prompt yolu üç bölgeye ayırır ve her bölgeye bir karakter verir: kapalı ve kalabalık, dar ve karanlık bir eşik, açık ve sessiz. Kontrast kasıtlıdır; izleyici bir yerden başka bir yere geçildiğini kesme olmadan hisseder.",
        "Kameranın karaktere bağlanma biçimi sayılarla yazıldı: arkadan, yaklaşık bir buçuk metre mesafe, omuz hizası, karakterin hızında. \"Weaves gently to keep them centred\" ifadesi kalabalıkta kameranın ne yapacağını söyler. Bitiş ayrıca tarif edilir: karakter durur, kamera durmaz, sağ omzun çevresinden dolanır ve profilde yakın plana yerleşir. Sonu tarif edilmeyen bir takip planı genellikle hiçbir yere varmadan biter.",
        "Eşik bölgesi en riskli andır. Karanlık bir geçitten sonra modeller karakteri farklı biri olarak geri getirebilir. Promptun son bloğu kıyafet, saç ve vücut yapısının aynı kalmasını ister ve bu hatayı yasaklar listesinde adıyla anar.",
      ],
      en: [
        "In a one-take shot the space tells the story, not the cuts. So the prompt splits the path into three zones and gives each a character: enclosed and busy, a narrow dark threshold, open and quiet. The contrast is deliberate; the viewer feels the passage from one place to another without a cut.",
        "How the camera is tied to the character is written in numbers: from behind, about a metre and a half away, at shoulder height, at their pace. \"Weaves gently to keep them centred\" says what the camera does in the crowd. The ending is described separately: the character stops, the camera does not, it arcs around the right shoulder and settles on a close profile. A follow shot with no described ending usually finishes without arriving anywhere.",
        "The threshold is the riskiest moment. After a dark passage a model may bring the character back as someone different. The last block asks for clothing, hair and build to stay the same and names that failure in the avoid list.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video; tutarlı karakter için karakter görseliyle image-to-video", "Text-to-video; image-to-video from a character still for consistency"),
      set("En-boy oranı", "Aspect ratio", "16:9; dikey kullanımda 9:16 karakteri daha iyi taşır", "16:9; for vertical use 9:16 carries the character better"),
      set("Süre", "Duration", "Modelin izin verdiği en uzun süre, tercihen 10 saniye ve üzeri", "The longest the model allows, ideally 10 seconds or more"),
      set("Kamera hızı", "Camera speed", "Yürüme hızında, sabit", "Walking pace, constant"),
    ],
    variables: [
      v("CHARACTER DESCRIPTION", "Arkadan tanınacak bir tarif: \"a young man in a mustard jacket carrying a canvas bag over one shoulder\".", "A description that reads from behind: \"a young man in a mustard jacket carrying a canvas bag over one shoulder\"."),
      v("ZONE ONE", "Kalabalık kapalı alan: \"a covered market with spice stalls and hanging lamps\".", "The busy enclosed space: \"a covered market with spice stalls and hanging lamps\"."),
      v("ZONE TWO", "Eşik: \"a short stone passage with an arched doorway\".", "The threshold: \"a short stone passage with an arched doorway\"."),
      v("ZONE THREE", "Açık alan: \"a quiet waterfront at golden hour with boats moored along the quay\".", "The open space: \"a quiet waterfront at golden hour with boats moored along the quay\"."),
    ],
    tips: {
      tr: [
        "En sık hata: eşikten sonra karakterin kıyafetinin ya da saçının değişmesi. Karaktere arkadan belli olan güçlü bir renk ver (hardal ceket, kırmızı sırt çantası). Renk çapası, yüz tarifinden daha iyi tutunur.",
        "Kısa kliplerde üç bölge sığmaz. 5-6 saniyelik üretimde eşiği sil ve iki bölgeyle çalış.",
        "Kalabalıktaki yüzler bozuluyorsa figüranları azalt ve bulanıklaştır: \"a few passers-by, out of focus\". Net ve kalabalık bir arka plan en zor istektir.",
        "Daha uzun bir plan için klibi bölgelerin sınırında ikiye böl: ilk klibin son karesini ikinci klibin başlangıç karesi yap. Eşiğin karanlığı birleşim yerini gizler. Başlangıç karesi desteğini modelin güncel dokümantasyonundan kontrol et.",
      ],
      en: [
        "The usual failure is the character's clothing or hair changing after the threshold. Give the character a strong colour that reads from behind (a mustard jacket, a red backpack). A colour anchor holds better than a facial description.",
        "Three zones do not fit into a short clip. For a 5-6 second generation, delete the threshold and work with two zones.",
        "If faces in the crowd break, reduce the extras and blur them: \"a few passers-by, out of focus\". A sharp, busy background is the most demanding thing to ask for.",
        "For a longer take, split the clip at a zone boundary: make the last frame of the first clip the start frame of the second. The darkness of the threshold hides the join. Check the model's current documentation for start frame support.",
      ],
    },
    generator: gen({
      subject: "a young man in a mustard jacket carrying a canvas bag over one shoulder",
      environment: "a covered market with spice stalls and hanging lamps, a short stone passage, then a quiet waterfront with boats moored along the quay",
      action: "walks through the market, through the passage and out to the waterfront without stopping, then slows and looks out at the view",
      timeOfDay: "sunset",
      mood: "warm",
      style: "cinematic-film",
      camera: ["tracking", "orbit"],
      lens: "35mm",
      lighting: ["cinematic", "golden-hour"],
      format: "16:9",
      duration: 10,
      motion: 4,
      cameraSpeed: "medium",
      realism: 5,
      characterConsistency: true,
      endFrame: "medium close-up of the character in profile, looking out over the waterfront",
      negative: "cuts, character changing after the dark passage, bystanders staring at the camera, warped faces, speed ramps, text",
    }),
  },

  // ── Camera moves ────────────────────────────────────────────────────────
  {
    ...base,
    key: "v-dolly-zoom-vertigo",
    category: "camera-moves",
    slug: { tr: "vertigo-efekti-dolly-zoom", en: "vertigo-effect-dolly-zoom" },
    title: { tr: "Vertigo efekti: dolly zoom planı", en: "The vertigo effect: a dolly zoom shot" },
    seoTitle: { tr: "Vertigo (dolly zoom) video promptu", en: "Dolly zoom (vertigo effect) video prompt" },
    description: {
      tr: "Dolly zoom için prompt: özne kadrajda aynı boyda kalır, arkasındaki mekân uzar ya da sıkışır. Etkinin mekaniği modele adım adım anlatılır.",
      en: "A dolly zoom prompt: the subject stays the same size in frame while the space behind stretches or compresses. The mechanics are spelled out for the model.",
    },
    topics: ["camera", "ai-video", "cinematic", "prompting"],
    models: ["Veo", "Kling", "Sora", "Runway", "Seedance"],
    purpose: {
      tr: "Bir karakterin fark ediş, şok ya da karar ânını görsel olarak vurgulamak için. Özne sabit kalırken dünyanın onun çevresinde bükülmesi bu duyguyu verir.",
      en: "For giving visual weight to a character's moment of realisation, shock or decision. The world bending around a subject who stays fixed is what carries that feeling.",
    },
    prompt: `Dolly zoom (vertigo effect) on [SUBJECT DESCRIPTION], who stands completely still in the middle of [LOCATION WITH DEPTH], facing the camera, framed from the chest up.

The mechanics: the camera physically moves [DOLLY DIRECTION] the subject along a straight line while the lens zooms in the opposite direction at a matching rate. As a result the subject stays exactly the same size and in the same position in the frame for the whole shot, while the background changes dramatically: the lines of the location behind them appear to stretch or compress and the perspective warps.

The subject does not move, apart from a slow change of expression: [EXPRESSION CHANGE]. Eyes stay locked on a point just beside the lens.

The background must have strong converging lines for the effect to read: walls, columns, lights or trees receding in rows toward a vanishing point directly behind the subject's head.

Speed: smooth and continuous over the full clip, with no pause and no reversal.

Light: [LIGHTING], steady throughout.

Avoid: the subject growing or shrinking in frame, a plain zoom or a plain push-in, a handheld wobble, a tilted horizon, the face distorting, cuts.`,
    explanation: {
      tr: [
        "\"Dolly zoom\" terimini yazmak çoğu zaman yetmez; modeller bunu düz bir zoom ya da düz bir yaklaşma olarak çözebilir. Bu yüzden prompt etkinin mekaniğini anlatır: kamera fiziksel olarak bir yöne hareket eder, lens aynı oranda ters yöne zoom yapar. Hemen ardından sonucu da söyler: özne kadrajda aynı boyda kalır, arka plan değişir. Model hem nedeni hem de beklenen görüntüyü okur.",
        "Etkinin görünmesi için derinlik çizgileri şarttır. Düz bir duvarın önünde dolly zoom fark edilmez. Prompt bunu ayrı bir paragrafta ister: öznenin başının tam arkasındaki kaçış noktasına doğru sıralanan duvarlar, kolonlar, ışıklar ya da ağaçlar.",
        "Özne bilerek hareketsiz tutulur ve yalnızca yüz ifadesi değişir. Hareket eden bir öznede boyutun sabit kalıp kalmadığı anlaşılmaz. Yasaklar listesi en olası iki yanlış çözümü adıyla sayar: \"a plain zoom or a plain push-in\".",
      ],
      en: [
        "Writing the term \"dolly zoom\" is often not enough; models may resolve it as a plain zoom or a plain push-in. So the prompt explains the mechanics: the camera physically moves one way while the lens zooms the other at a matching rate. It then states the result: the subject stays the same size in frame and the background changes. The model reads both the cause and the picture expected.",
        "The effect needs depth lines to show. A dolly zoom in front of a flat wall goes unnoticed. The prompt asks for this in its own paragraph: walls, columns, lights or trees in rows receding to a vanishing point right behind the subject's head.",
        "The subject is kept still on purpose and only the expression changes. With a moving subject you cannot tell whether the size is holding. The avoid list names the two most likely wrong answers: \"a plain zoom or a plain push-in\".",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video ya da öznenin görseliyle image-to-video", "Text-to-video, or image-to-video from a still of the subject"),
      set("En-boy oranı", "Aspect ratio", "16:9 ya da 21:9; derinlik çizgileri yatay kadrajda daha iyi okunur", "16:9 or 21:9; depth lines read better in a horizontal frame"),
      set("Süre", "Duration", "5 saniye", "5 seconds"),
      set("Hareket şiddeti", "Motion strength", "Orta üstü; düşük ayarda etki neredeyse görünmez", "Upper-middle; at low settings the effect is barely visible"),
    ],
    variables: [
      v("SUBJECT DESCRIPTION", "Özne: \"a woman in her thirties in a grey coat\".", "The subject: \"a woman in her thirties in a grey coat\"."),
      v("LOCATION WITH DEPTH", "Derinliği olan mekân: \"a long hospital corridor\", \"an avenue of plane trees\", \"an underground car park with rows of lights\".", "A location with depth: \"a long hospital corridor\", \"an avenue of plane trees\", \"an underground car park with rows of lights\"."),
      v("DOLLY DIRECTION", "\"toward\" ya da \"away from\". Yaklaşırken arka plan uzaklaşır ve genişler; uzaklaşırken arka plan özneye doğru sıkışır.", "\"toward\" or \"away from\". Moving in makes the background recede and widen; moving out makes it close in on the subject."),
      v("EXPRESSION CHANGE", "İfadedeki değişim: \"calm turns to quiet alarm\".", "The change of expression: \"calm turns to quiet alarm\"."),
      v("LIGHTING", "Işık: \"cold overhead fluorescent light\", \"soft overcast daylight\".", "The light: \"cold overhead fluorescent light\", \"soft overcast daylight\"."),
    ],
    tips: {
      tr: [
        "En sık hata: modelin düz bir yaklaşma üretmesi ve öznenin kadrajda büyümesi. \"The subject's head stays the same height in the frame from first frame to last\" cümlesini ekle; modele ölçülebilir bir koşul verir.",
        "Hâlâ tutmuyorsa etkiyi kurguda üret: düz ve yavaş bir push-in al, kurgu programında aynı sürede ters yönde ölçekle. Öznenin boyu sabitlenir, perspektif değişimi kalır.",
        "Kaçış noktasını öznenin başının arkasına koy. Çizgiler kadrajın kenarına kaçıyorsa mekân tarifine \"perfectly symmetrical one-point perspective\" ekle.",
        "Bu etkiyi bir filmde en fazla bir kez kullan. Tekrarlandığında anlamını kaybeder.",
      ],
      en: [
        "The usual failure is a plain push-in, with the subject growing in frame. Add \"The subject's head stays the same height in the frame from first frame to last\"; it gives the model a measurable condition.",
        "If it still does not hold, build the effect in the edit: generate a plain slow push-in and scale it the opposite way over the same duration in your editing software. The subject's size locks and the perspective change remains.",
        "Put the vanishing point behind the subject's head. If the lines run off to the edge of the frame, add \"perfectly symmetrical one-point perspective\" to the location description.",
        "Use this effect once in a film at most. Repeated, it loses its meaning.",
      ],
    },
    generator: gen({
      subject: "a woman in her thirties in a grey coat, standing completely still, framed from the chest up",
      environment: "a long hospital corridor with rows of ceiling lights receding to a vanishing point behind her head",
      action: "her expression changes slowly from calm to quiet alarm while the corridor behind her appears to stretch away",
      mood: "dramatic",
      style: "cinematic-film",
      camera: ["vertigo"],
      lens: "35mm",
      lighting: ["cinematic"],
      format: "16:9",
      duration: 5,
      motion: 4,
      cameraSpeed: "medium",
      realism: 5,
      characterConsistency: true,
      negative: "subject growing or shrinking in frame, plain zoom, plain push-in, handheld wobble, tilted horizon, distorted face, cuts",
    }),
  },
  {
    ...base,
    key: "v-whip-pan-two-locations",
    category: "camera-moves",
    slug: { tr: "whip-pan-ile-iki-mekan-gecisi", en: "whip-pan-transition-two-locations" },
    title: { tr: "Whip pan ile iki mekân arasında geçiş", en: "Whip-pan transition between two locations" },
    seoTitle: { tr: "Whip pan geçiş video promptu: iki klip", en: "Whip-pan transition video prompt in two clips" },
    description: {
      tr: "İki ayrı klip olarak üretilen whip pan geçişi: A klibi hızlı bir pan ile biter, B klibi aynı yönde pan ile başlar. Kesme bulanıklığın içinde saklanır.",
      en: "A whip-pan transition generated as two clips: clip A ends on a fast pan, clip B begins on a pan in the same direction. The cut hides inside the blur.",
    },
    topics: ["camera", "ai-video", "social-media", "motion"],
    models: ["Kling", "Veo", "Sora", "Seedance", "Runway"],
    purpose: {
      tr: "Aynı kişiyi ya da ürünü iki farklı mekânda gösteren enerjik bir geçiş için. Seyahat, yaşam tarzı ve sosyal medya videolarında mekân değiştirmenin hızlı bir yoludur.",
      en: "For an energetic transition that shows the same person or product in two different places. In travel, lifestyle and social video it is a quick way to change location.",
    },
    prompt: `Generate these as two separate clips and join them in the edit.

CLIP A, the exit
[SUBJECT DESCRIPTION] in [LOCATION A], medium shot on a 35mm lens, handheld but steady. For the first three seconds the subject [ACTION A] while the camera holds on them. In the final half second the camera whips hard to the right in one fast horizontal pan, and the whole frame smears into horizontal streaks of motion blur. The clip ends inside the blur, with nothing recognisable in the last frames.

CLIP B, the arrival
The clip begins inside the same kind of blur: horizontal streaks, the camera already whipping hard to the right. Within the first half second the pan lands and stops cleanly on [SUBJECT DESCRIPTION] in [LOCATION B], medium shot on a 35mm lens, at the same position and size in the frame as in clip A. The subject [ACTION B] for the rest of the clip while the camera holds.

For both clips: the same pan direction, the same lens, the same shot size and the same subject height in the frame. Natural light that belongs to each location. The blur is purely horizontal, with no rotation and no zoom.

Avoid: a dissolve or morph instead of a pan, a vertical or diagonal whip, the subject visible during the blur, a slow pan, text.`,
    explanation: {
      tr: [
        "Whip pan geçişi aslında bir kurgu numarasıdır: iki ayrı plan, hareket bulanıklığının içinde birbirine kesilir. Prompt bu yüzden tek bir klip yerine iki klip tarif eder. Tek üretimde iki mekân istemek modeli bir mekânı diğerine dönüştürmeye iter; iki ayrı üretim her mekânı temiz verir ve birleşim yerini sen seçersin.",
        "A klibi bulanıklığın içinde biter, B klibi bulanıklığın içinde başlar. İkisinde de \"nothing recognisable\" ve \"already whipping\" gibi ifadelerle, kesme noktasında kadrajda tanınabilir hiçbir şey olmaması istenir. Kesmeyi görünmez yapan budur: izleyici iki bulanık kare arasındaki farkı seçemez.",
        "Ortak kurallar bloğu geçişin tutmasını sağlayan dört eşleşmeyi sayar: pan yönü, lens, plan ölçeği ve öznenin kadrajdaki yüksekliği. Yön aynı olmazsa hareket kırılır; öznenin konumu aynı olmazsa göz sıçrar. Bulanıklığın yalnızca yatay olması da ayrıca yazılır, çünkü dönme ya da zoom içeren bulanıklıklar birbirine oturmaz.",
      ],
      en: [
        "A whip-pan transition is really an editing trick: two separate shots cut together inside motion blur. That is why the prompt describes two clips instead of one. Asking for two locations in one generation pushes the model to morph one into the other; two generations give each location cleanly and let you choose the join.",
        "Clip A ends inside the blur and clip B begins inside it. Phrases such as \"nothing recognisable\" and \"already whipping\" ask for a frame with nothing identifiable at the cut point. That is what makes the cut invisible: a viewer cannot tell two blurred frames apart.",
        "The shared rules block lists the four matches that make the transition hold: pan direction, lens, shot size and the subject's height in the frame. If the direction differs the motion breaks; if the subject's position differs the eye jumps. The blur being purely horizontal is stated as well, because blurs with rotation or zoom do not sit together.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Text-to-video, iki ayrı üretim; aynı kişi için referans görselle", "Text-to-video in two separate runs; with a reference image for the same person"),
      set("Süre", "Duration", "Klip başına 5 saniye", "5 seconds per clip"),
      set("En-boy oranı", "Aspect ratio", "İki klipte aynı: 9:16 ya da 16:9", "The same in both clips: 9:16 or 16:9"),
      set("Kurgu", "Edit", "A klibini bulanıklığın en yoğun karesinde kes, B klibini en yoğun kareden başlat; 2-3 karelik çapraz geçiş birleşimi yumuşatır", "Cut clip A at its densest blur frame and start clip B from its densest; a 2-3 frame cross-dissolve smooths the join"),
    ],
    variables: [
      v("SUBJECT DESCRIPTION", "İki klipte kelimesi kelimesine aynı tarif: \"a woman in her twenties with a red scarf and a denim jacket\".", "The same description word for word in both clips: \"a woman in her twenties with a red scarf and a denim jacket\"."),
      v("LOCATION A", "İlk mekân: \"a small apartment kitchen in the morning\".", "The first location: \"a small apartment kitchen in the morning\"."),
      v("LOCATION B", "İkinci mekân: \"a cliff-top path above the sea at midday\".", "The second location: \"a cliff-top path above the sea at midday\"."),
      v("ACTION A", "İlk hareket: \"zips up her jacket and glances to the right\".", "The first action: \"zips up her jacket and glances to the right\"."),
      v("ACTION B", "İkinci hareket: \"takes a deep breath and smiles at the view\".", "The second action: \"takes a deep breath and smiles at the view\"."),
    ],
    tips: {
      tr: [
        "Promptu yapıştırmadan önce ikiye böl: \"CLIP A\" bloğunu ortak kurallarla birlikte bir üretimde, \"CLIP B\" bloğunu yine ortak kurallarla birlikte ikinci üretimde kullan. En üstteki açıklama satırı senin içindir, modele gönderme.",
        "En sık hata: modelin whip pan yerine yavaş bir pan üretmesi ya da hiç pan yapmaması. Bu durumda pan'ı tamamen kurguya bırak: iki klibi sabit kamerayla üret, kurgu programında her iki uca yatay hareket bulanıklığı ve hızlı bir kaydırma ekle.",
        "Öznenin A klibinin sonunda pan yönüne bakması geçişi motive eder; kamera sanki onun bakışını izler. [ACTION A] içine bir bakış eklemek bunun için yeterlidir.",
        "Aynı kişinin iki klipte de aynı görünmesi için metin tarifi çoğu zaman yetmez. Kişiyi önce tek bir görsel olarak üret ve her iki klipte referans olarak ver; referans görsel desteğini seçtiğin modelin güncel dokümantasyonundan kontrol et.",
      ],
      en: [
        "Split the prompt in two before pasting: use the \"CLIP A\" block with the shared rules in one generation and the \"CLIP B\" block with the shared rules in a second. The instruction line at the top is for you; do not send it to the model.",
        "The usual failure is a slow pan, or no pan at all, in place of a whip. In that case leave the pan to the edit entirely: generate both clips with a fixed camera and add horizontal motion blur and a fast slide to both ends in your editing software.",
        "Having the subject look in the pan direction at the end of clip A motivates the transition; the camera seems to follow their glance. Putting a glance into [ACTION A] is enough.",
        "A text description is often not enough to keep the same person across both clips. Generate the person as one still first and supply it as a reference in both; check the current documentation of the model you choose for reference image support.",
      ],
    },
    generator: gen({
      subject: "a woman in her twenties with a red scarf and a denim jacket",
      environment: "a small apartment kitchen in the morning, then a cliff-top path above the sea at midday",
      action: "she zips up her jacket and glances to the right, the camera whips right into motion blur and lands on her on the cliff path",
      mood: "energetic",
      style: "commercial",
      camera: ["handheld", "whip-pan"],
      lens: "35mm",
      lighting: ["daylight"],
      format: "9:16",
      duration: 5,
      motion: 5,
      cameraSpeed: "fast",
      realism: 5,
      characterConsistency: true,
      multiScene: true,
      scenes: [
        "Clip A: medium shot in the kitchen, she zips up her jacket and glances right, the camera whips hard right and the clip ends inside horizontal motion blur",
        "Clip B: begins inside horizontal motion blur, the pan lands on her on the cliff-top path at the same position and size in frame, she smiles at the view",
      ],
      negative: "dissolve or morph instead of a pan, vertical or diagonal whip, subject visible during the blur, slow pan, text",
    }),
  },
  {
    ...base,
    key: "v-slow-orbit-subject",
    category: "camera-moves",
    slug: { tr: "nesne-etrafinda-yavas-orbit", en: "slow-orbit-around-a-subject" },
    title: { tr: "Bir nesnenin etrafında yavaş orbit", en: "Slow orbit around a subject" },
    seoTitle: { tr: "Orbit kamera hareketi video promptu", en: "Slow orbit camera move video prompt" },
    description: {
      tr: "Sabit duran bir nesnenin etrafında çeyrek tur atan yavaş orbit için satır satır yazılmış prompt: yay açısı, yarıçap, yükseklik ve arka plan paralaksı.",
      en: "A line-by-line prompt for a slow quarter orbit around a stationary subject: arc angle, radius, height and background parallax are each specified.",
    },
    topics: ["camera", "ai-video", "product", "cinematic"],
    models: ["Kling", "Veo", "Runway", "Seedance", "Sora"],
    purpose: {
      tr: "Bir heykeli, maketi, mobilyayı ya da ürünü hacmiyle göstermek için. Orbit, nesnenin biçimini tek bir sabit açının veremeyeceği kadar iyi anlatır.",
      en: "For showing the volume of a sculpture, a scale model, a piece of furniture or a product. An orbit describes the form of an object in a way a single fixed angle cannot.",
    },
    prompt: `Subject: [SUBJECT DESCRIPTION], standing still on [SURFACE], centred in the frame. The subject does not rotate or move.
Setting: [SETTING], with objects at different distances behind the subject so that parallax is visible.
Move: the camera orbits the subject clockwise through a 90-degree arc, from a front three-quarter view to a side view.
Radius: constant, about two metres. The subject stays the same size and stays centred for the whole move.
Height: constant, level with the middle of the subject. The camera stays level, with no rise and no tilt.
Speed: slow and even, with a gentle ease in and ease out.
Lens: 85mm with shallow depth of field. The background slides sideways behind the subject and stays softly out of focus.
Light: [KEY LIGHT] fixed in the scene, so that highlights and shadows travel naturally across the subject's surface as the angle changes.
Surface detail: [MATERIAL DETAIL] rendered crisply, with accurate reflections.
Constant: the subject's shape, proportions, colour and every detail are identical from every angle. The side that comes into view is consistent with the front.
Avoid: the subject spinning like a turntable, changes in design between angles, a warping silhouette, zooming in or out, a wobbling orbit path, added text or logos.`,
    explanation: {
      tr: [
        "Bu prompt bilerek etiketli satırlar hâlinde yazıldı. Orbit geometrik bir harekettir ve her parametresi ayrı ayrı bozulabilir: açı, yarıçap, yükseklik, hız. Her birine ayrı bir satır vermek hem modelin okumasını kolaylaştırır hem de sonuç yanlış çıktığında hangi satırı değiştireceğini gösterir.",
        "İlk satırdaki \"the subject does not rotate\" ifadesi ve yasaklardaki \"spinning like a turntable\" aynı hataya karşıdır. Modeller orbit istendiğinde kamerayı döndürmek yerine nesneyi döndürmeye yatkındır. İkisini ayıran şey arka plandır: kamera dönüyorsa arka plan kayar. \"Setting\" satırı bu yüzden farklı mesafelerde nesneler ister.",
        "Işık satırı ışığın sahnede sabit olduğunu söyler. Kamera döndükçe parlamalar ve gölgeler yüzeyde gezinir; orbit'i gerçek gösteren ayrıntı budur. Yay 90 dereceyle sınırlandı, çünkü model nesnenin görmediği yüzünü uydurmak zorundadır ve tam tur bu uydurmanın en çok bozulduğu yerdir. \"Constant\" satırı da görünür hâle gelen yüzün ön yüzle tutarlı olmasını ister.",
      ],
      en: [
        "The prompt is written as labelled lines on purpose. An orbit is a geometric move and each of its parameters can fail separately: angle, radius, height, speed. Giving each its own line makes it easier for the model to read and shows you which line to change when the result is wrong.",
        "\"The subject does not rotate\" in the first line and \"spinning like a turntable\" in the avoid list guard against the same failure. Asked for an orbit, models tend to rotate the object instead of the camera. What separates the two is the background: if the camera is orbiting, the background slides. That is why the \"Setting\" line asks for objects at different distances.",
        "The light line says the light is fixed in the scene. As the camera travels, highlights and shadows move across the surface, and that detail is what makes an orbit look real. The arc is limited to 90 degrees because the model has to invent the side of the object it has not seen, and a full circle is where that invention breaks most. The \"Constant\" line asks for the newly visible side to agree with the front.",
      ],
    },
    settings: [
      set("Mod", "Mode", "Gerçek bir nesne için image-to-video; konsept için text-to-video", "Image-to-video for a real object; text-to-video for a concept"),
      set("En-boy oranı", "Aspect ratio", "1:1 ya da 4:5 ürün için, 16:9 mekân içindeki nesne için", "1:1 or 4:5 for a product, 16:9 for an object in a space"),
      set("Süre", "Duration", "5 ile 6 saniye", "5 to 6 seconds"),
      set("Hareket şiddeti", "Motion strength", "Orta", "Medium"),
    ],
    variables: [
      v("SUBJECT DESCRIPTION", "Nesne: \"a hand-thrown ceramic vase with a matte white glaze\".", "The object: \"a hand-thrown ceramic vase with a matte white glaze\"."),
      v("SURFACE", "Durduğu yüzey: \"a rough travertine plinth\".", "What it stands on: \"a rough travertine plinth\"."),
      v("SETTING", "Mekân: \"a quiet gallery room with a window, a bench and a doorway in the background\".", "The setting: \"a quiet gallery room with a window, a bench and a doorway in the background\"."),
      v("KEY LIGHT", "Ana ışık: \"soft daylight from a tall window on the left\".", "The key light: \"soft daylight from a tall window on the left\"."),
      v("MATERIAL DETAIL", "Öne çıkacak doku: \"the fine throwing lines and the matte glaze\".", "The texture to bring out: \"the fine throwing lines and the matte glaze\"."),
    ],
    tips: {
      tr: [
        "En sık hata: nesnenin döner tabla üzerindeymiş gibi dönmesi ve arka planın sabit kalması. \"The background visibly slides sideways behind the subject\" cümlesini \"Move\" satırına ekle ve arka plana belirgin bir öge koy (pencere, kapı).",
        "Gerçek bir ürünü gösteriyorsan modelin uydurduğu arka yüz gerçeğiyle örtüşmez. Yayı 45 dereceye indir ya da model destekliyorsa bitiş açısının fotoğrafını son kare olarak ver; ilk ve son kare desteğini güncel dokümantasyondan kontrol et.",
        "Üzerinde yazı ya da logo olan ürünlerde yazı açı değiştikçe bozulur. Yazılı yüz kamerada kalacak şekilde küçük bir yay seç.",
        "Çok parlak ve aynalı yüzeyler (krom, cilalı siyah) yansımada var olmayan bir mekân üretir. Mekânı tarif ederken yansıyacak şeyleri de düşün ya da daha mat bir yüzeyle başla.",
      ],
      en: [
        "The usual failure is the object turning as if on a turntable while the background stays fixed. Add \"The background visibly slides sideways behind the subject\" to the \"Move\" line and put a clear feature in the background (a window, a doorway).",
        "If you are showing a real product, the back the model invents will not match the real one. Cut the arc to 45 degrees, or supply a photo of the end angle as the last frame where the model supports it; check the current documentation for first and last frame support.",
        "On products with lettering or a logo, the lettering breaks as the angle changes. Choose a small arc that keeps the lettered face toward the camera.",
        "Very glossy, mirror-like surfaces (chrome, polished black) generate a room in their reflections that does not exist. Think about what will be reflected when you describe the setting, or start with a more matte surface.",
      ],
    },
    generator: gen({
      subject: "a hand-thrown ceramic vase with a matte white glaze, standing still on a rough travertine plinth",
      environment: "a quiet gallery room with a window, a bench and a doorway in the background",
      action: "the camera orbits clockwise through a 90-degree arc from a front three-quarter view to a side view while the vase stays still and centred",
      timeOfDay: "morning",
      mood: "calm",
      style: "commercial",
      camera: ["orbit", "parallax"],
      lens: "85mm",
      lighting: ["daylight", "soft-shadows"],
      format: "4:5",
      duration: 6,
      motion: 3,
      cameraSpeed: "slow",
      realism: 5,
      objectConsistency: true,
      negative: "subject spinning like a turntable, design changing between angles, warping silhouette, zooming, wobbling orbit path, text, logos",
    }),
  },
];

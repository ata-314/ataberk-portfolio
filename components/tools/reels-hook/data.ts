import type { Lang } from "@/components/tools/social-shared";

// Hook structures for the first seconds of a short vertical video. Slots:
// {topic}, {aud} (audience), {niche}, {proof} (a claim or result the user
// typed, used word for word) and {n} (a number the user typed). A structure
// is used only when every slot it names is filled, so no number or claim is
// ever made up.

export const HOOK_TYPES = ["question", "bold", "mistake", "beforeAfter", "list", "story", "howI", "contrarian"] as const;
export const VIDEO_TYPES = ["tutorial", "bts", "product", "case", "opinion"] as const;
export type HookType = (typeof HOOK_TYPES)[number];
export type VideoType = (typeof VIDEO_TYPES)[number];
export type HookTemplate = { say: string; text: string };

export const HOOKS: Record<Lang, Record<HookType, HookTemplate[]>> = {
  tr: {
    question: [
      { say: "{topic} hakkında en çok sorulan soru ne, biliyor musun?", text: "En çok sorulan soru" },
      { say: "{topic} için doğru yerden mi başlıyorsun?", text: "Doğru yerden mi başlıyorsun?" },
      { say: "{topic} neden bazen beklendiği gibi gitmiyor?", text: "Neden beklendiği gibi gitmiyor?" },
      { say: "{aud} için bir soru: {topic} hakkında emin olduğun şey ne?", text: "{aud} için bir soru" },
      { say: "{topic} denince aklına ilk ne geliyor?", text: "Aklına ilk ne geliyor?" },
    ],
    bold: [
      { say: "{proof}. Nasıl olduğunu anlatayım.", text: "{proof}" },
      { say: "Bence {topic} sanıldığından daha basit. Nedenini göstereyim.", text: "Sanıldığından daha basit" },
      { say: "{topic} hakkında bildiğim en net şeyi söyleyeceğim.", text: "En net hâliyle" },
      { say: "Bence {topic} için önce tek bir şeye odaklanmak gerekiyor.", text: "Önce tek bir şey" },
      { say: "{niche} alanında {topic} hakkında bence az konuşulan bir şey var.", text: "Az konuşulan konu" },
    ],
    mistake: [
      { say: "{topic} hakkında sık gördüğüm bir hata var. Sen de yapıyor olabilirsin.", text: "Sık yapılan hata" },
      { say: "{topic} için ilk adımı atmadan önce bunu izle.", text: "Başlamadan önce izle" },
      { say: "Dur. {topic} için bir sonraki adımdan önce bunu bil.", text: "Önce bunu bil" },
      { say: "{topic} hakkında kaçınman gereken {n} hata.", text: "{n} hata" },
      { say: "{aud} için uyarı: {topic} hakkında bu kısmı atlama.", text: "Bu kısmı atlama" },
    ],
    beforeAfter: [
      { say: "Önce böyleydi. Şimdi böyle. Konu: {topic}.", text: "Önce / Sonra" },
      { say: "Başlangıç noktası buydu. Sonuç: {proof}.", text: "Sonuç: {proof}" },
      { say: "{topic} için önceki hâl ve sonraki hâl. Farkı izle.", text: "Farkı izle" },
      { say: "Aynı iş, iki farklı sonuç. Aradaki fark: {topic}.", text: "Aradaki fark" },
    ],
    list: [
      { say: "{topic} için {n} şey. Sırayla gidiyorum.", text: "{n} şey" },
      { say: "{topic} için bilmen gerekenleri sırayla sayıyorum.", text: "Sırayla sayıyorum" },
      { say: "{topic} hakkında {n} kısa not.", text: "{n} kısa not" },
      { say: "{topic} için kontrol listem. Kaydet, sonra lazım olur.", text: "Kontrol listesi" },
      { say: "{aud} için {n} öneri. Konu: {topic}.", text: "{n} öneri" },
    ],
    story: [
      { say: "{topic} hakkındaki hikâyeyi en baştan anlatayım.", text: "En baştan anlatıyorum" },
      { say: "Her şey {topic} hakkında aldığım tek bir kararla başladı.", text: "Tek bir karar" },
      { say: "{topic} üzerine çalışırken bir şey fark ettim.", text: "Bir şey fark ettim" },
      { say: "Bu videonun hikâyesi {topic} ile başlıyor.", text: "Hikâye burada başlıyor" },
    ],
    howI: [
      { say: "{topic} için nasıl ilerlediğimi adım adım gösteriyorum.", text: "Adım adım nasıl yapıyorum" },
      { say: "{proof}. Bunu nasıl yaptığımı gösteriyorum.", text: "Nasıl yaptım?" },
      { say: "{topic} için kullandığım yöntem bu. Baştan sona izle.", text: "Kullandığım yöntem" },
      { say: "{topic} üzerinde çalışırken izlediğim sıra şöyle.", text: "İzlediğim sıra" },
    ],
    contrarian: [
      { say: "Herkes {topic} hakkında aynı şeyi söylüyor. Ben farklı düşünüyorum.", text: "Ben farklı düşünüyorum" },
      { say: "Popüler olmayan bir görüşüm var. Konu: {topic}.", text: "Popüler olmayan görüş" },
      { say: "{topic} hakkında sık duyduğun tavsiyeye katılmıyorum. Nedenini anlatayım.", text: "Bu tavsiyeye katılmıyorum" },
      { say: "{topic} için herkesin yaptığını yapmak zorunda değilsin.", text: "Herkes gibi yapmak zorunda değilsin" },
    ],
  },
  en: {
    question: [
      { say: "Do you know the most common question about {topic}?", text: "The most asked question" },
      { say: "When it comes to {topic}, are you starting in the right place?", text: "Starting in the right place?" },
      { say: "Why does {topic} sometimes not go the way you expect?", text: "Why it does not go to plan" },
      { say: "A question for {aud}: what are you sure about when it comes to {topic}?", text: "A question for {aud}" },
      { say: "What is the first thing you think of when you hear {topic}?", text: "First thing that comes to mind?" },
    ],
    bold: [
      { say: "{proof}. Let me show you how.", text: "{proof}" },
      { say: "I think {topic} is simpler than it looks. Let me show you why.", text: "Simpler than it looks" },
      { say: "Here is the clearest thing I know about {topic}.", text: "The clearest version" },
      { say: "In my view, {topic} comes down to one thing first.", text: "One thing first" },
      { say: "In my view, there is something about {topic} that people in {niche} rarely talk about.", text: "Rarely talked about" },
    ],
    mistake: [
      { say: "There is a mistake I see a lot with {topic}. You might be making it too.", text: "A common mistake" },
      { say: "Watch this before you take your first step with {topic}.", text: "Watch before you start" },
      { say: "Stop. Before your next step on {topic}, know this.", text: "Know this first" },
      { say: "{n} mistakes to avoid with {topic}.", text: "{n} mistakes" },
      { say: "A heads-up for {aud}: do not skip this part of {topic}.", text: "Do not skip this" },
    ],
    beforeAfter: [
      { say: "It used to look like this. Now it looks like this. The topic: {topic}.", text: "Before / After" },
      { say: "This is where it started. The result: {proof}.", text: "Result: {proof}" },
      { say: "{topic}: the before and the after. Watch the difference.", text: "Watch the difference" },
      { say: "Same job, two different results. What changed: {topic}.", text: "What changed" },
    ],
    list: [
      { say: "{n} things about {topic}. I will go through them in order.", text: "{n} things" },
      { say: "Here is what you need to know about {topic}, one by one.", text: "One by one" },
      { say: "{n} short notes on {topic}.", text: "{n} short notes" },
      { say: "My checklist for {topic}. Save it for later.", text: "The checklist" },
      { say: "{n} tips for {aud}. The topic: {topic}.", text: "{n} tips" },
    ],
    story: [
      { say: "Let me tell you the story behind {topic} from the beginning.", text: "From the beginning" },
      { say: "It all started with one decision about {topic}.", text: "One decision" },
      { say: "I noticed something while working on {topic}.", text: "I noticed something" },
      { say: "The story of this video starts with {topic}.", text: "The story starts here" },
    ],
    howI: [
      { say: "Here is how I approach {topic}, step by step.", text: "How I do it, step by step" },
      { say: "{proof}. Here is how I did it.", text: "How I did it" },
      { say: "This is the method I use for {topic}. Watch it start to finish.", text: "The method I use" },
      { say: "This is the order I follow when I work on {topic}.", text: "The order I follow" },
    ],
    contrarian: [
      { say: "Everyone says the same thing about {topic}. I see it differently.", text: "I see it differently" },
      { say: "I have an unpopular opinion. The topic: {topic}.", text: "Unpopular opinion" },
      { say: "I do not agree with the advice you keep hearing about {topic}. Here is why.", text: "I disagree with this advice" },
      { say: "When it comes to {topic}, you do not have to do what everyone else does.", text: "You do not have to copy everyone" },
    ],
  },
};

// Opening-shot suggestions by video type. Fixed sentences, no user text.
export const VISUALS: Record<Lang, Record<VideoType, string[]>> = {
  tr: {
    tutorial: ["Bitmiş sonucu ilk karede göster, ardından başa dön.", "Ellerin iş üstündeyken yakın planla aç.", "Ekran kaydıysa sonucu gösteren kareyle başla.", "Kullanacağın araçları tek karede yan yana göster."],
    bts: ["Kurulumu geniş açıyla, hareket hâlindeyken göster.", "Kameraya doğru yürürken konuşmaya başla.", "Çalışma masana üstten bakan bir kareyle aç.", "Hazırlık anından hızlı bir kesitle başla."],
    product: ["Ürünü elde, yakın planda ve hareket hâlinde göster.", "Kutudan çıkış anıyla aç.", "Ürünü kullanım anında göster, ambalajı sonraya bırak.", "Tek bir ayrıntıya çok yakın planla başla."],
    case: ["Sonucu ilk karede göster, süreci sonra anlat.", "Önceki ve sonraki görüntüyü yan yana koy.", "Sonucu gösteren ekranı ya da kareyi yakın planda aç.", "Sonuçla aç, ardından başlangıç noktasına kes."],
    opinion: ["Kameraya doğrudan bak, ilk cümleyi beklemeden söyle.", "Yakın plan ve sabit kadraj kullan, arka plan sade olsun.", "Cümlenin ortasında başlıyormuş gibi sert bir kesmeyle aç.", "Ekran yazısını ilk karede göster, ardından konuşmaya geç."],
  },
  en: {
    tutorial: ["Show the finished result in the first frame, then cut back to the start.", "Open on a close-up of your hands already at work.", "For a screen recording, start on the frame that shows the result.", "Lay out the tools you will use in a single frame."],
    bts: ["Show the setup in a wide shot while things are moving.", "Start talking as you walk towards the camera.", "Open on a top-down shot of your desk.", "Start with a quick cut from the preparation."],
    product: ["Show the product in hand, close up and in motion.", "Open on the moment it comes out of the box.", "Show the product in use first and the packaging later.", "Start very close on a single detail."],
    case: ["Show the result in the first frame and explain the process after.", "Put the before and the after side by side.", "Open close on the screen or frame that shows the result.", "Open on the result, then cut to where it started."],
    opinion: ["Look straight into the camera and say the first line without a pause.", "Use a close, locked-off frame with a plain background.", "Open with a hard cut, as if you were mid-sentence.", "Show the on-screen text in the first frame, then start talking."],
  },
};

import type { Lang } from "@/components/tools/social-shared";

// Caption building blocks. Slots: {topic} (what the post is about) and {aud}
// (audience). User text only ever sits where no suffix is needed.

export const TONES = ["friendly", "professional", "playful", "bold", "calm"] as const;
export const POST_TYPES = ["reel", "carousel", "single", "story"] as const;
export const GOALS = ["reach", "saves", "comments", "clicks", "sales"] as const;
export const CTAS = ["auto", "comment", "save", "share", "link", "dm", "follow", "none"] as const;
export const LENGTHS = ["short", "medium", "long"] as const;
export type Tone = (typeof TONES)[number];
export type PostType = (typeof POST_TYPES)[number];
export type Goal = (typeof GOALS)[number];
export type Cta = (typeof CTAS)[number];
export type Length = (typeof LENGTHS)[number];
type CtaLine = Exclude<Cta, "auto" | "none">;

// The call to action a goal falls back to when the user leaves it on "auto".
export const GOAL_CTA: Record<Goal, CtaLine> = { reach: "share", saves: "save", comments: "comment", clicks: "link", sales: "dm" };

export const OPENERS: Record<Lang, Record<Tone, string[]>> = {
  tr: {
    friendly: [
      "Bugün biraz {topic} hakkında konuşalım.",
      "{topic}: uzun zamandır paylaşmak istediğim bir konu.",
      "Konu {topic} olunca bilmeye değer birkaç şey var.",
      "{topic} için küçük ama işe yarayabilecek bir not.",
      "{aud} için hazırladım: {topic}.",
    ],
    professional: [
      "{topic}: bilmen gereken temel noktalar.",
      "{topic} hakkında kısa ve net bir özet.",
      "{topic} için izlediğim yaklaşım, adım adım.",
      "Konu: {topic}. Neyin önemli olduğunu sade bir dille anlattım.",
      "{aud} için {topic}: nereden başlamalı?",
    ],
    playful: [
      "Evet, yine {topic} hakkında konuşuyoruz. Çünkü değer.",
      "Kimse sormadı ama anlatıyorum: {topic}.",
      "Bugünün konusu: {topic}. Hadi başlayalım.",
      "{topic}: göründüğünden daha keyifli bir konu.",
      "{topic} deyince anlatacak çok şey var.",
    ],
    bold: [
      "{topic} hakkında net konuşalım.",
      "{topic}: bence çoğu zaman yanlış yerden başlanıyor.",
      "Uzun giriş yok. Konu: {topic}.",
      "{topic} hakkında dürüst görüşüm bu.",
      "{topic} için lafı dolandırmayacağım.",
    ],
    calm: [
      "{topic} üzerine sakin bir not.",
      "Acele etmeden, {topic} hakkında birkaç düşünce.",
      "{topic}: yavaş yavaş, adım adım.",
      "Bugün {topic} üzerine biraz durmak istedim.",
      "{topic} hakkında kısa bir mola notu.",
    ],
  },
  en: {
    friendly: [
      "Let's talk about {topic} for a minute.",
      "{topic}: something I have wanted to share for a while.",
      "A few things worth knowing about {topic}.",
      "A small note on {topic} that might be useful.",
      "Made this one for {aud}: {topic}.",
    ],
    professional: [
      "{topic}: the key points, in brief.",
      "A short, clear summary of {topic}.",
      "My approach to {topic}, step by step.",
      "On {topic}: what matters, in plain terms.",
      "{topic} for {aud}: where to start.",
    ],
    playful: [
      "Yes, we are talking about {topic} again. It is worth it.",
      "Nobody asked, but here it is: {topic}.",
      "Today's topic: {topic}. Let's get into it.",
      "{topic}: more fun than it sounds.",
      "There is a lot to say about {topic}. Here is a start.",
    ],
    bold: [
      "Let's be direct about {topic}.",
      "{topic}: in my view, most people start in the wrong place.",
      "No long intro. This is about {topic}.",
      "Here is my honest take on {topic}.",
      "I will not dance around {topic}.",
    ],
    calm: [
      "A quiet note on {topic}.",
      "No rush. A few thoughts on {topic}.",
      "{topic}: slowly, one step at a time.",
      "I wanted to spend a moment on {topic} today.",
      "A short pause to think about {topic}.",
    ],
  },
};

export const TYPE_LINES: Record<Lang, Record<PostType, string[]>> = {
  tr: {
    reel: ["Videoda ana kısmı baştan sona gösterdim.", "Adımları videoda sırasıyla görebilirsin.", "Kısa tuttum: önemli olan her şey videoda."],
    carousel: ["Kaydır: her görselde tek bir fikir var.", "Kaydırarak adım adım ilerleyebilirsin.", "Görseller sıralı, ilkinden başla."],
    single: ["Bu kare, {topic} hakkında anlatmak istediğimi özetliyor.", "Tek kare, tek fikir.", "Ayrıntılar aşağıda."],
    story: ["Hikâyede paylaşmıştım, burada kalıcı olsun istedim.", "Hikâyede kaçıranlar için tekrar paylaşıyorum.", "Hikâyedeki paylaşımın uzun hâli burada."],
  },
  en: {
    reel: ["The video walks through the main part from start to finish.", "You can follow the steps in order in the video.", "I kept it short: everything that matters is in the video."],
    carousel: ["Swipe through: one idea per slide.", "Swipe to go through it step by step.", "The slides are in order, so start from the first one."],
    single: ["This one frame sums up what I wanted to say about {topic}.", "One image, one idea.", "The details are below."],
    story: ["I shared this in Stories and wanted it to stay here.", "Reposting for everyone who missed it in Stories.", "This is the longer version of what I shared in Stories."],
  },
};

export const GOAL_LINES: Record<Lang, Record<Goal, string[]>> = {
  tr: {
    reach: ["Kısa tuttum ki kolayca paylaşılabilsin.", "{topic} ile ilgilenen biri varsa ona da ulaşsın.", "Bu konu konuşuldukça daha anlaşılır hâle geliyor."],
    saves: ["Başvuru notu olarak yazdım: {topic} gündeme geldiğinde dönüp bakabilirsin.", "Bir kenarda dursun, lazım olduğunda elinin altında olur.", "Bir kez okuyup geçilecek bir not değil, tekrar bakmaya değer."],
    comments: ["Katıldığın ve katılmadığın yerleri merak ediyorum.", "Senin deneyimin farklıysa duymak isterim.", "Eksik bıraktığım bir nokta varsa birlikte tamamlayalım."],
    clicks: ["Bu gönderi kısa hâli. Ayrıntılar bağlantıda.", "Burada özetledim, tamamı bağlantıda.", "Devamını merak edersen bağlantıya göz at."],
    sales: ["{topic} şu sıralar gündemindeyse başlamak için iyi bir yer burası.", "Ayrıntıları ve sonraki adımı profildeki bağlantıda bulabilirsin.", "Aklına takılan bir şey olursa yaz, birlikte bakalım."],
  },
  en: {
    reach: ["I kept it short so it is easy to pass on.", "If you know someone interested in {topic}, this is for them too.", "This topic gets clearer the more people talk about it."],
    saves: ["I wrote it as a reference: come back to it whenever {topic} comes up.", "Keep it somewhere handy for when you need it.", "It is not a read-once note. It is worth a second look."],
    comments: ["I am curious where you agree and where you do not.", "If your experience is different, I would like to hear it.", "If I missed something, let's fill it in together."],
    clicks: ["This post is the short version. The details are at the link.", "I summarised it here. The full version is at the link.", "If you want the rest, have a look at the link."],
    sales: ["If {topic} is on your list right now, this is a good place to start.", "You can find the details and the next step at the link in my profile.", "If you have a question, write to me and we will look at it together."],
  },
};

export const AUDIENCE_LINES: Record<Lang, string[]> = {
  tr: ["Özellikle {aud} için hazırladım.", "{aud} için işe yarayacağını düşünüyorum.", "Kimin için: {aud}."],
  en: ["Made especially for {aud}.", "I think this will be useful for {aud}.", "Who it is for: {aud}."],
};

export const CTA_LINES: Record<Lang, Record<CtaLine, string[]>> = {
  tr: {
    comment: ["Sen ne düşünüyorsun? Yorumlara yaz.", "Aklına takılan bir şey varsa yorumlarda sor.", "Senin yaklaşımın ne? Yorumlarda konuşalım."],
    save: ["Sonra bakmak için kaydet.", "Kaydet, ihtiyacın olduğunda burada olsun.", "Kaybolmasın diye kaydetmeyi unutma."],
    share: ["İşine yarayacak birine gönder.", "Bunu görmesi gereken biri varsa onunla paylaş.", "Hikâyende paylaşırsan sevinirim."],
    link: ["Ayrıntılar profildeki bağlantıda.", "Devamı için profildeki bağlantıya dokun.", "Bağlantı profilde."],
    dm: ["Sormak istediğin bir şey varsa mesaj at.", "Konuşmak istersen DM'den yaz.", "Ayrıntı için mesaj kutum açık."],
    follow: ["Bu tür içerikler için takip et.", "Devamı gelecek, takipte kal.", "Benzer paylaşımlar için takip etmeyi unutma."],
  },
  en: {
    comment: ["What do you think? Tell me in the comments.", "If something is unclear, ask in the comments.", "How do you approach it? Let's talk in the comments."],
    save: ["Save it for later.", "Save this so it is here when you need it.", "Tap save so you do not lose it."],
    share: ["Send it to someone who could use it.", "If someone needs to see this, share it with them.", "A share to your Story is always appreciated."],
    link: ["Details at the link in bio.", "Tap the link in my profile for the rest.", "Link in bio."],
    dm: ["Questions? Send me a message.", "If you want to talk it through, DM me.", "My inbox is open for details."],
    follow: ["Follow for more like this.", "More is coming, stay tuned.", "Follow along for similar posts."],
  },
};

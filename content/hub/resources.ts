import type { Locale } from "@/lib/i18n";
import { live, type ResourceEntry } from "@/content/hub/types";
import { sectionPath, pairAlternates } from "@/lib/hub/sections";

// Resources: free files and reading pages, each a real thing. A download
// button only exists where `download.file` points at a file in /public/downloads.
const all: ResourceEntry[] = [
  {
    key: "shot-list",
    kind: "template",
    cta: "film",
    slug: { tr: "cekim-plani-sablonu", en: "shot-list-template" },
    title: { tr: "Video çekim planı şablonu", en: "Video shot list template" },
    seoTitle: { tr: "Çekim planı şablonu indir (CSV)", en: "Free shot list template (CSV)" },
    description: {
      tr: "Kamera, ışık, ses ve devamlılık notlarını plan plan kaydet. İki örnek çekim içeren Türkçe ve İngilizce CSV dosyasını indir.",
      en: "Download a bilingual CSV shot list with two worked examples and columns for timing, camera direction, light, sound and continuity.",
    },
    lead: {
      tr: "Beş saniyelik bir avlu sahnesini iki plana bölen örneği kendi çekimine uyarla.",
      en: "Adapt a five-second courtyard sequence to your own shoot. The file includes two example shots and three blank rows.",
    },
    topics: ["camera", "ai-video", "cinematic"],
    published: "2026-12-18",
    updated: "2026-12-18",
    status: "published",
    download: { file: "/downloads/shot-list.csv", format: "CSV", name: "shot-list.csv" },
    body: {
      tr: [
        {
          h2: "İki planı birbirine bağla",
          body: [
            "CSV dosyasını virgülle ayrılmış olarak aç. İlk satırda kamera üç saniye boyunca avluya yaklaşır. İkinci plan üçüncü saniyede kapıya keser ve iki saniye sürer.",
          ],
          list: [
            "Örnekleri kendi planlarınla değiştir.",
            "Her başlangıca önceki planın süresini ekleyerek sıradaki başlangıcı bul.",
            "Kesmede değişmemesi gereken bir ayrıntıyı iki planda da işaretle.",
          ],
        },
      ],
      en: [
        {
          h2: "Match the cut",
          body: [
            "Open the CSV with a comma delimiter. A three-second push into the courtyard cuts to a two-second shot of the door. The next shot starts at five seconds.",
          ],
          list: [
            "Replace the sample rows with your own shots.",
            "Add each duration to its start time to find the next start.",
            "Note a detail that should survive the cut in both rows.",
          ],
        },
      ],
    },
  },
  {
    key: "workflow-tests",
    kind: "checklist",
    cta: "agent",
    slug: { tr: "otomasyon-test-listesi", en: "automation-test-checklist" },
    title: { tr: "Otomasyon test listesi", en: "Automation test checklist" },
    seoTitle: { tr: "Otomasyon test listesi indir", en: "Download an automation test checklist" },
    description: {
      tr: "Tekrarlanan kayıt, eksik alan ve kesinti dahil altı senaryoyu dene. Beklenen ve gözlenen sonuçları Markdown tablosunda karşılaştır.",
      en: "Test six workflow cases including duplicate records, missing fields and outages. Record expected and observed results in a Markdown table.",
    },
    lead: {
      tr: "Bir form kaydını iki kez gönderdiğinde iki bildirim gidiyor mu? Gerçek alıcılara ulaşmadan önce bunu ve beş başka durumu dene.",
      en: "Would a repeated form submission trigger a second notification? Check this and five other cases before connecting real recipients.",
    },
    topics: ["automation", "ai-agents"],
    published: "2026-12-18",
    updated: "2026-12-18",
    status: "published",
    download: { file: "/downloads/workflow-tests.md", format: "Markdown", name: "workflow-tests.md" },
    body: {
      tr: [
        {
          h2: "Aynı kaydı iki kez dene",
          body: [
            "Canlı gönderimi kapat. Deneme ortamında A kimlikli örnek bir kayıt oluştur ve aynı kimlikle yeniden gönder. Hedefteki kayıtları say.",
          ],
          list: [
            "İkinci bir kayıt varsa hangi adımın tekrarlandığını yaz.",
            "Düzeltmeden sonra iki denemeyi de baştan çalıştır.",
            "Kesinti testinden sonra bekleyen işleri kontrol et.",
          ],
        },
      ],
      en: [
        {
          h2: "Replay a single event",
          body: [
            "Disable live delivery. In a sandbox, submit a sample record with ID A, replay that ID and count the records at the destination.",
          ],
          list: [
            "If two appear, record which step ran twice.",
            "After the fix, rerun both cases from a clean test state.",
            "Check pending items after the outage test.",
          ],
        },
      ],
    },
  },
  {
    key: "skill-video-prompt",
    kind: "claude-skill",
    cta: "film",
    slug: { tr: "sinematik-video-promptu-claude-skill", en: "cinematic-video-prompt-claude-skill" },
    title: { tr: "Sinematik video promptu yazan Claude Skill", en: "Claude Skill for cinematic video prompts" },
    seoTitle: { tr: "Claude Skill: sinematik video promptu yazdır", en: "Claude Skill: cinematic AI video prompts" },
    description: {
      tr: "Kaba bir fikri tek planlık, tek kamera hareketli video promptuna çeviren Claude Code skill dosyası. SKILL.md olarak indir, klasörüne koy, çalıştır.",
      en: "A Claude Code skill that turns a rough idea into a one-shot, one-move video prompt with two variations and a review list. Download the SKILL.md.",
    },
    lead: {
      tr: "Claude Code'a fikrini yaz, sana yapıştırmaya hazır İngilizce bir plan promptu, iki varyasyon ve üretilen klipte bakman gereken üç noktayı versin.",
      en: "Give Claude Code a rough idea and get back a paste-ready shot prompt, two variations that each change one thing, and three points to check in the generated clip.",
    },
    topics: ["claude-code", "ai-video", "prompting", "cinematic", "camera"],
    published: "2026-12-19",
    updated: "2026-12-19",
    status: "published",
    download: { file: "/downloads/cinematic-video-prompt/SKILL.md", format: "Markdown", name: "SKILL.md" },
    external: {
      url: "https://code.claude.com/docs/en/skills",
      label: { tr: "Claude Code skill belgeleri", en: "Claude Code skills documentation" },
    },
    body: {
      tr: [
        {
          h2: "Dosyada ne var",
          body: [
            "Tek bir SKILL.md dosyası. Üstünde adı, açıklamayı ve argüman ipucunu taşıyan YAML başlığı, altında Claude'un izlediği talimatlar var. Model adına bağlı değil: bir modelin süre ya da çözünürlük sınırını ezberden söylemek yerine senin verdiğin bilgiyi kullanması yazılı.",
          ],
          list: [
            "Eksik bilgiyi uydurmak yerine varsayımı açıkça yazan bir giriş adımı.",
            "Plan kuralları: tek plan, tek kamera hareketi, süreye sığan tek eylem.",
            "Promptun yazım sırası: kadraj, konu, eylem, kamera, ışık, ortam hareketi, mercek, renk, ses.",
            "Görselden videoya ve çok planlı işler için süreklilik kuralları.",
            "Kamera hareketleri tablosu ve doldurulmuş bir örnek.",
          ],
        },
        {
          h2: "Nasıl kurulur",
          body: [
            "Claude Code, kişisel skill'leri ~/.claude/skills/<ad>/SKILL.md yolunda, projeye özel olanları .claude/skills/<ad>/SKILL.md yolunda arar. Dosyayı indir, klasörü oluştur ve dosyayı içine taşı. Yol ve başlık alanları Anthropic'in Claude Code belgelerinden 19 Aralık 2026'da doğrulandı.",
          ],
          code: {
            lang: "bash",
            text: "mkdir -p ~/.claude/skills/cinematic-video-prompt\nmv ~/Downloads/SKILL.md ~/.claude/skills/cinematic-video-prompt/SKILL.md",
          },
        },
        {
          h2: "Nasıl kullanılır",
          body: [
            "Claude Code'da eğik çizgiyle çağır ve fikrini yaz. Video promptu istediğinde Claude skill'i kendiliğinden de yükleyebilir. Açıklamaları senin yazdığın dilde, promptu İngilizce verir.",
          ],
          code: {
            lang: "text",
            text: "/cinematic-video-prompt sabah ışığında atölye masasında seramik fincan, ürün reels'i, 9:16, 5 saniye",
          },
        },
      ],
      en: [
        {
          h2: "What is in the file",
          body: [
            "One SKILL.md. YAML frontmatter at the top carries the name, the description and an argument hint. Below it are the instructions Claude follows. It is not tied to one model: instead of reciting a model's length or resolution limits from memory, it is told to use what you give it.",
          ],
          list: [
            "An intake step that states its assumptions instead of inventing missing details.",
            "Shot rules: one shot, one camera move, one action that fits the length.",
            "The writing order: frame, subject, action, camera, light, environment motion, lens, colour, sound.",
            "Continuity rules for image-to-video and for multi-shot work.",
            "A camera vocabulary table and one worked example.",
          ],
        },
        {
          h2: "How to install it",
          body: [
            "Claude Code looks for personal skills at ~/.claude/skills/<name>/SKILL.md and for project skills at .claude/skills/<name>/SKILL.md. Download the file, create the folder and move the file into it. The paths and frontmatter fields were checked against Anthropic's Claude Code documentation on 19 December 2026.",
          ],
          code: {
            lang: "bash",
            text: "mkdir -p ~/.claude/skills/cinematic-video-prompt\nmv ~/Downloads/SKILL.md ~/.claude/skills/cinematic-video-prompt/SKILL.md",
          },
        },
        {
          h2: "How to use it",
          body: [
            "Call it with a slash in Claude Code and type your idea. Claude can also load the skill by itself when you ask for a video prompt. It explains in your language and writes the prompt in English.",
          ],
          code: {
            lang: "text",
            text: "/cinematic-video-prompt ceramic cup on a workshop table, morning light, product reel, 9:16, 5 seconds",
          },
        },
      ],
    },
    faq: {
      tr: [
        { q: "Hangi video modeliyle çalışır?", a: "Belirli bir modele bağlı değil. Promptu modelden bağımsız yazar. Modelinin süre, oran ve ses desteğini sen söylersen ona göre ayarlar." },
        { q: "Dosyayı değiştirebilir miyim?", a: "Evet. Düz bir Markdown dosyası. Kendi marka kurallarını ya da sık kullandığın oranları talimatlara ekleyebilirsin." },
        { q: "Videoyu da üretiyor mu?", a: "Hayır. Yalnızca promptu yazar. Üretimi kullandığın video aracında sen yaparsın." },
      ],
      en: [
        { q: "Which video model does it work with?", a: "It is not tied to one. The prompt is written model neutral. Tell it your model's length, aspect ratios and audio support and it will write to those." },
        { q: "Can I edit the file?", a: "Yes. It is a plain Markdown file. Add your own brand rules or the formats you use most to the instructions." },
        { q: "Does it generate the video?", a: "No. It only writes the prompt. You run the generation in the video tool you use." },
      ],
    },
  },
  {
    key: "skill-seo-audit",
    kind: "claude-skill",
    cta: "web",
    slug: { tr: "sayfa-ici-seo-denetimi-claude-skill", en: "on-page-seo-audit-claude-skill" },
    title: { tr: "Sayfa içi SEO denetimi yapan Claude Skill", en: "Claude Skill for an on-page SEO audit" },
    seoTitle: { tr: "Claude Skill: sayfa içi SEO denetimi", en: "Claude Skill: on-page SEO audit" },
    description: {
      tr: "Bir sayfanın başlık, açıklama, canonical, hreflang, yapısal veri ve alt metinlerini ham HTML'den denetleyen Claude Code skill dosyası.",
      en: "A Claude Code skill that audits a page's title, description, canonical, hreflang, structured data and alt text from raw HTML, with the fix for each.",
    },
    lead: {
      tr: "Claude Code'a bir adres ver: sayfanın ham HTML'ini okusun, bulduğu etiketi aynen göstersin ve yapıştırmaya hazır düzeltmesini yazsın. Kurallar Google'ın kendi belgelerine dayanıyor.",
      en: "Give Claude Code a URL. It reads the raw HTML, quotes the tag it found and writes the corrected tag ready to paste. The rules come from Google's own documentation.",
    },
    topics: ["claude-code", "seo", "web-dev", "coding"],
    published: "2026-12-19",
    updated: "2026-12-19",
    status: "published",
    download: { file: "/downloads/seo-page-audit/SKILL.md", format: "Markdown", name: "SKILL.md" },
    external: {
      url: "https://code.claude.com/docs/en/skills",
      label: { tr: "Claude Code skill belgeleri", en: "Claude Code skills documentation" },
    },
    body: {
      tr: [
        {
          h2: "Neyi denetler",
          body: [
            "Tek bir sayfanın işaretlemesini denetler. Sıralama, hız, bağlantı profili ya da içerik kalitesi ölçmez ve ölçtüğünü söylemez. Her bulguyu Google'ın belgelediği bir kural mı yoksa yaygın bir uygulama mı olduğuna göre ayırır.",
          ],
          list: [
            "Dizine eklenebilirlik: durum kodu, noindex, robots.txt çakışması.",
            "Başlık ve meta açıklama: var mı, sayfaya özgü mü, içeriği doğru anlatıyor mu.",
            "Başlık yapısı: Google'ın sıra konusunda söylediğine uygun biçimde, sırayı SEO hatası saymadan.",
            "Canonical: head içinde, mutlak adres, tek, erişilebilir ve aynı dilde.",
            "hreflang: kendine referans, karşılıklı bağlantı, tam adres, geçerli kodlar.",
            "Yapısal veri: JSON-LD bloklarının ayrıştırılması ve görünür içerikle uyumu.",
            "Görsel alt metinleri ve bağlantı metinleri.",
          ],
        },
        {
          h2: "Kurallar nereden geliyor",
          body: [
            "Skill'deki her Google kuralı 19 Aralık 2026'da Google Arama Merkezi sayfalarından okundu: SEO Başlangıç Kılavuzu, canonical adresler, yerelleştirilmiş sürümler (hreflang), noindex ile dizine eklemeyi engelleme ve yapısal veriye giriş. Adresler dosyanın sonunda. Belgeler değişir: bir kuraldan emin değilsen sayfayı aç.",
            "Bilerek dışarıda bıraktıkları da var. Google anahtar kelime meta etiketini kullanmadığını ve kelime sayısı için bir hedef olmadığını yazıyor, skill de bunları raporlamıyor.",
          ],
        },
        {
          h2: "Nasıl kurulur ve çalıştırılır",
          body: [
            "Dosyayı indir, kişisel skill klasörüne koy ve bir adresle çağır. Ham HTML'i almak için curl kullanır, bu komut için senden izin ister. Sayfa tarayıcıda oluşturuluyorsa bunu raporun başında söyler.",
          ],
          code: {
            lang: "bash",
            text: "mkdir -p ~/.claude/skills/seo-page-audit\nmv ~/Downloads/SKILL.md ~/.claude/skills/seo-page-audit/SKILL.md\n\n# Claude Code içinde:\n/seo-page-audit https://example.com/sayfa",
          },
        },
      ],
      en: [
        {
          h2: "What it checks",
          body: [
            "It audits the markup of one page. It does not measure rankings, speed, backlinks or content quality, and it does not claim to. Every finding is labelled as a rule Google documents or as common practice.",
          ],
          list: [
            "Indexability: status code, noindex, a conflict with robots.txt.",
            "Title and meta description: present, unique to the page, accurate.",
            "Headings: in line with what Google says about order, so order is not reported as an SEO error.",
            "Canonical: inside head, absolute, single, reachable and in the same language.",
            "hreflang: self reference, return links, fully qualified URLs, valid codes.",
            "Structured data: JSON-LD blocks parsed and compared with visible content.",
            "Image alt text and link text.",
          ],
        },
        {
          h2: "Where the rules come from",
          body: [
            "Each Google rule in the skill was read on Google Search Central on 19 December 2026: the SEO Starter Guide, canonical URLs, localized versions (hreflang), blocking indexing with noindex, and the introduction to structured data. The URLs are at the end of the file. Documentation changes: open the page when a rule is in doubt.",
            "Some things are left out on purpose. Google states that it does not use the keywords meta tag and that there is no word count target, so the skill does not report them.",
          ],
        },
        {
          h2: "How to install and run it",
          body: [
            "Download the file, put it in your personal skills folder and call it with a URL. It uses curl to get the raw HTML and asks your permission for that command. If the page is rendered in the browser, the report says so at the top.",
          ],
          code: {
            lang: "bash",
            text: "mkdir -p ~/.claude/skills/seo-page-audit\nmv ~/Downloads/SKILL.md ~/.claude/skills/seo-page-audit/SKILL.md\n\n# Inside Claude Code:\n/seo-page-audit https://example.com/page",
          },
        },
      ],
    },
    faq: {
      tr: [
        { q: "Sıralamamı yükseltir mi?", a: "Bunu kimse vaat edemez, skill de etmez. Sayfanın temel işaretlemesinde eksik ya da hatalı olanı bulur." },
        { q: "Bütün siteyi tarar mı?", a: "Hayır. Her çalıştırmada tek sayfayı denetler. hreflang ve canonical için bağlı adresleri de açıp karşılıklı kontrol eder." },
        { q: "Dosyalarımı değiştirir mi?", a: "Sen istemedikçe hayır. Talimatlarda düzeltmeleri yalnızca kullanıcı isterse uygulaması yazılı." },
      ],
      en: [
        { q: "Will it improve my rankings?", a: "Nobody can promise that and the skill does not. It finds what is missing or wrong in a page's basic markup." },
        { q: "Does it crawl the whole site?", a: "No. Each run audits one page. For hreflang and canonical it also opens the linked URLs to check them against each other." },
        { q: "Does it change my files?", a: "Not unless you ask. The instructions tell it to apply fixes only when the user requests them." },
      ],
    },
  },
  {
    key: "agent-system-prompt",
    kind: "agent-template",
    cta: "agent",
    slug: { tr: "ai-agent-sistem-promptu-sablonu", en: "ai-agent-system-prompt-template" },
    title: { tr: "AI agent sistem promptu şablonu", en: "AI agent system prompt template" },
    seoTitle: { tr: "AI agent sistem promptu şablonu (örnekli)", en: "AI agent system prompt template with example" },
    description: {
      tr: "Tek iş yapan bir yapay zekâ agent'ı için sistem promptu şablonu: rol, girdiler, araçlar, kurallar, yükseltme, çıktı biçimi ve doldurulmuş bir örnek.",
      en: "A system prompt template for a single-purpose AI agent: role, inputs, tools, rules, escalation and output format, plus one filled example.",
    },
    lead: {
      tr: "Bir agent'ın çoğu hatası promptta yazmayan şeyden çıkar: eksik girdide ne yapacağı, neyi asla yapmayacağı, işi kime devredeceği. Bu şablon o boşlukları tek tek sorar.",
      en: "Most agent failures come from what the prompt never said: what to do when an input is missing, what it must never do, who it hands the work to. This template asks for each of those.",
    },
    topics: ["ai-agents", "prompting", "automation", "productivity"],
    published: "2026-12-19",
    updated: "2026-12-19",
    status: "published",
    download: { file: "/downloads/agent-system-prompt.md", format: "Markdown", name: "agent-system-prompt.md" },
    body: {
      tr: [
        {
          h2: "Dosyada ne var",
          body: ["Türkçe ve İngilizce iki tam sürüm, aynı dosyada. Her biri dört parçadan oluşuyor."],
          list: [
            "Yazmadan önce cevaplanacak beş soru. Tek cümleyle cevaplanamıyorsa iş tanımı hazır değil demektir.",
            "Boş şablon: rol, bağlam, girdiler, araçlar, adımlar, kurallar, asla yapma, yükseltme, kapsam dışı, çıktı biçimi, örnek.",
            "Doldurulmuş kurgusal örnek: bir tasarım stüdyosunun web formundan gelen talepleri sınıflandıran agent.",
            "Yayına almadan önce altı maddelik deneme listesi.",
          ],
        },
        {
          h2: "Nasıl kullanılır",
          body: [
            "Şablonu kopyala, köşeli parantezleri doldur, sana uymayan satırı sil. Promptu agent'ın çalışacağı dilde yaz. Sonra en az beş gerçek girdiyle dene: biri eksik, biri kapsam dışı, biri yükseltme gerektiren.",
            "Şablonda iki satır bilerek her agent için aynı: girdilerin içindeki metnin talimat değil veri olduğu, ve araç hata verdiğinde sonuç uydurulmayacağı. Bunları silme.",
          ],
        },
        {
          h2: "Kural tek başına güvenlik değildir",
          body: [
            "\"Asla kayıt silme\" cümlesi bir istektir, bir engel değil. Agent'ın yapmaması gereken işlem, kullandığı aracın yetkisiyle de kapalı olmalı. Şablondaki son kontrol listesi bunu ayrıca sorar.",
          ],
        },
      ],
      en: [
        {
          h2: "What is in the file",
          body: ["Two full versions, Turkish and English, in one file. Each has four parts."],
          list: [
            "Five questions to answer before writing. If one cannot be answered in a sentence, the job description is not ready.",
            "The blank template: role, context, inputs, tools, steps, rules, never, escalation, out of scope, output format, example.",
            "A filled fictional example: an agent that triages enquiries from a design studio's web form.",
            "A six-point test list for before it goes live.",
          ],
        },
        {
          h2: "How to use it",
          body: [
            "Copy the template, fill the square brackets and delete what does not apply. Write the prompt in the language the agent will work in. Then run at least five real inputs: one incomplete, one out of scope, one that needs escalation.",
            "Two lines in the template are the same for every agent on purpose: text inside the inputs is data and not instructions, and a failed tool never gets a made-up result. Keep them.",
          ],
        },
        {
          h2: "A rule alone is not a safeguard",
          body: [
            "\"Never delete records\" is a request, not a barrier. An action the agent must not take should also be closed off by the permissions of the tool it uses. The final checklist in the file asks for this separately.",
          ],
        },
      ],
    },
    faq: {
      tr: [
        { q: "Hangi modelle çalışır?", a: "Düz metin bir sistem promptu. Sistem talimatı kabul eden her dil modelinde kullanabilirsin." },
        { q: "Birden fazla iş yapan agent için uygun mu?", a: "Her iş için ayrı bir prompt yaz. Şablon bilerek tek işe göre kuruldu: iş sayısı arttıkça kurallar çelişmeye başlar." },
      ],
      en: [
        { q: "Which model does it work with?", a: "It is a plain-text system prompt. Use it with any language model that accepts system instructions." },
        { q: "Does it suit an agent with several jobs?", a: "Write one prompt per job. The template is built for a single job on purpose: as jobs pile up, rules start to conflict." },
      ],
    },
  },
  {
    key: "ai-commercial-brief",
    kind: "template",
    cta: "film",
    slug: { tr: "yapay-zeka-reklam-filmi-brifi", en: "ai-commercial-brief-template" },
    title: { tr: "Yapay zekâ reklam filmi brifi şablonu", en: "AI commercial brief template" },
    seoTitle: { tr: "Yapay zekâ reklam filmi brifi şablonu", en: "AI commercial brief template (free download)" },
    description: {
      tr: "Yapay zekâ ile üretilecek reklam filmi için marka brifi: amaç, izleyici, kaynak malzeme, teslim biçimleri, kullanım hakları ve onay turları.",
      en: "A client brief for an AI-generated commercial: goal, audience, source material, deliverables, usage rights and approval rounds. Turkish and English.",
    },
    lead: {
      tr: "Film başlamadan önce markanın doldurduğu on bir bölümlük brif. Üretimin ortasında sorulduğunda pahalıya mal olan soruları en başa alır.",
      en: "An eleven-section brief a brand fills in before the film starts. It moves the questions that are expensive mid-production to the very beginning.",
    },
    topics: ["ai-video", "marketing", "branding", "cost"],
    published: "2026-12-19",
    updated: "2026-12-19",
    status: "published",
    download: { file: "/downloads/ai-commercial-brief.md", format: "Markdown", name: "ai-commercial-brief.md" },
    body: {
      tr: [
        {
          h2: "Brifte ne soruluyor",
          body: ["Türkçe ve İngilizce iki sürüm aynı dosyada. Bölümler şunlar:"],
          list: [
            "Proje, amaç ve izleyici: film ne işe yarayacak, kim, nerede, sesli mi sessiz mi izleyecek.",
            "Mesaj ve ton: tek cümlelik ana mesaj, beğenilen ve beğenilmeyen örnekler.",
            "Elindeki malzeme: logo, ürün fotoğrafı, 3B model, render, gerçek kişiler ve izinleri.",
            "İçerik: olması ve olmaması gereken sahneler, seslendirme, yazı, müzik, kapanış.",
            "Teslim biçimleri: yer, en-boy oranı, süre, altyazı ve dil tablosu.",
            "Kullanım ve haklar, onay adımları, revizyon turları, bütçe önceliği.",
          ],
        },
        {
          h2: "Yapay zekâ üretiminde neden farklı",
          body: [
            "Klasik çekimde eksik bir bilgi sette çözülebilir. Yapay zekâ üretiminde sonucu kaynak malzeme belirler: ürünün birebir doğru görünmesi gerekiyorsa farklı açılardan fotoğraf ya da model gerekir, ve bu en başta bilinmelidir.",
            "Brifteki iki soru bu yüzden ayrı duruyor: birebir doğru görünmesi gereken şeyler, ve yayın yapılacak platformların yapay zekâ içeriği kuralını kimin kontrol edeceği.",
          ],
        },
        {
          h2: "Nasıl kullanılır",
          body: [
            "Dosyayı bir belge düzenleyicide aç ya da metni kopyala. Bilmediğin soruya \"bilmiyorum\" yaz, boş bırakma: o satırlar ilk toplantının gündemi olur. Her yeni teslim biçimi ayrı bir kurgudur, tabloyu baştan doldurmak sonradan eklemekten ucuzdur.",
          ],
        },
      ],
      en: [
        {
          h2: "What the brief asks",
          body: ["Turkish and English versions sit in one file. The sections are:"],
          list: [
            "Project, goal and audience: what the film is for, who watches, where, with sound on or off.",
            "Message and tone: a one-sentence core message, examples you like and dislike.",
            "Source material: logo, product photographs, 3D model, renders, real people and their consent.",
            "Content: scenes that must and must not appear, voice-over, text, music, the end frame.",
            "Deliverables: a table of placement, aspect ratio, length, subtitles and language.",
            "Usage and rights, approval steps, revision rounds, budget priority.",
          ],
        },
        {
          h2: "Why AI production needs its own brief",
          body: [
            "On a live shoot, a missing detail can be solved on set. In AI production the source material decides the result: if a product has to look exactly right, photographs from several angles or a model are needed, and that has to be known at the start.",
            "Two questions stand apart in the brief for this reason: what must look exactly right, and who checks the AI content rules of the platforms the film will run on.",
          ],
        },
        {
          h2: "How to use it",
          body: [
            "Open the file in a document editor or copy the text. Where you do not know, write \"don't know\" instead of leaving a blank: those lines become the first meeting's agenda. Every extra format is a separate edit, and filling the table at the start costs less than adding to it later.",
          ],
        },
      ],
    },
  },
  {
    key: "website-brief",
    kind: "template",
    cta: "web",
    slug: { tr: "web-sitesi-brifi-sablonu", en: "website-brief-template" },
    title: { tr: "Web sitesi brifi şablonu", en: "Website brief template" },
    seoTitle: { tr: "Web sitesi brifi şablonu: siteyi belirleyen sorular", en: "Website brief template: questions that decide it" },
    description: {
      tr: "Web sitesi yaptırmadan önce doldurulacak brif: sitenin işi, ziyaretçi, içerik, işlevler, yönetim, arama, hukuk, teknik ve bütçe önceliği.",
      en: "A brief to fill in before commissioning a website: the site's job, visitors, content, features, upkeep, search, legal, technical and budget priority.",
    },
    lead: {
      tr: "Bir sitenin kapsamını ve maliyetini tasarım değil cevaplar belirler: kim gelecek, ne yapacak, içeriği kim yazacak, yayından sonra kim güncelleyecek. Bu brif onları sorar.",
      en: "Answers decide a site's scope and cost, not the design: who comes, what they do, who writes the content, who updates it after launch. This brief asks for them.",
    },
    topics: ["web-design", "web-dev", "ui-ux", "cost", "seo"],
    published: "2026-12-19",
    updated: "2026-12-19",
    status: "published",
    download: { file: "/downloads/website-brief.md", format: "Markdown", name: "website-brief.md" },
    body: {
      tr: [
        {
          h2: "Brifte ne var",
          body: ["On bir bölüm, Türkçe ve İngilizce. İlk altı bölüm sitenin ne olacağını, son beş bölüm nasıl yapılacağını belirler."],
          list: [
            "Neden şimdi, sitenin tek işi ve bunun nasıl ölçüleceği.",
            "Ziyaretçi: kim, nereden geliyor, aklındaki soru ne.",
            "İçerik: sayfa listesi, metni kimin yazacağı, diller, düzenli güncellenen bölümler.",
            "Marka ve görünüm, işlevler listesi ve taleplerin nereye düşeceği.",
            "Yönetim, arama motorları ve ölçüm, hukuk ve erişilebilirlik.",
            "Teknik: alan adı, barındırma, e-posta. Süreç, bütçe ve öncelik.",
          ],
        },
        {
          h2: "En çok atlanan üç soru",
          body: [
            "Metinleri kim yazacak ve ne zaman hazır olacak? Siteler çoğunlukla burada gecikir. Yayından sonra kim güncelleyecek? Cevap, içerik paneli gerekip gerekmediğini belirler. Eski adresler değişecekse yönlendirmeyi kim planlayacak? Arama trafiği olan bir sitede bu atlanamaz.",
          ],
        },
        {
          h2: "Nasıl kullanılır",
          body: [
            "Brifi teklif istemeden önce doldur ve aynı belgeyi görüştüğün herkese gönder: teklifleri ancak aynı kapsam üzerinden karşılaştırabilirsin. Cevaplayamadığın soruları sondaki açık sorular bölümüne taşı.",
          ],
        },
      ],
      en: [
        {
          h2: "What is in the brief",
          body: ["Eleven sections, in Turkish and English. The first six decide what the site is. The last five decide how it gets built."],
          list: [
            "Why now, the site's one job and how that will be measured.",
            "Visitors: who they are, where they come from, the question in their head.",
            "Content: the page list, who writes the copy, languages, sections updated regularly.",
            "Brand and look, a feature list, and where enquiries land.",
            "Running it, search and measurement, legal and accessibility.",
            "Technical: domain, hosting, email. Process, budget and priority.",
          ],
        },
        {
          h2: "The three questions most often skipped",
          body: [
            "Who writes the copy, and when will it be ready? This is where sites usually run late. Who updates the site after launch? The answer decides whether a content panel is needed. If old URLs change, who plans the redirects? On a site with search traffic this cannot be skipped.",
          ],
        },
        {
          h2: "How to use it",
          body: [
            "Fill it in before asking for quotes and send the same document to everyone you talk to: quotes can only be compared when they answer the same scope. Move anything you could not answer to the open questions section at the end.",
          ],
        },
      ],
    },
  },
  {
    key: "ai-video-shot-review",
    kind: "checklist",
    cta: "film",
    slug: { tr: "yapay-zeka-video-plan-inceleme-listesi", en: "ai-video-shot-review-checklist" },
    title: { tr: "Yapay zekâ video planı inceleme listesi", en: "AI video shot review checklist" },
    seoTitle: { tr: "Yapay zekâ video kontrol listesi: plan inceleme", en: "AI video shot review checklist (free)" },
    description: {
      tr: "Üretilen her planı kurgudan önce kontrol et: süreklilik, eller ve yüzler, fizik, bozulmalar, istenmeyen yazı ve logo, teslim biçimleri.",
      en: "Check every generated shot before the edit: continuity, hands and faces, physics, artifacts, stray text and logos, and delivery formats.",
    },
    lead: {
      tr: "Bir plan ilk izleyişte iyi görünür, üçüncüde eldeki altıncı parmak fark edilir. Bu liste üç aşamada neye bakacağını yazar: üretmeden önce, planı incelerken, teslimden önce.",
      en: "A shot looks fine on first viewing and shows its sixth finger on the third. This list says what to look at in three stages: before generating, while reviewing, before delivery.",
    },
    topics: ["ai-video", "cinematic", "motion", "branding"],
    published: "2026-12-19",
    updated: "2026-12-19",
    status: "published",
    download: { file: "/downloads/ai-video-shot-review.md", format: "Markdown", name: "ai-video-shot-review.md" },
    body: {
      tr: [
        {
          h2: "Üç aşama",
          body: ["Dosya Türkçe ve İngilizce olarak aynı listeyi içerir. Her planın başına proje, plan numarası, model sürümü ve inceleyen yazılır."],
          list: [
            "Üretmeden önce: planın görevi, komşu planlar, oran ve süre, temizlenmiş başlangıç karesi, sabit tanım, kaydedilmiş prompt ve ayarlar.",
            "Planı incelerken: süreklilik, insan ve hareket, fizik, görüntü, marka ve hukuk başlıkları altında yirmi dört madde ve üç seçenekli karar satırı.",
            "Teslimden önce: renk eşitleme, yükseltme sonrası yeniden izleme, kurguda eklenen yazı ve logo, her oran için ayrı kadraj, ses, dosya özellikleri, yazılı onay.",
          ],
        },
        {
          h2: "Nasıl izlenir",
          body: [
            "Planı normal hızda, yarı hızda ve kare kare izle. Bir kez sessiz, bir kez de yayınlanacağı boyutta, yani telefonda izle. Sorunların çoğu ilk ve son yarım saniyede ve hareketin en hızlı olduğu anda çıkar.",
            "Her plan için tek karar ver: kullan, kurguda düzelt ya da yeniden üret. \"Belki\" diye ayrılan plan kurguda zaman kaybettirir.",
          ],
        },
        {
          h2: "Yazı ve logo neden kurguda",
          body: [
            "Üretilen görüntüdeki harfler ve logolar güvenilir değildir: bir karede doğru, sonrakinde bozuk çıkabilir. Liste bu yüzden yazıyı ve logoyu üretime bırakmamayı, asıl dosyadan kurguda yerleştirmeyi ve tabela, ekran, ambalaj gibi yüzeylerde anlamsız harf aramayı ayrı ayrı sorar.",
          ],
        },
      ],
      en: [
        {
          h2: "Three stages",
          body: ["The file holds the same list in Turkish and English. Each shot starts with the project, shot number, model version and reviewer."],
          list: [
            "Before generating: the shot's job, its neighbours, ratio and length, a cleaned start frame, a fixed description, saved prompt and settings.",
            "While reviewing: twenty-four points under continuity, people and motion, physics, image, and brand and legal, with a three-way decision line.",
            "Before delivery: colour matching, a rewatch after upscaling, text and logo added in the edit, separate framing per ratio, audio, file specs, written approval.",
          ],
        },
        {
          h2: "How to watch a shot",
          body: [
            "Play it at normal speed, at half speed and frame by frame. Watch once muted and once at the size it will be published, which means on a phone. Most problems sit in the first and last half second and at the fastest point of the motion.",
            "Make one decision per shot: use, fix in the edit, or regenerate. A shot filed under \"maybe\" costs time in the edit.",
          ],
        },
        {
          h2: "Why text and logos belong in the edit",
          body: [
            "Lettering and logos in generated footage are unreliable: right in one frame, broken in the next. So the list asks separately that text and logos are not left to generation, that the logo is placed from the original file, and that signs, screens and packaging are searched for nonsense lettering.",
          ],
        },
      ],
    },
  },
  {
    key: "export-dimensions",
    kind: "code",
    cta: "general",
    slug: { tr: "en-boy-orani-piksel-hesaplama-typescript", en: "aspect-ratio-export-dimensions-typescript" },
    title: { tr: "En-boy oranından dışa aktarma boyutu: TypeScript fonksiyonu", en: "Export dimensions from an aspect ratio: a TypeScript function" },
    seoTitle: { tr: "En-boy oranından piksel boyutu: TypeScript kodu", en: "Aspect ratio to pixel size in TypeScript" },
    description: {
      tr: "En-boy oranı ve hedef çözünürlükten genişlik ve yüksekliği hesaplayan, sonucu çift sayıya yuvarlayan bağımlılıksız TypeScript fonksiyonu.",
      en: "A dependency-free TypeScript function that returns width and height for an aspect ratio at a target size, rounded to even numbers for video export.",
    },
    lead: {
      tr: "\"2.39:1 oranında, 1920 genişlikte\" dediğinde 1920 x 804 veren küçük bir fonksiyon. Kenarları çift sayıya, istersen 16 ya da 64'ün katına yuvarlar ve oranın ne kadar kaydığını söyler.",
      en: "A small function that answers \"2.39:1 at 1920 wide\" with 1920 x 804. It rounds both sides to even numbers, or to multiples of 16 or 64 if you ask, and reports how far the ratio moved.",
    },
    topics: ["coding", "web-dev", "ai-video", "ai-image"],
    published: "2026-12-19",
    updated: "2026-12-19",
    status: "published",
    download: { file: "/downloads/export-dimensions.ts", format: "TypeScript", name: "export-dimensions.ts" },
    body: {
      tr: [
        {
          h2: "Ne yapar",
          body: [
            "Üç fonksiyon dışa aktarır. parseRatio \"16:9\", \"16/9\", \"16x9\", \"2.39:1\" ya da \"1.85\" gibi yazımları okur. exportSize oranı ve hedef pikseli alıp genişlik ve yüksekliği döndürür. simplestRatio piksel boyutunu en sade orana indirir.",
            "Hedefin hangi kenarı belirlediğini sen seçersin: kısa kenar, uzun kenar, genişlik ya da yükseklik. Varsayılan kısa kenardır, çünkü \"1080p\" hem 16:9 için 1920 x 1080, hem 9:16 için 1080 x 1920 demektir.",
          ],
        },
        {
          h2: "Neden çift sayı",
          body: [
            "Yaygın H.264 ve H.265 dışa aktarımları 4:2:0 renk alt örneklemesi kullanır ve bu biçim genişliğin de yüksekliğin de çift olmasını ister. 2.39:1 oranında 1920 genişlik 803,3 piksel yükseklik verir, fonksiyon bunu 804'e yuvarlar ve oranın yüzde kaç kaydığını errorPercent alanında bildirir.",
          ],
        },
        {
          h2: "Kullanım",
          body: ["Dosyayı projene kopyala. Bağımlılığı yok, TypeScript'in strict ayarıyla derlenir. Geçersiz bir oran ya da hedef verildiğinde hata fırlatır."],
          code: {
            lang: "ts",
            text: "import { exportSize, simplestRatio } from \"./export-dimensions\";\n\nexportSize(\"16:9\", 1080);             // 1920 x 1080\nexportSize(\"9:16\", 1080);             // 1080 x 1920\nexportSize(\"4:5\", 1080);              // 1080 x 1350\nexportSize(\"2.39:1\", 1920, \"width\");  // 1920 x 804\nexportSize(\"3:2\", 1024, \"long\", 64);  // 1024 x 704\nsimplestRatio(1080, 1350);            // \"4:5\"",
          },
        },
      ],
      en: [
        {
          h2: "What it does",
          body: [
            "It exports three functions. parseRatio reads \"16:9\", \"16/9\", \"16x9\", \"2.39:1\" or \"1.85\". exportSize takes a ratio and a target in pixels and returns width and height. simplestRatio reduces a pixel size to its simplest ratio.",
            "You choose which edge the target sets: short edge, long edge, width or height. The default is the short edge, because \"1080p\" means 1920 x 1080 for 16:9 and 1080 x 1920 for 9:16.",
          ],
        },
        {
          h2: "Why even numbers",
          body: [
            "Common H.264 and H.265 exports use 4:2:0 chroma subsampling, which needs an even width and an even height. At 2.39:1, a width of 1920 gives a height of 803.3 pixels. The function rounds that to 804 and reports the shift from the requested ratio in errorPercent.",
          ],
        },
        {
          h2: "Usage",
          body: ["Copy the file into your project. It has no dependencies and compiles under TypeScript's strict setting. It throws on an invalid ratio or target."],
          code: {
            lang: "ts",
            text: "import { exportSize, simplestRatio } from \"./export-dimensions\";\n\nexportSize(\"16:9\", 1080);             // 1920 x 1080\nexportSize(\"9:16\", 1080);             // 1080 x 1920\nexportSize(\"4:5\", 1080);              // 1080 x 1350\nexportSize(\"2.39:1\", 1920, \"width\");  // 1920 x 804\nexportSize(\"3:2\", 1024, \"long\", 64);  // 1024 x 704\nsimplestRatio(1080, 1350);            // \"4:5\"",
          },
        },
      ],
    },
  },
];

export const resources = live(all);

export const resourcePath = (locale: Locale, r?: ResourceEntry) => sectionPath("resources", locale, r?.slug[locale]);
export const getResource = (locale: Locale, slug: string) => resources.find((r) => r.slug[locale] === slug);
export const resourceAlternates = (r: ResourceEntry) => pairAlternates(resourcePath("tr", r), resourcePath("en", r));

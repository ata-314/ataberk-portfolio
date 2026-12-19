"use client";

import type { Locale } from "@/lib/i18n";
import { Btn, Chips, CopyButton, DownloadButton, Examples, Group, MultiChips, NumberInput, Output, Select, ShareButton, Tabs, Workbench, kitText, useToolState } from "@/components/tools/kit";
import { QuoteButton } from "@/components/tools/video-cost/quote";
import { estimate, normalise, type Driver, type Input, type Phase, type SiteType, type Tier } from "./logic";
import "./style.css";

// Website scope calculator: a size tier, effort shares by phase and the three
// inputs that weigh most, from documented weights. No price is built in.

const KEY = "website-cost";

const text = {
  tr: {
    site: "Site", type: "Site türü", templates: "Benzersiz sayfa şablonu", templatesHint: "Sayfa sayısı değil, birbirinden farklı tasarlanan sayfa türü: ana sayfa, hizmet detayı, proje detayı, blog yazısı, iletişim gibi. Aynı şablonu kullanan 40 blog yazısı tek şablondur.",
    languages: "Dil sayısı", content: "İçerik durumu", contentReady: "Metin ve görseller hazır", contentPartial: "Bir kısmı hazır", contentProduce: "Üretilecek", contentHint: "Metin, fotoğraf, video ve çeviri.",
    look: "Tasarım ve hareket", design: "Tasarım düzeyi", dTemplate: "Şablon tabanlı", dCustom: "Özel tasarım", dMotion: "Özel tasarım ve hareket", dWebgl: "WebGL / 3D",
    animation: "Animasyon derinliği", aNone: "Yok", aSubtle: "Hafif geçişler", aRich: "Zengin etkileşim", aScroll: "Kaydırmayla ilerleyen sahneler",
    features: "Özellikler", cms: "İçerik yönetimi", cNone: "Gerek yok", cSimple: "Basit: birkaç içerik türü", cFull: "Kapsamlı: çok içerik türü, roller",
    integrations: "Entegrasyonlar", iForms: "Form / CRM", iMaps: "Harita", iAnalytics: "Analitik", iPayments: "Ödeme", iBooking: "Rezervasyon", iMlseo: "Çok dilli SEO",
    seo: "SEO kurulumu", sBasic: "Temel", sFull: "Kapsamlı", seoHint: "Temel: sayfa başlıkları, açıklamalar, site haritası. Kapsamlı: yapılandırılmış veri, yönlendirmeler, içerik planı.",
    timeline: "Takvim baskısı", tFlexible: "Esnek", tNormal: "Normal", tTight: "Sıkışık",
    types: { onepage: "Tek sayfa lansman", corporate: "Kurumsal, çok sayfalı", realestate: "Gayrimenkul proje sitesi", portfolio: "Portfolyo", ecommerce: "E-ticaret", webapp: "Web uygulaması" },
    tabs: "Sonuç bölümü", tabScope: "Kapsam", tabDrivers: "Maliyeti ne belirliyor", tabRecurring: "Yinelenen giderler", tabBrief: "Brief",
    tier: "Kapsam düzeyi", phases: "Aşamalara göre iş yükü", phasesNote: "Para ya da gün değil, göreli iş yükü payı. Ağırlıklar bu aracın açık varsayımlarıdır.",
    tiers: {
      S: ["Küçük kapsam", "Az sayıda şablon, hazır içerik, sınırlı özellik. İş çoğunlukla tasarım ve kurulumdur."],
      M: ["Orta kapsam", "Birkaç özel şablon ve bir iki entegrasyon. Tasarım, geliştirme ve içerik dengeli ilerler."],
      L: ["Geniş kapsam", "Çok şablon, birden fazla dil ya da belirgin hareket ve özellik. Planlama ve test ayrı bir iş kalemi olur."],
      XL: ["Çok geniş kapsam", "Uygulama mantığı, ödeme ya da kapsamlı içerik yönetimi. Aşamalara bölünerek planlanması gerekir."],
    },
    phase: {
      discovery: ["Keşif ve planlama", "Amaç, sayfa yapısı, içerik planı. Özellik ve entegrasyon sayısıyla, sıkışık takvimle büyür."],
      design: ["Tasarım", "Şablon sayısı ve tasarım düzeyiyle büyür."],
      development: ["Geliştirme", "Şablonlar, hareket, içerik yönetimi ve entegrasyonlar buraya düşer."],
      content: ["İçerik", "Hazır değilse en hızlı büyüyen kalemdir; her dil bir bölümünü tekrarlar."],
      qa: ["Test ve yayın", "Cihaz ve tarayıcı testleri, hız, yönlendirmeler, yayın. Dil sayısı ve sıkışık takvimle büyür."],
    },
    driversTitle: "Bu projede en çok ağırlık yapan üç şey", driversNote: "Her biri, yalnızca o seçim en hafif haline dönse toplam iş yükünün ne kadar azalacağını gösterir.", driversNone: "Bu, seçtiğin site türünün en hafif hali; azaltılacak belirgin bir kalem yok.", ofTotal: "toplamın",
    driver: {
      templates: ["Benzersiz şablon sayısı", "Benzer sayfaları ortak bir şablonda topla; ilk sürümde gerçekten gereken sayfalarla başla."],
      languages: ["Dil sayısı", "Tek dille yayına gir, diğer dilleri ikinci aşamaya bırak; çeviriyi hazır getir."],
      content: ["İçeriğin hazır olmaması", "Metinleri ve görselleri iş başlamadan hazırla ya da kimin hazırlayacağını netleştir."],
      design: ["Tasarım düzeyi", "Özel tasarımı ana sayfaya ve kilit sayfalara ayır, kalan sayfalarda sade şablon kullan."],
      cms: ["İçerik yönetimi", "Yalnızca gerçekten sık güncellenen içerik türlerini panele bağla."],
      integrations: ["Entegrasyonlar", "İlk sürümde şart olanları seç; ödeme ve rezervasyon gibi ağır olanları sonraki aşamaya planla."],
      animation: ["Animasyon derinliği", "Hareketi açılış bölümüne yoğunlaştır, sayfanın geri kalanını hafif geçişlerle bırak."],
      seo: ["Kapsamlı SEO kurulumu", "Temel kurulumla yayına gir, içerik planını ve ileri çalışmayı yayından sonraya yay."],
      timeline: ["Sıkışık takvim", "Tarihi esnet ya da kapsamı aşamalara böl: önce çekirdek sayfalar, sonra geri kalanı."],
    },
    recurringTitle: "Bütçede ayrıca yer açılacak yinelenen giderler", recurringNote: "Yalnızca kalem olarak; tutarlar sağlayıcıya ve plana göre değişir.",
    recurring: [
      ["Alan adı", "Yıllık yenilenir. Ek uzantılar ve kurumsal e-posta ayrı kalemdir."],
      ["Barındırma", "Trafiğe, video ve görsel ağırlığına göre plan değişir."],
      ["İçerik yönetimi ve eklenti lisansları", "Kullanılan panel, form, harita ya da ödeme servisinin kendi planı olabilir."],
      ["Bakım ve güncelleme", "Güvenlik güncellemeleri, küçük değişiklikler, yeni sayfalar. Anlaşmayla ayrıca planlanır."],
    ],
    recurringExtra: { payments: ["Ödeme altyapısı", "Sağlayıcının işlem başına kesintisi ve varsa sabit ücreti."], booking: ["Rezervasyon servisi", "Kullanılan servisin kendi aboneliği olabilir."], maps: ["Harita servisi", "Kullanım hacmine göre ücretlendirilebilir."] },
    arithmetic: "Bu bir fiyat hesabı değil: girdiğin seçimlerden, açıkça yazılmış ağırlıklarla kapsam çıkarır. Gerçek teklif, içeriğe ve ayrıntıya bakılarak verilir.",
    bTitle: "Web sitesi briefi", bTier: "Kapsam düzeyi", bPhases: "Aşama payları", bDrivers: "En çok ağırlık yapanlar", bNote: "Not: Bu brief bir fiyat teklifi değildir; kapsamı tarif eder.", bAdd: "Eklemek istediklerim: amaç, hedef kitle, beğendiğim siteler, istenen yayın tarihi:",
    dl: "Briefi indir", copyBrief: "Briefi kopyala",
  },
  en: {
    site: "Site", type: "Type of site", templates: "Unique page templates", templatesHint: "Not the number of pages but the number of differently designed page types: home, service detail, project detail, article, contact. Forty articles on one layout are one template.",
    languages: "Languages", content: "Content readiness", contentReady: "Copy and images ready", contentPartial: "Partly ready", contentProduce: "To be produced", contentHint: "Copy, photography, video and translation.",
    look: "Design and motion", design: "Design level", dTemplate: "Template-based", dCustom: "Custom design", dMotion: "Custom with motion", dWebgl: "WebGL / 3D",
    animation: "Animation depth", aNone: "None", aSubtle: "Subtle transitions", aRich: "Rich interaction", aScroll: "Scroll-driven scenes",
    features: "Features", cms: "Content management", cNone: "Not needed", cSimple: "Simple: a few content types", cFull: "Full: many content types, roles",
    integrations: "Integrations", iForms: "Forms / CRM", iMaps: "Maps", iAnalytics: "Analytics", iPayments: "Payments", iBooking: "Booking", iMlseo: "Multilingual SEO",
    seo: "SEO setup", sBasic: "Basic", sFull: "Full", seoHint: "Basic: page titles, descriptions, sitemap. Full: structured data, redirects, a content plan.",
    timeline: "Timeline pressure", tFlexible: "Flexible", tNormal: "Normal", tTight: "Tight",
    types: { onepage: "One-page launch", corporate: "Corporate, multi-page", realestate: "Real estate project site", portfolio: "Portfolio", ecommerce: "E-commerce", webapp: "Web app" },
    tabs: "Result section", tabScope: "Scope", tabDrivers: "What drives the cost", tabRecurring: "Recurring costs", tabBrief: "Brief",
    tier: "Scope tier", phases: "Effort by phase", phasesNote: "A share of relative effort, not money or days. The weights are this tool's stated assumptions.",
    tiers: {
      S: ["Small scope", "Few templates, content ready, limited features. Most of the work is design and setup."],
      M: ["Medium scope", "Several custom templates and one or two integrations. Design, development and content move in balance."],
      L: ["Large scope", "Many templates, more than one language, or marked motion and features. Planning and testing become work of their own."],
      XL: ["Very large scope", "Application logic, payments or extensive content management. It should be planned in stages."],
    },
    phase: {
      discovery: ["Discovery and planning", "Purpose, page structure, content plan. Grows with features, integrations and a tight date."],
      design: ["Design", "Grows with the number of templates and the design level."],
      development: ["Development", "Templates, motion, content management and integrations land here."],
      content: ["Content", "The fastest-growing line when it is not ready; each language repeats part of it."],
      qa: ["QA and launch", "Device and browser testing, speed, redirects, going live. Grows with languages and a tight date."],
    },
    driversTitle: "The three things that weigh most on this project", driversNote: "Each shows how much the total effort would fall if only that choice went back to its lightest option.", driversNone: "This is the lightest version of the site type you chose; there is no clear line to reduce.", ofTotal: "of the total",
    driver: {
      templates: ["Number of unique templates", "Gather similar pages into one shared template; start with the pages the first version really needs."],
      languages: ["Number of languages", "Launch in one language and leave the others for a second stage; bring the translation ready."],
      content: ["Content that is not ready", "Prepare copy and images before the work starts, or settle who will."],
      design: ["Design level", "Keep custom design for the home page and key pages, and use a plain template for the rest."],
      cms: ["Content management", "Connect only the content types that are really updated often."],
      integrations: ["Integrations", "Pick what the first version cannot do without; plan heavy ones such as payments and booking for a later stage."],
      animation: ["Animation depth", "Concentrate motion in the opening section and leave the rest of the page with subtle transitions."],
      seo: ["Full SEO setup", "Launch with the basics and spread the content plan and advanced work over the months after."],
      timeline: ["A tight date", "Move the date, or split the scope into stages: core pages first, the rest after."],
    },
    recurringTitle: "Recurring costs to budget for separately", recurringNote: "As categories only; amounts depend on the provider and the plan.",
    recurring: [
      ["Domain", "Renewed yearly. Extra extensions and business email are separate lines."],
      ["Hosting", "The plan depends on traffic and on how heavy the video and imagery are."],
      ["CMS and plugin licences", "The panel, form, map or payment service in use may have its own plan."],
      ["Maintenance and updates", "Security updates, small changes, new pages. Planned separately by agreement."],
    ],
    recurringExtra: { payments: ["Payment provider", "The provider's cut per transaction and any fixed fee."], booking: ["Booking service", "The service in use may carry its own subscription."], maps: ["Map service", "May be billed by usage volume."] },
    arithmetic: "This is not a price calculation: it derives a scope from your choices with weights that are written out. A real quote is given after looking at the content and the detail.",
    bTitle: "Website brief", bTier: "Scope tier", bPhases: "Phase shares", bDrivers: "What weighs most", bNote: "Note: this brief is not a quote; it describes the scope.", bAdd: "What I want to add: purpose, audience, sites I like, the launch date I want:",
    dl: "Download brief", copyBrief: "Copy brief",
  },
};

type Tab = "scope" | "drivers" | "recurring" | "brief";
type State = Input & { tab: Tab };
const initial: State = { type: "corporate", templates: 6, languages: 1, content: "partial", design: "custom", cms: "simple", integrations: ["forms", "analytics"], animation: "subtle", seo: "basic", timeline: "normal", tab: "scope" };

const examples: Record<Locale, { label: string; value: Partial<State> }[]> = {
  tr: [
    { label: "Tek sayfa lansman", value: { type: "onepage", templates: 1, languages: 1, content: "partial", design: "motion", cms: "none", integrations: ["forms", "analytics"], animation: "scroll", seo: "basic", timeline: "tight" } },
    { label: "Kurumsal site", value: { type: "corporate", templates: 7, languages: 2, content: "partial", design: "custom", cms: "simple", integrations: ["forms", "maps", "analytics"], animation: "subtle", seo: "full", timeline: "normal" } },
    { label: "Gayrimenkul projesi", value: { type: "realestate", templates: 5, languages: 2, content: "ready", design: "motion", cms: "simple", integrations: ["forms", "maps", "analytics"], animation: "rich", seo: "basic", timeline: "normal" } },
  ],
  en: [
    { label: "One-page launch", value: { type: "onepage", templates: 1, languages: 1, content: "partial", design: "motion", cms: "none", integrations: ["forms", "analytics"], animation: "scroll", seo: "basic", timeline: "tight" } },
    { label: "Corporate site", value: { type: "corporate", templates: 7, languages: 2, content: "partial", design: "custom", cms: "simple", integrations: ["forms", "maps", "analytics"], animation: "subtle", seo: "full", timeline: "normal" } },
    { label: "Real estate project", value: { type: "realestate", templates: 5, languages: 2, content: "ready", design: "motion", cms: "simple", integrations: ["forms", "maps", "analytics"], animation: "rich", seo: "basic", timeline: "normal" } },
  ],
};

const TYPES: SiteType[] = ["onepage", "corporate", "realestate", "portfolio", "ecommerce", "webapp"];

export default function WebsiteCostTool({ locale }: { locale: Locale }) {
  const t = text[locale];
  const k = kitText[locale];
  const { state: raw, set, reset, shareUrl } = useToolState<State>(KEY, initial);
  // A shared link can carry any string; unknown values fall back.
  const s: State = { ...normalise(raw), tab: (["scope", "drivers", "recurring", "brief"] as const).includes(raw.tab) ? raw.tab : "scope" };
  const type: SiteType = s.type;
  const r = estimate(s);
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  const tier = t.tiers[r.tier as Tier];
  const integrationNames: Record<string, string> = { forms: t.iForms, maps: t.iMaps, analytics: t.iAnalytics, payments: t.iPayments, booking: t.iBooking, mlseo: t.iMlseo };
  const recurring = [...t.recurring, ...(["payments", "booking", "maps"] as const).filter((x) => s.integrations.includes(x)).map((x) => t.recurringExtra[x])];
  const pickLabel = <V extends string>(options: { value: V; label: string }[], value: V) => options.find((o) => o.value === value)?.label ?? value;

  const contentOptions: { value: Input["content"]; label: string }[] = [{ value: "ready", label: t.contentReady }, { value: "partial", label: t.contentPartial }, { value: "produce", label: t.contentProduce }];
  const designOptions: { value: Input["design"]; label: string }[] = [{ value: "template", label: t.dTemplate }, { value: "custom", label: t.dCustom }, { value: "motion", label: t.dMotion }, { value: "webgl", label: t.dWebgl }];
  const animationOptions: { value: Input["animation"]; label: string }[] = [{ value: "none", label: t.aNone }, { value: "subtle", label: t.aSubtle }, { value: "rich", label: t.aRich }, { value: "scroll", label: t.aScroll }];
  const cmsOptions: { value: Input["cms"]; label: string }[] = [{ value: "none", label: t.cNone }, { value: "simple", label: t.cSimple }, { value: "full", label: t.cFull }];
  const seoOptions: { value: Input["seo"]; label: string }[] = [{ value: "basic", label: t.sBasic }, { value: "full", label: t.sFull }];
  const timelineOptions: { value: Input["timeline"]; label: string }[] = [{ value: "flexible", label: t.tFlexible }, { value: "normal", label: t.tNormal }, { value: "tight", label: t.tTight }];

  const brief = [
    t.bTitle,
    "",
    `- ${t.type}: ${t.types[type]}`,
    `- ${t.templates}: ${s.templates}`,
    `- ${t.languages}: ${s.languages}`,
    `- ${t.content}: ${pickLabel(contentOptions, s.content)}`,
    `- ${t.design}: ${pickLabel(designOptions, s.design)}`,
    `- ${t.animation}: ${pickLabel(animationOptions, s.animation)}`,
    `- ${t.cms}: ${pickLabel(cmsOptions, s.cms)}`,
    `- ${t.integrations}: ${s.integrations.map((x) => integrationNames[x] ?? x).join(", ") || "-"}`,
    `- ${t.seo}: ${pickLabel(seoOptions, s.seo)}`,
    `- ${t.timeline}: ${pickLabel(timelineOptions, s.timeline)}`,
    "",
    `${t.bTier}: ${r.tier} (${tier[0]})`,
    `${t.bPhases}: ${r.phases.map((ph) => `${t.phase[ph.key as Phase][0]} ${pct(ph.share)}`).join(", ")}`,
    r.drivers.length ? `${t.bDrivers}: ${r.drivers.map((d) => t.driver[d.key as Driver][0]).join(", ")}` : null,
    "",
    t.bAdd,
    "",
    t.bNote,
  ].filter((l) => l !== null).join("\n");

  return (
    <Workbench
      wide
      controls={
        <>
          <Group title={t.site}>
            <Examples items={examples[locale]} onPick={(v) => set(v)} locale={locale} />
            <Select label={t.type} value={type} onChange={(v) => set({ type: v })} options={TYPES.map((value) => ({ value, label: t.types[value] }))} />
            <div className="tk-cols">
              <NumberInput label={t.templates} value={s.templates} onChange={(templates) => set({ templates })} min={1} max={40} />
              <NumberInput label={t.languages} value={s.languages} onChange={(languages) => set({ languages })} min={1} max={12} />
            </div>
            <p className="tk-hint">{t.templatesHint}</p>
            <Chips label={t.content} value={s.content} onChange={(v) => v && set({ content: v })} hint={t.contentHint} options={contentOptions} />
          </Group>
          <Group title={t.look}>
            <Chips label={t.design} value={s.design} onChange={(v) => v && set({ design: v })} options={designOptions} />
            <Chips label={t.animation} value={s.animation} onChange={(v) => v && set({ animation: v })} options={animationOptions} />
          </Group>
          <Group title={t.features}>
            <Chips label={t.cms} value={s.cms} onChange={(v) => v && set({ cms: v })} options={cmsOptions} />
            <MultiChips label={t.integrations} value={s.integrations} onChange={(integrations) => set({ integrations })} options={Object.entries(integrationNames).map(([value, label]) => ({ value, label }))} />
            <Chips label={t.seo} value={s.seo} onChange={(v) => v && set({ seo: v })} hint={t.seoHint} options={seoOptions} />
            <Chips label={t.timeline} value={s.timeline} onChange={(v) => v && set({ timeline: v })} options={timelineOptions} />
          </Group>
          <p className="tk-local">{k.local}</p>
        </>
      }
      output={
        <Output
          text={s.tab === "brief" ? brief : ""}
          locale={locale}
          label={{ scope: t.tabScope, drivers: t.tabDrivers, recurring: t.tabRecurring, brief: t.tabBrief }[s.tab]}
          tabs={<Tabs value={s.tab} onChange={(tab) => set({ tab })} label={t.tabs} options={[{ value: "scope", label: t.tabScope }, { value: "drivers", label: t.tabDrivers }, { value: "recurring", label: t.tabRecurring }, { value: "brief", label: t.tabBrief }]} />}
          note={t.arithmetic}
          actions={
            <>
              <QuoteButton summary={brief} locale={locale} toolKey={KEY} />
              <CopyButton text={brief} locale={locale} toolKey={KEY} primary={false} label={t.copyBrief} />
              <DownloadButton text={brief} filename="website-brief.txt" locale={locale} toolKey={KEY} label={t.dl} />
              <ShareButton url={shareUrl} title={t.bTitle} locale={locale} toolKey={KEY} />
              <Btn onClick={reset}>{k.clear}</Btn>
            </>
          }
        >
          <div aria-live="polite">
            {s.tab === "scope" && (
              <>
                <div className="wc-tier" aria-label={t.tier}>
                  <strong>{r.tier}</strong>
                  <p>
                    <b>{tier[0]}</b>
                    {tier[1]}
                  </p>
                </div>
                <div className="wc-block">
                  <h3>{t.phases}</h3>
                  <p>{t.phasesNote}</p>
                  <ul className="wc-bars">
                    {r.phases.map((ph) => (
                      <li key={ph.key}>
                        <header>
                          <span>{t.phase[ph.key][0]}</span>
                          <span>{pct(ph.share)}</span>
                        </header>
                        <i aria-hidden>
                          <b style={{ width: `${ph.share * 100}%` }} />
                        </i>
                        <p>{t.phase[ph.key][1]}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
            {s.tab === "drivers" && (
              <div className="wc-block" style={{ marginTop: 0 }}>
                <h3>{t.driversTitle}</h3>
                <p>{r.drivers.length ? t.driversNote : t.driversNone}</p>
                <ol className="wc-list">
                  {r.drivers.map((d) => (
                    <li key={d.key}>
                      <b>
                        {t.driver[d.key][0]}: {pct(d.share)} {t.ofTotal}
                      </b>
                      <p>{t.driver[d.key][1]}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {s.tab === "recurring" && (
              <div className="wc-block" style={{ marginTop: 0 }}>
                <h3>{t.recurringTitle}</h3>
                <p>{t.recurringNote}</p>
                <ul className="wc-list">
                  {recurring.map(([name, desc]) => (
                    <li key={name}>
                      <b>{name}</b>
                      <p>{desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {s.tab === "brief" && (
              <div className="tk-result-body">
                <pre className="tk-plain">{brief}</pre>
              </div>
            )}
          </div>
        </Output>
      }
    />
  );
}

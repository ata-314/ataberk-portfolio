import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import "./ai-systems-demos.css";

// The AI Systems stage as four short product demos, each one doing its job
// from start to finish inside the 7 s the index stays on it: the brand card
// filling up and the posts made from it, a brief walking through the four
// roles, this site building itself and going live, a post scanned and fixed
// before approval. Crisp UI, not abstract light, so a visitor can read what
// the system does. All motion is CSS keyed off --d (the step's start, in
// seconds); the demo remounts on every switch, so it always plays from the
// top. The brand shown is the visitor's own ("your brand"), never a client.

const d = (s: number, extra?: Record<string, string | number>) => ({ "--d": `${s}s`, ...extra }) as CSSProperties;

const copy = {
  tr: {
    brand: {
      inputs: ["Logo", "Renk paleti", "Ses tonu", "Yasaklı ifade"],
      tone: "Net, sıcak, samimi",
      banned: "Kaçırılmaz fırsat!",
      card: "Marka kartı",
      name: "Markan",
      saved: "Kaydedildi",
      out: "Her gönderide aynı ses, aynı palet",
    },
    team: {
      brief: "Brief",
      briefText: "Yeni proje lansmanı için 3 gönderi",
      roles: ["Strateji", "Art direksiyon", "Üretim", "Kalite kontrol"],
      outputs: ["Mesaj ve 3 fikir", "Görsel dil", "3 gönderi", "Onaylandı"],
      done: "Yayına hazır paket",
    },
    web: {
      url: "ataberksoylu.com",
      steps: ["Brief okundu", "Sayfalar kuruldu", "Testler geçti", "Yayına alındı"],
      live: "Yayında",
      building: "Kuruluyor",
    },
    qc: {
      title: "Yayın öncesi kontrol",
      checks: ["Marka sesi", "Renk paleti", "Yasaklı ifade", "Yazım"],
      caption: ["Şehrin içinde, doğaya yakın yeni bir yaşam. ", "Kaçırılmaz fırsat!", "Ön satış listesine katıl."],
      fixed: "Düzeltildi",
      stamp: "Onaylandı",
    },
  },
  en: {
    brand: {
      inputs: ["Logo", "Colour palette", "Tone of voice", "Banned phrase"],
      tone: "Clear, warm, friendly",
      banned: "Unmissable deal!",
      card: "Brand card",
      name: "Your brand",
      saved: "Saved",
      out: "Same voice, same palette in every post",
    },
    team: {
      brief: "Brief",
      briefText: "3 posts for a new project launch",
      roles: ["Strategy", "Art direction", "Production", "Quality control"],
      outputs: ["Message + 3 ideas", "Visual language", "3 posts", "Approved"],
      done: "Ready-to-post package",
    },
    web: {
      url: "ataberksoylu.com",
      steps: ["Brief read", "Pages built", "Tests passed", "Shipped"],
      live: "Live",
      building: "Building",
    },
    qc: {
      title: "Pre-publish review",
      checks: ["Brand voice", "Colour palette", "Banned phrase", "Spelling"],
      caption: ["A new life in the city, close to nature. ", "Unmissable deal!", "Join the pre-sale list."],
      fixed: "Fixed",
      stamp: "Approved",
    },
  },
} satisfies Record<Locale, unknown>;

const PALETTE = ["#c8ff3e", "#8ae6ff", "#f3efe7", "#1e1e23"];

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>
);

function Mark({ size = "md" }: { size?: "sm" | "md" }) {
  return <span className={`ad-mark ad-mark-${size}`}>M</span>;
}

function MiniPost({ i, delay }: { i: number; delay: number }) {
  return (
    <div className="ad-post" style={d(delay)}>
      <div className="ad-post-img" style={{ background: `linear-gradient(${140 + i * 30}deg, ${PALETTE[i % 2]}, ${PALETTE[3]} 75%)` }}>
        <Mark size="sm" />
      </div>
      <i style={{ width: "80%" }} /><i style={{ width: "55%" }} />
    </div>
  );
}

function Brand({ t }: { t: (typeof copy)["en"]["brand"] }) {
  const rows: ReactNode[] = [
    <Mark key="m" />,
    <span key="p" className="ad-swatches">{PALETTE.map((c) => <i key={c} style={{ background: c }} />)}</span>,
    <span key="t">{t.tone}</span>,
    <s key="b">{t.banned}</s>,
  ];
  return (
    <div className="ad ad-brand">
      <ul className="ad-inputs">
        {t.inputs.map((label, i) => (
          <li key={label} style={d(0.15 + i * 0.25)}>
            <small>{label}</small>
            <span className="ad-chip">{rows[i]}</span>
            <span className="ad-wire" style={d(0.9 + i * 0.45)}><b /></span>
          </li>
        ))}
      </ul>
      <div className="ad-card" style={d(0.6)}>
        <div className="ad-card-head"><Mark size="sm" /><b>{t.card}</b><span>{t.name}</span></div>
        {t.inputs.map((label, i) => (
          <div key={label} className="ad-row" style={d(1.3 + i * 0.45)}>
            <small>{label}</small>
            <span className="ad-row-val">{rows[i]}</span>
            <span className="ad-ok"><Check /></span>
          </div>
        ))}
        <span className="ad-saved" style={d(3.3)}><Check />{t.saved}</span>
      </div>
      <div className="ad-posts">
        {[0, 1, 2].map((i) => <MiniPost key={i} i={i} delay={3.8 + i * 0.25} />)}
        <p style={d(4.6)}>{t.out}</p>
      </div>
    </div>
  );
}

function Team({ t }: { t: (typeof copy)["en"]["team"] }) {
  return (
    <div className="ad ad-team">
      <div className="ad-brief" style={d(0.1)}>
        <small>{t.brief}</small>
        <b>{t.briefText}</b>
      </div>
      <div className="ad-track">
        <span className="ad-track-line"><i /></span>
        <span className="ad-pulse" />
        {t.roles.map((role, i) => (
          <div key={role} className="ad-node" style={d(1 + i * 0.85)}>
            <span className="ad-node-dot">{i === 3 ? <Check /> : i + 1}</span>
            <b>{role}</b>
            <div className="ad-out">
              {i === 0 && <span className="ad-lines"><i /><i /><i /></span>}
              {i === 1 && <span className="ad-swatches">{PALETTE.map((c) => <i key={c} style={{ background: c }} />)}</span>}
              {i === 2 && <span className="ad-thumbs">{[0, 1, 2].map((k) => <i key={k} style={{ background: `linear-gradient(${150 + k * 40}deg, ${PALETTE[k % 2]}, ${PALETTE[3]} 80%)` }} />)}</span>}
              {i === 3 && <span className="ad-approved"><Check /></span>}
              <small>{t.outputs[i]}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="ad-done" style={d(4.7)}><Check />{t.done}</div>
    </div>
  );
}

function Web({ t }: { t: (typeof copy)["en"]["web"] }) {
  return (
    <div className="ad ad-web">
      <div className="ad-browser">
        <div className="ad-bar">
          <span className="ad-lights"><i /><i /><i /></span>
          <span className="ad-url">
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" /><path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" /></svg>
            {t.url}
          </span>
          <span className="ad-state">
            <em className="ad-state-build" style={d(0)}>{t.building}</em>
            <em className="ad-state-live" style={d(3.9)}>{t.live}</em>
          </span>
        </div>
        <div className="ad-page">
          <div className="ad-nav" style={d(0.5)}><Mark size="sm" /><i /><i /><i /><b /></div>
          <div className="ad-hero" style={d(0.9)}>
            <div className="ad-hero-wire"><i /><i /><b /></div>
            <div className="ad-hero-shot" style={d(2.3)}>
              <Image src="/work/ataberksoylu-home.jpg" alt="" fill sizes="(max-width: 1023px) 90vw, 34rem" />
            </div>
          </div>
          <div className="ad-cards" style={d(1.5)}><i /><i /><i /></div>
        </div>
      </div>
      <ol className="ad-log">
        {t.steps.map((step, i) => (
          <li key={step} style={d(1 + i * 0.95)}><Check />{step}</li>
        ))}
      </ol>
    </div>
  );
}

function Review({ t }: { t: (typeof copy)["en"]["qc"] }) {
  return (
    <div className="ad ad-qc">
      <div className="ad-qc-post">
        <div className="ad-qc-img">
          <Image src="/reel/elega-gunesli.jpg" alt="" fill sizes="16rem" />
          <span className="ad-scan" />
        </div>
        <p className="ad-qc-caption">
          {t.caption[0]}
          <span className="ad-bad" style={d(2.9)}>{t.caption[1]}</span>{" "}
          <span className="ad-good" style={d(3.4)}>{t.caption[2]}</span>
        </p>
        <span className="ad-stamp" style={d(4.5)}><Check />{t.stamp}</span>
      </div>
      <div className="ad-qc-list">
        <b>{t.title}</b>
        <ul>
          {t.checks.map((check, i) => (
            <li key={check} className={i === 2 ? "ad-flag" : undefined} style={d(0.9 + i * 0.55)}>
              <span>{check}</span>
              {i === 2 ? (
                <span className="ad-flag-state"><em className="ad-warn">!</em><em className="ad-fixed" style={d(3.5)}><Check />{t.fixed}</em></span>
              ) : <span className="ad-ok"><Check /></span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SystemDemo({ system, locale }: { system: number; locale: Locale }) {
  const t = copy[locale];
  if (system === 0) return <Brand t={t.brand} />;
  if (system === 1) return <Team t={t.team} />;
  if (system === 2) return <Web t={t.web} />;
  return <Review t={t.qc} />;
}

"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import ShareButton from "@/components/ShareButton";

type Video = {
  id: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
};

function cx(...a: Array<string | false | undefined>) {
  return a.filter(Boolean).join(" ");
}

/** מפענח &quot; / &amp; / &#39; וכו' בצורה בטוחה (ללא innerHTML על DOM) */
function decodeHtmlEntities(text: string) {
  if (typeof window === "undefined") return text;
  const el = document.createElement("textarea");
  el.innerHTML = text;
  return el.value;
}

/** תאריך "בטוח" נגד hydration mismatch */
function PrettyDate({ iso }: { iso: string }) {
  const [txt, setTxt] = useState<string>("");

  useEffect(() => {
    try {
      setTxt(
        new Date(iso).toLocaleString("he-IL", {
          dateStyle: "medium",
          timeStyle: "short",
        })
      );
    } catch {
      setTxt("");
    }
  }, [iso]);

  return (
    <span className="text-xs text-white/60" suppressHydrationWarning>
      {txt}
    </span>
  );
}

function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "glass";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cx(
        "relative inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold transition",
        "active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-yellow-300/60",
        variant === "primary" &&
          "shine overflow-hidden bg-gradient-to-l from-yellow-300 to-yellow-500 text-black shadow-[0_0_40px_rgba(250,204,21,0.18)] hover:brightness-110",
        variant === "glass" &&
          "border border-white/15 bg-white/5 text-white hover:bg-white/10 backdrop-blur"
      )}
    >
      {children}
    </a>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85 backdrop-blur">
      {children}
    </span>
  );
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-5 text-right">
      <h2 className="text-2xl sm:text-3xl font-black tracking-tight">{title}</h2>
      {subtitle ? (
        <p className="mt-2 text-sm sm:text-base text-white/65">{subtitle}</p>
      ) : null}
    </div>
  );
}

/** בלי תלות ב-line-clamp plugin */
const clamp2 = "[display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden";

export default function Site({
  latest,
  rest,
  siteName,
  youtubeUrl,
}: {
  latest: Video | null;
  rest: Video[];
  siteName: string;
  youtubeUrl: string;
}) {
  const shareBtnClassHeader = useMemo(
    () =>
      "relative inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold " +
      "bg-gradient-to-l from-yellow-300 to-yellow-500 text-black " +
      "shadow-[0_0_40px_rgba(250,204,21,0.18)] hover:brightness-110 active:scale-[0.98] transition",
    []
  );

  const shareBtnClassFloating = useMemo(
    () =>
      "relative inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-extrabold " +
      "bg-gradient-to-l from-yellow-300 to-yellow-500 text-black " +
      "shadow-[0_0_40px_rgba(250,204,21,0.18)] hover:brightness-110 active:scale-[0.98] transition",
    []
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/20 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-yellow-200 to-yellow-600 shadow-[0_18px_45px_rgba(0,0,0,0.25)]" />
            <div className="leading-tight text-right">
              <div className="text-base font-extrabold">{siteName}</div>
              <div className="text-xs text-white/70">נ נח נחמ נחמן מאומן</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button href={youtubeUrl} variant="glass">
              לערוץ יוטיוב
            </Button>
            <ShareButton className={shareBtnClassHeader} label="שתף" />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-yellow-400/15 blur-3xl floaty" />
        <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl floaty" />

        <div className="mx-auto max-w-6xl px-4 pt-10 pb-10 sm:pt-14 sm:pb-14">
          <div className="flex flex-wrap gap-2 mb-6 justify-end">
            <Pill>שמחה • אור • חיזוק</Pill>
            <Pill>דיבורי סבא ישראל</Pill>
            <Pill>מוגש באהבה ובפשטות</Pill>
          </div>

          <div className="grid gap-7 lg:grid-cols-2 lg:gap-10">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-right"
            >
              <h1 className="text-4xl sm:text-6xl font-black leading-[1.05] tracking-tight">
                להפיץ אור ושמחה
                <span className="block text-white/85 mt-2">בדרך של סבא ישראל</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-7 text-white/80 max-w-xl mr-auto">
                קטעים מחזקים מדיבוריו של רבי ישראל בער אודסר, בליווי מוזיקה ושמחה —
                כדי שהדברים ייכנסו ללב. בלי לחץ. בלי כבדות. רק חיות.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 justify-end">
                <Button href={youtubeUrl}>צפו עכשיו</Button>
                <a
                  href="#videos"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-extrabold text-white hover:bg-white/10 transition backdrop-blur"
                >
                  לכל הסרטונים
                </a>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3 max-w-xl mr-auto">
                {[
                  { k: "הסרטון האחרון", v: "מופיע תמיד בראש" },
                  { k: "כל הסרטונים", v: "נגישים ונוחים לצפייה" },
                  { k: "הפצה חכמה", v: "בית אחד לכל התוכן" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur shadow-[0_18px_45px_rgba(0,0,0,0.25)]"
                  >
                    <div className="text-sm font-extrabold">{x.k}</div>
                    <div className="mt-1 text-xs text-white/65">{x.v}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Latest Video */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur shadow-[0_18px_45px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="text-sm font-extrabold">הסרטון האחרון</div>
                {latest?.publishedAt ? <PrettyDate iso={latest.publishedAt} /> : null}
              </div>

              {latest ? (
                <>
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black">
                    <div className="relative pt-[56.25%]">
                      <iframe
                        className="absolute inset-0 h-full w-full"
                        src={`https://www.youtube.com/embed/${latest.id}`}
                        title={decodeHtmlEntities(latest.title)}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>

                  <div className="mt-3 text-base sm:text-lg font-extrabold leading-6 text-right">
                    {decodeHtmlEntities(latest.title)}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 justify-end">
                    <Button
                      href={`https://www.youtube.com/watch?v=${latest.id}`}
                      variant="glass"
                    >
                      פתיחה ביוטיוב
                    </Button>
                    <Button href={youtubeUrl}>עוד סרטונים</Button>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-black/30 p-6 text-white/70 text-right">
                  לא נטענו סרטונים עדיין. בדוק שה־API וה־Channel ID מוגדרים נכון.
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-7 backdrop-blur shadow-[0_18px_45px_rgba(0,0,0,0.25)]">
          <SectionTitle
            title="מי אנחנו"
            subtitle="מקום אחד שמרכז את האור, השמחה והחיזוק — בצורה יפה ונגישה."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <p className="leading-7 text-white/80 text-right">
              ערוץ זה נוצר על מנת לפרסם את דיבוריו הקדושים של סבא ישראל, רבי ישראל
              בער אודסר. כל הדיבורים מבוססים על שיחות שהוקלטו על ידי תלמידיו ואנשיו,
              וזמינים באינטרנט לכל החפץ בכך.
            </p>
            <p className="leading-7 text-white/80 text-right">
              לעיתים מחמת איכות הקלטות או חוסר הבנה עלולים להיווצר אי־דיוקים בפירוש
              המילים — ועל כך אנו מבקשים מחילה. את הדברים הבאנו בתוספת מוזיקה כדי
              להקל על הדברים להיכנס ללב, כמו שכתוב: “שמיעה תלויה בלב”.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 justify-end">
            <Pill>בלי לחץ</Pill>
            <Pill>בלי כבדות</Pill>
            <Pill>עם הרבה חיוך</Pill>
            <Pill>ועם הרבה אור</Pill>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section id="videos" className="mx-auto max-w-6xl px-4 pt-10 pb-16">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div className="text-right">
            <SectionTitle title="כל הסרטונים" subtitle="עוד ועוד אור ושמחה — הכל במקום אחד, מסודר ונוח." />
          </div>
          <Button href={youtubeUrl} variant="glass">
            הרשמה לערוץ
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((v, idx) => (
            <motion.a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.03, 0.25) }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_18px_45px_rgba(0,0,0,0.25)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.thumbnail}
                  alt={decodeHtmlEntities(v.title)}
                  className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-bold text-white border border-white/10 backdrop-blur">
                  <PrettyDate iso={v.publishedAt} />
                </div>
              </div>

              <div className="p-4 text-right">
                <div className={cx("text-sm font-extrabold leading-6", clamp2)}>
                  {decodeHtmlEntities(v.title)}
                </div>
                <div className="mt-2 text-xs text-white/60">לחצו לצפייה ביוטיוב ←</div>
              </div>
            </motion.a>
          ))}
        </div>

        {rest.length === 0 ? (
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 text-white/70 backdrop-blur text-right">
            אין עוד סרטונים להצגה כרגע.
          </div>
        ) : null}
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-6xl px-4 py-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-sm text-white/75 font-semibold">נוצר באהבה ע"י ניב</div>
          <div className="text-xs text-white/55">נ נח נחמ נחמן מאומן</div>
        </div>
      </footer>

      {/* Floating Share (mobile) */}
      <div className="fixed bottom-4 left-4 z-40 sm:hidden">
        <ShareButton className={shareBtnClassFloating} label="שתף" />
      </div>
    </div>
  );
}

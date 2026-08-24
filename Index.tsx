import React, { useState, useEffect, useCallback } from "react";
import { Moon, Sun, Check, RotateCcw, ChevronLeft, Flame } from "lucide-react";

// ---------- Data ----------
const MATIN_ITEMS = [
  {
    id: "fajr",
    type: "check",
    title: "Prière du Fajr à l'heure",
    note: "Le pilier fondamental de ta journée.",
  },
  {
    id: "kursi-matin",
    type: "check",
    title: "Ayat Al-Kursi",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    translit:
      "Allahu la ilaha illa huwa, al-Hayyu-l-Qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi shay'in min 'ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard, wa la ya'uduhu hifdhuhuma, wa huwal-'Aliyyul-'Adhim.",
    note: "Sourate Al-Baqara, v. 255 — protection assurée pour toute la journée.",
  },
  {
    id: "ikhlas-matin",
    type: "counter",
    target: 3,
    title: "Sourate Al-Ikhlas",
    note: "3 fois",
  },
  {
    id: "falaq-matin",
    type: "counter",
    target: 3,
    title: "Sourate Al-Falaq",
    note: "3 fois",
  },
  {
    id: "nas-matin",
    type: "counter",
    target: 3,
    title: "Sourate An-Nas",
    note: "3 fois",
  },
  {
    id: "dua-savoir",
    type: "check",
    title: "Dua pour le savoir et la subsistance",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا",
    translit: "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan.",
    note: "Ô Allah, je Te demande un savoir utile, une subsistance pure et bonne, et une œuvre acceptée.",
  },
  {
    id: "dua-protection",
    type: "counter",
    target: 3,
    title: "Dua de protection totale",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    translit: "Bismillah alladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i wa huwa as-sami'ul-'alim.",
    note: "Au nom d'Allah, rien ne peut nuire ni sur terre ni au ciel. 3 fois.",
  },
  {
    id: "istighfar",
    type: "counter",
    target: 100,
    title: "Istighfar",
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    translit: "Astaghfirullah wa atubu ilayh",
    note: "Ouvre les portes des opportunités et amène la subsistance. 100 fois.",
  },
  {
    id: "subhanallahi",
    type: "counter",
    target: 100,
    title: "Glorification",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    translit: "SubhanAllahi wa bihamdihi",
    note: "100 fois",
  },
  {
    id: "tahlil",
    type: "counter",
    target: 100,
    title: "Attestation d'unicité",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    translit: "La ilaha illa Allah, wahdahu la sharika lah, lahul-mulk wa lahul-hamd, wa huwa 'ala kulli shay'in qadir",
    note: "10 ou 100 fois — objectif fixé à 100.",
  },
];

const SOIR_ITEMS = [
  {
    id: "kursi-soir",
    type: "counter",
    target: 3,
    title: "Ayat Al-Kursi",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    translit:
      "Allahu la ilaha illa huwa, al-Hayyu-l-Qayyum. La ta'khudhuhu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhal-ladhi yashfa'u 'indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bi shay'in min 'ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard, wa la ya'uduhu hifdhuhuma, wa huwal-'Aliyyul-'Adhim.",
    note: "3 fois — protection assurée pour toute la journée.",
  },
  {
    id: "ikhlas-soir",
    type: "counter",
    target: 3,
    title: "Sourate Al-Ikhlas",
    note: "3 fois",
  },
  {
    id: "falaq-soir",
    type: "counter",
    target: 3,
    title: "Sourate Al-Falaq",
    note: "3 fois",
  },
  {
    id: "nas-soir",
    type: "counter",
    target: 3,
    title: "Sourate An-Nas",
    note: "3 fois",
  },
  {
    id: "baqara-fin",
    type: "check",
    title: "Les deux derniers versets d'Al-Baqara",
    note: "Versets 285-286.",
  },
  {
    id: "mulk",
    type: "check",
    title: "Sourate Al-Mulk",
    note: "La Royauté (chapitre 67) — à lire ou écouter avant d'éteindre. Elle protège et apporte la lumière.",
  },
  {
    id: "subhanallah",
    type: "counter",
    target: 33,
    title: "SubhanAllah",
    note: "33 fois — dhikr de la force, au moment de se coucher.",
  },
  {
    id: "alhamdulillah",
    type: "counter",
    target: 33,
    title: "Alhamdulillah",
    note: "33 fois",
  },
  {
    id: "allahuakbar",
    type: "counter",
    target: 34,
    title: "Allahu Akbar",
    note: "34 fois",
  },
];

const ROUTINES = {
  matin: { label: "Matin", icon: Sun, items: MATIN_ITEMS, accent: "#C9A227" },
  soir: { label: "Soir", icon: Moon, items: SOIR_ITEMS, accent: "#8FB4A3" },
};

// ---------- Storage helpers ----------
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
};

async function safeGet(key) {
  try {
    const res = await window.storage.get(key, false);
    return res ? JSON.parse(res.value) : null;
  } catch {
    return null;
  }
}
async function safeSet(key, value) {
  try {
    await window.storage.set(key, JSON.stringify(value), false);
  } catch {
    // ignore — in-memory only fallback
  }
}

// ---------- UI bits ----------
function ProgressRing({ done, total, accent }) {
  const pct = total === 0 ? 0 : done / total;
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" className="shrink-0">
      <circle cx="28" cy="28" r={r} stroke="#1B2E27" strokeWidth="5" fill="none" />
      <circle
        cx="28"
        cy="28"
        r={r}
        stroke={accent}
        strokeWidth="5"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        strokeLinecap="round"
        transform="rotate(-90 28 28)"
        style={{ transition: "stroke-dashoffset 400ms ease" }}
      />
      <text
        x="28"
        y="33"
        textAnchor="middle"
        fontSize="14"
        fill="#F5EFE0"
        fontFamily="Poppins, sans-serif"
      >
        {Math.round(pct * 100)}%
      </text>
    </svg>
  );
}

function CheckItem({ item, done, onToggle, accent }) {
  return (
    <button
      onClick={onToggle}
      className="w-full text-left rounded-2xl p-4 mb-3 border transition-all duration-200 active:scale-[0.98]"
      style={{
        background: done ? `${accent}1A` : "#132420",
        borderColor: done ? accent : "#1F332C",
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors"
          style={{
            borderColor: done ? accent : "#3A544A",
            background: done ? accent : "transparent",
          }}
        >
          {done && <Check size={14} strokeWidth={3} color="#0B1F19" />}
        </div>
        <div className="flex-1 min-w-0">
          <p
            className="font-medium"
            style={{ color: done ? accent : "#F5EFE0", fontFamily: "Poppins, sans-serif" }}
          >
            {item.title}
          </p>
          {item.arabic && (
            <p
              dir="rtl"
              className="text-right mt-1 text-lg"
              style={{ color: "#D8CBA8", fontFamily: "Lateef, serif" }}
            >
              {item.arabic}
            </p>
          )}
          {item.translit && (
            <p className="text-xs italic mt-1" style={{ color: "#8FA69B" }}>
              {item.translit}
            </p>
          )}
          {item.note && (
            <p className="text-xs mt-1" style={{ color: "#6E877C" }}>
              {item.note}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

function CounterItem({ item, count, onTap, onReset, accent }) {
  const done = count >= item.target;
  const pct = Math.min(1, count / item.target);
  return (
    <div
      className="rounded-2xl p-4 mb-3 border transition-all duration-200"
      style={{
        background: done ? `${accent}1A` : "#132420",
        borderColor: done ? accent : "#1F332C",
      }}
    >
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <p
            className="font-medium"
            style={{ color: done ? accent : "#F5EFE0", fontFamily: "Poppins, sans-serif" }}
          >
            {item.title}
          </p>
          {item.arabic && (
            <p
              dir="rtl"
              className="text-right mt-1 text-lg"
              style={{ color: "#D8CBA8", fontFamily: "Lateef, serif" }}
            >
              {item.arabic}
            </p>
          )}
          {item.translit && (
            <p className="text-xs italic mt-1" style={{ color: "#8FA69B" }}>
              {item.translit}
            </p>
          )}
          {item.note && (
            <p className="text-xs mt-1" style={{ color: "#6E877C" }}>
              {item.note}
            </p>
          )}
          <div className="w-full h-1.5 rounded-full mt-3 overflow-hidden" style={{ background: "#1B2E27" }}>
            <div
              className="h-full rounded-full"
              style={{ width: `${pct * 100}%`, background: accent, transition: "width 200ms ease" }}
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 shrink-0">
          <button
            onClick={onTap}
            disabled={done}
            className="w-16 h-16 rounded-full flex flex-col items-center justify-center font-semibold border-2 active:scale-95 transition-transform"
            style={{
              borderColor: done ? accent : "#3A544A",
              background: done ? accent : "transparent",
              color: done ? "#0B1F19" : "#F5EFE0",
              fontFamily: "Poppins, sans-serif",
            }}
          >
            {done ? <Check size={20} strokeWidth={3} /> : (
              <>
                <span className="text-lg leading-none">{count}</span>
                <span className="text-[10px] opacity-60 leading-none mt-1">/{item.target}</span>
              </>
            )}
          </button>
          {count > 0 && (
            <button onClick={onReset} className="opacity-50 hover:opacity-90" style={{ color: "#8FA69B" }}>
              <RotateCcw size={13} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Main App ----------
export default function DhikrApp() {
  const [screen, setScreen] = useState("home"); // 'home' | 'matin' | 'soir'
  const [progress, setProgress] = useState({}); // { itemId: count | true }
  const [streak, setStreak] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "As-salamu alaykum, bon matin" : hour < 18 ? "As-salamu alaykum" : "As-salamu alaykum, bonne soirée");
  }, []);

  // Load today's progress + streak
  useEffect(() => {
    (async () => {
      const key = `progress:${todayKey()}`;
      const stored = await safeGet(key);
      setProgress(stored || {});

      const streakData = await safeGet("streak");
      setStreak(streakData?.count || 0);
      setLoaded(true);
    })();
  }, []);

  const persist = useCallback(async (next) => {
    setProgress(next);
    await safeSet(`progress:${todayKey()}`, next);
  }, []);

  const allItems = [...MATIN_ITEMS, ...SOIR_ITEMS];

  const updateStreakIfComplete = useCallback(
    async (next) => {
      const allDone = allItems.every((it) =>
        it.type === "check" ? next[it.id] === true : (next[it.id] || 0) >= it.target
      );
      if (allDone) {
        const streakData = (await safeGet("streak")) || { count: 0, lastDate: null };
        if (streakData.lastDate !== todayKey()) {
          const newStreak = { count: (streakData.count || 0) + 1, lastDate: todayKey() };
          await safeSet("streak", newStreak);
          setStreak(newStreak.count);
        }
      }
    },
    [allItems]
  );

  const toggleCheck = (id) => {
    const next = { ...progress, [id]: !progress[id] };
    persist(next);
    updateStreakIfComplete(next);
  };

  const incrementCounter = (id, target) => {
    const cur = progress[id] || 0;
    const next = { ...progress, [id]: Math.min(target, cur + 1) };
    persist(next);
    updateStreakIfComplete(next);
  };

  const resetCounter = (id) => {
    const next = { ...progress, [id]: 0 };
    persist(next);
  };

  const doneCount = (items) =>
    items.filter((it) => (it.type === "check" ? progress[it.id] === true : (progress[it.id] || 0) >= it.target)).length;

  const fontImport = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Lateef:wght@400;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap');
    `}</style>
  );

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0B1F19" }}>
        {fontImport}
        <p style={{ color: "#F5EFE0", fontFamily: "Poppins, sans-serif" }}>...</p>
      </div>
    );
  }

  // ----- Home screen -----
  if (screen === "home") {
    return (
      <div
        className="min-h-screen w-full flex flex-col items-center px-6 py-10"
        style={{
          background:
            "radial-gradient(circle at 50% -10%, #16342B 0%, #0B1F19 55%, #08150F 100%)",
        }}
      >
        {fontImport}
        <div className="w-full max-w-sm flex flex-col items-center flex-1">
          <div className="flex items-center gap-2 mt-2 mb-1 opacity-80">
            <Flame size={16} color="#C9A227" />
            <span style={{ color: "#C9A227", fontFamily: "Poppins, sans-serif", fontSize: 13 }}>
              {streak} jour{streak > 1 ? "s" : ""} de suite
            </span>
          </div>

          <h1
            className="text-center mt-6"
            style={{
              color: "#F5EFE0",
              fontFamily: "Cormorant Garamond, serif",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 30,
            }}
          >
            {greeting}
          </h1>
          <p
            className="text-center mt-2 mb-10"
            style={{ color: "#8FA69B", fontFamily: "Poppins, sans-serif", fontSize: 13 }}
          >
            Choisis ta routine
          </p>

          <div className="w-full flex flex-col gap-4">
            {Object.entries(ROUTINES).map(([key, r]) => {
              const Icon = r.icon;
              const done = doneCount(r.items);
              const total = r.items.length;
              return (
                <button
                  key={key}
                  onClick={() => setScreen(key)}
                  className="w-full rounded-3xl p-5 flex items-center gap-4 border active:scale-[0.98] transition-transform"
                  style={{
                    background: "#122420",
                    borderColor: done === total ? r.accent : "#1F332C",
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: `${r.accent}22` }}
                  >
                    <Icon size={26} color={r.accent} />
                  </div>
                  <div className="flex-1 text-left">
                    <p
                      style={{
                        color: "#F5EFE0",
                        fontFamily: "Poppins, sans-serif",
                        fontWeight: 600,
                        fontSize: 17,
                      }}
                    >
                      {r.label}
                    </p>
                    <p style={{ color: "#6E877C", fontFamily: "Poppins, sans-serif", fontSize: 12 }}>
                      {done}/{total} étapes faites
                    </p>
                  </div>
                  <ProgressRing done={done} total={total} accent={r.accent} />
                </button>
              );
            })}
          </div>
        </div>

        <p
          className="mt-8 text-center opacity-40"
          style={{ color: "#8FA69B", fontFamily: "Poppins, sans-serif", fontSize: 11 }}
        >
          Qu'Allah accepte de nous tous
        </p>
      </div>
    );
  }

  // ----- Routine screen -----
  const routine = ROUTINES[screen];
  const Icon = routine.icon;
  const done = doneCount(routine.items);
  const total = routine.items.length;
  const complete = done === total;

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center px-5 py-6"
      style={{
        background: "radial-gradient(circle at 50% -10%, #16342B 0%, #0B1F19 55%, #08150F 100%)",
      }}
    >
      {fontImport}
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={() => setScreen("home")}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "#132420" }}
          >
            <ChevronLeft size={18} color="#F5EFE0" />
          </button>
          <div className="flex items-center gap-2">
            <Icon size={18} color={routine.accent} />
            <span
              style={{
                color: "#F5EFE0",
                fontFamily: "Poppins, sans-serif",
                fontWeight: 600,
                fontSize: 16,
              }}
            >
              {routine.label}
            </span>
          </div>
          <ProgressRing done={done} total={total} accent={routine.accent} />
        </div>

        {complete && (
          <div
            className="rounded-2xl p-4 mb-4 text-center border"
            style={{ background: `${routine.accent}1A`, borderColor: routine.accent }}
          >
            <p style={{ color: routine.accent, fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14 }}>
              Routine terminée — qu'Allah l'accepte 🤍
            </p>
          </div>
        )}

        <div className="pb-6">
          {routine.items.map((item) =>
            item.type === "check" ? (
              <CheckItem
                key={item.id}
                item={item}
                done={progress[item.id] === true}
                onToggle={() => toggleCheck(item.id)}
                accent={routine.accent}
              />
            ) : (
              <CounterItem
                key={item.id}
                item={item}
                count={progress[item.id] || 0}
                onTap={() => incrementCounter(item.id, item.target)}
                onReset={() => resetCounter(item.id)}
                accent={routine.accent}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}

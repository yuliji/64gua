import { useCallback, useMemo, useRef, useState } from "react";
import { HEXAGRAMS, type Hexagram } from "./data/hexagrams";
import "./App.css";

type Mode = "flash" | "quiz";
type QuizKind = "faceToBack" | "backToFace";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(correct: Hexagram, pool: Hexagram[], n: number): Hexagram[] {
  const others = pool.filter((h) => h.index !== correct.index);
  return shuffle(others).slice(0, n);
}

const SONG_LINES = [
  "乾为天、天风姤、天山遁、天地否、风地观、山地剥、火地晋、火天大有。",
  "坎为水、水泽节、水雷屯、水火既济、泽火革、雷火丰、地火明夷、地水师。",
  "艮为山、山火贲、山天大畜、山泽损、火泽睽、天泽履、风泽中孚、风山渐。",
  "震为雷、雷地豫、雷水解、雷风恒、地风升、水风井、泽风大过、泽雷随。",
  "巽为风、风天小畜、风火家人、风雷益、天雷无妄、火雷噬嗑、山雷颐、山风蛊。",
  "离为火、火山旅、火风鼎、火水未济、山水蒙、风水涣、天水讼、天火同人。",
  "坤为地、地雷复、地泽临、地天泰、雷天大壮、泽天夬、水天需、水地比。",
  "兑为泽、泽水困、泽地萃、泽山咸、水山蹇、地山谦、雷山小过、雷泽归妹。",
];

function buildQuizOptions(
  correct: Hexagram,
  kind: QuizKind,
): { label: string; isCorrect: boolean }[] {
  const wrong = pickDistractors(correct, HEXAGRAMS, 3);
  const opts: { label: string; isCorrect: boolean }[] = [];

  if (kind === "faceToBack") {
    opts.push({ label: correct.back, isCorrect: true });
    wrong.forEach((h) => opts.push({ label: h.back, isCorrect: false }));
  } else {
    opts.push({ label: correct.face, isCorrect: true });
    wrong.forEach((h) => opts.push({ label: h.face, isCorrect: false }));
  }

  return shuffle(opts);
}

export function App() {
  const [mode, setMode] = useState<Mode>("flash");
  const [order, setOrder] = useState<number[]>(() =>
    HEXAGRAMS.map((_, i) => i),
  );
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  /** 反面点「上一卦 / 下一卦」时先翻回正面，此处保存待切换方向 */
  const pendingNavRef = useRef<number | null>(null);
  const [navPending, setNavPending] = useState(false);
  const [shuffleDeck, setShuffleDeck] = useState(false);

  const [quizKind, setQuizKind] = useState<QuizKind>("faceToBack");
  const [quizTarget, setQuizTarget] = useState<Hexagram>(() =>
    HEXAGRAMS[Math.floor(Math.random() * HEXAGRAMS.length)],
  );
  const [quizOptions, setQuizOptions] = useState(() =>
    buildQuizOptions(quizTarget, "faceToBack"),
  );
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const current = HEXAGRAMS[order[pos]];

  const reorder = useCallback(
    (sh: boolean) => {
      pendingNavRef.current = null;
      setNavPending(false);
      const indices = HEXAGRAMS.map((_, i) => i);
      setOrder(sh ? shuffle(indices) : indices);
      setPos(0);
      setFlipped(false);
    },
    [],
  );

  const goCard = useCallback(
    (delta: number) => {
      if (navPending) return;
      if (flipped) {
        pendingNavRef.current = delta;
        setNavPending(true);
        setFlipped(false);
      } else {
        setPos((p) => {
          const n = order.length;
          return ((p + delta) % n + n) % n;
        });
      }
    },
    [flipped, navPending, order.length],
  );

  const onCardTransitionEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.propertyName !== "transform") return;
      const d = pendingNavRef.current;
      if (d === null) return;
      pendingNavRef.current = null;
      setNavPending(false);
      setPos((p) => {
        const n = order.length;
        return ((p + d) % n + n) % n;
      });
    },
    [order.length],
  );

  const newQuiz = useCallback(
    (kind: QuizKind) => {
      const t = HEXAGRAMS[Math.floor(Math.random() * HEXAGRAMS.length)];
      setQuizTarget(t);
      setQuizOptions(buildQuizOptions(t, kind));
      setPicked(null);
    },
    [],
  );

  const onPickQuiz = (label: string, isCorrect: boolean) => {
    if (picked !== null) return;
    setPicked(label);
    setScore((s) => ({
      right: s.right + (isCorrect ? 1 : 0),
      total: s.total + 1,
    }));
  };

  const quizQuestion = useMemo(() => {
    if (quizKind === "faceToBack") {
      return (
        <>
          <div className="quiz-q-label">卦象已定，卦名用字是？</div>
          <div className="quiz-q-main">{quizTarget.face}</div>
        </>
      );
    }
    return (
      <>
        <div className="quiz-q-label">卦名用字已知，卦象是？</div>
        <div className="quiz-q-main">{quizTarget.back}</div>
      </>
    );
  }, [quizKind, quizTarget]);

  return (
    <div className="app">
      <header className="header">
        <h1>六十四卦 · 卦象闪卡</h1>
        <p className="subtitle">正面卦象组合，反面卦名用字（如 乾为→天，天风→姤）</p>
      </header>

      <div className="toolbar">
        <button
          type="button"
          className={`mode-btn ${mode === "flash" ? "active" : ""}`}
          onClick={() => setMode("flash")}
        >
          闪卡
        </button>
        <button
          type="button"
          className={`mode-btn ${mode === "quiz" ? "active" : ""}`}
          onClick={() => setMode("quiz")}
        >
          测验
        </button>
        {mode === "flash" && (
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={shuffleDeck}
              onChange={(e) => {
                const sh = e.target.checked;
                setShuffleDeck(sh);
                reorder(sh);
              }}
            />
            随机打乱
          </label>
        )}
      </div>

      <details className="song-panel">
        <summary>分宫卦象次序歌（参考）</summary>
        <div className="song-body">
          {SONG_LINES.map((line) => (
            <p key={line.slice(0, 12)}>{line}</p>
          ))}
        </div>
      </details>

      {mode === "flash" && current && (
        <>
          <div
            className="flash-area"
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
          >
            <div
              className={`card-wrap ${flipped ? "flipped" : ""}`}
              onTransitionEnd={onCardTransitionEnd}
            >
              <div className="card-face card-front">
                <div className="card-hint">卦象</div>
                <div className="card-face-text">{current.face}</div>
                <div className="tap-hint">点击翻面</div>
              </div>
              <div className="card-face card-back">
                <div className="card-hint">卦名用字</div>
                <div className="card-back-main">{current.back}</div>
                <div className="card-full-name">{current.name}</div>
                <a
                  className="card-link"
                  href={current.baikeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  百度百科
                </a>
                <div className="tap-hint">点击翻回</div>
              </div>
            </div>
          </div>

          <div className="nav-row">
            <button
              type="button"
              className="nav-btn"
              disabled={navPending}
              onClick={() => goCard(-1)}
            >
              上一卦
            </button>
            <button
              type="button"
              className="nav-btn"
              disabled={navPending}
              onClick={() => goCard(1)}
            >
              下一卦
            </button>
          </div>
          <div className="progress">
            {pos + 1} / {order.length}
          </div>
        </>
      )}

      {mode === "quiz" && (
        <>
          <div className="score-bar">
            <span>
              得分：{" "}
              <strong>
                {score.right} / {score.total}
              </strong>
              {score.total > 0
                ? `（${Math.round((score.right / score.total) * 100)}%）`
                : ""}
            </span>
          </div>

          <div className="quiz-type-toggle">
            <button
              type="button"
              className={`mode-btn ${quizKind === "faceToBack" ? "active" : ""}`}
              onClick={() => {
                setQuizKind("faceToBack");
                newQuiz("faceToBack");
              }}
            >
              卦象 → 卦名用字
            </button>
            <button
              type="button"
              className={`mode-btn ${quizKind === "backToFace" ? "active" : ""}`}
              onClick={() => {
                setQuizKind("backToFace");
                newQuiz("backToFace");
              }}
            >
              卦名用字 → 卦象
            </button>
          </div>

          <div className="quiz-box">
            <div className="quiz-q">{quizQuestion}</div>
            <div className="quiz-options">
              {quizOptions.map((o, i) => {
                let cls = "quiz-opt";
                if (picked !== null) {
                  if (o.isCorrect) cls += " correct";
                  else if (o.label === picked && !o.isCorrect) cls += " wrong";
                }
                return (
                  <button
                    key={`${quizTarget.index}-${i}-${o.label}`}
                    type="button"
                    className={cls}
                    disabled={picked !== null}
                    onClick={() => onPickQuiz(o.label, o.isCorrect)}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
            <div className="quiz-feedback">
              {picked !== null &&
                (quizOptions.find((x) => x.label === picked)?.isCorrect ? (
                  <span style={{ color: "#6dbd8a" }}>正确</span>
                ) : (
                  <span style={{ color: "#c97a7a" }}>再试一次</span>
                ))}
            </div>
            {picked !== null && (
              <button
                type="button"
                className="next-quiz"
                onClick={() => newQuiz(quizKind)}
              >
                下一题
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

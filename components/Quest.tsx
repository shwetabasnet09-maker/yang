"use client";
import { useEffect, useState } from "react";
import {
  Dog,
  Trees,
  Waves,
  Flame,
  Flower2,
  Moon,
  Sun,
  LockKeyhole,
  Check,
} from "lucide-react";
import {
  settings,
  levels,
  quiz,
  choices,
  reflections,
  dares,
  spring,
  reactions,
  reward,
} from "../data/kingdom";
import { Scene, Popup, HouseSigil } from "./World";

const symbols = [Dog, Trees, Waves, Flame, Flower2];
const prompts = [
  quiz.map((q) => q.question),
  choices.map((c) => c.join(" or ") + "?"),
  reflections,
  dares,
  [spring[1]],
];
const empty = {
  level: -1,
  index: 0,
  done: [] as number[],
  answers: {} as Record<string, string>,
  opened: false,
};
const storage = "unwritten-quest-v1";
const answerKeys = new Set(
  prompts.flatMap((list, level) => list.map((_, index) => level + "-" + index)),
);

function restore(raw: string): typeof empty {
  const { level, index, done, answers, opened } = JSON.parse(raw);
  const validLevel = (n: number) =>
    Number.isInteger(n) && n >= 0 && n < prompts.length;
  if (
    !(level === -1
      ? index === 0
      : validLevel(level) &&
        Number.isInteger(index) &&
        index >= 0 &&
        index < prompts[level].length) ||
    !Array.isArray(done) ||
    !done.every(validLevel) ||
    new Set(done).size !== done.length ||
    !answers ||
    typeof answers !== "object" ||
    Array.isArray(answers) ||
    !Object.entries(answers).every(
      ([key, value]) => answerKeys.has(key) && typeof value === "string",
    ) ||
    typeof opened !== "boolean" ||
    (opened && done.length !== prompts.length)
  )
    throw new Error("Invalid quest progress");
  return { level, index, done, answers, opened };
}
type Props = { i: number; value: string; pick: (s: string) => void };
function ReflectionQuestion({ value, pick }: Props) {
  return (
    <textarea
      aria-label="Optional answer"
      placeholder="Write a little, or leave this blank…"
      value={value}
      onChange={(e) => pick(e.target.value)}
    />
  );
}
function QuizQuestion(p: Props) {
  const { options, correct } = quiz[p.i],
    ok = options.indexOf(p.value) === correct;
  return options.length ? (
    <>
      <div className="row">
        {options.map((o) => (
          <button
            className="btn"
            aria-pressed={o === p.value}
            key={o}
            onClick={() => p.pick(o)}
          >
            {o}
          </button>
        ))}
      </div>
      {p.value && correct !== null && (
        <p aria-live="polite">
          {reactions[ok ? 0 : 1][p.i % 3]} {!ok && options[correct]}
        </p>
      )}
    </>
  ) : (
    <ReflectionQuestion {...p} />
  );
}
function RomanticChoice({ i, value, pick }: Props) {
  return (
    <>
      <div className="row choices">
        {choices[i].map((c, k) => (
          <button
            className="btn"
            key={k}
            aria-pressed={value === c}
            onClick={() => pick(c)}
          >
            {k ? <Sun /> : <Moon />}
            {c}
          </button>
        ))}
      </div>
      {value && (
        <p key={value} className="rise">
          {reactions[2][i]}
        </p>
      )}
    </>
  );
}
function DareCard({ i, value, pick }: Props) {
  const [show, reveal] = useState(!!value);
  return show ? (
    <div className="rise">
      <p>{dares[i]}</p>
      <div className="row">
        {["I'll do this", "Maybe later"].map((x) => (
          <button
            className="btn"
            aria-pressed={value === x}
            key={x}
            onClick={() => pick(x)}
          >
            {x}
          </button>
        ))}
      </div>
    </div>
  ) : (
    <button className="btn dare" onClick={() => reveal(true)}>
      <Flame />
      Reveal a dare
    </button>
  );
}
function KingdomMap({
  visit,
  done,
}: {
  visit: (i: number) => void;
  done: number[];
}) {
  return (
    <div className="questmap">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          d="M11 57L30 22L49 51L69 18L88 55"
          stroke="currentColor"
          strokeWidth=".4"
          strokeDasharray="1 2"
          fill="none"
        />
      </svg>
      {symbols.map((Icon, i) => (
        <button
          key={i}
          onClick={() => visit(i)}
          className={done.includes(i) ? "found" : ""}
        >
          <span>
            <Icon />
            {done.includes(i) && <Check size={16} />}
          </span>
          {levels[i][0]}
        </button>
      ))}
    </div>
  );
}
function TreasureChest({ open }: { open: () => void }) {
  return (
    <button className="chest" onClick={open}>
      <span>
        <LockKeyhole />
      </span>
      Open the treasure
    </button>
  );
}
function KingdomReward({
  opened,
  open,
  reset,
  review,
}: {
  opened: boolean;
  open: () => void;
  reset: () => void;
  review: () => void;
}) {
  return (
    <>
      <div className="assembled">
        <HouseSigil />
        {symbols.map((Icon, i) => (
          <Icon key={i} style={{ animationDelay: i * 0.15 + "s" }} />
        ))}
      </div>
      {opened ? (
        <div className="rise">
          <p>{reward}</p>
          <div className="row">
            <a className="btn" href="#care">
              Collect your care package
            </a>
            <button className="btn" onClick={review}>
              Review your answers
            </button>
            <button className="btn" onClick={reset}>
              Play again
            </button>
          </div>
        </div>
      ) : (
        <TreasureChest open={open} />
      )}
    </>
  );
}
export default function QuestEngine() {
  const [g, set] = useState(empty),
    [save, consent] = useState(false),
    [review, show] = useState(false),
    [status, report] = useState(""),
    [warning, warn] = useState("");
  const { level: l, index: i, answers, done } = g,
    key = l + "-" + i,
    complete = done.length === prompts.length;
  useEffect(() => {
    try {
      const data = localStorage.getItem(storage);
      if (data !== null) {
        set(restore(data));
        consent(true);
      }
    } catch {
      warn("Saved progress unavailable. You can still play without saving.");
    }
    function onStorage(event: StorageEvent) {
      if (
        (event.key === storage || event.key === null) &&
        event.newValue === null
      ) {
        consent(false);
        warn("Saving was turned off in another tab.");
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  useEffect(() => {
    if (save)
      try {
        localStorage.setItem(storage, JSON.stringify(g));
      } catch {
        consent(false);
        warn(
          "Couldn’t save changes. An earlier copy may remain on this device.",
        );
      }
  }, [save, g]);
  function toggle() {
    if (save)
      try {
        localStorage.removeItem(storage);
      } catch {
        warn(
          "Couldn’t erase the saved copy. Clear this site's data in your browser.",
        );
        return;
      }
    warn("");
    consent(!save);
  }
  function visit(level: number, index = 0) {
    set({ ...g, level, index });
  }
  const props = {
    i,
    value: answers[key] || "",
    pick: (v: string) => set({ ...g, answers: { ...answers, [key]: v } }),
  };
  function next(skip = false, finish = false) {
    const a = { ...answers };
    if (skip) delete a[key];
    const end = finish || i === prompts[l].length - 1;
    set({
      ...g,
      answers: a,
      level: end ? -1 : l,
      index: end ? 0 : i + 1,
      done: end && !done.includes(l) ? [...done, l] : done,
    });
  }
  const summary = prompts
    .flatMap((list, n) =>
      list.flatMap((q, k) => {
        const a = answers[n + "-" + k];
        return a?.trim() ? [q + "\n" + a] : [];
      }),
    )
    .join("\n\n");
  function reset() {
    if (!summary || confirm("Clear your answers and start again?")) set(empty);
  }
  function inspect() {
    report("");
    show(true);
  }
  async function send(mode: string) {
    try {
      if (mode === "copy") {
        await navigator.clipboard.writeText(summary);
        report("Copied.");
      }
      if (mode === "download") {
        const a = document.createElement("a");
        a.download = "my-answers.txt";
        a.href = URL.createObjectURL(
          new Blob([summary], { type: "text/plain" }),
        );
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      }
      if (mode === "share") await navigator.share({ text: summary });
    } catch {
      report("Nothing sent. You can also select the text above.");
    }
  }
  const Question = [
    QuizQuestion,
    RomanticChoice,
    ReflectionQuestion,
    DareCard,
    ReflectionQuestion,
  ][l];
  return (
    <Scene id="quest" index={l < 0 ? (complete ? 6 : 7) : l}>
      <div key={key} className="rise">
        <div className="label">
          {l < 0 ? "The Quest" : levels[l][0]} · {done.length} / 5 symbols
        </div>
        {l < 0 ? (
          complete ? (
            <KingdomReward
              opened={g.opened}
              open={() => set({ ...g, opened: true })}
              reset={reset}
              review={inspect}
            />
          ) : (
            <>
              <h2>
                Somewhere Between Us <span className="gold">♥</span>
              </h2>
              <p>Choose a kingdom. Every question is optional.</p>
              <KingdomMap done={done} visit={visit} />
            </>
          )
        ) : (
          <div className="trial">
            <h2>{levels[l][1]}</h2>
            <div className="label">
              {i + 1} / {prompts[l].length}
            </div>
            {l === 2 && <small>{settings.reflectionHint}</small>}
            {l === 4 && <small>{spring[0]}</small>}
            {l !== 3 && (
              <p>{l === 1 ? "Which would you choose?" : prompts[l][i]}</p>
            )}
            <Question {...props} />
            <div className="row">
              <button onClick={() => visit(i ? l : -1, i ? i - 1 : 0)}>
                Back
              </button>
              <button onClick={() => next(true)}>
                {l === 4
                  ? "Continue without answering"
                  : l === 3
                    ? "Skip"
                    : "Skip question"}
              </button>
              <button
                className="btn"
                onClick={() => {
                  next();
                  if (l === 4) inspect();
                }}
              >
                {l === 4 ? "Share my thoughts" : "Continue"}
              </button>
            </div>
            <div className="row">
              <button onClick={() => visit(-1)}>Kingdom map</button>
              <button onClick={() => next(l === 4, true)}>
                {l === 4 ? "Maybe another day" : "Skip level"}
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="privacy">
        <label>
          <input type="checkbox" checked={save} onChange={toggle} /> Save
          progress and answers on this device
        </label>
        <div>
          {save
            ? "Anyone using this browser profile can read saved answers."
            : "Answers stay in this tab unless you save or share."}{" "}
          <button onClick={inspect}>Review answers</button>
        </div>
        <div role="status">{warning}</div>
      </div>
      {review && (
        <Popup close={() => show(false)}>
          <h3>Your answers</h3>
          <p className="text-left">
            {summary || "No answers yet. That’s perfectly okay."}
          </p>
          {summary && (
            <div className="row">
              <button className="btn" onClick={() => send("copy")}>
                Copy
              </button>
              <button className="btn" onClick={() => send("download")}>
                Download
              </button>
              {typeof navigator.share === "function" && (
                <button className="btn" onClick={() => send("share")}>
                  Share
                </button>
              )}
            </div>
          )}
          <div role="status">{status}</div>
          <button className="btn" onClick={() => show(false)}>
            Return to quest
          </button>
        </Popup>
      )}
      <button id="restart" hidden onClick={reset}>
        Replay
      </button>
    </Scene>
  );
}

"use client";
import { useState, useRef, useEffect, ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useInView,
} from "framer-motion";
import {
  Menu,
  Maximize,
  Minimize,
  VolumeX,
  Volume2,
  Pause,
  Compass,
  ChevronDown,
  X,
  Heart,
  Moon,
} from "lucide-react";
import { settings as s, connection } from "../data/kingdom";

export function HouseSigil() {
  return (
    <svg
      className="crest"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-label={s.house}
      role="img"
    >
      <path
        d="M40 22L35 7L49 15L60 2L71 15L85 7L80 22Q60 18 40 22Z"
        fill="currentColor"
      />
      <path d="M41 26Q60 22 79 26M60 30Q76 30 96 39Q96 91 60 113Q24 91 24 39Q44 30 60 30Z" />
      <path
        d="M60 34Q75 34 92 42Q92 87 60 108Q28 87 28 42Q45 34 60 34Z"
        strokeWidth=".8"
      />
      {[1, -1].map((k) => (
        <g key={k} transform={k === 1 ? "" : "translate(120 0) scale(-1 1)"}>
          <path
            fill="currentColor"
            stroke="none"
            d="M60 44L54 43L51 47L36 38L39 55L34 65L41 62L36 73L43 69L43 80L49 76L51 87L60 96V88L55 84L60 83V78L55 79L51 69L43 64L41 58L53 63L59 76L55 59L47 53L41 44L54 54L60 51Z"
          />
          <path d="M59 61L56 54L60 55M46 66L51 68L52 71ZM18 42Q8 87 48 106M16 58Q7 53 10 43Q16 48 16 58ZM17 68Q7 66 4 56Q14 59 17 68ZM21 79Q9 78 5 70Q15 71 21 79ZM28 90Q17 92 10 84Q20 83 28 90ZM39 100Q28 105 21 98Q31 94 39 100Z" />
        </g>
      ))}
      <path d="M60 42V51M60 91V96" />
    </svg>
  );
}
export function SnowfallEffect({ gold = false }: { gold?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "120px 0px" });
  const reduced = useReducedMotion();
  return (
    <div ref={ref} aria-hidden className={"flakes " + (gold ? "warm" : "")}>
      {visible &&
        !reduced &&
        Array.from({ length: 88 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 73) % 101) + "%",
              width: 1 + (i % 4),
              height: 1 + (i % 4),
              opacity: 0.18 + (i % 6) / 10,
              animationDuration: 8 + (i % 13) + "s",
              animationDelay: -i * 2.7 + "s",
            }}
          />
        ))}
    </div>
  );
}
export function Scene({
  id,
  index,
  children,
  fx = true,
}: {
  id?: string;
  index: number;
  children: ReactNode;
  fx?: boolean;
}) {
  return (
    <section id={id} className={"scene scene" + index}>
      <img
        key={index}
        loading="lazy"
        className="land"
        src={s.scenes[index]}
        alt=""
      />
      {fx && <SnowfallEffect gold={index > 0} />}
      <motion.div
        className="inner"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.75 }}
      >
        {children}
      </motion.div>
    </section>
  );
}
export function Popup({
  children,
  close,
}: {
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const trigger = document.activeElement;
    const d = ref.current!;
    d.showModal();
    return () => {
      d.close();
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label="Kingdom"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="sheet">
        <button className="close round" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
export function MusicController() {
  const a = useRef<HTMLAudioElement>(null),
    [playing, set] = useState(false),
    [muted, mute] = useState(false),
    [error, fail] = useState(false);
  return (
    <>
      <audio
        loop
        preload="none"
        ref={a}
        src={s.music}
        onPlaying={() => set(true)}
        onPause={() => set(false)}
      />
      {playing && (
        <button
          className="round"
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={() => {
            a.current!.muted = !muted;
            mute(!muted);
          }}
        >
          {muted ? <VolumeX /> : <Volume2 />}
        </button>
      )}
      <button
        className="sound"
        aria-label={playing ? "Pause music" : "Play music"}
        onClick={() => {
          const el = a.current!;
          el.volume = 0.35;
          if (playing) el.pause();
          else el.play().catch(() => fail(true));
        }}
      >
        <span className="round">{playing ? <Pause /> : <VolumeX />}</span>
        <span>
          {error ? "Audio unavailable" : playing ? "Music on" : "Music off"}
        </span>
      </button>
    </>
  );
}
export function Navigation() {
  const [open, toggle] = useState(false),
    [full, set] = useState(false),
    [available, enable] = useState(false);
  useEffect(() => {
    enable(!!document.fullscreenEnabled);
    const sync = () => set(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  return (
    <>
      <header>
        <button className="sound" onClick={() => toggle(true)}>
          <span className="round">
            <Menu />
          </span>
          Menu
        </button>
        <div className="flex items-center gap-3">
          {s.music && <MusicController />}
          {available && (
            <button
              aria-label="Toggle fullscreen"
              className="round"
              aria-pressed={full}
              onClick={async () => {
                try {
                  if (full) await document.exitFullscreen();
                  else await document.documentElement.requestFullscreen();
                } catch {
                  enable(false);
                }
              }}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
        </div>
      </header>
      {open && (
        <Popup close={() => toggle(false)}>
          <HouseSigil />
          <nav>
            {[
              "Our Kingdom",
              "The Quest",
              "Care Package",
              "The Refuge",
              "Perhaps, Someday",
              "The Final Raven",
            ].map((n, i) => (
              <a
                key={n}
                onClick={() => toggle(false)}
                href={
                  "#" +
                  ["kingdom", "quest", "care", "refuge", "wishes", "raven"][i]
                }
              >
                {n}
              </a>
            ))}
          </nav>
          <p>{s.motto}</p>
        </Popup>
      )}
    </>
  );
}
export function CinematicHero() {
  const { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 1000], [0, 200]),
    reduce = useReducedMotion();
  const [fog, set] = useState(false);
  return (
    <section id="kingdom">
      <motion.img
        style={{ y: reduce ? 0 : y }}
        className="land"
        fetchPriority="high"
        src={s.scenes[0]}
        alt="A castle lit against the snowy mountains"
      />
      <div className="mist" />
      <SnowfallEffect />
      <div className="intro">
        <HouseSigil />
        <div className="label lined">For my King in the North</div>
        <h1>
          {s.title.split(" Between")[0]}
          <br />
          Between Us
        </h1>
        <div className="ornament">
          <Heart size={18} fill="currentColor" />
        </div>
        <p>{s.lead}</p>
        <small>{s.subtitle}</small>
        <a href="#sky" className="enter" onClick={() => set(true)}>
          <Compass size={22} strokeWidth={1.45} />
          Enter Our Little Kingdom
        </a>
        <a className="letter-link" href="#raven">
          Take me straight to your letter
        </a>
      </div>
      <a href="#sky" className="scroll" aria-label="Scroll to the map">
        <ChevronDown />
      </a>
      {fog && <div className="fog" onAnimationEnd={() => set(false)} />}
    </section>
  );
}
export function DistanceConnection() {
  const [now, time] = useState<Date>(),
    [sent, send] = useState(0);
  useEffect(() => {
    time(new Date());
    const id = setInterval(() => time(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return (
    <Scene id="sky" index={7}>
      <Moon className="mx-auto gold" />
      <h2>Two Worlds, One Sky</h2>
      <div className="route">
        <svg viewBox="0 0 600 120" preserveAspectRatio="none">
          <path
            d="M90 90 Q300 -60 510 90"
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            strokeDasharray="3 7"
          />
        </svg>
        {sent > 0 && (
          <Heart key={sent} className="traveler" fill="currentColor" />
        )}
        {s.places.map((p, i) => (
          <div key={i} style={{ left: i ? "85%" : "15%" }}>
            <b>✦</b>
            {p.name}
            <br />
            {now?.toLocaleTimeString("en-US", {
              timeZone: p.zone || undefined,
              hour: "numeric",
              minute: "2-digit",
            })}
          </div>
        ))}
      </div>
      {s.distance}
      <p aria-live="polite" className="warmth">
        {sent
          ? [
              "A forehead kiss, all the way from Kathmandu.\nAnd one for the tip of your nose.",
              "Come a little closer.\nThis is the hug I’d give you after a long day.",
              "Still here? Good.\nI was hoping for another minute with you.",
            ][(sent - 1) % 3]
          : connection}
      </p>
      <button className="btn" onClick={() => send(sent + 1)}>
        {sent ? "Send another kiss" : "Send a little warmth across the map"}
      </button>
      <div className="row">
        <a className="letter-link" href="#quest">
          Play our game
        </a>
        <a className="letter-link" href="#care">
          Open your gifts
        </a>
      </div>
    </Scene>
  );
}

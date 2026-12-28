"use client";
import { useState } from "react";
import {
  Crown,
  Feather,
  Star,
  Heart,
  Sun,
  Clapperboard,
  CookingPot,
  Compass,
  Moon,
  Sunrise,
  PartyPopper,
  Dog,
  Bird,
  Flame,
  Music,
} from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import {
  settings as s,
  gifts,
  little,
  refuge,
  jokes,
  slow,
  wishes,
  secrets,
  letter,
  ending,
} from "../data/kingdom";
import {
  Navigation,
  CinematicHero,
  DistanceConnection,
  Scene,
  Popup,
  HouseSigil,
} from "../components/World";
import QuestEngine from "../components/Quest";

function HiddenEasterEgg({ n }: { n: number }) {
  const [open, set] = useState(false),
    Icon = [Dog, Bird, Crown, Feather, Music][n];
  return (
    <>
      <button
        className={"egg egg" + n}
        aria-label={
          ["Direwolf", "Flying raven", "Crown", "Voice message", "Secret song"][
            n
          ]
        }
        onClick={() => set(true)}
      >
        <Icon />
      </button>
      {open && (
        <Popup close={() => set(false)}>
          <Icon className="mx-auto gold" />
          {n < 3 ? (
            <p>{secrets[n]}</p>
          ) : n === 3 ? (
            <audio controls src={s.voice} />
          ) : (
            <a className="btn" href={s.song} target="_blank" rel="noreferrer">
              Our song
            </a>
          )}
        </Popup>
      )}
    </>
  );
}
function CarePackage() {
  const [seen, mark] = useState<number[]>([]),
    [active, set] = useState(-1);
  return (
    <Scene id="care" index={6}>
      <HiddenEasterEgg n={2} />
      <div className="label">{seen.length} / 6 gifts discovered</div>
      <h2>The Royal Care Package</h2>
      <div className="gifts">
        {gifts.map(([title], i) => (
          <button
            key={title}
            aria-pressed={seen.includes(i)}
            onClick={() => {
              mark([...new Set([...seen, i])]);
              set(i);
            }}
          >
            <span className="box">
              <i />
            </span>
            {title}
          </button>
        ))}
      </div>
      {active >= 0 && (
        <Popup close={() => set(-1)}>
          <div className="box opened">
            <i />
          </div>
          <h3>{gifts[active][0]}</h3>
          <p>{gifts[active][1]}</p>
        </Popup>
      )}
    </Scene>
  );
}
function AppreciationMessages() {
  const [i, set] = useState(0);
  return (
    <Scene index={2}>
      <HiddenEasterEgg n={1} />
      {s.song && <HiddenEasterEgg n={4} />}
      <h2>Seven reasons I’m falling for you</h2>
      <div className="stars">
        {little.map((_, k) => (
          <button
            key={k}
            aria-label={"Star " + (k + 1)}
            aria-pressed={k === i}
            onClick={() => set(k)}
          >
            <Star fill={k === i ? "currentColor" : "none"} />
          </button>
        ))}
      </div>
      <p aria-live="polite" key={i} className="rise">
        {little[i]}
      </p>
      <button className="btn" onClick={() => set((i + 1) % little.length)}>
        Discover another little thing
      </button>
    </Scene>
  );
}
function FireplaceRefuge() {
  const [i, set] = useState(-1),
    [j, joke] = useState(-1);
  return (
    <Scene id="refuge" index={5}>
      <HiddenEasterEgg n={0} />
      {s.voice && <HiddenEasterEgg n={3} />}
      <Flame className="mx-auto gold" />
      <div className="label">The Refuge</div>
      <h2>Come here whenever you need to.</h2>
      <div className="row">
        {[
          "I Need a Hug",
          "Make Me Smile",
          "Stay a While",
          "I Had a Bad Day",
          "Remind Me to Take Care of Myself",
        ].map((v, k) => (
          <button
            key={k}
            className="btn"
            aria-pressed={i === k}
            onClick={() => {
              set(k);
              if (k === 1)
                joke(
                  (j + 1 + Math.floor(Math.random() * (jokes.length - 1))) %
                    jokes.length,
                );
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {i >= 0 && (
        <div key={i + "-" + j} className="rise" aria-live="polite">
          {i === 0 && <Heart className="hug" />}
          <p>{i === 1 ? jokes[j] : refuge[i]}</p>
          {i === 2 && s.fire && (
            <audio controls loop preload="none" src={s.fire} />
          )}
        </div>
      )}
    </Scene>
  );
}
function SomeThingsTakeTime() {
  return (
    <Scene index={4}>
      <Heart className="mx-auto gold" />
      <h2>Some things take time</h2>
      <p>{slow.join("\n\n")}</p>
      <a className="btn" href="#wishes">
        Make a wish with me
      </a>
    </Scene>
  );
}
function FutureWishes() {
  const [i, set] = useState(-1);
  return (
    <Scene id="wishes" index={7}>
      <h2>Perhaps, Someday</h2>
      <p>Pick a daydream. I saved you a place in each one.</p>
      <div className="wishmap">
        {[
          Sun,
          Clapperboard,
          CookingPot,
          Compass,
          Moon,
          Sunrise,
          Heart,
          PartyPopper,
        ].map((Icon, k) => (
          <button key={k} onClick={() => set(k)}>
            <Icon />
            {wishes[k][0]}
          </button>
        ))}
      </div>
      {i >= 0 && (
        <Popup close={() => set(-1)}>
          <h3>{wishes[i][0]}</h3>
          <p>{wishes[i][1]}</p>
        </Popup>
      )}
    </Scene>
  );
}
function WaxSealLetter() {
  const [open, set] = useState(false);
  return (
    <Scene id="raven" index={2}>
      <div className="label">The Midnight Raven</div>
      <h2>What I’d whisper at midnight</h2>
      <Bird className="delivery" />
      <button
        className={"envelope " + (open ? "broken" : "")}
        aria-label={open ? "Close letter" : "Open letter"}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        <span />
        <i>
          <Feather />
        </i>
      </button>
      {open ? (
        <article
          tabIndex={-1}
          ref={(node) => {
            if (node) {
              node.focus({ preventScroll: true });
              node.scrollIntoView({ block: "start" });
            }
          }}
        >
          {letter}
          <a href="#dawn" className="btn">
            Into the new year
          </a>
        </article>
      ) : (
        <button className="btn" onClick={() => set(true)}>
          Break the Wax Seal
        </button>
      )}
    </Scene>
  );
}
function FinalScreen() {
  return (
    <Scene index={4} id="dawn">
      <HouseSigil />
      <p>{ending}</p>
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        {s.newYear}
        <br />
        {s.greeting}
      </motion.h2>
      <div className="row">
        <a className="btn" href="#kingdom">
          Revisit the kingdom
        </a>
        <a
          className="btn"
          href="#quest"
          onClick={() => document.getElementById("restart")?.click()}
        >
          Replay the game
        </a>
        <a className="btn" href="#refuge">
          Return to the refuge
        </a>
      </div>
      <footer>
        {s.closing}
        <br />
        {s.credit}
        <br />— {s.author}
      </footer>
    </Scene>
  );
}
export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="loader">
        <HouseSigil />
      </div>
      <Navigation />
      <main>
        <CinematicHero />
        <DistanceConnection />
        <QuestEngine />
        <CarePackage />
        <AppreciationMessages />
        <FireplaceRefuge />
        <SomeThingsTakeTime />
        <FutureWishes />
        <WaxSealLetter />
        <FinalScreen />
      </main>
    </MotionConfig>
  );
}

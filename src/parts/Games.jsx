import { useEffect, useRef, useState } from "react";
import { DISTRICTS, GAMES } from "../data.js";
import { Frame } from "./Frame.jsx";
import { Hider, HuntScore } from "./Hunt.jsx";
import { media } from "./hooks.js";

function Words({ game, extra, children }) {
  return (
    <div className="words">
      <h2>
        {game.name}
        {game.ml && <span lang="ml">{game.ml}</span>}
      </h2>
      <p className="words__line">{game.line}</p>
      <p className="words__text">{game.text}</p>
      <ul className="facts">
        {game.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p className="actions">
        <a className="btn" href={game.url}>
          Play {game.name}
        </a>
        {extra}
      </p>
      {children}
    </div>
  );
}

// characters without a background, with the size of their pictures
const SIZE = {
  leo: [428, 620],
  mia: [329, 620],
  batter: [446, 640],
  "runner-a": [330, 420],
  "runner-b": [253, 420],
  granny: [333, 560],
  keeper: [555, 400],
  striker: [337, 560],
  seeker: [309, 560],
  "pen-blue": [810, 359],
  "pen-red": [543, 651],
};
const Cut = ({ name, className = "" }) => (
  <img
    className={`cut ${className}`}
    src={media(`${name}.webp`)}
    width={SIZE[name][0]}
    height={SIZE[name][1]}
    alt=""
    loading="lazy"
    decoding="async"
  />
);

function Snowball() {
  return (
    <section className="game snowball" id={GAMES.snowball.id}>
      <div className="moon" aria-hidden="true" />
      <div className="flakes" aria-hidden="true" />
      <svg className="drift" viewBox="0 0 1440 190" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 134C160 128 330 104 520 72 700 42 860 24 1010 38c170 16 300-6 430-24v176H0z" />
      </svg>
      <div className="wrap">
        <Words
          game={GAMES.snowball}
          extra={
            <a className="link" href={GAMES.snowball.store}>
              Get it from Microsoft Store
            </a>
          }
        >
          <p className="trailer">
            Watch the trailer in{" "}
            <a className="link" href={GAMES.snowball.trailers.ml}>
              Malayalam
            </a>{" "}
            or{" "}
            <a className="link" href={GAMES.snowball.trailers.en}>
              English
            </a>
          </p>
        </Words>
        <Frame clip="snowball" name={GAMES.snowball.name}>
          <Hider id="star" />
          <div className="snowcap" aria-hidden="true" />
          <Cut name="leo" className="leo" />
          <Cut name="mia" className="mia" />
        </Frame>
      </div>
      <svg
        className="drift drift--front"
        viewBox="0 0 1440 190"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 88c150 30 300 38 470 14 190-26 330-62 520-52 170 8 320 40 450 18v122H0z" />
      </svg>
    </section>
  );
}

function Cricket() {
  const [hits, setHits] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const smash = () => {
    if (hits) return;
    setHits(1);
    timer.current = setTimeout(() => setHits(0), 5200);
  };
  return (
    <section className="game cricket" id={GAMES.cricket.id} data-run={Boolean(hits)}>
      <div className="melt" aria-hidden="true" />
      <div className="palm" aria-hidden="true" />
      <div className="wrap wrap--flip">
        <Words
          game={GAMES.cricket}
          extra={
            <button className="link dare" type="button" onClick={smash} disabled={Boolean(hits)}>
              {hits ? "Run!" : "Break the window"}
            </button>
          }
        />
        <Frame clip="cricket" name={GAMES.cricket.name} onView={smash}>
          <Hider id="coconut" />
          <div className="glass" data-broken={Boolean(hits)} aria-hidden="true">
            <i className="glass__ball" />
            <svg viewBox="0 0 800 500" preserveAspectRatio="none">
              <path d="M430 215L395 0M430 215L520 0M430 215L800 60M430 215L800 260M430 215L700 500M430 215L470 500M430 215L250 500M430 215L0 390M430 215L0 180M430 215L160 0M372 150l34-30 58-8 52 34 26 60-16 62-48 40-64 6-50-32-22-58zM290 96l84-66 122-6 110 58 58 118-26 134-104 92-138 10-116-72-46-130z" />
              <path
                className="glass__hole"
                d="M430 176l22 20 28-4-10 26 14 24-26 6-14 26-20-18-30 6 8-26-16-22 28-8z"
              />
            </svg>
          </div>
          <Cut name="batter" className="batter" />
        </Frame>
      </div>
      <div className="runners" aria-hidden="true">
        <Cut name="runner-a" />
        <Cut name="runner-b" />
        <Cut name="granny" />
      </div>
    </section>
  );
}

const Jersey = ({ a, b, children }) => (
  <svg className="jersey" viewBox="0 0 120 112" aria-hidden="true">
    <path fill={a} d="M38 8c6 9 38 9 44 0l28 13 8 34-22 5-1 46H25l-1-46-22-5 8-34z" />
    <path fill={b} d="M36 9l4-2c7 8 33 8 40 0l4 2c-6 14-42 14-48 0zM2 48l22 6v6L1 55zM118 48l-22 6v6l23-5z" />
    <text x="60" y="76" textAnchor="middle" fill={b}>
      {children}
    </text>
  </svg>
);

function Panthukali() {
  return (
    <section className="game panthukali" id={GAMES.panthukali.id}>
      <div className="grass" aria-hidden="true" />
      <svg className="chalk" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path d="M-10 40H1450M250 40v560h940V40M470 40v210h500V40M560 600a180 180 0 00320 0" />
        <circle cx="720" cy="430" r="7" />
      </svg>
      <div className="wrap">
        <Words game={GAMES.panthukali} />
        <Frame clip="panthukali" name={GAMES.panthukali.name} className="frame--goal">
          <Hider id="seven" />
          <Cut name="keeper" className="keeper" />
          <Cut name="striker" className="striker" />
        </Frame>
      </div>
      <ul className="districts" aria-label="The 14 districts">
        {DISTRICTS.map(([code, name, a, b], i) => (
          <li key={code} style={{ "--i": i }}>
            <Jersey a={a} b={b}>
              10
            </Jersey>
            <abbr title={name}>{code}</abbr>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OllichuKali() {
  return (
    <section className="game ollichu" id={GAMES.ollichu.id}>
      <div className="wrap wrap--flip">
        <Words game={GAMES.ollichu}>
          <HuntScore />
        </Words>
        <Frame clip="ollichu" name={GAMES.ollichu.name}>
          <div className="counting">
            <Cut name="seeker" />
            <p lang="ml" aria-hidden="true">
              <span>പതിനെട്ട്</span>
              <span>പത്തൊമ്പത്</span>
              <span>ഇരുപത്!</span>
            </p>
          </div>
        </Frame>
      </div>
      <div className="dusk" aria-hidden="true" />
    </section>
  );
}

function PenFight() {
  return (
    <section className="game pen" id={GAMES.pen.id}>
      <div className="scratches" aria-hidden="true" />
      <Cut name="pen-blue" className="pen__a" />
      <Cut name="pen-red" className="pen__b" />
      <div className="wrap">
        <div className="paper">
          <Hider id="plaits" />
          <Words game={GAMES.pen} />
        </div>
        <Frame clip="pen" name={GAMES.pen.name} className="frame--slate" />
      </div>
    </section>
  );
}

export function Games() {
  return (
    <div id="games">
      <Snowball />
      <Cricket />
      <Panthukali />
      <OllichuKali />
      <PenFight />
    </div>
  );
}

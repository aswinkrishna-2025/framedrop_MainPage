import { LINKS, GAMES, TEAM } from "./data.js";
import { Games } from "./parts/Games.jsx";
import { Hider, HuntProvider, HuntToast } from "./parts/Hunt.jsx";
import { Logo, Wordmark } from "./parts/Logo.jsx";
import { media } from "./parts/hooks.js";
import { Village } from "./parts/Village.jsx";

function Hero() {
  return (
    <section className="hero" id="top">
      <header className="top">
        <a href="#top">
          <Logo />
        </a>
        <nav aria-label="Main">
          <a href="#games">Games</a>
          <a className="top__more" href="#friends">
            Play with friends
          </a>
          <a href="#team">Team</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <h1>
        <span lang="ml">
          കളിക്കാൻ
          <br />
          വരുന്നോ?
        </span>
      </h1>
      <div className="hero__say">
        <p className="hero__hi">Coming out to play?</p>
        <p>
          Five free games from Kerala, made by FrameDrop Interactive. They open on your phone or computer, and
          there is nothing to install.
        </p>
        <p className="actions">
          <a className="btn" href={GAMES.snowball.url}>
            Play Snowball Fight 3D
          </a>
          <a className="link" href="#games">
            See all five games
          </a>
        </p>
      </div>
      <Village />
    </section>
  );
}

const REPLIES = [
  ["kid-plaits", "ദാ വരുന്നു"],
  ["kid-seven", "5 മിനിറ്റ്!"],
  ["kid-umbrella", "ഞാനും ഉണ്ട്"],
];

function Friends() {
  return (
    <section className="friends" id="friends">
      <div className="wrap">
        <div className="friends__words">
          <h2>Send the link. Start playing.</h2>
          <p>
            Snowball Fight 3D, Parambile Cricket, Ollichu Kali and Pen Fight all have a private room for your
            gang. Open one, share the link on WhatsApp, and your friends are in. They don’t need an app or an
            account.
          </p>
          <p>In Panthukali you send a challenge instead: beat my score, for your district.</p>
        </div>
        <ol className="chat" aria-label="A group chat">
          <li className="chat__me">
            <p>
              <span lang="ml">കളിക്കാൻ വരുന്നോ?</span>
              <a href={GAMES.snowball.url}>play.framedropinteractive.in/snowball-fight</a>
            </p>
          </li>
          {REPLIES.map(([kid, words]) => (
            <li key={kid}>
              <img src={media(`${kid}.webp`)} alt="" loading="lazy" decoding="async" />
              <p lang="ml">{words}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="team" id="team">
      <div className="wrap">
        <h2>
          <span>Five games so far.</span> <span>Five of us making them.</span>
        </h2>
        <ol className="line">
          {TEAM.map(([name, role, text, a, b], i) => (
            <li key={name}>
              <svg className="shirt" viewBox="0 0 200 190" aria-hidden="true">
                <path fill={a} d="M66 16c10 14 58 14 68 0l46 20 16 52-36 10-2 82H42l-2-82L4 88l16-52z" />
                <path
                  fill={b}
                  d="M62 17l6-3c12 12 52 12 64 0l6 3c-10 22-66 22-76 0zM4 80l36 12v7L2 88zM196 80l-36 12v7l38-11z"
                />
                <path className="shirt__peg" d="M34 12h9v30h-9zM157 12h9v30h-9z" />
                <text x="100" y="128" textAnchor="middle" fill={b}>
                  {i + 1}
                </text>
              </svg>
              <h3>{name}</h3>
              <p className="line__role">{role}</p>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
      <Hider id="umbrella" />
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Say hi.</h2>
        <div>
          <p>
            Found a bug, have an idea for a game, or want to make something with us? Write to us, we read
            everything.
          </p>
          <p>
            <a className="contact__mail" href={`mailto:${LINKS.mail}`}>
              {LINKS.mail}
            </a>
          </p>
          <ul>
            <li>
              <a href={LINKS.instagram}>Instagram</a>
            </li>
            <li>
              <a href={LINKS.youtube}>YouTube</a>
            </li>
            <li>
              <a href={LINKS.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href={LINKS.play}>All games</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="contact__sign">
        <Wordmark />
      </div>
      <p className="contact__small">© 2026 FrameDrop Interactive, Kerala, India</p>
    </footer>
  );
}

export default function App() {
  return (
    <HuntProvider>
      <a className="skip" href="#games">
        Skip to the games
      </a>
      <main>
        <Hero />
        <Games />
        <Friends />
        <Team />
      </main>
      <Contact />
      <HuntToast />
    </HuntProvider>
  );
}

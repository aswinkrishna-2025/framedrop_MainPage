import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { GAMES, LINKS } from "./data.js";

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );

// What search engines read about the studio and its games.
export function structuredData() {
  const studio = { "@id": `${LINKS.site}#studio` };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        ...studio,
        name: "FrameDrop Interactive",
        url: LINKS.site,
        logo: `${LINKS.site}icon-512.png`,
        email: LINKS.mail,
        foundingDate: "2025",
        address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
        sameAs: [LINKS.instagram, LINKS.youtube, LINKS.linkedin],
      },
      ...Object.values(GAMES).map((game) => ({
        "@type": "VideoGame",
        name: game.name,
        ...(game.ml && { alternateName: game.ml }),
        url: game.url,
        description: game.about,
        gamePlatform: game.store ? ["Web browser", "Microsoft Windows"] : ["Web browser"],
        applicationCategory: "Game",
        numberOfPlayers: {
          "@type": "QuantitativeValue",
          minValue: game.players[0],
          maxValue: game.players[1],
        },
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        publisher: studio,
      })),
    ],
  }).replaceAll("<", "\\u003c");
}

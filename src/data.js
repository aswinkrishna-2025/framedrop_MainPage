// Everything the page says about the games and the people. Add a new game here and give it a section in parts/Games.jsx.
const PLAY = "https://play.framedropinteractive.in";

export const LINKS = {
  site: "https://www.framedropinteractive.in/",
  play: `${PLAY}/`,
  mail: "framedropinteractive@gmail.com",
  instagram: "https://www.instagram.com/framedropinteractive",
  youtube: "https://www.youtube.com/@FrameDropInteractive",
  linkedin: "https://www.linkedin.com/company/framedrop-interactive/",
};

export const GAMES = {
  snowball: {
    id: "snowball-fight-3d",
    name: "Snowball Fight 3D",
    url: `${PLAY}/snowball-fight/`,
    store: "https://apps.microsoft.com/detail/9MXQLVZ2T972",
    trailers: { ml: "https://youtu.be/Byez1A4X2NM", en: "https://youtu.be/Z5K_DclYZs4" },
    line: "It snowed in Kerala. You know what happens next.",
    text: "Throw, hide in a haystack, build a wall out of snow. Take too many hits and you end up as a snowman. The last one standing wins.",
    facts: [
      "2 to 8 players",
      "8 characters",
      "4 maps: Snow Village, Frozen Backwater, Tea Hills and Christmas Fair",
    ],
    about: "3D snowball battle in four snowy Kerala maps, online, with friends or solo.",
    players: [2, 8],
  },
  cricket: {
    id: "parambile-cricket",
    name: "Parambile Cricket",
    ml: "പറമ്പിലെ ക്രിക്കറ്റ്",
    url: `${PLAY}/parambile-cricket/`,
    line: "One over each. One very expensive window.",
    text: "Six balls to score whatever you can in the backyard. If you break the neighbour’s window, everybody runs. Get away from Chechi and it counts as four.",
    facts: ["2 to 6 players", "Six balls each", "Friends room, or practice alone"],
    about: "Kerala backyard cricket: one over each, and a neighbour's window to avoid.",
    players: [1, 6],
  },
  panthukali: {
    id: "panthukali",
    name: "Panthukali",
    ml: "പന്തുകളി",
    url: `${PLAY}/panthukali/`,
    line: "Your district needs this goal.",
    text: "Pick one of Kerala’s 14 districts and take the penalties. Every goal lifts your district on the live table. Then send your score to a friend from the next district.",
    facts: ["3D penalty shootout", "Live district table", "WhatsApp challenge"],
    about: "3D penalty shootout where Kerala's 14 districts fight for the top of a live table.",
    players: [1, 1],
  },
  ollichu: {
    id: "ollichu-kali",
    name: "Ollichu Kali",
    ml: "ഒളിച്ചുകളി",
    url: `${PLAY}/ollichu-kali/`,
    line: "One last round before Amma lights the lamp.",
    text: "One kid counts at the tree. Everybody else squeezes into the pathayam, under a canoe or inside a haystack. Whistle to tease the seeker, then race back to the tree.",
    facts: [
      "2 to 8 players",
      "Online, with friends or with bots",
      "4 maps: Tharavadu, Kayal, Ulsavam and Pallikkoodam",
    ],
    about: "3D hide and seek in a Kerala village at sunset, for 2 to 8 players.",
    players: [2, 8],
  },
  pen: {
    id: "pen-fight",
    name: "Pen Fight",
    ml: "പേന കളി",
    url: `${PLAY}/pen-fight/`,
    line: "The last bench had its own sport.",
    text: "Pull your pen back, let go, and knock the others off the desk. The last pen on the bench wins.",
    facts: ["2 to 5 players", "6 pens to choose from", "One phone, or a friends room"],
    about: "The school bench classic: flick your pen and knock the others off the desk.",
    players: [2, 5],
  },
};

// Colours and short names as they are in Panthukali, south to north.
export const DISTRICTS = [
  ["TVM", "Thiruvananthapuram", "#1f4fbf", "#ffd23f"],
  ["KLM", "Kollam", "#b3122e", "#ffffff"],
  ["PTA", "Pathanamthitta", "#2e7d32", "#ffeb3b"],
  ["ALP", "Alappuzha", "#00a6c8", "#0b2545"],
  ["KTM", "Kottayam", "#6a1b9a", "#f5f5f5"],
  ["IDK", "Idukki", "#1b5e20", "#a5d6a7"],
  ["EKM", "Ernakulam", "#0d1b4c", "#ff6f3c"],
  ["TSR", "Thrissur", "#ff7a00", "#7a0019"],
  ["PKD", "Palakkad", "#c9a400", "#1d3b14"],
  ["MLP", "Malappuram", "#00875a", "#ffffff"],
  ["KKD", "Kozhikode", "#d81b60", "#fff3e0"],
  ["WYD", "Wayanad", "#4e342e", "#c5e1a5"],
  ["KNR", "Kannur", "#e53935", "#ffca28"],
  ["KSD", "Kasaragod", "#283593", "#80deea"],
];

export const TEAM = [
  [
    "Aswin Krishna",
    "Founder and Creative Director",
    "Vision, systems, and the belief that a studio from Kerala can build games the world talks about.",
    "#f03a17",
    "#f6efe2",
  ],
  [
    "Febin Jacob",
    "Co-Founder and Technical Director",
    "Engineering the technical backbone and the systems that bring each world to life.",
    "#17448f",
    "#ffd34a",
  ],
  [
    "Diljith VS",
    "Co-Founder and Lead Game Designer",
    "Crafting mechanics that make every moment of play feel intentional, responsive, and alive.",
    "#0f7a52",
    "#f6efe2",
  ],
  [
    "Renjith R",
    "Co-Founder and Art Director",
    "Building a visual identity that makes every FrameDrop world unmistakable.",
    "#f2b01e",
    "#17100c",
  ],
  [
    "Pranav B",
    "Co-Founder and Production Lead",
    "Keeping the machine moving so each project is delivered with precision and purpose.",
    "#5b2a86",
    "#ffb38a",
  ],
];

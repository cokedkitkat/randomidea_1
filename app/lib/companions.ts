// The full NOT ALONE app. Every "chat" and "play" button on this page opens it.
export const APP_URL = "https://notalone-community.vercel.app";

export type Companion = {
  id: string;
  name: string;
  role: string;
  /** Main colour: the balls, the full-screen panels. Black text always sits on it. */
  color: string;
  tagline: string;
  user: string;
  reply: string;
};

export const companions: Companion[] = [
  {
    id: "luna",
    name: "Luna",
    role: "Empathy and reflection",
    color: "#6C74FF",
    tagline: "A calm listener for the late hours.",
    user: "Can't sleep. My brain won't stop.",
    reply: "Then let's give it somewhere to go. What's the loudest thought right now?",
  },
  {
    id: "blaze",
    name: "Blaze",
    role: "Energy and motivation",
    color: "#FF5B2E",
    tagline: "Quick, funny, and always on your side.",
    user: "I have a presentation tomorrow and I'm spiralling.",
    reply: "Spiral cancelled. Give me your opening line and I'll heckle it until it's great.",
  },
  {
    id: "sage",
    name: "Sage",
    role: "Mindfulness and advice",
    color: "#2DBE7B",
    tagline: "Slows things down when everything is loud.",
    user: "Everything feels like too much today.",
    reply: "Let's make it smaller. Name one thing that's actually on fire, and one that only feels like it.",
  },
  {
    id: "nova",
    name: "Nova",
    role: "Games and curiosity",
    color: "#25A8F0",
    tagline: "Plays anything, asks odd questions.",
    user: "Bored. Entertain me.",
    reply: "A riddle, a chess opening, or 'worst superpower'? You pick. I'll go easy. Maybe.",
  },
  {
    id: "ember",
    name: "Ember",
    role: "Creative storyteller",
    color: "#F04C96",
    tagline: "Writes stories with you, one line each.",
    user: "Give me a story about a lighthouse keeper.",
    reply: "Mara had kept the light for forty years and nobody had asked who it was for. Tonight, someone knocked.",
  },
  {
    id: "atlas",
    name: "Atlas",
    role: "Grounded and reliable",
    color: "#F5AE1B",
    tagline: "Turns a messy day into a short list.",
    user: "Too much to do and no idea where to start.",
    reply: "Dump it all here, messy is fine. I'll sort it into today, this week, and not my problem.",
  },
];

export const orbColors = companions.map((c) => c.color);

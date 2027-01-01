/* ============================================================
   Unit Corner data. Edit here only.
   UNITS: grade -> unit number -> title/subtitle shown on cards.
   ACTIVITIES: one entry per separate activity site (its own repo).
          units lists every [grade, unit] it appears under, so one
          activity can show up in several units. Each unit's badge
          count is worked out from this list.
   ============================================================ */
const GRADES = [3, 4, 5, 6];

const UNITS = {
  3: {
    1: ["Unit 1", "Hello!"], 2: ["Unit 2", "How are you?"], 3: ["Unit 3", "How many?"],
    4: ["Unit 4", "I like blue."], 5: ["Unit 5", "What do you like?"], 6: ["Unit 6", "Alphabet"],
    7: ["Unit 7", "This is for you."], 8: ["Unit 8", "What's this?"], 9: ["Unit 9", "Who are you?"]
  },
  4: {
    1: ["Unit 1", "Hello, world!"], 2: ["Unit 2", "Let's play cards."], 3: ["Unit 3", "I like Mondays."],
    4: ["Unit 4", "What time is it?"], 5: ["Unit 5", "Do you have a pen?"], 6: ["Unit 6", "Alphabet"],
    7: ["Unit 7", "What do you want?"], 8: ["Unit 8", "This is my favorite place."], 9: ["Unit 9", "This is my day."]
  },
  5: {
    1: ["Unit 1", "Hello, friends!"], 2: ["Unit 2", "Happy birthday!"], 3: ["Unit 3", "Can you play dodgeball?"],
    4: ["Unit 4", "Who is this?"], 5: ["Unit 5", "Let's go to the zoo."], 6: ["Unit 6", "At a restaurant."],
    7: ["Unit 7", "Welcome to Japan!"], 8: ["Unit 8", "Who is your hero?"]
  },
  6: {
    1: ["Unit 1", "This is me!"], 2: ["Unit 2", "My Daily Schedule"], 3: ["Unit 3", "My Weekend"],
    4: ["Unit 4", "Let's see the world."], 5: ["Unit 5", "Where is it from?"], 6: ["Unit 6", "Save the animals."],
    7: ["Unit 7", "My Best Memory"], 8: ["Unit 8", "My Future, My Dream"]
  }
};

const BASE = "https://dmnfang.github.io/";
const HUB_URL = BASE; /* ALTools lives at the site root for now */
const ACTIVITIES = [
  // Alphabet (Grade 3 and 4, Unit 6)
  { title: "ABC Remix",  note: "Chant along to the ABC song",       url: BASE + "abc-remix/",  units: [[3, 6], [4, 6]] },
  { title: "ABC Jumble", note: "Guess which letters are in the jumble", url: BASE + "abc-jumble/", units: [[3, 6], [4, 6]] },
  { title: "ABC Trail",  note: "Trace the letter, then name it",    url: BASE + "abc-trail/",  units: [[3, 6], [4, 6]] },

  // Grade 3 Unit 7: This is for you.
  { title: "Shape Jumble", note: "Guess the shapes and how many",   url: BASE + "shape-jumble/", units: [[3, 7]] },
  { title: "Shape Flash",  note: "Remember the shape sequence",     url: BASE + "shape-flash/",  units: [[3, 7]] },
  { title: "Shape Relay",  note: "Speaking practice",               url: BASE + "shape-relay/",  units: [[3, 7]] },

  // Grade 3 Unit 8: What's this?
  { title: "Three Hints", note: "Guess from three hints",         url: BASE + "g3-u8-hints/",  units: [[3, 8]] },
  { title: "Hot Seat",    note: "Give hints so your partner guesses", url: BASE + "g3-u8-hotseat/", units: [[3, 8]] },
  { title: "Zoom Out",    note: "Guess as the picture zooms out", url: BASE + "g3-u8-zoomout/", units: [[3, 8]] },
  { title: "Relay",       note: "Ask What's this? and answer",   url: BASE + "g3-u8-relay/",    img: "images/g3-u8-relay.png", units: [[3, 8]] },

  // Grade 3 Unit 9: Who are you?
  { title: "Animal Quiz", note: "Learn the animals, then guess from 3 hints", url: BASE + "g3-u9-quiz/", units: [[3, 9]] },

  // Grade 4 Unit 7: What do you want?
  { title: "Relay", note: "Team conversation chain", url: BASE + "g4-u7-relay/", img: "images/g4-u7-relay.png", units: [[4, 7]] },

  // Grade 4 Unit 8: This is my favorite place.
  { title: "Animal Hunt", note: "Find the hidden animals in order", url: BASE + "g4-u8-animal-hunt/", img: "images/g4-u8-animal-hunt.png", units: [[4, 8]] },
  { title: "Map Game",    note: "Walk around the school map",      url: BASE + "g4-u8-map-game/",    img: "images/g4-u8-map-game.png",    units: [[4, 8]] },

  // Grade 4 Unit 9: This is my day.
  { title: "My Day Swap", note: "Put the day in the right order", url: BASE + "g4-u9-swap/", units: [[4, 9]] },
  { title: "My Day Quiz", note: "Build your day, then take the quiz", url: BASE + "g4-u9-quiz/", units: [[4, 9]] },

  // Grade 5 Unit 5: Let's go to the zoo.
  { title: "Map Game", note: "Give directions to the places", url: BASE + "g5-u5-map-game/", img: "images/g5-u5-map-game.png", units: [[5, 5]] },

  // Grade 5 Unit 6: At a restaurant.
  { title: "Restaurant",  note: "Order 3 items and say the total",  url: BASE + "restaurant/",   units: [[5, 6]] },

  // Grade 6 Unit 6: Save the animals.
  { title: "Make a Speech", note: "Build a short speech",           url: BASE + "grade6-speech/", units: [[6, 6]] }
];
/* Activity art: drop a square image at images/<title-slug>.png (for example
   images/abc-remix.png for "ABC Remix"). Add img: "images/other.png" to an
   entry to use a different file. Until an image exists the card shows a
   colored placeholder tile. */
/* TODO: confirm each url against the real repos. */

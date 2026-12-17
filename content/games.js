/* ==========================================================================
   PELIT
   Yksi objekti = yksi peli. Järjestys sivulla = järjestys tässä listassa.
   Uusi peli: kopioi yksi objekti, vaihda id ja sisällöt. Ohjeet: README.md.

   Kentät:
   id        URL-tunniste (pop-up aukeaa osoitteella sivu/#id). Pienet kirjaimet ja
             väliviivat. Ei saa olla sama kuin osion id (top, hero, games, about, contact).
   color     yellow, mint, pink, periwinkle (tai tomato, blue). Jos puuttuu,
             väri valitaan kierrosta keltainen → minttu → pinkki → periwinkle.
   featured  true lisää "★ Featured" -tagin.
   roles     roolisi projektissa, esim. ["Gameplay programmer", "Level designer"].
             Näkyy kortissa (My role) ja pop-upissa. Tyhjä lista piilottaa rivin.
   tools     työkalut ja tekniikat, esim. ["Unity", "C#", "Claude Code"].
             Näkyy kortissa (Built with) ja pop-upissa (Tools & tech).
   cover     kansikuvan polku. Tyhjä = värillinen placeholder.
   detail.media.trailer
             { type: "youtube", src: "VIDEO_ID" }
             { type: "video",   src: "assets/games/x/trailer.mp4", poster: "…" }
             { type: "gif",     src: "assets/games/x/gameplay.gif" }
             src tyhjä = placeholder. Poista koko trailer-kenttä, jos traileria ei ole.
   detail.facts  vapaa lista label–arvo-pareja.
   detail.actions  painikkeet (style: dark, yellow, white…). Tyhjä href piilottaa painikkeen.
   ========================================================================== */

window.GAMES = [
  {
    id: "featured-game",
    title: "Cyberlance",
    color: "yellow",
    featured: true,
    tags: ["Simulation", "PC"],
    pitch: "As an futuristic ambulance driver, your job is to manage your UI and treat your patients while driving them to hospital before they are gone.",
    roles: ["Programmer"],
    tools: ["Unity", "C#"],
    cover: "",
    coverAlt: "",
    detail: {
      media: {
        trailer: { type: "youtube", src: "" },
        screenshots: [
          { src: "", alt: "" },
          { src: "", alt: "" },
          { src: "", alt: "" }
        ]
      },
      about: "You are an ambulance driver in a cyberpunk world. Manage your UI as you try and save as many patients as possible during you workshift.",
      built: [
        "System to generate patients with randomized patient data (names, age, insurance)",
        "A minigame where you have to connect wires",
        "Message system"
      ],
      facts: [
        { label: "Team", value: "[6 person]" },
        { label: "Time", value: "[3 months]" },
        { label: "Year", value: "[2025]" }
      ],
      actions: [
        { label: "Play on itch.io", href: "https://leka45km.itch.io/cyberlance", style: "dark" },
        { label: "Watch trailer", href: "https://youtu.be/ryijMkdnAhk", style: "yellow" },
        { label: "", href: "#", style: "white" }
      ]
    }
  },

  {
    id: "game-02",
    title: "AAll to Difficult",
    color: "mint",
    tags: ["Game Jam", "Platformer", "PC"],
    pitch: "Get to the top of the level with your chair. All you can do is JUMP!",
    roles: ["(Lead) Programmer"],
    tools: ["Unity", "C#"],
    cover: "",
    detail: {
      media: {
        trailer: { type: "youtube", src: "" },
        screenshots: [{ src: "" }, { src: "" }, { src: "" }]
      },
      about: "Game created for 72h game-jam with the theme of 'Aalto Campus at University of Jyväskylä'. Guide a Jyväskylä University student sitting in a designer chair towards relief waiting at the top.",
      built: [
        "Tasks of lead programmer: assigning tasks, helping others...",
        "The whole jumping movement",
        "A lot of small tasks and crunching during the last hours"
      ],
      facts: [
        { label: "Team", value: "[7 person]" },
        { label: "Time", value: "[72 hours]" },
        { label: "Year", value: "[2026]" }
      ],
      actions: [
        { label: "Play on itch.io", href: "https://jeretin.itch.io/aall-to-difficult", style: "dark" },
        { label: "", href: "#", style: "yellow" },
        { label: "", href: "#", style: "white" }
      ]
    }
  },

  {
    id: "game-03",
    title: "Red Milk",
    color: "periwinkle",
    tags: ["Horror", "PC"],
    pitch: "Short horror game demo where you wake up alone in an old countryside farm... or are you alone?",
    roles: ["Programmer"],
    tools: ["Unreal Engine", "Blueprints"],
    cover: "",
    detail: {
      media: {
        trailer: { type: "youtube", src: "" },
        screenshots: [{ src: "" }, { src: "" }, { src: "" }]
      },
      about: "Set in an old countryside farm in Finland. You must search for items and tools that might help you escape a horrible fate. You are not alone. And you can’t fight back. Exploration is necessary to find a way out. Run and hide to survive the horrors of the farm. ",
      built: [
        "AI Behavior",
        "Number lock mechanic",
        "Audio implementation"
      ],
      facts: [
        { label: "Team", value: "[6 person]" },
        { label: "Time", value: "[3 months]" },
        { label: "Year", value: "[2024]" }
      ],
      actions: [
        { label: "Play on itch.io", href: "https://trauma-group.itch.io/red-milk", style: "dark" },
        { label: "", href: "#", style: "yellow" },
        { label: "", href: "#", style: "white" }
      ]
    }
  },

  {
    id: "game-04",
    title: "Unwrapping",
    color: "pink",
    tags: ["Experimental", "PC/WebGL"],
    pitch: "A cozy experience about opening Christmas presents.",
    roles: ["Designer", "Programmer"],
    tools: ["Unity", "C#", "Claude Code"],
    cover: "assets/games/Unwrapped/unwrapped-logo.png",
    detail: {
      media: {
        trailer: { type: "youtube", src: "" },
        screenshots: [{ src: "assets/games/Unwrapped/unwrapped-logo.png" }, { src: "" }, { src: "" }]
      },
      about: "Get into the Christmas vibe by opening gifts while trying to guess what's inside! Small game/'single-use game-type experience' made in a game jam spirit without really having any game jams.",
      built: [
        "I designed the game with happy, calm and serene Christmas vibe in my mind. I wanted the game to remind players from those Christmases from childhood.",
        "Even though the game isn't perfect, I am very happy what kind of vibe we were able to create, and I love the graphics my friends were able to make in such a short time.",
        "I also coded the game, mostly using Claude Code.",
        "The Christmas card drawn by me... very proud of it."
      ],
      facts: [
        { label: "Team", value: "[3 person]" },
        { label: "Time", value: "[3 days]" },
        { label: "Year", value: "[2026]" }
      ],
      actions: [
        { label: "Play on itch.io", href: "https://jeretin.itch.io/unwrapping", style: "dark" },
        { label: "", href: "#", style: "yellow" },
        { label: "", href: "#", style: "white" }
      ]
    }
  }
];

export const RESUME_DATA = {
  name: 'Siddharth Kore',
  avatar: './assets/profile-siddharth.png',
  headline: 'Game Designer • Level Designer • 2D Artist',
  summary:
    'B.Des student at PDPM IIITDM Jabalpur specializing in game design, level design, gameplay mechanics, UI/UX and environmental storytelling. Skilled in developing game concepts and interactive environments using Unreal Engine 5, Unity, Blender, Figma and Adobe Creative Suite.',
  philosophy:
    'I design game worlds where story, gameplay, visuals, and sound work together to guide the player emotionally through space — not just through dialogue or cutscenes.',
  coreSkills: [
    'Game Design',
    'Level Design',
    'Game Mechanics',
    'Puzzle Design',
    'Environmental Storytelling',
    '2D Asset Creation',
    'UI/UX'
  ],
  tools: [
    { name: 'Unreal Engine 5', category: 'Engine', desc: '3D worlds & level design' },
    { name: 'Unity', category: 'Engine', desc: 'Gameplay & prototyping' },
    { name: 'Blender', category: '3D', desc: '3D modeling & assets' },
    { name: 'Figma', category: 'UI/UX', desc: 'Interface design' },
    { name: 'Photoshop', category: '2D Art', desc: 'Art & textures' },
    { name: 'Aseprite', category: '2D Art', desc: 'Pixel art' },
    { name: 'Krita', category: '2D Art', desc: 'Illustration' },
    { name: 'Illustrator', category: '2D Art', desc: 'Vector art' }
  ],
  experienceHighlights: [
    'Level Design Intern, Akiyam Solutions Ltd, Vadodara (Sept 2026 – Present): built a 220 × 200 m Cyberpunk team deathmatch map in one month.',
    'Portal Worlds (Unreal Engine 5.8): a portal journey from a horror world to a flying simulator to a parkour world.',
    'Hackbyte: collaborated with a student team on gameplay concepts, prototyping and implementation.',
    '1st Place, Can You Hack It Hackathon.',
    'Reverie Workshop (DNEG professionals), DEW 9.0 and various Brackeys Game Jams.',
    'B.Des, PDPM IIITDM Jabalpur (2024 – Present).'
  ]
};

export const ISLAND_SLIDES = [
  {
    id: 'portal',
    index: 0,
    islandName: '01 // The Portal',
    category: 'THE CREATIVE MULTIVERSE',
    dockLabel: 'Portal',
    icon: '✦',
    accent: '#8b5cf6',
    secondaryAccent: '#00bcd4',
    align: 'left',
    position: [0, 0, 0],
    cameraOffset: [-4.8, 3.2, 12.6],
    lookOffset: [-2.4, 0.5, 0],
    islandType: 'portal',
    title: 'Siddharth Kore',
    subtitle:
      'Game Designer, Unity Developer & World Builder. Travel across 6 interactive islands and planets — each dedicated to a core discipline from games and 2D art to UI/UX and storytelling.',
    ctaLabel: 'ENTER MY UNIVERSE',
    badges: ['Game Design', 'Unreal Engine', 'Unity & C#', '2D Art & Characters', 'UI/UX for Games'],
    quickLinks: [
      { label: '▲ Game Design Island', slideIndex: 1 },
      { label: '✎ Art Planet', slideIndex: 2 },
      { label: '◈ UI/UX Station', slideIndex: 3 },
      { label: '⬢ 3D Model Forge', slideIndex: 4 },
      { label: '✧ About & Home', slideIndex: 5 }
    ],
    hotspots: [
      {
        id: 'portal-gate',
        label: 'Central Portal Citadel',
        detail: 'Your starting island in The Creative Multiverse — scroll, use the dock below, or click any distant planet to fly directly there.'
      }
    ]
  },
  {
    id: 'gamedev',
    index: 1,
    islandName: '02 // Game Design Island',
    category: 'GAME DEVELOPMENT & SYSTEMS',
    dockLabel: 'Games',
    icon: '▲',
    accent: '#00bcd4',
    secondaryAccent: '#f44d7a',
    align: 'left',
    position: [34, 3.5, -14],
    cameraOffset: [-5.0, 3.4, 13.0],
    lookOffset: [-2.4, 0.5, 0],
    islandType: 'gamedev',
    title: 'Game Design Island',
    subtitle:
      'Playable worlds, level architecture, C# mechanics, and modular 3D environments in Unreal Engine, Unity & Blender. Click any portal below to open its full case study.',
    projects: [
      {
        id: 'strawberry-show',
        title: 'STRAWBERRY SHOW',
        badge: 'Work in Progress',
        engine: 'Unreal Engine',
        role: 'Personal Project',
        image: './assets/strawberry/overview.jpg',
        gallery: [
          { src: './assets/strawberry/overview.jpg', caption: 'Work in Progress: The Candy Arena' },
          { type: 'video', src: './assets/strawberry/gameplay.mp4', poster: './assets/strawberry/gameplay-poster.jpg', caption: 'Parkour Playtest in Unreal Editor' },
          { src: './assets/strawberry/closeup.jpg', caption: 'Obstacles Up Close' },
          { src: './assets/strawberry/sketch.jpg', caption: 'Early Ideation: Rough Paper Sketch' },
          { src: './assets/strawberry/concept.jpg', caption: 'Concept Art: Arena Layout and Colour Palette' },
          { src: './assets/strawberry/colours.jpg', caption: 'Concept Art: Obstacle Studies' }
        ],
        tagline: 'A candy-themed parkour game inspired by Fall Guys, currently in development.',
        howToPlay: {
          goal: 'Parkour across the arena and collect all 18 strawberries. The floating platforms then appear, leading you to the next level.',
          controls: [
            { input: 'W A S D', action: 'Move' },
            { input: 'Mouse', action: 'Look around' },
            { input: 'Space', action: 'Jump' }
          ]
        },
        highlights: [
          'Sketched early level ideas on paper.',
          'Drew colour-coded concepts for the arena and its obstacles.',
          'Building the parkour level in Unreal Engine.',
          'All game assets are hand-painted.'
        ]
      },
      {
        id: 'witch-cave',
        title: "THE WITCH'S CAVE",
        badge: 'Work in Progress',
        engine: 'Unreal Engine',
        role: 'Personal Project',
        image: './assets/cave/gameplay-shot.jpg',
        gallery: [
          { src: './assets/cave/gameplay-shot.jpg', caption: 'Work in Progress: Inside the Cave' },
          { type: 'video', src: './assets/cave/playtest.mp4', poster: './assets/cave/playtest-poster.jpg', caption: 'Playtest: Exploring the Cave with the Inventory' },
          { src: './assets/cave/editor.jpg', caption: 'Building the Cave in Unreal Engine' },
          { src: './assets/cave/map.jpg', caption: 'Concept: Cave Map and Puzzle Flow' },
          { src: './assets/cave/ideas.jpg', caption: 'Early Ideation: Mood and Mechanics' },
          { src: './assets/cave/character.jpg', caption: 'Concept: Character Design and Item Controls' },
          { src: './assets/cave/glider.jpg', caption: 'Concept: Glider Design' }
        ],
        tagline: "A horror game with interactive systems: a woman is teleported into a cannibal witch's strange cave, shaped partly by her own imagination.",
        highlights: [
          'Sketched the cave map and puzzle flow on paper.',
          'Designed the character, item pickup, item switching and glider concepts.',
          'Building the cave and its inventory system in Unreal Engine.'
        ],
        sections: [
          { title: 'The World', text: 'The cave feels deeply wrong: it belongs to the witch, but is also made from the imagination of the woman trapped in it.' },
          { title: 'Planned Interactions', text: 'Finding a fuse for electricity, a hidden door, a code, a lever, locked routes and a key.' }
        ]
      },
      {
        id: 'neon-dominion',
        title: 'NEON DOMINION',
        badge: 'Level Design Internship',
        engine: 'Unreal Engine',
        role: 'Level Design Intern, Akiyam Solutions Ltd',
        image: './assets/neon/shot-203053.jpg',
        gallery: [
          { src: './assets/neon/shot-203053.jpg', caption: 'Tech Depot: Containers' },
          { type: 'video', src: './assets/neon/flythrough.mp4', poster: './assets/neon/flythrough-poster.jpg', caption: 'Map Fly-through in Unreal Editor' },
          { src: './assets/neon/shot-203902.jpg', caption: 'Spawn A: Orange Lights' },
          { src: './assets/neon/shot-203007.jpg', caption: 'Spawn B: Cyan Lights' },
          { src: './assets/neon/shot-203209.jpg', caption: 'Central Strip: Main Combat Road' },
          { src: './assets/neon/shot-202926.jpg', caption: 'Central Strip: Billboards' },
          { src: './assets/neon/shot-203137.jpg', caption: 'Tech Market: Green Lights' },
          { src: './assets/neon/shot-203026.jpg', caption: 'Tech Depot: Floodlit Containers' },
          { src: './assets/neon/shot-203253.jpg', caption: 'Hospital Area' },
          { src: './assets/neon/sketch.jpg', caption: 'Concept: Hand-drawn Layout Sketch' },
          { src: './assets/neon/greybox.jpg', caption: 'Greybox: Full Map Blockout' },
          { type: 'video', src: './assets/neon/greybox.mp4', poster: './assets/neon/greybox-poster.jpg', caption: 'Greybox: Blockout Walkaround' },
          { src: './assets/neon/vehicles.jpg', caption: 'Work in Progress: Vehicle Assets in Editor' },
          { src: './assets/neon/shot-203758.jpg', caption: 'Heavy Machinery' },
          { src: './assets/neon/shot-202939.jpg', caption: 'Perimeter Wall and Skyline' },
          { src: './assets/neon/shot-203150.jpg', caption: 'Tower and Signage' },
          { src: './assets/neon/shot-202912.jpg', caption: 'Alleyway Billboards' }
        ],
        tagline: 'A 220 × 200 m Cyberpunk team deathmatch map, built in one month.',
        highlights: [
          'Built the entire 220 × 200 m team deathmatch map in one month.',
          'Handled texture fixes and optimization.',
          'Created assets and remeshed high-poly models.',
          'Worked on spline paths for a flying futuristic car.',
          'Added rain VFX to the map.'
        ],
        sections: [
          { title: 'Map Areas', text: 'Spawn A, Spawn B, Central Strip (main combat road), Tech Market, Tech Depot, Hospital Area and Rooftop Area.' },
          { title: 'Concept to Greybox', text: 'The layout started as a hand-drawn sketch and was then blocked out in 3D.' },
          { title: 'Rain VFX', text: 'Rain effects across the map add atmosphere to the Cyberpunk streets.' },
          { title: 'Final Look', text: 'Neon signage, coloured lighting and rain set the Cyberpunk mood.' }
        ]
      },
      {
        id: 'vertichron',
        title: 'VERTICHRON',
        playable: true,
        downloadUrl: 'https://cybercode-engineer07.itch.io/vertichron',
        howToPlay: {
          goal: 'You run automatically. Stay ahead of the saws behind you, master gravity and escape the event horizon.',
          controls: [
            { input: 'Left click', action: 'Jump' },
            { input: 'Double left click', action: 'Flip gravity (up / down)' },
            { input: 'Right click + drag', action: 'Drag' },
            { input: 'Swipe', action: 'Dash' }
          ]
        },
        badge: '✦ 24-Hour Hackathon Winner',
        engine: 'Unity • C#',
        role: 'Game Designer, Level Designer, Narrative Designer, Art Director',
        image: './assets/vertichron-gameplay.png',
        gallery: [
          { src: './assets/vertichron-gameplay.png', caption: 'In-Engine Gameplay — Gravity Platforming & Pixel Art' },
          { src: './assets/vertichron-concept.png', caption: 'Level Layout Sketch & Vertichron Pixel Logo' },
          { src: './assets/vertichron-chrono.png', caption: 'Chrono — Front, Sides & Back Character Turnaround' }
        ],
        tagline: 'Gravity-based sci-fi platformer focused on exploration & emotional storytelling inside The Vortex.',
        highlights: [
          'Designed level layouts built around gravity manipulation, pacing, and spatial problem-solving.',
          'Created environmental storytelling systems where structure and visual cues communicate narrative.',
          'Developed narrative cutscenes showing protagonist Chrono’s journey through The Vortex.',
          'Produced concept art, sprites, and environment assets for a cohesive visual language.',
          'Directed the game’s overall art style and tone.'
        ],
        sections: [
          { title: 'Gravity & Level Flow', text: 'Levels shift gravity around containment blocks and anomaly rings to escalate spatial tension without exposition.' },
          { title: 'Chrono & Visuals', text: 'Designed front/side/back character turnarounds, pixel-art title logo, and custom tile environments.' }
        ]
      },
      {
        id: 'fedup',
        title: 'FED UP',
        badge: '3D Modular Horror',
        engine: 'Unity • Blender',
        role: '3D Environment Artist & Technical Artist',
        image: './assets/fedup-garage.png',
        gallery: [
          { src: './assets/fedup-garage.png', caption: 'Blender 4.1 — Modular Horror Garage Interior' },
          { src: './assets/fedup-props.png', caption: 'Interactive Digital Timer & Prop Asset' },
          { src: './assets/fedup-shelf.png', caption: 'Modular Wooden Shelf Asset' },
          { src: './assets/fedup-burger.png', caption: 'Diner Prop — Burger Asset in Blender' }
        ],
        tagline: 'Modular 3D environments and interaction-ready props for a narrative-driven horror platformer.',
        highlights: [
          'Modeled, UV-unwrapped, and PBR-textured game-ready 3D assets in Blender (garage, shelf, clock, diner props).',
          'Designed modular environment kits for fast level assembly.',
          'Created interaction-ready Unity prefabs for gameplay integration.',
          'Optimized scenes via texture management, draw-call reduction, and clean asset hierarchies.',
          'Collaborated with programmers for animation-ready, performance-friendly assets.'
        ],
        sections: [
          { title: 'Modular Kit Pipeline', text: 'Snap-ready walls, garage bays, and furniture prefabs allow rapid horror level iteration.' },
          { title: 'Performance Budget', text: 'Draw-call reduction and clean UV/texture atlasing tuned for smooth real-time Unity playback.' }
        ]
      },
      {
        id: 'worlds-systems',
        title: 'Worlds & C# Systems',
        badge: 'Prototypes & Biomes',
        engine: 'Unity • Unreal • C#',
        role: 'Gameplay Programmer & Environment Designer',
        image: './assets/worlds-oasis-night.png',
        gallery: [
          { src: './assets/worlds-oasis-night.png', caption: '3D Oasis Compound — Dusk Campfire Lighting' },
          { src: './assets/worlds-oasis-day.png', caption: '3D Oasis Compound — Bright Daylight Pass' },
          { src: './assets/worlds-cyberpunk.png', caption: 'Neon Cyberpunk City & Eye Beacon' },
          { src: './assets/worlds-cyberpunk-gameplay.png', caption: 'Cyberpunk Level Gameplay Prototype' },
          { src: './assets/worlds-island.png', caption: 'Unity Tropical Island Blockout' },
          { src: './assets/worlds-platformer.png', caption: '2D Blue Platformer Level' },
          { src: './assets/worlds-blender-room.png', caption: 'Blender Interior Room Environment' }
        ],
        tagline: 'Sunlit 3D Oasis compounds, neon cyberpunk skylines, and C# interaction frameworks.',
        highlights: [
          'Built player controllers, interaction systems, and game logic using C# in Unity.',
          'Implemented movement, custom gravity systems, game states, and environmental triggers.',
          'Developed and optimized both 2D and 3D assets for real-time gameplay.',
          'Rapid prototyping and collaborative development across game jams.'
        ],
        sections: [
          { title: '3D Oasis Compound', text: 'Warm sunlit & dusk-lit exterior level blockouts featuring palm foliage, huts, and campfires.' },
          { title: 'Neon Cyberpunk City', text: '2D/2.5D layered skyline featuring a towering Eye Beacon and atmospheric lighting.' }
        ]
      }
    ],
    hotspots: [
      {
        id: 'gamedev-portals',
        label: 'Level Design Workbench',
        detail: 'A level in progress: greybox blockout, player path from start to goal, editor gizmo and game-logic nodes.'
      }
    ]
  },
  {
    id: 'art',
    index: 2,
    islandName: '03 // Art & Character Planet',
    category: '2D ART, CHARACTERS & STUDIES',
    dockLabel: '2D Art',
    icon: '✎',
    accent: '#fcd34d',
    secondaryAccent: '#f44d7a',
    align: 'right',
    position: [68, -1.5, -18],
    cameraOffset: [4.8, 3.2, 12.6],
    lookOffset: [2.4, 0.5, 0],
    islandType: 'art',
    title: '2D Art & Character Planet',
    subtitle:
      'Original character design, anatomy studies, turnaround sheets, and timed greyscale value studies. Click any floating artwork card to inspect details.',
    artworks: [
      {
        id: 'fantasy-armour',
        title: 'Fantasy & Armoured Warriors',
        medium: 'Pencil & Ink Concept Sheet',
        theme: 'Fantasy / Armoured',
        image: './assets/art-fantasy-warriors.png',
        gallery: [
          { src: './assets/art-fantasy-warriors.png', caption: 'Fantasy & Armoured Warriors Concept Sheet' },
          { src: './assets/art-red-warrior.png', caption: 'Red-Ink Warrior & Weapon Anatomy Study' },
          { src: './assets/art-sketchbook-warriors.png', caption: 'Sketchbook Character Explorations' }
        ],
        detail: 'Feature-driven character anatomy studies exploring layered armour silhouettes, proportions, and weapon pairings.'
      },
      {
        id: 'cybernetic',
        title: 'Cybernetic Alchemist & Sci-Fi',
        medium: 'Traditional Sketch & Concept',
        theme: 'Sci-Fi / Cybernetic',
        image: './assets/art-cybernetic-alchemist.png',
        gallery: [
          { src: './assets/art-cybernetic-alchemist.png', caption: 'Cybernetic Alchemist Concept Sketch' },
          { src: './assets/art-cowboy-mech.png', caption: 'Cyber-Western Mech Character Sketch' },
          { src: './assets/art-able-sketch.png', caption: 'ABLE — Ink & Pencil Character Study' }
        ],
        detail: 'Asymmetrical cybernetic limbs, mechanical gear, and character attitude conveyed through posture and silhouette.'
      },
      {
        id: 'turnarounds',
        title: 'Game-Ready Turnarounds',
        medium: 'Krita / Pencil + HUD Mockup',
        theme: 'Production Sheet',
        image: './assets/art-turnaround-hud.png',
        gallery: [
          { src: './assets/art-turnaround-hud.png', caption: 'Game-Ready Character Turnaround & HUD Sketch' },
          { src: './assets/vertichron-chrono.png', caption: 'Chrono Suit Turnaround Sheet' },
          { src: './assets/art-pixel-portrait.png', caption: 'Pixel-Art Character Portrait' }
        ],
        detail: 'Front/side/back character views (like Chrono & protagonist sheets) paired with 1-2-3 inventory slot concepts.'
      },
      {
        id: 'greyscale',
        title: 'Timed Greyscale Studies',
        medium: 'Adobe Photoshop (10m / 15m / 25m)',
        theme: 'Value & Lighting Study',
        image: './assets/art-greyscale-study.png',
        gallery: [
          { src: './assets/art-greyscale-study.png', caption: 'Timed Greyscale Value Studies in Photoshop (10m / 15m / 25m)' }
        ],
        detail: 'Progressive timed figure & lighting drills: 10 mins gesture rhythm, 15 mins anatomical massing, 25 mins rim-lit rendering.'
      }
    ],
    illustrations: [
      { id: 'il-tribute', title: 'Tribute Portraits', theme: 'Illustration', medium: 'Digital Painting', image: './assets/art/tribute.jpg',
        gallery: [{ src: './assets/art/tribute.jpg', caption: 'Portrait Composition' }], detail: 'A portrait composition with patterned motifs and a rhino.' },
      { id: 'il-stupa', title: 'Golden Stupa', theme: 'Inktober', medium: 'Ink and Digital Colour', image: './assets/art/stupa-gold.jpg',
        gallery: [{ src: './assets/art/stupa-gold.jpg', caption: 'Coloured Version' }, { src: './assets/art/stupa-ink.jpg', caption: 'Original Ink Drawing' }], detail: 'A detailed stupa, drawn in ink and then coloured.' },
      { id: 'il-sniper', title: 'Sniper in the Night', theme: 'Fan Art', medium: 'Digital Painting', image: './assets/art/sniper.jpg',
        gallery: [{ src: './assets/art/sniper.jpg', caption: 'Finished Painting' }], detail: 'A fan art painting of a sniper against a night sky.' },
      { id: 'il-coffee', title: 'Coffee Study', theme: 'Still Life', medium: 'Digital Painting', image: './assets/art/coffee.jpg',
        gallery: [{ src: './assets/art/coffee.jpg', caption: 'Cup and Saucer' }], detail: 'A study of light and material on a cup of coffee.' },
      { id: 'il-comic', title: 'Comic Page', theme: 'Sequential Art', medium: 'Greyscale', image: './assets/art/comic.jpg',
        gallery: [{ src: './assets/art/comic.jpg', caption: 'Page Layout' }], detail: 'A four-panel comic page about an armoured character in a mountain village.' },
      { id: 'il-blackcat', title: 'Black Cat', theme: 'Fan Art', medium: 'Digital Painting', image: './assets/art/blackcat-mask.jpg',
        gallery: [{ src: './assets/art/blackcat-mask.jpg', caption: 'With Mask' }, { src: './assets/art/blackcat.jpg', caption: 'Without Mask' }], detail: 'Fan art of the comic character Black Cat, in two versions.' },
      { id: 'il-eyes', title: 'Eye Studies', theme: 'Study', medium: 'Digital Painting', image: './assets/art/eyes.jpg',
        gallery: [{ src: './assets/art/eyes.jpg', caption: 'Two Colour Moods' }], detail: 'Two pairs of eyes painted in contrasting palettes.' },
      { id: 'il-campus', title: 'Campus Invasion', theme: 'Photo Paint-over', medium: 'Digital Painting', image: './assets/art/campus.jpg',
        gallery: [{ src: './assets/art/campus.jpg', caption: 'Paint-over' }], detail: 'A campus photo turned into a scene with portals and creatures.' },
      { id: 'il-robots', title: 'Robot Friends', theme: 'Fan Art', medium: 'Digital Painting', image: './assets/art/robots.jpg',
        gallery: [{ src: './assets/art/robots.jpg', caption: 'Illustration' }], detail: 'Two game robots sharing a friendly moment.' },
      { id: 'il-sensory', title: 'Sensory Shuffle', theme: 'Event Art', medium: 'Digital Painting', image: './assets/art/sensory.jpg',
        gallery: [{ src: './assets/art/sensory.jpg', caption: 'Poster Art' }], detail: 'Poster art for a Sensory Shuffle event.' },
      { id: 'il-knight', title: 'Knight and Butterfly', theme: 'Sketch', medium: 'Krita', image: './assets/art/knight.jpg',
        gallery: [{ src: './assets/art/knight.jpg', caption: 'Work in Krita' }], detail: 'A knight looking at a butterfly, painted in Krita.' },
      { id: 'il-slap', title: 'Comic Slap', theme: 'Fan Art', medium: 'Digital Painting', image: './assets/art/slap.jpg',
        gallery: [{ src: './assets/art/slap.jpg', caption: 'Illustration' }], detail: 'A comic-style fan art action moment.' },
      { id: 'il-shrimp', title: 'Code Shrimp', theme: 'Character Art', medium: 'Digital Painting', image: './assets/art/shrimp.jpg',
        gallery: [{ src: './assets/art/shrimp.jpg', caption: 'Illustration' }], detail: 'A shrimp busy coding.' }
    ],
    aseprites: [
      {
        id: 'as-ronan', title: 'Agent Ronan Creed', theme: 'Pixel Art', medium: 'Aseprite Animation',
        image: './assets/aseprite/ronan-run.gif',
        gallery: [{ src: './assets/aseprite/ronan-run.gif', caption: 'Run' }, { src: './assets/aseprite/ronan-idle.gif', caption: 'Idle' }, { src: './assets/aseprite/ronan-jump.gif', caption: 'Jump' }, { src: './assets/aseprite/ronan-swim.gif', caption: 'Swim' }],
        files: [{ name: 'AGENT_RONAN_CREED_run.aseprite', src: './assets/aseprite/AGENT_RONAN_CREED_run.aseprite' }, { name: 'AGENT_RONAN_CREED_idle.aseprite', src: './assets/aseprite/AGENT_RONAN_CREED_idle.aseprite' }, { name: 'AGENT_RONAN_CREED_Jump.aseprite', src: './assets/aseprite/AGENT_RONAN_CREED_Jump.aseprite' }, { name: 'AGENT_RONAN_CREED_Swim.aseprite', src: './assets/aseprite/AGENT_RONAN_CREED_Swim.aseprite' }],
        detail: 'A pixel-art agent character with run, idle, jump and swim animations.'
      },
      {
        id: 'as-menu', title: 'Vertichron Menu Background', theme: 'Pixel Art', medium: 'Aseprite Animation',
        image: './assets/aseprite/menu.gif',
        gallery: [{ src: './assets/aseprite/menu.gif', caption: 'Animated Starfield' }],
        files: [{ name: 'gamemenuvertichron.aseprite', src: './assets/aseprite/gamemenuvertichron.aseprite' }],
        detail: 'An animated starry background for the Vertichron game menu.'
      },
      {
        id: 'as-switch', title: 'On / Off Switch', theme: 'Pixel Art', medium: 'Aseprite Animation',
        image: './assets/aseprite/switch.gif',
        gallery: [{ src: './assets/aseprite/switch.gif', caption: 'Red to Green' }],
        files: [{ name: 'ON_AND_OFF.aseprite', src: './assets/aseprite/ON_AND_OFF.aseprite' }],
        detail: 'An animated switch button that changes from red to green.'
      },
      {
        id: 'as-portal', title: 'Green Portal', theme: 'Pixel Art', medium: 'PNG Sprite Sheet',
        image: './assets/aseprite/portal.gif',
        gallery: [{ src: './assets/aseprite/portal.gif', caption: 'Animation Preview' }, { src: './assets/aseprite/portal-sheet.png', caption: 'Four-frame Sheet' }],
        files: [],
        detail: 'A swirling green portal drawn in four frames.'
      },
      {
        id: 'as-heist', title: 'The Heist Background', theme: 'Pixel Art', medium: 'Aseprite Screenshot • Work in Progress',
        image: './assets/aseprite/heist.png',
        gallery: [{ src: './assets/aseprite/heist.png', caption: 'Scene Sketch' }],
        files: [],
        detail: 'A side-scrolling night scene being sketched for The Heist.'
      },
      {
        id: 'as-obstacles', title: 'Obstacle Set', theme: 'Pixel Art', medium: 'Aseprite Screenshot',
        image: './assets/aseprite/obstacles.png',
        gallery: [{ src: './assets/aseprite/obstacles.png', caption: 'Crates, Ladders and Platforms' }],
        files: [],
        detail: 'Crates, ladders, a cone and platforms for level obstacles.'
      },
      {
        id: 'as-signs', title: 'Fire and Water Signs', theme: 'Pixel Art', medium: 'PNG',
        image: './assets/aseprite/signs.png',
        gallery: [{ src: './assets/aseprite/signs.png', caption: 'Warning Signs' }],
        files: [],
        detail: 'Two warning signposts marking fire and water.'
      },
      {
        id: 'as-portrait', title: 'Pixel Portrait', theme: 'Pixel Art', medium: 'PNG',
        image: './assets/aseprite/portrait.png',
        gallery: [{ src: './assets/aseprite/portrait.png', caption: 'Character Portrait' }],
        files: [],
        detail: 'A pixel-art character portrait.'
      }
    ],
    studies: [
      { duration: '10 Mins', focus: 'Rapid gesture & silhouette rhythm', intensity: '38%' },
      { duration: '15 Mins', focus: 'Anatomy massing & value block-in', intensity: '66%' },
      { duration: '25 Mins', focus: 'Rendered lighting, rim contrast & detail', intensity: '100%' }
    ],
    hotspots: [
      {
        id: 'art-frames',
        label: 'Orbiting Art Frames',
        detail: 'Five glowing holographic art frames orbit the golden star crystal, showcasing anatomy, sci-fi, and greyscale value studies.'
      }
    ]
  },
  {
    id: 'uiux',
    index: 3,
    islandName: '04 // UI/UX Station',
    category: 'UI/UX FOR APPS, WEB & GAMES',
    dockLabel: 'UI/UX',
    icon: '◈',
    accent: '#38bdf8',
    secondaryAccent: '#8b5cf6',
    align: 'left',
    position: [96, 4.5, 14],
    cameraOffset: [-4.8, 3.3, 12.6],
    lookOffset: [-2.4, 0.5, 0],
    islandType: 'uiux',
    title: 'UI/UX Station',
    subtitle:
      'App and web interfaces, user flows and prototypes in Figma, alongside game HUDs and interaction design.',
    cases: [
      {
        id: 'snatcho',
        title: 'Snatcho Redesign',
        stage: 'UI Redesign',
        tools: 'Figma',
        hideProcess: true,
        image: './assets/uiux/snatcho.jpg',
        gallery: [{ src: './assets/uiux/snatcho.jpg', caption: 'Redesigned Screens' }],
        detail: 'A redesign for Snatcho, an AI shopping assistant: login, home, menu, chat and chat history screens in one green visual style.'
      },
      {
        id: 'checkout',
        title: 'Shopping Checkout',
        stage: 'User Flow → Prototype',
        tools: 'Figma',
        hideProcess: true,
        image: './assets/uiux/checkout.jpg',
        gallery: [{ src: './assets/uiux/checkout.jpg', caption: 'User Flow and Screens' }, { src: './assets/uiux/checkout-flow.jpg', caption: 'Prototype Connections' }],
        detail: 'A checkout journey from cart review through shipping and payment to order tracking, with guest checkout and a progress bar.'
      },
      {
        id: 'food-reorder',
        title: 'Food Delivery Reorder Screen',
        stage: 'Redesign Concept',
        tools: 'Figma',
        hideProcess: true,
        image: './assets/uiux/food.jpg',
        gallery: [{ src: './assets/uiux/food.jpg', caption: 'Original and Two Redesign Options' }],
        detail: 'A visual redesign study of a food reorder screen, comparing the original with a warm gradient and a food-pattern background.'
      },
      {
        id: 'game-info',
        title: 'Upcoming Games Info Site',
        stage: 'Web Concept → Prototype',
        tools: 'Figma',
        hideProcess: true,
        image: './assets/uiux/games-design.jpg',
        gallery: [{ src: './assets/uiux/games-design.jpg', caption: 'Screen Designs' }, { src: './assets/uiux/games-flow.jpg', caption: 'Prototype Connections' }, { src: './assets/uiux/games-canvas.jpg', caption: 'Working Canvas: Carousel Pieces' }],
        detail: 'A concept site for upcoming games, with circular thumbnails that switch between featured titles.'
      },
      {
        id: 'portfolio-multiverse',
        title: '3D Multiverse Portfolio UX',
        stage: 'Concept → Interactive 3D Web',
        tools: 'Three.js • React • React Bits',
        detail: 'Dual-navigation architecture combining spatial slide flight with a direct-jump Dock and accessible 2D Quick View so every user reaches content effortlessly.'
      },
      {
        id: 'menu-flow',
        title: 'Game Jam Menu & Pause Flows',
        stage: 'Rapid Prototype → Playtest',
        tools: 'Figma • Unity Canvas',
        image: './assets/vertichron-gameplay.png',
        gallery: [
          { src: './assets/vertichron-gameplay.png', caption: 'Vertichron In-Game Score & High Score HUD Overlay' }
        ],
        detail: 'Fast, readable onboarding overlays, score/timer HUDs, and atmospheric title screens tested under 24-hour game jam constraints.'
      }
    ],
    processSteps: ['01. Player Flow', '02. Wireframe', '03. Diegetic Polish', '04. Playtest'],
    hotspots: [
      {
        id: 'uiux-screens',
        label: 'Holographic Interface Ring',
        detail: 'Curved floating HUD panels orbit the central UI/UX core, representing wireframes, inventory rings, and interactive states.'
      }
    ]
  },
  {
    id: 'models',
    index: 4,
    islandName: '05 // 3D Model Forge',
    category: '3D MODELING & ASSETS',
    dockLabel: '3D Models',
    icon: '⬢',
    accent: '#fb923c',
    secondaryAccent: '#fcd34d',
    align: 'right',
    position: [72, 0, 40],
    cameraOffset: [4.8, 3.3, 12.6],
    lookOffset: [2.4, 0.7, 0],
    islandType: 'models',
    title: '3D Model Forge',
    subtitle: 'Levels, props, product CAD and weapons modelled for game worlds. Click any model to take a closer look.',
    modelCategories: [
      {
        id: 'level',
        label: 'Level 3D Models',
        items: [
          {
            id: 'l-gallery', title: 'Jehangir Art Gallery', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/models/bl-gallery-side.jpg',
            gallery: [{ src: './assets/models/bl-gallery-side.jpg', caption: 'Entrance Close-up' }, { src: './assets/models/bl-gallery-front.jpg', caption: 'Front View' }, { src: './assets/models/bl-gallery-inside.jpg', caption: 'Gallery Interior' }],
            detail: 'A model of the Jehangir Art Gallery: tiled facade, wave-shaped canopy, entrance steps and the interior hall.'
          },
          {
            id: 'l-hall', title: 'Home Hall', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/models/bl-hall-desk.jpg',
            gallery: [{ src: './assets/models/bl-hall-desk.jpg', caption: 'Desk Corner' }, { src: './assets/models/bl-hall-window.jpg', caption: 'Window Wall' }, { src: './assets/models/bl-hall-entry.jpg', caption: 'Doorway and Frames' }],
            detail: 'A home interior scene with tiled walls, a window, a desk and wall decor.'
          },
          {
            id: 'l-cave', title: 'Cave Parkour', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/models/bl-cave.jpg',
            gallery: [{ src: './assets/models/bl-cave.jpg', caption: 'Stepping-stone Path' }],
            detail: 'A parkour layout of stepping stones between tall cave rock walls.'
          },
          {
            id: 'l-giant', title: 'Giant Figure Level', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/models/bl-giant-front.jpg',
            gallery: [{ src: './assets/models/bl-giant-front.jpg', caption: 'Front View' }, { src: './assets/models/bl-giant-back.jpg', caption: 'Back View' }],
            detail: 'A level layout with platforms and objects arranged around a giant figure.'
          },
          {
            id: 'l-path', title: 'Cobblestone Pathway', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/models/bl-pathway.jpg',
            gallery: [{ src: './assets/models/bl-pathway.jpg', caption: 'Roundabout and Paths' }],
            detail: 'A stone road with a central roundabout and branching paths.'
          },
          {
            id: 'm-shrine', title: 'Shrine Tower', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/models/shrine-tower.jpg',
            gallery: [{ src: './assets/models/shrine-tower.jpg', caption: 'Shrine Tower Model' }],
            detail: 'A low-poly tower with a pitched roof, round opening and entrance steps.'
          },
          {
            id: 'm-candy-arena', title: 'Strawberry Show Arena', theme: 'Level 3D Model', medium: 'Unreal Engine • Hand-painted assets',
            image: './assets/strawberry/overview.jpg',
            gallery: [{ src: './assets/strawberry/overview.jpg', caption: 'The Candy Arena' }, { src: './assets/strawberry/concept.jpg', caption: 'Concept: Arena Layout and Colour Palette' }],
            detail: 'Candy-themed parkour arena for Strawberry Show. All of its assets are hand-painted.'
          },
          {
            id: 'm-garage', title: 'Modular Horror Garage', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/fedup-garage.png',
            gallery: [
              { src: './assets/fedup-garage.png', caption: 'Modular Horror Garage — Camera Perspective' },
              { src: './assets/forge-garage-overview.png', caption: 'Garage Environment Overview' },
              { src: './assets/forge-garage-car.png', caption: 'Garage Vehicle & Lighting Bay' },
              { src: './assets/forge-garage-topdown.png', caption: 'Top-Down Garage Scene Layout' }
            ],
            detail: 'Modular garage interior built for Fed Up.'
          },
          {
            id: 'm-room', title: 'Interior Room', theme: 'Level 3D Model', medium: 'Blender',
            image: './assets/worlds-blender-room.png',
            gallery: [
              { src: './assets/worlds-blender-room.png', caption: 'Interior Room — Main View' },
              { src: './assets/forge-blender-room-2.png', caption: 'Interior Room — Alternate Angle' }
            ],
            detail: 'Interior room environment modelled in Blender.'
          },
          {
            id: 'm-neon', title: 'Neon Dominion Map', theme: 'Level 3D Model', medium: 'Unreal Engine',
            image: './assets/neon/greybox.jpg',
            gallery: [{ src: './assets/neon/greybox.jpg', caption: 'Neon Dominion Map' }, { src: './assets/neon/shot-203053.jpg', caption: 'Tech Depot: Containers' }],
            detail: 'Full map blockout for the Cyberpunk team deathmatch level.'
          }
        ]
      },
      {
        id: 'prop',
        label: 'Prop 3D Models',
        items: [
          {
            id: 'pr-character', title: 'Game Character', theme: 'Character 3D Model', medium: 'Blender',
            image: './assets/models/bl-character.jpg',
            gallery: [{ src: './assets/models/bl-character.jpg', caption: 'Texture Painting' }],
            detail: 'A long-haired character with a hand-painted face and outfit.'
          },
          {
            id: 'pr-glider', title: 'Glider', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/models/bl-glider.jpg',
            gallery: [{ src: './assets/models/bl-glider.jpg', caption: 'Textured Model' }, { src: './assets/models/bl-glider-render.jpg', caption: 'Rendered View' }, { src: './assets/models/bl-glider-wire.jpg', caption: 'Wireframe' }],
            detail: 'A winged glider with a painted blue pattern.'
          },
          {
            id: 'pr-key', title: 'Ornate Key', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/models/bl-key.jpg',
            gallery: [{ src: './assets/models/bl-key.jpg', caption: 'Rendered Key' }, { src: './assets/models/bl-key-wire.jpg', caption: 'Wireframe' }],
            detail: 'A metal key with a four-point bow and crown-shaped teeth.'
          },
          {
            id: 'pr-fuse', title: 'Fuse', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/models/bl-fuse.jpg',
            gallery: [{ src: './assets/models/bl-fuse.jpg', caption: 'Textured Fuse' }],
            detail: 'A glass fuse with worn metal caps.'
          },
          {
            id: 'pr-machine', title: 'Machine', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/models/bl-machine.jpg',
            gallery: [{ src: './assets/models/bl-machine.jpg', caption: 'Textured Machine' }],
            detail: 'A scratched-metal machine with a control panel and glowing cables.'
          },
          {
            id: 'pr-cake', title: 'Cake Block', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/models/bl-cake.jpg',
            gallery: [{ src: './assets/models/bl-cake.jpg', caption: 'Painted Block' }],
            detail: 'A frosted, sprinkled block with hand-painted stripes for Strawberry Show.'
          },
          {
            id: 'm-candy-obstacles', title: 'Candy Obstacles', theme: 'Prop 3D Model', medium: 'Hand-painted assets',
            image: './assets/strawberry/closeup.jpg',
            gallery: [{ src: './assets/strawberry/closeup.jpg', caption: 'Obstacles Up Close' }, { src: './assets/strawberry/colours.jpg', caption: 'Concept: Obstacle Studies' }],
            detail: 'Hand-painted obstacle assets from Strawberry Show.'
          },
          {
            id: 'm-trees', title: 'Low-poly Trees', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/models/trees.jpg',
            gallery: [{ src: './assets/models/trees.jpg', caption: 'Palm and Round Tree' }],
            detail: 'Low-poly palm and round tree game assets.'
          },
          {
            id: 'm-burger', title: 'Diner Burger', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/fedup-burger.png',
            gallery: [{ src: './assets/fedup-burger.png', caption: 'Diner Burger' }],
            detail: 'Diner food prop for Fed Up.'
          },
          {
            id: 'm-shelf', title: 'Wooden Shelf', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/fedup-shelf.png',
            gallery: [{ src: './assets/fedup-shelf.png', caption: 'Wooden Shelf' }],
            detail: 'Modular wooden shelf asset.'
          },
          {
            id: 'm-timer', title: 'Digital Timer', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/fedup-props.png',
            gallery: [{ src: './assets/fedup-props.png', caption: 'Digital Timer' }],
            detail: 'Interactive digital timer prop.'
          },
          {
            id: 'm-vehicles', title: 'Vehicle Assets', theme: 'Prop 3D Model', medium: 'Unreal Engine',
            image: './assets/neon/vehicles.jpg',
            gallery: [{ src: './assets/neon/vehicles.jpg', caption: 'Vehicle Assets' }],
            detail: 'Work in progress vehicle assets for Neon Dominion.'
          },
          {
            id: 'm-drawer', title: 'Interactive Drawer', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/forge-drawer.png',
            gallery: [{ src: './assets/forge-drawer.png', caption: 'Openable Drawer Mesh in Blender' }],
            detail: 'Interaction-ready drawer prop with separated sliding geometry.'
          },
          {
            id: 'm-frame', title: 'Beveled Picture Frame', theme: 'Prop 3D Model', medium: 'Blender',
            image: './assets/forge-picture-frame.png',
            gallery: [{ src: './assets/forge-picture-frame.png', caption: 'Picture Frame Prop in Blender' }],
            detail: 'Interior wall frame prop modeled for horror environments.'
          },
          {
            id: 'm-character-mesh', title: '3D Character Mesh', theme: 'Character 3D Model', medium: 'Blender',
            image: './assets/forge-3d-character.png',
            gallery: [{ src: './assets/forge-3d-character.png', caption: '3D Character Mesh & UV Unwrap' }],
            detail: 'Base character mesh and UV layout prepared in Blender.'
          }
        ]
      },
      {
        id: 'product',
        label: '3D Product CAD (Blender)',
        items: [
          {
            id: 'p-cart', title: 'Foldable Cart', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/cart-canopy.jpg',
            gallery: [{ src: './assets/models/cart-canopy.jpg', caption: 'Render with Canopy Raised' }, { src: './assets/models/cart-textured.jpg', caption: 'Folding Body and Handle' }, { src: './assets/models/cart-frame.jpg', caption: 'Model: Scissor Frame and Handle' }, { src: './assets/models/cart-blockout.jpg', caption: 'Early Blockout' }],
            detail: 'A folding cart concept with a scissor frame, castor wheels, handle and telescopic canopy poles.'
          },
          {
            id: 'p-lamp', title: 'Lamp: Study of Forms', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/lamp.jpg',
            gallery: [
              { src: './assets/models/lamp.jpg', caption: 'Lamp Product Render' },
              { src: './assets/forge-blender-lamp.png', caption: 'Lamp Blender Sculpt Viewport' }
            ],
            detail: 'A table lamp with a curved stem and a shade built from stacked wavy rings.'
          },
          {
            id: 'p-shoerack', title: 'Shoe Rack', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/shoe-rack.jpg',
            gallery: [{ src: './assets/models/shoe-rack.jpg', caption: 'Product Render' }, { src: './assets/models/shoe-rack-model.jpg', caption: 'Untextured Model' }],
            detail: 'A slatted wooden shoe rack with open shelves.'
          },
          {
            id: 'p-chevron', title: 'Chevron Link Bracelet', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/jewel-chevron-render.jpg',
            gallery: [{ src: './assets/models/jewel-chevron-render.jpg', caption: 'Product Render' }, { src: './assets/models/jewel-chevron-model.jpg', caption: 'Model in Blender' }],
            detail: 'A bracelet of interlocking chevron links with a comb-style clasp.'
          },
          {
            id: 'p-bar', title: 'Faceted Bar Bracelet', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/jewel-bar-render.jpg',
            gallery: [{ src: './assets/models/jewel-bar-render.jpg', caption: 'Product Render' }, { src: './assets/models/jewel-bar-model.jpg', caption: 'Model in Blender' }],
            detail: 'Faceted brushed links separated by pairs of slim bars.'
          },
          {
            id: 'p-lattice', title: 'Lattice Chain Bracelet', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/jewel-lattice-render.jpg',
            gallery: [{ src: './assets/models/jewel-lattice-render.jpg', caption: 'Product Render' }, { src: './assets/models/jewel-lattice-model.jpg', caption: 'Link Detail in Blender' }],
            detail: 'Angular chain links with cut-out lattice sides.'
          },
          {
            id: 'p-wave', title: 'Wave Link Bracelet', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/jewel-wave-render.jpg',
            gallery: [{ src: './assets/models/jewel-wave-render.jpg', caption: 'Product Render: Inner Side' }, { src: './assets/models/jewel-wave-model.jpg', caption: 'Model in Blender' }],
            detail: 'A bracelet built from flowing wave-shaped links.'
          },
          {
            id: 'p-hex', title: 'Hex Scale Bracelet', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/jewel-hex-gold.jpg',
            gallery: [{ src: './assets/models/jewel-hex-gold.jpg', caption: 'Gold Material Preview' }, { src: './assets/models/jewel-hex-model.jpg', caption: 'Untextured Model' }],
            detail: 'Scale-like links topped with raised hexagonal details.'
          },
          {
            id: 'p-oval', title: 'Oval Link Bracelet', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/jewel-oval-model.jpg',
            gallery: [{ src: './assets/models/jewel-oval-model.jpg', caption: 'Model in Blender' }, { src: './assets/models/jewel-oval-detail.jpg', caption: 'Link Detail' }],
            detail: 'Alternating curved and oval links in a brushed gold finish.'
          },
          {
            id: 'p-rose', title: 'Rose Gold Bracelet', theme: '3D Product CAD', medium: 'Blender',
            image: './assets/models/jewel-rose-render.jpg',
            gallery: [{ src: './assets/models/jewel-rose-render.jpg', caption: 'Close-up Render' }],
            detail: 'A close-up of brushed rose gold links.'
          },
        ]
      },
      {
        id: 'weapon',
        label: 'Weapon 3D Models',
        items: []
      }
    ],
    hotspots: [
      {
        id: 'forge-anvil',
        label: 'The Model Forge',
        detail: 'A level block, a prop crate and a sword take shape around the forge.'
      }
    ]
  },
  {
    id: 'home',
    index: 5,
    islandName: '06 // About Me: Home Planet',
    category: 'ABOUT ME, RESUME & CONTACT',
    dockLabel: 'About',
    icon: '✧',
    accent: '#10b981',
    secondaryAccent: '#00bcd4',
    align: 'right',
    position: [32, 2.5, 42],
    cameraOffset: [4.8, 3.8, 14.4],
    lookOffset: [2.4, 1.35, -1.2],
    islandType: 'home',
    title: 'About Me: Home Planet',
    subtitle:
      'Game designer & Unity developer passionate about spaces that guide emotion, tension, and exploration. View my full resume or reach out below.',
    quote: RESUME_DATA.philosophy,
    contactLinks: [
      { label: 'Email', value: 'siddharthkore2099@gmail.com', action: 'copy', hint: 'Click to copy' },
      { label: 'LinkedIn', value: 'linkedin.com/in/siddharth-kore-skc', href: 'https://www.linkedin.com/in/siddharth-kore-skc', hint: 'Connect with me' },
      { label: 'GitHub', value: 'github.com/EVILOFHEAVEN', href: 'https://github.com/EVILOFHEAVEN', hint: 'View my code' },
      { label: 'Itch.io', value: 'skcomicart.itch.io', href: 'https://skcomicart.itch.io', hint: 'View my portfolio' }
    ],
    hotspots: [
      {
        id: 'home-beacon',
        label: 'Dream Cottage & Home Planet',
        detail: 'A cozy sunset-lit floating cottage sanctuary rises behind your Home Planet, symbolizing home, craft, and narrative world-building.'
      }
    ]
  }
];

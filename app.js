// ==========================================================================
// Gerson Bello de Goes Filho — Portfolio Data & Interactive Logic
// ==========================================================================

const STEAM_ICON_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/></svg>`;

const ANDROID_ICON_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>`;

const IOS_ICON_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z"/></svg>`;

function renderBadge(badge) {
  const icon = badge.steamIcon ? STEAM_ICON_SVG : '';
  return `<span class="media-badge ${badge.style}">${icon}${badge.text}</span>`;
}

function tr(key) {
  return window.I18N ? window.I18N.t(key) : key;
}

function locGame(game) {
  return window.I18N ? window.I18N.getLocalizedGame(game) : game;
}

function renderAiTag(game) {
  return game.aiMade
    ? `<span class="tag-ai">${tr('cards.aiTag')}</span>`
    : `<span class="tag-no-ai">${tr('cards.noAiTag')}</span>`;
}

function renderTag(tag, game) {
  if (tag === 'Steam' && game.steamUrl) {
    return `<span class="tag-steam">${STEAM_ICON_SVG} Steam</span>`;
  }
  if ((tag === 'Android' || tag === 'Google Play') && game.androidUrl) {
    return `<span class="tag-android">${ANDROID_ICON_SVG} ${tag}</span>`;
  }
  if ((tag === 'iOS' || tag === 'App Store') && game.iosUrl) {
    return `<span class="tag-ios">${IOS_ICON_SVG} ${tag}</span>`;
  }
  return `<span>${tag}</span>`;
}

function renderStoreButtons(game, variant = 'modal') {
  const buttons = [];
  if (game.steamUrl) {
    const label =
      variant === 'card'
        ? 'Steam'
        : variant === 'spotlight'
          ? tr('spotlight.steamPage')
          : tr('cards.openSteam');
    const sizeCls = variant === 'card' ? ' btn-sm' : '';
    buttons.push(
      `<a href="${game.steamUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-steam${sizeCls}" aria-label="Open ${game.title} on Steam">
         ${STEAM_ICON_SVG} ${label}
       </a>`
    );
  }
  if (game.androidUrl) {
    const label =
      variant === 'card'
        ? 'Android'
        : variant === 'spotlight'
          ? tr('spotlight.androidPage')
          : tr('cards.openAndroid');
    const sizeCls = variant === 'card' ? ' btn-sm' : '';
    buttons.push(
      `<a href="${game.androidUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-android${sizeCls}" aria-label="Open ${game.title} on Google Play">
         ${ANDROID_ICON_SVG} ${label}
       </a>`
    );
  }
  if (game.iosUrl) {
    const label =
      variant === 'card'
        ? 'iOS'
        : variant === 'spotlight'
          ? tr('spotlight.iosPage')
          : tr('cards.openIos');
    const sizeCls = variant === 'card' ? ' btn-sm' : '';
    buttons.push(
      `<a href="${game.iosUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ios${sizeCls}" aria-label="Open ${game.title} on the App Store">
         ${IOS_ICON_SVG} ${label}
       </a>`
    );
  }
  return buttons.join('');
}

const GAMES = [
  {
    id: 'cozy-castle',
    title: 'Cozy Castle',
    platform: 'PC (Steam) · Android · iOS',
    metric: 'Steam, Android & iOS',
    year: '2026',
    status: 'Available Now — Steam, Android & iOS',
    role: 'Developer / AI Pipeline Architect',
    cover: 'assets/images/cozy-castle-steam-header.jpg',
    gallery: [
      'assets/images/cozy-castle-steam-header.jpg',
      'assets/images/cozy-castle-shot1.jpg',
      'assets/images/cozy-castle-shot2.jpg',
      'assets/images/cozy-castle-shot3.jpg',
      'assets/images/cozy-castle-shot4.jpg',
      'assets/images/cozy-castle-shot5.jpg',
      'assets/images/cover-cozy-castle.png'
    ],
    description:
      'A hand-crafted castle diorama you tend like a little world in a jar — warm rooms, shifting seasons, and the quiet company of visitors passing through. No timers, no pressure, just a calm place to make your own, complete with a Windows Live Wallpaper mode. Available now on Steam, Android, and iOS.',
    highlights: [
      'Shipped across Steam (Early Access), Google Play (Android), and the App Store (iOS): build and decorate a vertical castle tower floor by floor with zero timers or fail states.',
      'Living diorama world featuring character customization, unlockable outfits, wandering visitors, ambient critters, and shifting seasons & weather.',
      'Built-in Windows Live Wallpaper mode (Ctrl+Alt+W) that runs your living castle right behind your desktop icons.',
      'Originated as a 1-week interactive diorama prototype test (preserved in the video & gallery) powered by Claude + Meshy AI before evolving into the full multi-platform release.'
    ],
    prototypeNote:
      'The gameplay video and final gallery screenshot preserve the original 1-week prototype test that kicked off Cozy Castle before it evolved into the full Steam, Android & iOS release.',
    videoId: 'DeOLDEoipVA',
    videoLabel: 'Watch Official Trailer',
    videos: [
      { id: 'DeOLDEoipVA', label: 'Watch Official Trailer' },
      { id: 'n5x9esaqOX4', label: 'Watch 1-Week Prototype Test' }
    ],
    steamUrl: 'https://store.steampowered.com/app/5204090/Cozy_Castle/',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.cozycastle.cozycastle',
    iosUrl: 'https://apps.apple.com/app/cozy-castle/id6736734566',
    aiMade: true,
    experienceId: 'cozy-castle',
    categories: ['steam', 'mobile', 'ai-vr'],
    featured: true,
    spotlight: true,
    badge: { text: 'STEAM · ANDROID · IOS', style: 'steam', steamIcon: true },
    tags: ['Steam', 'Android', 'iOS', 'Unity', 'C#', 'Early Access', 'Claude', 'Meshy AI'],
    awards: []
  },
  {
    id: 'island-scavenger',
    title: 'Island Scavenger',
    platform: 'Google Play (PC/Mobile) & App Store (iOS)',
    metric: '+300K Downloads · 6K+ Reviews',
    storeStats: ['4.6★ App Store (274)', '4.1★ Google Play (5.75K)', '100K+ Play Downloads'],
    year: '2024 – 2025',
    status: 'Live — Android, iOS & PC',
    role: 'Lead Developer / Level Designer / Quest Designer',
    cover: 'assets/images/cover-island-scavenger.png',
    gallery: [
      'assets/images/cover-island-scavenger.png',
      'assets/images/island-scavenger-shot1.jpg',
      'assets/images/island-scavenger-shot2.jpg',
      'assets/images/island-scavenger-shot3.jpg',
      'assets/images/island-scavenger-shot4.jpg',
      'assets/images/island-scavenger-shot5.jpg'
    ],
    description:
      'High-performing adventure and scavenging title shipped across Android, iOS, and Google Play Games on PC. Led core gameplay engineering, level architecture, and quest progression systems.',
    highlights: [
      'Surpassed 300,000+ downloads and 6,000+ player reviews across Google Play (4.1★, 5.75K reviews) and the iOS App Store (4.6★, 274 reviews).',
      'Led core gameplay systems, resource scavenging mechanics, and progression balancing.',
      'Designed island levels and quest chains optimized for retention and smooth mobile performance.'
    ],
    videoId: 'cn1Fm0xCFZk',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.sixtysevenbits.idleislandscv',
    iosUrl: 'https://apps.apple.com/us/app/island-scavenger-wild-mystery/id6753348866',
    experienceId: '67-bits',
    categories: ['mobile'],
    featured: true,
    spotlight: true,
    badge: { text: '300K+ DOWNLOADS', style: 'default' },
    tags: ['Android', 'iOS', 'Unity', 'C#', 'Level Design'],
    awards: []
  },
  {
    id: 'dungeon-chess',
    title: 'Dungeon Chess',
    platform: 'PC — Steam (Early 2027)',
    metric: 'Steam Page Live',
    year: '2025 – 2027',
    status: 'In Development — Steam',
    role: 'Owner / Solo Developer',
    cover: 'assets/images/cover-dungeon-chess.png',
    gallery: [
      'assets/images/cover-dungeon-chess.png',
      'assets/images/dungeon-chess-shot1.png',
      'assets/images/dungeon-chess-shot2.png',
      'assets/images/dungeon-chess-shot3.jpg'
    ],
    description:
      'Tactical dungeon-crawling chess strategy experience currently in active solo development for PC on Steam. Combines grid-based tactical combat, class abilities (Mage, Warrior, Ranger), and D20 dice-driven encounters.',
    highlights: [
      'Solo-developed end-to-end: tactical grid combat, spell/ability system, D20 encounter mechanics, and UI.',
      'Full Steamworks store page setup, build pipeline, and PC input/resolution support.',
      'Custom pixel-art presentation with status effects (Burning, Ice) and turn-based enemy AI.'
    ],
    videoId: null,
    steamUrl: 'https://store.steampowered.com/app/4369440/Dungeon_Chess/',
    categories: ['steam'],
    featured: true,
    spotlight: true,
    badge: { text: 'STEAM PAGE LIVE', style: 'steam' },
    tags: ['Unity', 'C#', 'Solo Dev', 'Steamworks', 'Strategy'],
    awards: []
  },
  {
    id: 'my-zombie-world',
    title: 'My Zombie World',
    platform: 'Google Play (PC/Mobile) & Google Play Pass',
    metric: '+175K Downloads · Play Pass',
    storeStats: ['100K+ Google Play', '383 Reviews', 'Google Play Pass'],
    year: '2023 – 2024',
    status: 'Live — Google Play Pass',
    role: 'Lead Developer',
    cover: 'assets/images/my-zombie-world-shot1.jpg',
    gallery: [
      'assets/images/my-zombie-world-shot1.jpg',
      'assets/images/my-zombie-world-shot2.jpg',
      'assets/images/my-zombie-world-shot3.jpg',
      'assets/images/my-zombie-world-shot4.jpg',
      'assets/images/my-zombie-world-shot5.jpg'
    ],
    description:
      'Award-winning survival action title featured on Google Play Pass. Directed technical architecture, gameplay loops, optimization, and cross-platform delivery.',
    highlights: [
      'Winner of the Google Play Indie Games Fund 2023 and featured on Google Play Pass.',
      'Achieved 175,000+ downloads across Google Play Mobile and PC.',
      'Led core architecture, combat/survival loops, memory optimization, and live analytics.'
    ],
    videoId: 'IgH9AqNZsMo',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.sixtysevenbits.zombieworld',
    experienceId: '67-bits',
    categories: ['mobile', 'award'],
    featured: true,
    spotlight: true,
    badge: { text: 'GOOGLE PLAY AWARD', style: 'gold' },
    tags: ['Android', 'Unity', 'C#', 'Google Play Pass', 'Optimization'],
    awards: ['Winner — Google Play Indie Games Fund 2023']
  },
  {
    id: 'kain-cobra',
    title: 'Kain Cobra',
    platform: 'Google Play (PC/Mobile) / itch.io',
    metric: '+10K Downloads',
    year: '2023 – 2024',
    status: 'Released — Mobile & PC',
    role: 'Lead Developer',
    cover: 'https://img.youtube.com/vi/R3hEAw_sAK8/hqdefault.jpg',
    gallery: ['https://img.youtube.com/vi/R3hEAw_sAK8/hqdefault.jpg'],
    description:
      'Critically recognized indie action game selected for Panorama Brasil at Gamescom Latam 2024 and awarded the Rio Filme Game Fund.',
    highlights: [
      'Official Selection at Gamescom Latam 2024 — Panorama Brasil.',
      'Awarded the Rio Filme Game Fund for indie game production.',
      'Led Unity/C# engineering across both Mobile (Google Play) and PC (itch.io).'
    ],
    videoId: 'R3hEAw_sAK8',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.kaincobra.autogun.survivor',
    experienceId: '67-bits',
    categories: ['mobile', 'award'],
    featured: false,
    spotlight: false,
    badge: { text: 'GAMESCOM LATAM 2024', style: 'gold' },
    tags: ['Android', 'Unity', 'C#', 'Indie', 'Mobile & PC'],
    awards: ['Winner — Rio Filme Game Fund', 'Gamescom Latam 2024 — Panorama Brasil']
  },
  {
    id: 'alien-takeover',
    title: 'Alien Takeover',
    platform: 'Google Play (PC/Mobile)',
    metric: '+30K Downloads',
    year: '2024',
    status: 'Released — Google Play',
    role: 'Lead Developer',
    cover: 'https://img.youtube.com/vi/zDsajSSc2Ik/hqdefault.jpg',
    gallery: ['https://img.youtube.com/vi/zDsajSSc2Ik/hqdefault.jpg'],
    description:
      'Fast-paced sci-fi action game built for mobile and PC. Led gameplay systems, performance tuning, and live analytics integration.',
    highlights: [
      'Reached 30,000+ downloads on Google Play (Mobile & PC).',
      'Engineered responsive combat, wave progression, and upgrade systems.',
      'Integrated telemetry/analytics and optimized frame rates across mid-tier Android devices.'
    ],
    videoId: 'zDsajSSc2Ik',
    experienceId: '67-bits',
    categories: ['mobile'],
    featured: false,
    spotlight: false,
    badge: { text: '30K+ DOWNLOADS', style: 'default' },
    tags: ['Unity', 'C#', 'Android', 'Analytics'],
    awards: []
  },
  {
    id: 'tomatohead',
    title: 'TOMATOHEAD',
    platform: 'PC',
    metric: 'Solo Project',
    year: '2023',
    status: 'Playable PC Build',
    role: 'Owner / Solo Developer',
    cover: 'https://img.youtube.com/vi/4M-plCZSrK0/hqdefault.jpg',
    gallery: ['https://img.youtube.com/vi/4M-plCZSrK0/hqdefault.jpg'],
    description:
      'Original PC game developed solo from concept to playable build, showcasing gameplay feel, character mechanics, and full-cycle independent production.',
    highlights: [
      'Designed and programmed all character controls, mechanics, and level interactions solo.',
      'Focused on tight game feel, responsive feedback, and playful visual identity.'
    ],
    videoId: '4M-plCZSrK0',
    categories: ['steam'],
    featured: false,
    spotlight: false,
    badge: { text: 'PC SOLO DEV', style: 'default' },
    tags: ['Unity', 'C#', 'PC', 'Solo Dev'],
    awards: []
  },
  {
    id: 'digital-humans',
    title: 'Digital Humans',
    platform: 'PC / VR',
    metric: 'Animation Tech & QA',
    year: '2022 – 2023',
    status: 'Production Pipeline — Avataris',
    role: 'Tech Developer (Animation Tools) & Animation QA',
    cover: 'https://img.youtube.com/vi/ORDini_pzew/hqdefault.jpg',
    gallery: ['https://img.youtube.com/vi/ORDini_pzew/hqdefault.jpg'],
    description:
      'Technical development of internal animation tools and quality assurance pipelines for lifelike PC/VR digital humans, guiding animator teams on visual and technical fidelity.',
    highlights: [
      'Built internal Unity animation tools to streamline character rigging and playback workflows.',
      'Owned QA pipelines for PC/VR digital humans, coordinating directly with the animation team.'
    ],
    videoId: 'ORDini_pzew',
    experienceId: 'avataris',
    categories: ['ai-vr', 'steam'],
    featured: false,
    spotlight: false,
    badge: { text: 'PC / VR TECH', style: 'default' },
    tags: ['VR', 'Animation Tools', 'QA Pipeline', 'Unity'],
    awards: []
  },
  // ==================== 67 BITS SMALL PROJECTS / TRAILERS ====================
  // Replace `videoId: null` with the YouTube Video ID once uploaded to YouTube!
  {
    id: 'fury-fists',
    title: 'Fury Fists',
    platform: 'Mobile — Google Play (67 Bits)',
    metric: '67 Bits Showcase',
    year: '2024 – 2025',
    status: 'Shipped — Mobile (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-fury-fists.png',
    gallery: ['assets/images/cover-fury-fists.png'],
    description:
      'First-person mobile brawler built during 67 Bits production, featuring destructible environments, punch/kick combat, and roguelite-style upgrade card selection.',
    highlights: [
      'Engineered responsive first-person combat controls, hit feedback, and destructible prop physics in Unity/C#.',
      'Implemented mid-run upgrade card selection (Super Kick, Punch Power) and enemy wave progression.'
    ],
    videoId: '6vxMHqzjGcM',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '67 BITS TRAILER', style: 'default' },
    tags: ['Unity', 'C#', 'Mobile', '67 Bits', 'Action'],
    awards: []
  },
  {
    id: 'hexa-siege',
    title: 'Hexa Siege',
    platform: 'Mobile — Google Play (67 Bits)',
    metric: '67 Bits Showcase',
    year: '2024 – 2025',
    status: 'Shipped — Mobile (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-hexa-siege.png',
    gallery: ['assets/images/cover-hexa-siege.png'],
    description:
      'Tactical hex-grid defense and squad-merging strategy game developed at 67 Bits, where players deploy mages, knights, and archers to siege enemy towers.',
    highlights: [
      'Built hex-grid placement, drag-and-merge unit logic, and automated squad combat in Unity/C#.',
      'Tuned wave pacing, unit synergies, and mobile performance for smooth 60 FPS gameplay.'
    ],
    videoId: 'HXu4Wc5aQTM',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '67 BITS TRAILER', style: 'default' },
    tags: ['Unity', 'C#', 'Mobile', '67 Bits', 'Strategy'],
    awards: []
  },
  {
    id: 'sort-pizza-store',
    title: 'Sort Pizza Store',
    platform: 'Mobile — Google Play (67 Bits)',
    metric: '67 Bits Showcase',
    year: '2024 – 2025',
    status: 'Shipped — Mobile (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-sort-pizza-store.png',
    gallery: ['assets/images/cover-sort-pizza-store.png'],
    description:
      'Satisfying casual puzzle game where players sort and assemble pizza slices onto trays to fulfill customer orders, built with crisp tactile feedback at 67 Bits.',
    highlights: [
      'Developed slice-sorting grid mechanics, auto-matching combos, and juicy visual/audio feedback.',
      'Structured reusable level progression and analytics hooks for rapid publisher testing.'
    ],
    videoId: '17kg8QUIOA4',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '67 BITS TRAILER', style: 'default' },
    tags: ['Unity', 'C#', 'Mobile', '67 Bits', 'Puzzle'],
    awards: []
  },
  {
    id: 'board-tycoon',
    title: 'Board Tycoon',
    platform: 'Mobile — 67 Bits',
    metric: '67 Bits Showcase',
    year: '2024 – 2025',
    status: 'Shipped — Mobile (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-board-tycoon.png',
    gallery: ['assets/images/cover-board-tycoon.png'],
    description:
      'Board-building and lucky-spin tycoon game featuring tile progression, coin economy loops, and mini-game rewards, developed at 67 Bits.',
    highlights: [
      'Architected board-tile traversal, Lucky Spin wheel rewards, and city-building upgrade systems.',
      'Optimized UI responsiveness and particle effects for broad Android/iOS device compatibility.'
    ],
    videoId: 'YtgFAb9zqRQ',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '67 BITS TRAILER', style: 'default' },
    tags: ['Unity', 'C#', 'Mobile', '67 Bits', 'Casual'],
    awards: []
  },
  {
    id: 'bee-factory-empire',
    title: 'Bee Factory Empire',
    platform: 'Mobile — 67 Bits',
    metric: '67 Bits Showcase',
    year: '2023 – 2024',
    status: 'Shipped — Mobile (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-bee-factory-empire.png',
    gallery: ['assets/images/cover-bee-factory-empire.png'],
    description:
      'Idle honeycomb factory simulation where players expand hives, unlock bee workers, and scale honey production chains, built during 67 Bits production.',
    highlights: [
      'Engineered scalable idle economy math, honeycomb grid expansion, and automated worker AI.',
      'Delivered polished onboarding and monetization/analytics integration for publisher UA campaigns.'
    ],
    videoId: '2hWJC3Xvpi0',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '67 BITS TRAILER', style: 'default' },
    tags: ['Unity', 'C#', 'Mobile', '67 Bits', 'Idle'],
    awards: []
  },
  {
    id: 'knife-n-run',
    title: 'Knife N Run',
    platform: 'Google Play — 67 Bits',
    metric: '50K+ Downloads · 3.8★',
    storeStats: ['50K+ Google Play', '3.8★ Rating (182)'],
    year: '2023 – 2024',
    status: 'Live — Google Play (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-knife-n-run.png',
    gallery: [
      'assets/images/cover-knife-n-run.png',
      'assets/images/knife-n-run-shot1.jpg',
      'assets/images/knife-n-run-shot2.jpg',
      'assets/images/knife-n-run-shot3.jpg',
      'assets/images/knife-n-run-shot4.jpg',
      'assets/images/knife-n-run-shot5.jpg'
    ],
    description:
      'Fast-paced arcade runner where players slice through fruits and pass through upgrade gates to evolve their blade, created at 67 Bits.',
    highlights: [
      'Surpassed 50,000+ downloads on Google Play with a 3.8★ player rating (182 reviews).',
      'Implemented smooth runner controls, dynamic mesh-slicing feedback, and gate-based weapon upgrades.',
      'Built modular level chunks for rapid iteration and high-retention short-session gameplay.'
    ],
    videoId: 'g7uZgrmwcmU',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.sixtysevenbits.knifenrun',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '50K+ DOWNLOADS', style: 'default' },
    tags: ['Android', 'Unity', 'C#', 'Mobile', '67 Bits', 'Runner'],
    awards: []
  },
  {
    id: 'dragon-evolution',
    title: 'Dragon Evolution',
    platform: 'Mobile — 67 Bits',
    metric: '67 Bits Showcase',
    year: '2024',
    status: 'Shipped — Mobile (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-dragon-evolution.png',
    gallery: ['assets/images/cover-dragon-evolution.png'],
    description:
      'Creature-evolution arena action game where players hunt, grow, and evolve a multi-segmented dragon across grid arenas, developed at 67 Bits.',
    highlights: [
      'Programmed procedural multi-segment creature movement, growth stages, and arena combat AI.',
      'Balanced progression curves and visual evolution transitions for high player engagement.'
    ],
    videoId: 'dWYIhLeuUAI',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '67 BITS TRAILER', style: 'default' },
    tags: ['Unity', 'C#', 'Mobile', '67 Bits', 'Arcade'],
    awards: []
  },
  {
    id: 'stickman-wars',
    title: 'Stickman Wars',
    platform: 'Mobile — 67 Bits',
    metric: '67 Bits Showcase',
    year: '2024',
    status: 'Shipped — Mobile (67 Bits)',
    role: 'Lead Developer — 67 Bits',
    cover: 'assets/images/cover-stickman-wars.png',
    gallery: ['assets/images/cover-stickman-wars.png'],
    description:
      'Physics-driven stickman archery and combat game with destructible platforms and ragdoll knockbacks, built during 67 Bits production.',
    highlights: [
      'Engineered 2D trajectory aiming, ragdoll physics reactions, and hazard-filled arena stages.',
      'Delivered lightweight, responsive gameplay tuned for instant pick-up-and-play mobile sessions.'
    ],
    videoId: '07YARm5ESgg',
    experienceId: '67-bits',
    categories: ['mobile', '67bits'],
    featured: false,
    spotlight: false,
    badge: { text: '67 BITS TRAILER', style: 'default' },
    tags: ['Unity', 'C#', 'Mobile', '67 Bits', 'Physics'],
    awards: []
  }
];

let activeSpotlightId = 'cozy-castle';
let spotlightSlideTimer = null;
let activeFilter = 'all';
let activeProjectModalId = null;
let selectedExperienceId = null;

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function renderStoreStats(game) {
  if (!game.storeStats || !game.storeStats.length) return '';
  return `<div class="store-stats-row">${game.storeStats
    .map(s => `<span class="store-stat-chip"><i data-lucide="bar-chart-3" class="icon-xs"></i> ${s}</span>`)
    .join('')}</div>`;
}

// ==================== RENDER FEATURED SPOTLIGHT ====================
function renderSpotlight() {
  const container = document.getElementById('featured-spotlight');
  const switcher = document.getElementById('spotlight-switcher');
  if (!container || !switcher) return;

  if (spotlightSlideTimer) {
    clearInterval(spotlightSlideTimer);
    spotlightSlideTimer = null;
  }

  const spotlightGames = GAMES.filter(g => g.spotlight);
  const rawGame = spotlightGames.find(g => g.id === activeSpotlightId) || spotlightGames[0];
  const game = locGame(rawGame);

  switcher.innerHTML = spotlightGames
    .map(
      g => `
      <button class="spotlight-pill ${g.id === game.id ? 'active' : ''}" data-spotlight-id="${g.id}">
        ${g.title.replace(' (WIP)', '')}
      </button>
    `
    )
    .join('');

  const storeActions = renderStoreButtons(game, 'spotlight');

  const videoAction = game.videoId
    ? `<button class="btn btn-secondary" data-video-id="${game.videoId}" data-game-title="${game.title}" data-game-platform="${game.platform}">
         <i data-lucide="play-circle" class="icon-sm"></i> ${game.videoLabel || tr('spotlight.watchGameplay')}
       </button>`
    : '';

  const slides = game.gallery && game.gallery.length ? game.gallery : [game.cover];
  const isLocalFile = window.location.protocol === 'file:';
  const useBgVideo = Boolean(game.videoId && !isLocalFile);

  const slidesHtml = slides
    .map(
      (src, idx) =>
        `<img class="spotlight-bg-slide ${idx === 0 ? 'active' : ''}" src="${src}" alt="${game.title} screenshot ${idx + 1}" />`
    )
    .join('');

  const bgVideoHtml = useBgVideo
    ? `<div class="spotlight-bg-video">
         <iframe
           src="https://www.youtube.com/embed/${game.videoId}?autoplay=1&mute=1&loop=1&playlist=${game.videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1"
           title="${game.title} background gameplay"
           frameborder="0"
           allow="autoplay; encrypted-media"
           tabindex="-1"
           aria-hidden="true"
         ></iframe>
       </div>`
    : '';

  const slideDotsHtml =
    !useBgVideo && slides.length > 1
      ? `<div class="spotlight-slide-dots" aria-hidden="true">
           ${slides.map((_, idx) => `<span class="spotlight-slide-dot ${idx === 0 ? 'active' : ''}"></span>`).join('')}
         </div>`
      : '';

  container.innerHTML = `
    <div class="spotlight-bg" aria-hidden="true">
      <div class="spotlight-bg-slides">
        ${slidesHtml}
      </div>
      ${bgVideoHtml}
      <div class="spotlight-bg-scrim"></div>
    </div>
    ${slideDotsHtml}
    <div class="spotlight-body">
      <div class="spotlight-top-badges">
        ${renderBadge(game.badge)}
        <span class="media-badge">${game.year}</span>
      </div>
      <div class="spotlight-top-meta">
        <span class="game-platform"><i data-lucide="monitor" class="icon-xs"></i> ${game.platform}</span>
        <span class="game-metric"><i data-lucide="trending-up" class="icon-xs"></i> ${game.metric}</span>
      </div>
      <h3 class="spotlight-title">${game.title}</h3>
      <div class="spotlight-role"><i data-lucide="user-check" class="icon-xs"></i> ${game.role}</div>
      ${renderStoreStats(game)}
      <p class="spotlight-desc">${game.description}</p>
      <ul class="spotlight-highlights">
        ${game.highlights.map(h => `<li><i data-lucide="check-circle-2" class="icon-xs"></i> <span>${h}</span></li>`).join('')}
      </ul>
      <div class="game-tags">
        ${renderAiTag(game)}
        ${game.tags.map(t => renderTag(t, game)).join('')}
      </div>
      <div class="spotlight-actions">
        ${storeActions}
        <button class="btn btn-primary" data-project-id="${game.id}">
          <i data-lucide="info" class="icon-sm"></i> ${tr('spotlight.viewDetails')}
        </button>
        ${videoAction}
      </div>
    </div>
  `;

  if (!useBgVideo && slides.length > 1) {
    let currentSlide = 0;
    const slideEls = container.querySelectorAll('.spotlight-bg-slide');
    const dotEls = container.querySelectorAll('.spotlight-slide-dot');
    spotlightSlideTimer = setInterval(() => {
      if (!document.body.contains(container)) {
        clearInterval(spotlightSlideTimer);
        spotlightSlideTimer = null;
        return;
      }
      slideEls[currentSlide].classList.remove('active');
      if (dotEls[currentSlide]) dotEls[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slideEls.length;
      slideEls[currentSlide].classList.add('active');
      if (dotEls[currentSlide]) dotEls[currentSlide].classList.add('active');
    }, 4500);
  }

  refreshIcons();
}

// ==================== RENDER GAME CARDS ====================
function createGameCard(rawGame, compact = false) {
  const game = locGame(rawGame);
  const awardsHtml = game.awards.length
    ? `<div class="game-awards">${game.awards.map(a => `<span class="award-chip"><i data-lucide="trophy" class="icon-xs"></i> ${a}</span>`).join('')}</div>`
    : '';

  const playTrigger = game.videoId
    ? `<button class="play-overlay-mini" data-video-id="${game.videoId}" data-game-title="${game.title}" data-game-platform="${game.platform}" aria-label="${tr('cards.watchGameplay')} ${game.title}" title="${tr('cards.watchGameplay')}">
         <i data-lucide="play" class="icon-sm"></i>
       </button>`
    : '';

  const storeCardBtns = renderStoreButtons(game, 'card');

  return `
    <article class="game-card" data-categories="${game.categories.join(' ')}">
      <div class="game-media" data-project-id="${game.id}" role="button" tabindex="0" aria-label="Open details for ${game.title}">
        <img class="game-thumb" src="${game.cover}" alt="${game.title} cover art" loading="lazy" />
        <div class="media-badges">
          ${renderBadge(game.badge)}
          ${playTrigger}
        </div>
        <div class="cover-hover-bar">
          <span><i data-lucide="eye" class="icon-xs"></i> ${tr('cards.viewDetails')}</span>
        </div>
      </div>
      <div class="game-body">
        <div class="game-meta-top">
          <span class="game-platform">${game.platform}</span>
          <span class="game-metric">${game.metric}</span>
        </div>
        <h3 class="game-title" data-project-id="${game.id}">${game.title}</h3>
        <div class="game-role"><i data-lucide="user" class="icon-xs"></i> ${game.role}</div>
        ${renderStoreStats(game)}
        <p class="game-desc">${game.description}</p>
        ${compact ? '' : awardsHtml}
        <div class="game-footer">
          <div class="game-tags">
            ${renderAiTag(game)}
            ${game.tags.slice(0, compact ? 2 : 3).map(t => renderTag(t, game)).join('')}
          </div>
          <div class="game-footer-actions">
            ${storeCardBtns}
            <button class="btn btn-secondary btn-sm" data-project-id="${game.id}">
              ${tr('cards.detailsBtn')} <i data-lucide="arrow-up-right" class="icon-xs"></i>
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function applyGameFilter(filter) {
  activeFilter = filter;
  const cards = document.querySelectorAll('#games-grid .game-card');
  cards.forEach(card => {
    const cats = card.dataset.categories.split(' ');
    const show = filter === 'all' || cats.includes(filter);
    card.style.display = show ? 'flex' : 'none';
  });
}

function renderGames() {
  const featuredContainer = document.getElementById('featured-games-grid');
  const allContainer = document.getElementById('games-grid');

  if (featuredContainer) {
    // Show 3 highlighted cards (excluding the currently spotlighted one or showing top 3)
    const selected = GAMES.filter(g => g.featured && g.id !== 'cozy-castle').slice(0, 3);
    featuredContainer.innerHTML = selected.map(g => createGameCard(g, true)).join('');
  }

  if (allContainer) {
    allContainer.innerHTML = GAMES.map(g => createGameCard(g, false)).join('');
    applyGameFilter(activeFilter);
  }

  refreshIcons();
}

// ==================== PROJECT DETAIL MODAL ====================
let openProjectModalGlobal = null;

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const backdrop = document.getElementById('project-modal-backdrop');
  const closeBtn = document.getElementById('pm-close-btn');
  const titleEl = document.getElementById('pm-title');
  const platformEl = document.getElementById('pm-platform');
  const bodyEl = document.getElementById('pm-body');

  function openProjectModal(projectId) {
    const rawGame = GAMES.find(g => g.id === projectId);
    if (!rawGame) return;
    const game = locGame(rawGame);
    activeProjectModalId = projectId;

    titleEl.textContent = game.title;
    platformEl.textContent = `${game.platform}  •  ${game.year}`;

    const gallery = game.gallery && game.gallery.length ? game.gallery : [game.cover];
    const videoList =
      game.videos && game.videos.length
        ? game.videos
        : game.videoId
          ? [{ id: game.videoId, label: game.videoLabel || tr('cards.watchVideo') }]
          : [];
    const hasGallery = gallery.length > 1 || videoList.length > 0;
    const videoThumbsHtml = videoList
      .map(
        v => `
            <button class="pm-thumb-btn pm-thumb-video" data-pm-video="${v.id}" data-pm-title="${game.title}" aria-label="${v.label}" title="${v.label}">
              <img src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${v.label}" />
              <span class="pm-thumb-play" aria-hidden="true"><i data-lucide="play" class="icon-xs"></i></span>
            </button>
          `
      )
      .join('');
    const galleryThumbsHtml = hasGallery
      ? `
        <div class="pm-gallery-thumbs">
          ${gallery
            .map(
              (src, idx) => `
            <button class="pm-thumb-btn ${idx === 0 ? 'active' : ''}" data-pm-img="${src}" aria-label="View screenshot ${idx + 1}">
              <img src="${src}" alt="${game.title} screenshot ${idx + 1}" />
            </button>
          `
            )
            .join('')}
          ${videoThumbsHtml}
        </div>
      `
      : '';

    const awardsHtml = game.awards.length
      ? `
        <div class="pm-section">
          <h4><i data-lucide="trophy" class="icon-sm"></i> ${tr('cards.awardsHeading')}</h4>
          <div class="game-awards">
            ${game.awards.map(a => `<span class="award-chip"><i data-lucide="trophy" class="icon-xs"></i> ${a}</span>`).join('')}
          </div>
        </div>
      `
      : '';

    const storeBtns = renderStoreButtons(game, 'modal');

    const prototypeNoteHtml = game.prototypeNote
      ? `<div class="pm-prototype-note">
           <i data-lucide="flask-conical" class="icon-sm"></i>
           <div><strong>${tr('cards.prototypePreserved')}</strong> ${game.prototypeNote}</div>
         </div>`
      : '';

    bodyEl.innerHTML = `
      <div class="pm-hero-media">
        <img id="pm-main-img" src="${game.cover}" alt="${game.title} cover art" />
        <div class="media-badges">
          ${renderBadge(game.badge)}
        </div>
      </div>
      ${galleryThumbsHtml}
      ${renderStoreStats(game)}
      ${prototypeNoteHtml}

      <div class="pm-meta-grid">
        <div class="pm-meta-card">
          <span class="mono-label"><i data-lucide="user-check" class="icon-xs"></i> ${tr('cards.roleLabel')}</span>
          <strong>${game.role}</strong>
        </div>
        <div class="pm-meta-card">
          <span class="mono-label"><i data-lucide="trending-up" class="icon-xs"></i> ${tr('cards.metricLabel')}</span>
          <strong>${game.metric}</strong>
        </div>
        <div class="pm-meta-card">
          <span class="mono-label"><i data-lucide="activity" class="icon-xs"></i> ${tr('cards.statusLabel')}</span>
          <strong>${game.status}</strong>
        </div>
      </div>

      <div class="pm-section">
        <h4><i data-lucide="file-text" class="icon-sm"></i> ${tr('cards.overviewHeading')}</h4>
        <p class="pm-desc">${game.description}</p>
      </div>

      <div class="pm-section">
        <h4><i data-lucide="check-circle-2" class="icon-sm"></i> ${tr('cards.highlightsHeading')}</h4>
        <ul class="pm-highlights">
          ${game.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
      </div>

      ${awardsHtml}

      <div class="pm-section">
        <h4><i data-lucide="wrench" class="icon-sm"></i> ${tr('cards.techHeading')}</h4>
        <div class="game-tags">
          ${renderAiTag(game)}
          ${game.tags.map(t => renderTag(t, game)).join('')}
        </div>
      </div>

      <div class="pm-actions">
        ${storeBtns}
        <button class="btn btn-ghost" id="pm-footer-close">${tr('cards.close')}</button>
      </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    refreshIcons();

    const footerClose = document.getElementById('pm-footer-close');
    if (footerClose) footerClose.addEventListener('click', closeProjectModal);
  }

  openProjectModalGlobal = openProjectModal;

  function clearProjectHeroVideo() {
    const heroMedia = bodyEl.querySelector('.pm-hero-media');
    if (!heroMedia) return;
    const existingVideo = heroMedia.querySelector('#pm-main-video, .pm-video-fallback');
    if (existingVideo) existingVideo.remove();
  }

  function closeProjectModal() {
    clearProjectHeroVideo();
    activeProjectModalId = null;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', e => {
    // Handle gallery video thumbnail inside project modal
    const videoThumbBtn = e.target.closest('[data-pm-video]');
    if (videoThumbBtn) {
      const heroMedia = bodyEl.querySelector('.pm-hero-media');
      if (heroMedia) {
        clearProjectHeroVideo();
        const videoId = videoThumbBtn.dataset.pmVideo;
        const gameTitle = videoThumbBtn.dataset.pmTitle || '';

        if (window.location.protocol === 'file:') {
          const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
          const fallback = document.createElement('a');
          fallback.className = 'pm-video-fallback';
          fallback.href = watchUrl;
          fallback.target = '_blank';
          fallback.rel = 'noopener noreferrer';
          fallback.innerHTML = `
            <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="${gameTitle} gameplay video" />
            <span class="pm-video-fallback-btn"><i data-lucide="play" class="icon-md"></i></span>
          `;
          heroMedia.appendChild(fallback);
          refreshIcons();
        } else {
          const iframe = document.createElement('iframe');
          iframe.id = 'pm-main-video';
          iframe.className = 'pm-main-video';
          iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
          iframe.title = `${gameTitle} gameplay video`;
          iframe.frameBorder = '0';
          iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
          iframe.allowFullscreen = true;
          heroMedia.appendChild(iframe);
        }
      }
      bodyEl.querySelectorAll('.pm-thumb-btn').forEach(b => b.classList.remove('active'));
      videoThumbBtn.classList.add('active');
      return;
    }

    // Handle gallery thumbnail switch inside project modal
    const thumbBtn = e.target.closest('[data-pm-img]');
    if (thumbBtn) {
      clearProjectHeroVideo();
      const mainImg = document.getElementById('pm-main-img');
      if (mainImg) mainImg.src = thumbBtn.dataset.pmImg;
      bodyEl.querySelectorAll('.pm-thumb-btn').forEach(b => b.classList.remove('active'));
      thumbBtn.classList.add('active');
      return;
    }

    // Ignore if user clicked the mini play button directly
    if (e.target.closest('[data-video-id]')) return;

    // Handle spotlight switcher pills
    const spotPill = e.target.closest('[data-spotlight-id]');
    if (spotPill) {
      activeSpotlightId = spotPill.dataset.spotlightId;
      renderSpotlight();
      return;
    }

    // Handle opening project detail modal
    const projTrigger = e.target.closest('[data-project-id]');
    if (projTrigger) {
      openProjectModal(projTrigger.dataset.projectId);
    }
  });

  backdrop.addEventListener('click', closeProjectModal);
  closeBtn.addEventListener('click', closeProjectModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal();
  });
}

// ==================== TAB NAVIGATION ====================
function switchTab(tabId) {
  const panels = document.querySelectorAll('.tab-panel');
  const navTabs = document.querySelectorAll('.nav-tab');
  const mobileTabs = document.querySelectorAll('.mobile-tab');

  panels.forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));
  navTabs.forEach(t => {
    const isActive = t.dataset.tab === tabId;
    t.classList.toggle('active', isActive);
    t.setAttribute('aria-selected', String(isActive));
  });
  mobileTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabId));

  const drawer = document.getElementById('mobile-drawer');
  if (drawer) {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  history.replaceState(null, '', `#${tabId}`);
}

function initNavigation() {
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-tab-target]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      switchTab(el.dataset.tabTarget);
    });
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (mobileBtn && drawer) {
    mobileBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', String(!open));
    });
  }

  const validTabs = ['overview', 'games', 'experience', 'skills', 'contact'];
  const hash = window.location.hash.replace('#', '');
  if (validTabs.includes(hash)) {
    switchTab(hash);
  }
}

// ==================== GAME FILTERS ====================
function initFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyGameFilter(btn.dataset.filter);
    });
  });
}

// ==================== VIDEO MODAL ====================
function initVideoModal() {
  const modal = document.getElementById('video-modal');
  const backdrop = document.getElementById('video-modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');
  const iframe = document.getElementById('modal-youtube-frame');
  const ytLink = document.getElementById('modal-youtube-link');
  const titleEl = document.getElementById('modal-game-title');
  const platformEl = document.getElementById('modal-game-platform');
  const fallbackEl = document.getElementById('modal-video-fallback');
  const fallbackThumb = document.getElementById('modal-fallback-thumb');
  const fallbackPlay = document.getElementById('modal-fallback-play');

  function openModal(videoId, title, platform) {
    if (!videoId) return;
    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
    titleEl.textContent = title;
    platformEl.textContent = platform;
    if (ytLink) {
      ytLink.href = watchUrl;
    }

    const isLocalFile = window.location.protocol === 'file:';
    if (isLocalFile && fallbackEl) {
      iframe.hidden = true;
      iframe.src = '';
      if (fallbackThumb) {
        fallbackThumb.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
        fallbackThumb.alt = `${title} video thumbnail`;
      }
      if (fallbackPlay) {
        fallbackPlay.href = watchUrl;
      }
      fallbackEl.hidden = false;
      refreshIcons();
    } else {
      if (fallbackEl) fallbackEl.hidden = true;
      iframe.hidden = false;
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    iframe.src = '';
    if (fallbackEl) fallbackEl.hidden = true;
    const pm = document.getElementById('project-modal');
    if (!pm || !pm.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-video-id]');
    if (trigger) {
      e.stopPropagation();
      openModal(
        trigger.dataset.videoId,
        trigger.dataset.gameTitle,
        trigger.dataset.gamePlatform
      );
    }
  });

  backdrop.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

// ==================== EMAIL CHOOSER MODAL ====================
function initEmailModal() {
  const modal = document.getElementById('email-modal');
  const backdrop = document.getElementById('email-modal-backdrop');
  const closeBtn = document.getElementById('email-modal-close-btn');
  const copyBtn = document.getElementById('email-modal-copy-btn');
  const copyLabel = document.getElementById('email-modal-copy-label');
  const copyCheck = document.getElementById('email-modal-copy-check');
  const email = 'gersonbellodegoes@gmail.com';
  if (!modal) return;

  function openModal() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    refreshIcons();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-open-email-modal]');
    if (trigger) {
      e.preventDefault();
      openModal();
    }
  });

  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyLabel.textContent = tr('contact.copiedBtn');
        if (copyCheck) copyCheck.style.opacity = '1';
        setTimeout(() => {
          copyLabel.textContent = tr('contact.modalCopy');
          if (copyCheck) copyCheck.style.opacity = '0';
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
}

// ==================== COPY EMAIL ====================
function initCopyEmail() {
  const btn = document.getElementById('copy-email-btn');
  const email = 'gersonbellodegoes@gmail.com';
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      btn.innerHTML = `<i data-lucide="check" class="icon-xs"></i> <span>${tr('contact.copiedBtn')}</span>`;
      refreshIcons();
      setTimeout(() => {
        btn.innerHTML = `<i data-lucide="copy" class="icon-xs"></i> <span data-i18n="contact.copyBtn">${tr('contact.copyBtn')}</span>`;
        refreshIcons();
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// ==================== SUBTLE PARTICLE BACKGROUND ====================
function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(55, Math.floor((w * h) / 28000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.5)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - dist / 130) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

// ==================== EXPERIENCE RELATED PROJECTS ====================
function getProjectsByExperience(experienceId) {
  return GAMES.filter(g => g.experienceId === experienceId);
}

function createExperienceProjectItem(rawGame) {
  const game = locGame(rawGame);
  const playBtn = game.videoId
    ? `<button type="button" class="exp-proj-play" data-video-id="${game.videoId}" data-game-title="${game.title}" data-game-platform="${game.platform}" aria-label="${tr('cards.watchGameplay')} ${game.title}" title="${tr('cards.watchGameplay')}">
         <i data-lucide="play" class="icon-xs"></i>
       </button>`
    : '';

  return `
    <div class="exp-proj-card" data-project-id="${game.id}" role="button" tabindex="0" aria-label="Open details for ${game.title}">
      <div class="exp-proj-thumb">
        <img src="${game.cover}" alt="${game.title}" loading="lazy" />
        ${playBtn}
      </div>
      <div class="exp-proj-info">
        <div class="exp-proj-top">
          <h4 class="exp-proj-title">${game.title}</h4>
          <span class="exp-proj-metric">${game.metric}</span>
        </div>
        <div class="exp-proj-platform">${game.platform}</div>
        <div class="exp-proj-footer">
          <span class="exp-proj-year">${game.year}</span>
          <span class="exp-proj-link">${tr('cards.detailsBtn')} <i data-lucide="arrow-up-right" class="icon-xs"></i></span>
        </div>
      </div>
    </div>
  `;
}

function renderExperienceProjects() {
  const cards = document.querySelectorAll('.timeline-card[data-experience-id]');
  if (!cards.length) return;

  cards.forEach(card => {
    const expId = card.dataset.experienceId;
    const related = getProjectsByExperience(expId);
    const isSelected = selectedExperienceId === expId;
    const itemEl = card.closest('.timeline-item');

    card.classList.toggle('selected', isSelected);
    card.setAttribute('aria-expanded', String(isSelected));
    if (itemEl) itemEl.classList.toggle('selected', isSelected);

    const countEl = card.querySelector('.exp-proj-count');
    if (countEl) {
      if (related.length === 0) {
        countEl.textContent = tr('experience.noProjectsBadge');
      } else if (related.length === 1) {
        countEl.textContent = `1 ${tr('experience.projectSingular')}`;
      } else {
        countEl.textContent = `${related.length} ${tr('experience.projectPlural')}`;
      }
    }

    const toggleLabel = card.querySelector('.exp-toggle-label');
    if (toggleLabel) {
      toggleLabel.textContent = isSelected
        ? tr('experience.hideProjects')
        : tr('experience.viewProjects');
    }

    const drawer = card.querySelector('.exp-projects-drawer');
    if (!drawer) return;

    if (isSelected) {
      drawer.hidden = false;
      if (related.length === 0) {
        drawer.innerHTML = `
          <div class="exp-projects-empty">
            <i data-lucide="server" class="icon-sm"></i>
            <span>${tr('experience.noProjectsEmpty')}</span>
          </div>
        `;
      } else {
        drawer.innerHTML = `
          <div class="exp-projects-header">
            <span class="mono-label"><i data-lucide="gamepad-2" class="icon-xs"></i> ${tr('experience.relatedHeading')} (${related.length})</span>
          </div>
          <div class="exp-projects-grid">
            ${related.map(g => createExperienceProjectItem(g)).join('')}
          </div>
        `;
      }
    } else {
      drawer.hidden = true;
      drawer.innerHTML = '';
    }
  });

  refreshIcons();
}

function initExperienceSelector() {
  const cards = document.querySelectorAll('.timeline-card[data-experience-id]');
  if (!cards.length) return;

  function toggleExperience(card) {
    const expId = card.dataset.experienceId;
    selectedExperienceId = selectedExperienceId === expId ? null : expId;
    renderExperienceProjects();
  }

  cards.forEach(card => {
    card.addEventListener('click', e => {
      // Do not toggle if clicking a link or inside the expanded projects drawer (e.g. a project card or play button)
      if (e.target.closest('a') || e.target.closest('.exp-projects-drawer')) return;
      toggleExperience(card);
    });

    card.addEventListener('keydown', e => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleExperience(card);
      }
    });
  });

  // Also allow Enter/Space on project cards inside the drawer
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const projCard = e.target.closest('.exp-proj-card[data-project-id]');
    if (projCard && openProjectModalGlobal) {
      e.preventDefault();
      openProjectModalGlobal(projCard.dataset.projectId);
    }
  });

  renderExperienceProjects();
}

// ==================== VISUAL POLISH (SPOTLIGHT, REVEAL, NAVBAR) ====================
function initCardSpotlight() {
  const selector =
    '.hero-card, .pillar-card, .game-card, .timeline-card, .skill-group-card, .ai-card, .tool-chip, .contact-card';
  document.addEventListener('pointermove', e => {
    const card = e.target.closest(selector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));

  // Ensure elements in newly activated tabs reveal cleanly
  document.addEventListener('click', e => {
    if (e.target.closest('[data-tab], [data-tab-target]')) {
      requestAnimationFrame(() => {
        document.querySelectorAll('.tab-panel.active .reveal').forEach(el => {
          el.classList.add('is-visible');
        });
      });
    }
  });
}

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  if (window.I18N) {
    window.I18N.initLanguageSwitcher();
  }
  renderSpotlight();
  renderGames();
  initNavigation();
  initFilters();
  initProjectModal();
  initVideoModal();
  initExperienceSelector();
  initEmailModal();
  initCopyEmail();
  initCanvas();
  initCardSpotlight();
  initScrollReveal();
  initNavbarScroll();
  refreshIcons();

  window.addEventListener('languageChanged', () => {
    renderSpotlight();
    renderGames();
    renderExperienceProjects();
    if (activeProjectModalId && openProjectModalGlobal) {
      openProjectModalGlobal(activeProjectModalId);
    }
  });
});

// ==========================================================================
// Internationalization (i18n) — English (en) & Portuguese-BR (pt-BR)
// ==========================================================================

const SUPPORTED_LANGS = ['en', 'pt-BR'];
const LANG_STORAGE_KEY = 'portfolio_lang';

const TRANSLATIONS = {
  en: {
    meta: {
      title: 'Gerson Bello de Goes Filho — Lead Game Developer & AI Pipeline Specialist',
      description:
        'Professional Game Development Portfolio of Gerson Bello de Goes Filho. Lead Developer with 80+ shipped games, 2M+ downloads, Steam releases, and AI-driven game production pipelines.'
    },
    nav: {
      brandRole: 'Lead Game Developer',
      overview: 'Overview',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Tools & AI',
      contact: 'Contact',
      hireCta: 'Hire / Contact',
      langAria: 'Select language'
    },
    hero: {
      eyebrow: 'Lead Game Developer &bull; Unity / C# &bull; AI Production Pipelines',
      avatarStatus: 'Available for Roles',
      metaLocation: 'Brazil (Remote Worldwide)',
      metaUnity: 'Unity &amp; C# Specialist',
      metaAi: 'AI Game Pipelines',
      subtitle:
        'Senior Game Developer &amp; Technical Lead with a proven track record of shipping <strong>80+ commercial titles</strong> and <strong>2M+ downloads</strong> across Mobile, PC, Steam, and VR. Combining deep Unity/C# engineering, scalable game architecture, and modern <strong>AI agent pipelines</strong> (Claude, Gemini, GPT) to accelerate production from prototype to launch.',
      ctaProjects: 'Explore All Projects',
      ctaSkills: 'Tools &amp; AI Stack',
      ctaExperience: 'Experience',
      profileLabel: 'EXECUTIVE PROFILE',
      available: 'Available',
      statGames: 'Shipped Games',
      statDownloads: 'Total Downloads',
      statYearsVal: '6+ yrs',
      statYears: 'Industry Experience',
      statAwards: 'Fund &amp; Award Winner',
      shippedWith: 'SHIPPED WITH &amp; FEATURED ON'
    },
    toolkit: {
      label: 'CORE TOOLKIT',
      sub: 'Daily engines, publishing pipelines &amp; AI workflows',
      cta: 'Full Tools &amp; AI Stack',
      unitySub: '2D / 3D / Mobile / PC / VR',
      csharpSub: 'Game Architecture',
      aiAgentsSub: 'AI Coding Agents',
      gen3dSub: 'Generative 3D &amp; Audio',
      gitSub: 'Version Control',
      steamSub: 'PC Store &amp; Builds',
      playSub: 'Play Pass &amp; LiveOps',
      mobileSdkSub: 'iOS &amp; Android SDKs'
    },
    spotlight: {
      label: 'PROJECT SPOTLIGHT',
      heading: 'Featured Project',
      steamPage: 'Steam Page',
      androidPage: 'Google Play',
      iosPage: 'App Store',
      watchGameplay: 'Watch Gameplay',
      zoomHint: 'Click to view full details',
      viewDetails: 'View Project Details'
    },
    pillars: {
      label: 'CORE COMPETENCIES',
      heading: 'What I Bring to a Studio',
      p1Title: 'Architecture &amp; Leadership',
      p1Desc:
        'Led development teams at 67 Bits across planning, reusable templates, core gameplay systems, performance optimization, analytics, and live scaling.',
      p2Title: 'Cross-Platform Delivery',
      p2Desc:
        'End-to-end shipping experience on Steam (PC), Google Play, Google Play Pass, iOS App Store, itch.io, and PC/VR animation tooling.',
      p3Title: 'AI-Driven Game Pipelines',
      p3Desc:
        'Hands-on mastery of Claude, Gemini, GPT, autonomous coding agents, and Meshy AI to build rapid prototypes and full production workflows at 10x speed.'
    },
    selected: {
      label: 'HIGHLIGHTED RELEASES',
      heading: 'Selected Projects',
      viewAll: 'View All <span id="total-projects-label">16</span> Projects'
    },
    gamesPage: {
      label: 'PORTFOLIO SHOWCASE',
      heading: 'Shipped Games &amp; Projects',
      desc: 'Commercial mobile hits, Steam releases, award-winning indies, VR animation tools, and AI-accelerated prototypes. Click any project to inspect full details, screenshots, and gameplay.',
      filterAll: 'All Projects',
      filterSteam: 'Steam &amp; PC',
      filterMobile: 'Mobile Hits',
      filter67bits: '67 Bits Trailers',
      filterAward: 'Award Winners',
      filterAiVr: 'AI &amp; VR Tech'
    },
    cards: {
      aiTag: 'AI',
      noAiTag: 'No AI',
      viewDetails: 'View Project Details',
      detailsBtn: 'Details',
      watchGameplay: 'Watch Gameplay',
      openSteam: 'Open Steam Page',
      openAndroid: 'Google Play',
      openIos: 'App Store',
      watchVideo: 'Watch Gameplay Video',
      prototypePreserved: 'Prototype &amp; Test Preserved:',
      roleLabel: 'ROLE',
      metricLabel: 'IMPACT / METRIC',
      statusLabel: 'STATUS',
      overviewHeading: 'Project Overview',
      highlightsHeading: 'Key Contributions &amp; Highlights',
      awardsHeading: 'Awards &amp; Recognition',
      techHeading: 'Tech Stack &amp; Tools',
      close: 'Close',
      openYoutube: 'Open on YouTube'
    },
    experience: {
      label: 'CAREER TRACK RECORD',
      heading: 'Work Experience &amp; Education',
      desc: 'Over 6 years of software and game development experience, from Full Stack engineering and VR animation tooling to leading multi-title game production.',
      profTitle: 'Professional Experience',
      eduTitle: 'Education &amp; Recognition',
      job1Role: 'Game Developer &amp; Vibe Coder',
      job1Date: 'Mar – Dec 2026 &bull; 10m',
      job1Desc:
        'Participated across all areas of <strong>Cozy Castle</strong>, contributing to development, art, sound, testing, marketing, and more throughout production.',
      job1H1:
        'Contributed across the project using AI-assisted workflows with <strong>Claude</strong>, <strong>Tripo</strong>, <strong>GPT</strong>, and <strong>Suno</strong>.',
      job1H2:
        'Participated in gameplay programming, 3D art generation, audio/music, QA testing, marketing, and the Steam release.',
      job2Role: 'Lead Developer',
      job2Date: '2023 – 2026 &bull; 3y 2m',
      job2Desc:
        'Led end-to-end game production across planning, team management, core systems architecture, reusable templates, performance optimization, game scaling, and analytics.',
      job2H1: 'Shipped <strong>80+ games</strong> with over <strong>2M+ combined downloads</strong>.',
      job2H2:
        'Delivered titles for major publishers including <strong>YSO Corp, Moonee, BoomBit, Playcus, and Google Play Pass</strong>.',
      job2H3:
        'Architected scalable templates and production pipelines to accelerate studio output while maintaining quality.',
      job3Role: 'QA / Technical Developer',
      job3Date: '2022 – 2023 &bull; 1y 3m',
      job3Desc:
        'Owned quality assurance testing and technical tool development for PC/VR Digital Humans animation pipelines.',
      job3H1:
        'Designed and executed quality tests, directing a team of animators based on QA findings.',
      job3H2:
        'Assisted in building internal animation tools, providing technical feedback and guiding the team toward milestone goals.',
      job4Role: 'Full Stack Developer',
      job4Date: '2019 – 2020 &bull; 7m',
      job4Desc:
        'Maintained and improved production web and backend systems, focusing on reliability and data integrity.',
      job4H1: 'Resolved critical bugs, delivered system improvements, and managed relational databases.',
      degreeLabel: 'DEGREE',
      degreeTitle: 'Game Development',
      degreeDate: '2017 – 2019 &bull; 2y 6m',
      degreeDesc:
        'Comprehensive training in game programming, design, planning, and production using <strong>Unity, Unreal Engine, and Construct</strong>.',
      awardsLabel: 'AWARDS &amp; GRANTS',
      award1Desc: 'Winner — <em>My Zombie World</em> (Lead Developer)',
      award2Desc: 'Winner — <em>Kain Cobra</em> (Lead Developer)',
      award3Desc: 'Official Selection — <em>Kain Cobra</em>',
      projectSingular: 'related project',
      projectPlural: 'related projects',
      noProjectsBadge: 'Internal systems',
      viewProjects: 'View related projects',
      hideProjects: 'Hide related projects',
      relatedHeading: 'RELATED PROJECTS',
      noProjectsEmpty: 'This role focused on internal web and backend systems rather than public portfolio games.'
    },
    skills: {
      label: 'TECHNICAL EXPERTISE',
      heading: 'Software, Engines &amp; AI Pipelines',
      desc: 'Production-tested fluency across game engines, mobile &amp; PC publishing toolchains, and cutting-edge AI agent workflows.',
      cat1Tag: '01 / ENGINES &amp; CODE',
      cat1Title: 'Game Engines &amp; Programming',
      levelExpert: 'Expert',
      levelProficient: 'Proficient',
      csharpLabel: 'C# &amp; Game Architecture',
      cat2Tag: '02 / PLATFORMS &amp; TOOLS',
      cat2Title: 'Build, Publishing &amp; Workflow',
      gitDesc: 'Version Control &amp; Team Workflows',
      xcodeDesc: 'iOS Builds, Signing &amp; App Store',
      androidDesc: 'SDKs, Profiling &amp; APK/AAB',
      playDesc: 'LiveOps, Play Pass &amp; Releases',
      steamDesc: 'PC Publishing &amp; Store Pipelines',
      analyticsTitle: 'Analytics &amp; Profiling',
      analyticsDesc: 'Telemetry, Scaling &amp; Optimization',
      cat3Tag: '03 / AI AGENTS &amp; AUTOMATION',
      cat3Title: 'AI Models, Agents &amp; Production Pipelines',
      cat3Desc:
        'Experienced in integrating modern LLMs, autonomous coding agents, and generative 3D tools directly into real game development pipelines — turning concepts into playable prototypes in days and accelerating full Steam &amp; mobile production.',
      claudeDesc:
        'Architecture planning, C# / Unity system generation, refactoring, and agentic coding workflows (Claude Code &amp; MCP integrations).',
      geminiDesc:
        'Multimodal reasoning, design iteration, documentation, and agentic IDE workflows for rapid feature delivery.',
      gptDesc:
        'Prototyping, shader/tool scripting, narrative &amp; quest design assistance, and automated QA test generation.',
      agentsTitle: 'AI Agents &amp; Meshy AI',
      agentsDesc:
        'Orchestrating multi-agent coding tools, Meshy AI (3D asset generation), and custom prompts to ship faster — proven on <strong>Cozy Castle</strong> (Steam).'
    },
    contact: {
      label: "LET'S WORK TOGETHER",
      heading: 'Get in Touch',
      lead: 'Looking for a <strong>Lead Game Developer</strong>, <strong>Senior Unity/C# Engineer</strong>, or someone who can bridge traditional game production with <strong>modern AI agent pipelines</strong>? Let\'s talk.',
      emailLabel: 'DIRECT EMAIL',
      copyBtn: 'Copy Email',
      copiedBtn: 'Copied!',
      sendBtn: 'Send Email',
      modalLabel: 'SEND EMAIL',
      modalTitle: 'Choose an email option',
      modalGmail: 'Open in Gmail',
      modalGmailSub: 'Compose in Gmail web',
      modalOutlook: 'Open in Outlook',
      modalOutlookSub: 'Compose in Outlook web',
      modalDefault: 'Default Mail App',
      modalDefaultSub: 'Open your system mail client',
      modalCopy: 'Copy Email Address',
      modalCopySub: 'Copy to clipboard',
      openToLabel: 'OPEN TO',
      openToDesc:
        'Full-Time Roles, Lead / Senior Unity Dev, Technical Consulting, AI-Assisted Game Production',
      steamLabel: 'FEATURED STEAM PAGE',
      steamLink: 'Dungeon Chess on Steam &nearr;'
    },
    footer: {
      copyright: '&copy; 2026 Gerson Bello de Goes Filho. Built for professional game industry opportunities.',
      email: 'Email'
    },
    games: {}
  },

  'pt-BR': {
    meta: {
      title: 'Gerson Bello de Goes Filho — Lead Game Developer & Especialista em Pipelines de IA',
      description:
        'Portfólio profissional de Desenvolvimento de Jogos de Gerson Bello de Goes Filho. Lead Developer com mais de 80 jogos lançados, 2M+ de downloads, lançamentos na Steam e pipelines de produção com IA.'
    },
    nav: {
      brandRole: 'Lead Game Developer',
      overview: 'Início',
      projects: 'Projetos',
      experience: 'Experiência',
      skills: 'Ferramentas & IA',
      contact: 'Contato',
      hireCta: 'Contratar / Contato',
      langAria: 'Selecionar idioma'
    },
    hero: {
      eyebrow: 'Lead Game Developer &bull; Unity / C# &bull; Pipelines de Produção com IA',
      avatarStatus: 'Disponível para Oportunidades',
      metaLocation: 'Brasil (Remoto Mundial)',
      metaUnity: 'Especialista em Unity &amp; C#',
      metaAi: 'Pipelines de IA para Jogos',
      subtitle:
        'Desenvolvedor de Jogos Sênior &amp; Líder Técnico com histórico comprovado de <strong>80+ títulos comerciais lançados</strong> e <strong>2M+ de downloads</strong> em Mobile, PC, Steam e VR. Unindo engenharia avançada em Unity/C#, arquitetura escalável e <strong>pipelines modernos com agentes de IA</strong> (Claude, Gemini, GPT) para acelerar a produção do protótipo ao lançamento.',
      ctaProjects: 'Explorar Projetos',
      ctaSkills: 'Ferramentas &amp; Stack de IA',
      ctaExperience: 'Experiência',
      profileLabel: 'PERFIL EXECUTIVO',
      available: 'Disponível',
      statGames: 'Jogos Lançados',
      statDownloads: 'Total de Downloads',
      statYearsVal: '6+ anos',
      statYears: 'Experiência na Indústria',
      statAwards: 'Prêmios &amp; Editais',
      shippedWith: 'PUBLICADO COM &amp; DESTAQUE EM'
    },
    toolkit: {
      label: 'STACK PRINCIPAL',
      sub: 'Engines diárias, pipelines de publicação e fluxos com IA',
      cta: 'Ver Stack Completo',
      unitySub: '2D / 3D / Mobile / PC / VR',
      csharpSub: 'Arquitetura de Jogos',
      aiAgentsSub: 'Agentes de Código com IA',
      gen3dSub: '3D &amp; Áudio Generativo',
      gitSub: 'Controle de Versão',
      steamSub: 'Loja PC &amp; Builds',
      playSub: 'Play Pass &amp; LiveOps',
      mobileSdkSub: 'SDKs iOS &amp; Android'
    },
    spotlight: {
      label: 'PROJETO EM DESTAQUE',
      heading: 'Projeto em Destaque',
      steamPage: 'Página na Steam',
      androidPage: 'Google Play',
      iosPage: 'App Store',
      watchGameplay: 'Ver Gameplay',
      zoomHint: 'Clique para ver detalhes completos',
      viewDetails: 'Ver Detalhes do Projeto'
    },
    pillars: {
      label: 'COMPETÊNCIAS PRINCIPAIS',
      heading: 'O Que Eu Trago para um Estúdio',
      p1Title: 'Arquitetura &amp; Liderança',
      p1Desc:
        'Liderei equipes de desenvolvimento na 67 Bits em planejamento, templates reutilizáveis, sistemas core de gameplay, otimização de performance, analytics e escala em produção.',
      p2Title: 'Entrega Multiplataforma',
      p2Desc:
        'Experiência ponta a ponta em lançamentos na Steam (PC), Google Play, Google Play Pass, iOS App Store, itch.io e ferramentas de animação PC/VR.',
      p3Title: 'Pipelines de Jogos com IA',
      p3Desc:
        'Domínio prático de Claude, Gemini, GPT, agentes autônomos de código e Meshy AI para criar protótipos rápidos e fluxos completos de produção em velocidade 10x.'
    },
    selected: {
      label: 'LANÇAMENTOS EM DESTAQUE',
      heading: 'Projetos Selecionados',
      viewAll: 'Ver Todos os <span id="total-projects-label">16</span> Projetos'
    },
    gamesPage: {
      label: 'VITRINE DE PORTFÓLIO',
      heading: 'Jogos &amp; Projetos Lançados',
      desc: 'Sucessos comerciais mobile, lançamentos na Steam, indies premiados, ferramentas de animação VR e protótipos acelerados por IA. Clique em qualquer projeto para ver detalhes, capturas de tela e gameplay.',
      filterAll: 'Todos os Projetos',
      filterSteam: 'Steam &amp; PC',
      filterMobile: 'Sucessos Mobile',
      filter67bits: 'Trailers 67 Bits',
      filterAward: 'Premiados',
      filterAiVr: 'IA &amp; VR Tech'
    },
    cards: {
      aiTag: 'IA',
      noAiTag: 'Sem IA',
      viewDetails: 'Ver Detalhes do Projeto',
      detailsBtn: 'Detalhes',
      watchGameplay: 'Ver Gameplay',
      openSteam: 'Abrir na Steam',
      openAndroid: 'Google Play',
      openIos: 'App Store',
      watchVideo: 'Assistir Vídeo de Gameplay',
      prototypePreserved: 'Protótipo &amp; Teste Preservados:',
      roleLabel: 'CARGO',
      metricLabel: 'IMPACTO / MÉTRICA',
      statusLabel: 'STATUS',
      overviewHeading: 'Visão Geral do Projeto',
      highlightsHeading: 'Principais Contribuições &amp; Destaques',
      awardsHeading: 'Prêmios &amp; Reconhecimentos',
      techHeading: 'Tecnologias &amp; Ferramentas',
      close: 'Fechar',
      openYoutube: 'Abrir no YouTube'
    },
    experience: {
      label: 'TRAJETÓRIA PROFISSIONAL',
      heading: 'Experiência &amp; Formação',
      desc: 'Mais de 6 anos de experiência em desenvolvimento de software e jogos, desde engenharia Full Stack e ferramentas de animação VR até liderança de produção de múltiplos títulos.',
      profTitle: 'Experiência Profissional',
      eduTitle: 'Formação &amp; Reconhecimentos',
      job1Role: 'Desenvolvedor de Jogos &amp; Vibe Coder',
      job1Date: 'Mar – Dez 2026 &bull; 10m',
      job1Desc:
        'Participei de todas as áreas de <strong>Cozy Castle</strong>, contribuindo em desenvolvimento, arte, áudio, testes, marketing e demais frentes ao longo da produção.',
      job1H1:
        'Contribuí no projeto utilizando fluxos assistidos por IA com <strong>Claude</strong>, <strong>Tripo</strong>, <strong>GPT</strong> e <strong>Suno</strong>.',
      job1H2:
        'Participei da programação de gameplay, geração de arte 3D, áudio/música, QA, marketing e lançamento na Steam.',
      job2Role: 'Lead Developer',
      job2Date: '2023 – 2026 &bull; 3a 2m',
      job2Desc:
        'Liderei a produção ponta a ponta de jogos em planejamento, gestão de equipe, arquitetura de sistemas core, templates reutilizáveis, otimização de performance, escala e analytics.',
      job2H1: 'Lancei <strong>80+ jogos</strong> com mais de <strong>2M+ de downloads combinados</strong>.',
      job2H2:
        'Entreguei títulos para grandes publishers como <strong>YSO Corp, Moonee, BoomBit, Playcus e Google Play Pass</strong>.',
      job2H3:
        'Arquitetei templates escaláveis e pipelines de produção para acelerar as entregas do estúdio mantendo alta qualidade.',
      job3Role: 'QA / Desenvolvedor Técnico',
      job3Date: '2022 – 2023 &bull; 1a 3m',
      job3Desc:
        'Responsável por testes de garantia de qualidade e desenvolvimento de ferramentas técnicas para pipelines de animação de Digital Humans em PC/VR.',
      job3H1:
        'Criei e executei testes de qualidade, direcionando uma equipe de animadores com base nos resultados de QA.',
      job3H2:
        'Auxiliei na criação de ferramentas internas de animação, fornecendo feedback técnico e guiando a equipe até as metas de entrega.',
      job4Role: 'Desenvolvedor Full Stack',
      job4Date: '2019 – 2020 &bull; 7m',
      job4Desc:
        'Mantive e aprimorei sistemas web e backend em produção, com foco em confiabilidade e integridade de dados.',
      job4H1: 'Resolvi bugs críticos, entreguei melhorias no sistema e gerenciei bancos de dados relacionais.',
      degreeLabel: 'GRADUAÇÃO',
      degreeTitle: 'Desenvolvimento de Jogos',
      degreeDate: '2017 – 2019 &bull; 2a 6m',
      degreeDesc:
        'Formação completa em programação de jogos, game design, planejamento e produção usando <strong>Unity, Unreal Engine e Construct</strong>.',
      awardsLabel: 'PRÊMIOS &amp; EDITAIS',
      award1Desc: 'Vencedor — <em>My Zombie World</em> (Lead Developer)',
      award2Desc: 'Vencedor — <em>Kain Cobra</em> (Lead Developer)',
      award3Desc: 'Seleção Oficial — <em>Kain Cobra</em>',
      projectSingular: 'projeto relacionado',
      projectPlural: 'projetos relacionados',
      noProjectsBadge: 'Sistemas internos',
      viewProjects: 'Ver projetos relacionados',
      hideProjects: 'Ocultar projetos',
      relatedHeading: 'PROJETOS RELACIONADOS',
      noProjectsEmpty: 'Esta experiência foi focada em sistemas web e backend internos, sem jogos públicos no portfólio.'
    },
    skills: {
      label: 'EXPERTISE TÉCNICA',
      heading: 'Softwares, Engines &amp; Pipelines de IA',
      desc: 'Fluência testada em produção com engines de jogos, ferramentas de publicação mobile e PC, e fluxos modernos com agentes de IA.',
      cat1Tag: '01 / ENGINES &amp; CÓDIGO',
      cat1Title: 'Engines de Jogos &amp; Programação',
      levelExpert: 'Especialista',
      levelProficient: 'Proficiente',
      csharpLabel: 'C# &amp; Arquitetura de Jogos',
      cat2Tag: '02 / PLATAFORMAS &amp; FERRAMENTAS',
      cat2Title: 'Build, Publicação &amp; Fluxo de Trabalho',
      gitDesc: 'Controle de Versão &amp; Fluxos em Equipe',
      xcodeDesc: 'Builds iOS, Assinatura &amp; App Store',
      androidDesc: 'SDKs, Profiling &amp; APK/AAB',
      playDesc: 'LiveOps, Play Pass &amp; Lançamentos',
      steamDesc: 'Publicação PC &amp; Pipelines da Loja',
      analyticsTitle: 'Analytics &amp; Profiling',
      analyticsDesc: 'Telemetria, Escala &amp; Otimização',
      cat3Tag: '03 / AGENTES DE IA &amp; AUTOMAÇÃO',
      cat3Title: 'Modelos de IA, Agentes &amp; Pipelines de Produção',
      cat3Desc:
        'Experiência na integração de LLMs modernos, agentes autônomos de código e ferramentas 3D generativas diretamente em pipelines reais de desenvolvimento — transformando conceitos em protótipos jogáveis em dias e acelerando produções completas para Steam e mobile.',
      claudeDesc:
        'Planejamento de arquitetura, geração de sistemas C# / Unity, refatoração e fluxos agênticos de código (Claude Code &amp; integrações MCP).',
      geminiDesc:
        'Raciocínio multimodal, iteração de design, documentação e fluxos agênticos em IDE para entrega rápida de features.',
      gptDesc:
        'Prototipagem, scripts de shaders/ferramentas, apoio em narrativa e design de quests, e geração automatizada de testes de QA.',
      agentsTitle: 'Agentes de IA &amp; Meshy AI',
      agentsDesc:
        'Orquestração de ferramentas multi-agente de código, Meshy AI (geração de assets 3D) e prompts customizados para lançar mais rápido — comprovado em <strong>Cozy Castle</strong> (Steam).'
    },
    contact: {
      label: 'VAMOS TRABALHAR JUNTOS',
      heading: 'Entre em Contato',
      lead: 'Procurando um <strong>Lead Game Developer</strong>, <strong>Engenheiro Unity/C# Sênior</strong> ou alguém que conecte a produção tradicional de jogos a <strong>pipelines modernos com agentes de IA</strong>? Vamos conversar.',
      emailLabel: 'E-MAIL DIRETO',
      copyBtn: 'Copiar E-mail',
      copiedBtn: 'Copiado!',
      sendBtn: 'Enviar E-mail',
      modalLabel: 'ENVIAR E-MAIL',
      modalTitle: 'Escolha como enviar',
      modalGmail: 'Abrir no Gmail',
      modalGmailSub: 'Escrever no Gmail web',
      modalOutlook: 'Abrir no Outlook',
      modalOutlookSub: 'Escrever no Outlook web',
      modalDefault: 'App de E-mail Padrão',
      modalDefaultSub: 'Abrir cliente de e-mail do sistema',
      modalCopy: 'Copiar Endereço de E-mail',
      modalCopySub: 'Copiar para a área de transferência',
      openToLabel: 'DISPONÍVEL PARA',
      openToDesc:
        'Vagas Full-Time, Lead / Senior Unity Dev, Consultoria Técnica, Produção de Jogos com IA',
      steamLabel: 'PÁGINA STEAM EM DESTAQUE',
      steamLink: 'Dungeon Chess na Steam &nearr;'
    },
    footer: {
      copyright: '&copy; 2026 Gerson Bello de Goes Filho. Criado para oportunidades profissionais na indústria de jogos.',
      email: 'E-mail'
    },
    games: {
      'cozy-castle': {
        platform: 'PC (Steam) · Android · iOS',
        metric: 'Steam, Android & iOS',
        status: 'Disponível Agora — Steam, Android & iOS',
        role: 'Desenvolvedor / Arquiteto de Pipeline de IA',
        description:
          'Um diorama de castelo feito à mão para cuidar como um pequeno mundo num pote — cômodos aconchegantes, estações que mudam e a companhia tranquila de visitantes de passagem. Sem cronômetros, sem pressão, apenas um lugar calmo para chamar de seu, com modo Live Wallpaper para Windows. Disponível agora na Steam, Android e iOS.',
        highlights: [
          'Lançado na Steam (Acesso Antecipado), Google Play (Android) e App Store (iOS): construa e decore uma torre de castelo vertical andar por andar, sem cronômetros ou estados de derrota.',
          'Diorama vivo com personalização de personagens, roupas desbloqueáveis, visitantes errantes, criaturinhas ambientais e estações/clima dinâmicos.',
          'Modo Live Wallpaper nativo para Windows (Ctrl+Alt+W) que roda seu castelo vivo diretamente atrás dos ícones da área de trabalho.',
          'Originado como um protótipo interativo de diorama em 1 semana (preservado no vídeo e galeria) feito com Claude + Meshy AI antes de evoluir para o lançamento completo multiplataforma.'
        ],
        prototypeNote:
          'O vídeo de gameplay e a última captura da galeria preservam o teste de protótipo original de 1 semana que deu início ao Cozy Castle antes de evoluir para o lançamento completo na Steam, Android e iOS.',
        videoLabel: 'Ver Trailer Oficial',
        videos: [
          { id: 'DeOLDEoipVA', label: 'Ver Trailer Oficial' },
          { id: 'n5x9esaqOX4', label: 'Ver Teste de Protótipo (1 Semana)' }
        ],
        badgeText: 'STEAM · ANDROID · IOS'
      },
      'island-scavenger': {
        metric: '+300K Downloads · 6K+ Avaliações',
        status: 'No Ar — Android, iOS & PC',
        role: 'Lead Developer / Level Designer / Quest Designer',
        description:
          'Título de aventura e exploração de alto desempenho lançado para Android, iOS e Google Play Games no PC. Liderei a engenharia core de gameplay, arquitetura de níveis e sistemas de progressão de quests.',
        highlights: [
          'Ultrapassou 300.000+ downloads e 6.000+ avaliações na Google Play (4.1★, 5.75K avaliações) e na App Store iOS (4.6★, 274 avaliações).',
          'Liderei sistemas core de gameplay, mecânicas de coleta de recursos e balanceamento de progressão.',
          'Projetei níveis de ilhas e cadeias de quests otimizados para retenção e performance fluida no mobile.'
        ],
        badgeText: '300K+ DOWNLOADS'
      },
      'dungeon-chess': {
        platform: 'PC — Steam (Início de 2027)',
        metric: 'Página Steam no Ar',
        status: 'Em Desenvolvimento — Steam',
        role: 'Criador / Desenvolvedor Solo',
        description:
          'Experiência tática de xadrez dungeon-crawler em desenvolvimento solo ativo para PC na Steam. Combina combate tático em grid, habilidades de classe (Mago, Guerreiro, Arqueiro) e encontros guiados por dado D20.',
        highlights: [
          'Desenvolvimento solo ponta a ponta: combate tático em grid, sistema de magias/habilidades, mecânicas de D20 e UI.',
          'Configuração completa da página na Steamworks, pipeline de builds e suporte a controles/resoluções de PC.',
          'Apresentação em pixel-art customizada com efeitos de status (Queimadura, Gelo) e IA inimiga por turnos.'
        ],
        badgeText: 'PÁGINA STEAM NO AR'
      },
      'my-zombie-world': {
        metric: '+175K Downloads · Play Pass',
        status: 'No Ar — Google Play Pass',
        role: 'Lead Developer',
        description:
          'Título premiado de ação e sobrevivência em destaque no Google Play Pass. Conduzi a arquitetura técnica, loops de gameplay, otimização e entrega multiplataforma.',
        highlights: [
          'Vencedor do Google Play Indie Games Fund 2023 e destaque no Google Play Pass.',
          'Alcançou 175.000+ downloads na Google Play Mobile e PC.',
          'Liderei a arquitetura core, loops de combate/sobrevivência, otimização de memória e analytics em produção.'
        ],
        badgeText: 'PRÊMIO GOOGLE PLAY',
        awards: ['Vencedor — Google Play Indie Games Fund 2023']
      },
      'kain-cobra': {
        metric: '+10K Downloads',
        status: 'Lançado — Mobile & PC',
        role: 'Lead Developer',
        description:
          'Jogo indie de ação reconhecido pela crítica, selecionado para o Panorama Brasil na Gamescom Latam 2024 e premiado pelo Edital de Games da Rio Filme.',
        highlights: [
          'Seleção Oficial na Gamescom Latam 2024 — Panorama Brasil.',
          'Premiado pelo Edital de Games da Rio Filme para produção indie.',
          'Liderei a engenharia em Unity/C# tanto para Mobile (Google Play) quanto PC (itch.io).'
        ],
        badgeText: 'GAMESCOM LATAM 2024',
        awards: ['Vencedor — Edital Rio Filme Games', 'Gamescom Latam 2024 — Panorama Brasil']
      },
      'alien-takeover': {
        metric: '+30K Downloads',
        status: 'Lançado — Google Play',
        role: 'Lead Developer',
        description:
          'Jogo de ação sci-fi acelerado desenvolvido para mobile e PC. Liderei sistemas de gameplay, ajuste de performance e integração de analytics.',
        highlights: [
          'Alcançou 30.000+ downloads na Google Play (Mobile & PC).',
          'Desenvolvi combate responsivo, progressão de ondas e sistemas de upgrade.',
          'Integrei telemetria/analytics e otimizei a taxa de quadros em dispositivos Android intermediários.'
        ],
        badgeText: '30K+ DOWNLOADS'
      },
      tomatohead: {
        metric: 'Projeto Solo',
        status: 'Build Jogável para PC',
        role: 'Criador / Desenvolvedor Solo',
        description:
          'Jogo original para PC desenvolvido solo do conceito à build jogável, destacando game feel, mecânicas de personagem e produção independente completa.',
        highlights: [
          'Projetei e programei solo todos os controles do personagem, mecânicas e interações de nível.',
          'Foco em game feel preciso, feedback responsivo e identidade visual divertida.'
        ],
        badgeText: 'PC DEV SOLO'
      },
      'digital-humans': {
        metric: 'Tech de Animação & QA',
        status: 'Pipeline de Produção — Avataris',
        role: 'Desenvolvedor Técnico (Ferramentas de Animação) & QA',
        description:
          'Desenvolvimento técnico de ferramentas internas de animação e pipelines de QA para humanos digitais realistas em PC/VR, orientando equipes de animadores em fidelidade visual e técnica.',
        highlights: [
          'Construí ferramentas internas de animação na Unity para agilizar rigging e fluxos de playback.',
          'Responsável pelos pipelines de QA para humanos digitais em PC/VR, coordenando diretamente com a equipe de animação.'
        ],
        badgeText: 'PC / VR TECH'
      },
      'fury-fists': {
        metric: 'Vitrine 67 Bits',
        status: 'Lançado — Mobile (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Brawler mobile em primeira pessoa desenvolvido na 67 Bits, com cenários destrutíveis, combate de socos/chutes e seleção de cartas de upgrade estilo roguelite.',
        highlights: [
          'Desenvolvi controles responsivos de combate em primeira pessoa, feedback de impacto e física de objetos destrutíveis em Unity/C#.',
          'Implementei seleção de cartas de upgrade durante a partida (Super Kick, Punch Power) e progressão de ondas de inimigos.'
        ],
        badgeText: 'TRAILER 67 BITS'
      },
      'hexa-siege': {
        metric: 'Vitrine 67 Bits',
        status: 'Lançado — Mobile (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Jogo tático de defesa em grid hexagonal e fusão de esquadrões desenvolvido na 67 Bits, onde jogadores posicionam magos, cavaleiros e arqueiros para cercar torres inimigas.',
        highlights: [
          'Implementei posicionamento em grid hexagonal, lógica de arrastar e fundir unidades e combate automatizado em Unity/C#.',
          'Ajustei ritmo de ondas, sinergias de unidades e performance mobile para rodar suavemente a 60 FPS.'
        ],
        badgeText: 'TRAILER 67 BITS'
      },
      'sort-pizza-store': {
        metric: 'Vitrine 67 Bits',
        status: 'Lançado — Mobile (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Puzzle casual satisfatório onde jogadores organizam e montam fatias de pizza em bandejas para atender pedidos de clientes, criado com feedback tátil na 67 Bits.',
        highlights: [
          'Desenvolvi mecânicas de organização de fatias em grid, combos automáticos e feedback visual/sonoro envolvente.',
          'Estruturei progressão de níveis reutilizável e eventos de analytics para testes rápidos com publishers.'
        ],
        badgeText: 'TRAILER 67 BITS'
      },
      'board-tycoon': {
        metric: 'Vitrine 67 Bits',
        status: 'Lançado — Mobile (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Jogo tycoon de tabuleiro e roleta da sorte com progressão por casas, economia de moedas e recompensas de minigames, desenvolvido na 67 Bits.',
        highlights: [
          'Arquitetei movimentação no tabuleiro, roleta Lucky Spin e sistemas de upgrade de construção de cidade.',
          'Otimizei responsividade de UI e efeitos de partículas para ampla compatibilidade em Android e iOS.'
        ],
        badgeText: 'TRAILER 67 BITS'
      },
      'bee-factory-empire': {
        metric: 'Vitrine 67 Bits',
        status: 'Lançado — Mobile (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Simulador idle de fábrica de mel onde jogadores expandem colmeias, desbloqueiam abelhas operárias e escalam cadeias de produção, feito na 67 Bits.',
        highlights: [
          'Engenharia de matemática escalável de economia idle, expansão de grid hexagonal e IA automatizada de operárias.',
          'Entreguei onboarding polido e integração de monetização/analytics para campanhas de UA de publishers.'
        ],
        badgeText: 'TRAILER 67 BITS'
      },
      'knife-n-run': {
        metric: '50K+ Downloads · 3.8★',
        status: 'No Ar — Google Play (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Runner arcade acelerado onde jogadores fatiam frutas e atravessam portais de upgrade para evoluir sua lâmina, criado na 67 Bits.',
        highlights: [
          'Ultrapassou 50.000+ downloads na Google Play com avaliação de 3.8★ (182 avaliações).',
          'Implementei controles fluidos de runner, feedback dinâmico de corte de malha e upgrades de arma por portais.',
          'Construí trechos modulares de fase para iteração rápida e alta retenção em sessões curtas.'
        ],
        badgeText: '50K+ DOWNLOADS'
      },
      'dragon-evolution': {
        metric: 'Vitrine 67 Bits',
        status: 'Lançado — Mobile (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Jogo de ação em arena de evolução de criaturas onde jogadores caçam, crescem e evoluem um dragão multi-segmentado em arenas de grid, desenvolvido na 67 Bits.',
        highlights: [
          'Programei movimento procedural de criatura multi-segmentada, estágios de crescimento e IA de combate em arena.',
          'Balanceei curvas de progressão e transições visuais de evolução para alto engajamento.'
        ],
        badgeText: 'TRAILER 67 BITS'
      },
      'stickman-wars': {
        metric: 'Vitrine 67 Bits',
        status: 'Lançado — Mobile (67 Bits)',
        role: 'Lead Developer — 67 Bits',
        description:
          'Jogo de arco e flecha e combate stickman baseado em física com plataformas destrutíveis e knockbacks ragdoll, desenvolvido na 67 Bits.',
        highlights: [
          'Desenvolvi mira de trajetória 2D, reações físicas ragdoll e arenas repletas de perigos.',
          'Entreguei gameplay leve e responsivo ajustado para sessões mobile instantâneas.'
        ],
        badgeText: 'TRAILER 67 BITS'
      }
    }
  }
};

function detectInitialLanguage() {
  // 1. Check URL query parameter (?lang=pt-BR or ?lang=en)
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang) {
      const normalized = urlLang.toLowerCase();
      if (normalized.startsWith('pt')) return 'pt-BR';
      if (normalized.startsWith('en')) return 'en';
    }
  } catch {
    // Ignore URL parsing errors
  }

  // 2. Check saved user preference in localStorage
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  // 3. Auto-detect from browser / OS language settings
  const browserLangs =
    Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || 'en'];

  for (const lang of browserLangs) {
    if (!lang) continue;
    const lower = lang.toLowerCase();
    if (lower.startsWith('pt')) return 'pt-BR';
    if (lower.startsWith('en')) return 'en';
  }

  return 'en';
}

let currentLang = detectInitialLanguage();

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function t(key) {
  const val = getNestedValue(TRANSLATIONS[currentLang], key);
  if (val !== undefined) return val;
  const fallback = getNestedValue(TRANSLATIONS.en, key);
  return fallback !== undefined ? fallback : key;
}

function getLocalizedGame(game) {
  if (currentLang === 'en') return game;
  const overrides = TRANSLATIONS[currentLang]?.games?.[game.id];
  if (!overrides) return game;

  return {
    ...game,
    platform: overrides.platform || game.platform,
    metric: overrides.metric || game.metric,
    status: overrides.status || game.status,
    role: overrides.role || game.role,
    description: overrides.description || game.description,
    highlights: overrides.highlights || game.highlights,
    prototypeNote: overrides.prototypeNote !== undefined ? overrides.prototypeNote : game.prototypeNote,
    videoLabel: overrides.videoLabel || game.videoLabel,
    videos: overrides.videos || game.videos,
    awards: overrides.awards || game.awards,
    badge: overrides.badgeText ? { ...game.badge, text: overrides.badgeText } : game.badge
  };
}

function applyTranslations() {
  document.documentElement.lang = currentLang;

  // Update <title> and <meta name="description">
  document.title = t('meta.title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', t('meta.description'));
  }

  // Plain text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated !== undefined) {
      el.textContent = translated;
    }
  });

  // HTML nodes (for strings with <strong>, <em>, &amp;, &bull;, etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const translated = t(key);
    if (translated !== undefined) {
      el.innerHTML = translated;
    }
  });

  // Title attributes
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const translated = t(key);
    if (translated !== undefined) {
      el.setAttribute('title', translated);
    }
  });

  // Aria-label attributes
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const translated = t(key);
    if (translated !== undefined) {
      el.setAttribute('aria-label', translated);
    }
  });

  // Update language switcher active buttons
  document.querySelectorAll('[data-lang-switch]').forEach(btn => {
    const isActive = btn.getAttribute('data-lang-switch') === currentLang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function setLanguage(lang, persist = true) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  currentLang = lang;
  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }
  applyTranslations();
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function initLanguageSwitcher() {
  document.querySelectorAll('[data-lang-switch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-switch');
      if (lang && lang !== currentLang) {
        setLanguage(lang, true);
      }
    });
  });

  applyTranslations();
}

window.I18N = {
  t,
  getLocalizedGame,
  setLanguage,
  getCurrentLang: () => currentLang,
  initLanguageSwitcher,
  applyTranslations
};

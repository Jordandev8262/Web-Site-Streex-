export const nav = [
  { label: "Accueil", href: "/" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Contact", href: "/contact" },
  { label: "À propos", href: "/agence" },
  { label: "Streex", href: "/agence" },
];

export const scopes = [
  { id: "tout", label: "Tous les sujets" },
  { id: "communication", label: "Communication" },
  { id: "marketing", label: "Marketing" },
  { id: "ia", label: "Intelligence artificielle" },
  { id: "realisations", label: "Réalisations" },
];

export const popular = [
  "identité visuelle",
  "campagne social",
  "google ads",
  "agent IA",
  "refonte de site",
  "branding",
  "newsletter",
  "studio photo",
];

export const categories = [
  {
    title: "Communication",
    href: "/services/communication",
    count: "Identité, contenus, sites",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Marketing",
    href: "/services/marketing",
    count: "Acquisition & croissance",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Intelligence artificielle",
    href: "/services/intelligence-artificielle",
    count: "Agents, flux, production",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Branding",
    href: "/recherche?q=branding",
    count: "Systèmes de marque",
    image:
      "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Social & contenu",
    href: "/recherche?q=social",
    count: "Formats qui circulent",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Campagnes",
    href: "/recherche?q=campagne",
    count: "Du brief au média",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=80",
  },
];

export const trends = [
  "lancement de produit",
  "personal branding",
  "publicité vidéo",
  "chatbot service client",
  "stratégie linkedin",
  "landing page",
  "naming",
  "reporting ia",
  "influence",
  "e-mailing",
];

export const works = [
  {
    slug: "atelier-nori",
    title: "Atelier Nori — système de marque",
    client: "Atelier Nori",
    category: "Communication",
    type: "communication",
    tags: ["identité", "branding", "direction artistique"],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Une maison de céramique passe d'une image artisanale floue à un système de marque reconnu en boutique et en ligne.",
    challenge:
      "Le savoir-faire était réel, mais chaque support racontait une histoire différente. Le site, les étiquettes et les réseaux ne se parlaient pas.",
    approach:
      "Audit de marque, plateforme verbale, direction artistique et déclinaison sur packaging, site et social. Un guide court, utilisable par l'équipe interne.",
    result: "Une marque cohérente sur tous les points de contact, prête à ouvrir une deuxième ville.",
    metrics: [
      { value: "6 sem.", label: "de la recherche au site" },
      { value: "48", label: "supports alignés" },
      { value: "1", label: "système, toute l'équipe" },
    ],
  },
  {
    slug: "lumen-banque",
    title: "Lumen — campagne d'acquisition",
    client: "Lumen",
    category: "Marketing",
    type: "marketing",
    tags: ["campagne", "acquisition", "paid"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Une néobanque professionnelle voulait des leads qualifiés sans diluer son positionnement premium.",
    challenge:
      "Les campagnes précédentes ramenaient du volume, pas des décideurs. Le message parlait produit, pas problème.",
    approach:
      "Repositionnement de l'offre, landing pages par persona, media mix Search et LinkedIn, et un scoring des leads branché au CRM.",
    result: "Un tunnel plus court, des commerciaux qui n'appellent plus des curieux.",
    metrics: [
      { value: "3", label: "personas, 3 pages" },
      { value: "−32%", label: "de coût par lead utile" },
      { value: "14 j", label: "pour le premier test" },
    ],
  },
  {
    slug: "volt-mobilite",
    title: "Volt — agent de relation client",
    client: "Volt Mobilité",
    category: "Intelligence artificielle",
    type: "ia",
    tags: ["agent ia", "service client", "workflows"],
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Un opérateur de mobilité urbaine délègue les questions répétitives à un agent, sans perdre le ton de la marque.",
    challenge:
      "Le support saturait aux heures de pointe. Les réponses variaient selon l'agent humain, et la base de connaissance était éparpillée.",
    approach:
      "Agent conversationnel entraîné sur les procédures réelles, escalade vers un humain, et tableau de bord des motifs de contact.",
    result: "Les équipes traitent les cas sensibles. Le reste est répondu dans le ton Volt, 24h/24.",
    metrics: [
      { value: "70%", label: "de demandes traitées seules" },
      { value: "1", label: "base de connaissance" },
      { value: "24/7", label: "sans équipe de nuit" },
    ],
  },
  {
    slug: "casa-verde",
    title: "Casa Verde — social & contenu",
    client: "Casa Verde",
    category: "Communication",
    type: "communication",
    tags: ["social", "contenu", "campagne"],
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Une marque food réinvente son calendrier éditorial pour sortir du flux générique.",
    challenge: "Publier souvent ne créait plus d'attention. Les visuels se ressemblaient d'une semaine à l'autre.",
    approach:
      "Ligne éditoriale, studio de formats, et production assistée pour décliner une idée en dix déclinaisons sans perdre la direction artistique.",
    result: "Un rythme tenable par une équipe de deux, avec une signature visuelle reconnaissable.",
    metrics: [
      { value: "12", label: "formats récurrents" },
      { value: "2", label: "personnes côté client" },
      { value: "1", label: "direction artistique" },
    ],
  },
  {
    slug: "nord-atelier",
    title: "Nord Atelier — site & prise de rendez-vous",
    client: "Nord Atelier",
    category: "Communication",
    type: "communication",
    tags: ["refonte de site", "landing page"],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Un studio d'architecture d'intérieur remplace une vitrine figée par un site qui prend des rendez-vous.",
    challenge: "Le portfolio était beau et muet. Les prospects écrivaient sur Instagram, puis disparaissaient.",
    approach: "Architecture de contenu, cas clients filtrables, et parcours de brief en quatre questions.",
    result: "Les demandes arrivent qualifiées, avec budget et délai déjà posés.",
    metrics: [
      { value: "4", label: "questions de brief" },
      { value: "1", label: "parcours, mobile d'abord" },
      { value: "0", label: "allers-retours inutiles" },
    ],
  },
  {
    slug: "helix-sante",
    title: "Helix — contenu SEO",
    client: "Helix Santé",
    category: "Marketing",
    type: "marketing",
    tags: ["seo", "contenu", "stratégie"],
    image:
      "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Une clinique privée structure son expertise en un média utile, relu par les praticiens.",
    challenge: "Des articles existaient, sans sujet prioritaire ni relecture médicale fiable.",
    approach: "Carte de sujets, gabarits, circuit de validation, et production assistée relue par un expert métier.",
    result: "Un calendrier éditorial que l'équipe médicale peut tenir.",
    metrics: [
      { value: "40", label: "sujets priorisés" },
      { value: "1", label: "circuit de validation" },
      { value: "SEO", label: "branché à l'offre" },
    ],
  },
  {
    slug: "mira-beaute",
    title: "Mira — studio de campagnes",
    client: "Mira",
    category: "Marketing",
    type: "marketing",
    tags: ["campagne", "publicité", "branding"],
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Une marque beauté lance une collection avec une campagne pensée pour le magasin et le feed.",
    challenge: "Le shooting et les ads vivaient dans deux mondes. Rien n'était réutilisable.",
    approach: "Direction de campagne unique, déclinaisons paid, retail et social depuis les mêmes visuels.",
    result: "Une collection lisible partout, sans reshooting de dernière minute.",
    metrics: [
      { value: "1", label: "direction de campagne" },
      { value: "18", label: "déclinaisons média" },
      { value: "3", label: "marchés, même système" },
    ],
  },
  {
    slug: "kora-industrie",
    title: "Kora — workflows commerciaux",
    client: "Kora Industrie",
    category: "Intelligence artificielle",
    type: "ia",
    tags: ["workflows", "crm", "agent ia"],
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Un fabricant B2B arrête de ressaisir les demandes entre la boîte mail et le CRM.",
    challenge: "Chaque devis commençait par copier-coller. Les relances dépendaient de la mémoire de chacun.",
    approach: "Flux qui classe les e-mails, préremplit le CRM, propose une relance, et laisse l'humain valider.",
    result: "Les commerciaux vendent. Le suivi ne dépend plus d'un tableur personnel.",
    metrics: [
      { value: "0", label: "ressaisie évitable" },
      { value: "1", label: "file de validation" },
      { value: "CRM", label: "toujours à jour" },
    ],
  },
  {
    slug: "orbite-media",
    title: "Orbite — personal branding",
    client: "Orbite",
    category: "Communication",
    type: "communication",
    tags: ["personal branding", "linkedin", "contenu"],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Le dirigeant d'un groupe média prend la parole sans devenir un compte générique.",
    challenge: "Les posts étaient délégués et sonnaient faux. L'audience ne reconnaissait pas la personne.",
    approach: "Ligne de voix, banque d'angles, et rituel d'enregistrement de 45 minutes par semaine.",
    result: "Une présence tenue par le dirigeant, produite sans y passer ses soirées.",
    metrics: [
      { value: "45 min", label: "d'enregistrement / semaine" },
      { value: "8", label: "angles récurrents" },
      { value: "1", label: "voix, pas un comité" },
    ],
  },
  {
    slug: "selva-retail",
    title: "Selva — pilotage marketing",
    client: "Selva",
    category: "Intelligence artificielle",
    type: "ia",
    tags: ["reporting ia", "pilotage", "marketing"],
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Un réseau de boutiques lit enfin ses campagnes sans attendre la fin du mois.",
    challenge: "Cinq outils, cinq vérités. La réunion marketing commençait par réconcilier des chiffres.",
    approach: "Tableau unique, alertes sur les écarts, et résumé rédigé chaque lundi pour l'équipe.",
    result: "Les décisions se prennent sur les mêmes nombres, le lundi matin.",
    metrics: [
      { value: "5 → 1", label: "sources réunies" },
      { value: "Lundi", label: "un résumé actionnable" },
      { value: "0", label: "export manuel" },
    ],
  },
  {
    slug: "brume-hotel",
    title: "Brume — lancement",
    client: "Brume Hôtels",
    category: "Marketing",
    type: "marketing",
    tags: ["lancement de produit", "campagne", "newsletter"],
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Une maison d'hôtes ouvre une aile nouvelle avec une campagne locale précise.",
    challenge: "Le budget média était court. Il fallait remplir des dates, pas faire du bruit partout.",
    approach: "Offre d'ouverture, séquence e-mail, ads géolocalisées et partenariats de quartier.",
    result: "Les premières semaines sont réservées avant l'ouverture des portes.",
    metrics: [
      { value: "1", label: "offre, pas dix messages" },
      { value: "Local", label: "média concentré" },
      { value: "J-30", label: "calendrier tenu" },
    ],
  },
  {
    slug: "alto-studio",
    title: "Alto — production assistée",
    client: "Alto Studio",
    category: "Intelligence artificielle",
    type: "ia",
    tags: ["production", "agent ia", "direction artistique"],
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Une équipe créative interne produit plus de variantes sans abaisser la barre visuelle.",
    challenge: "Les allers-retours avec les outils d'IA cassaient la charte. Chaque personne avait sa méthode.",
    approach: "Kit de prompts, modèles validés par la DA, et revue humaine obligatoire avant diffusion.",
    result: "L'IA accélère les esquisses. La direction artistique garde le dernier mot.",
    metrics: [
      { value: "1", label: "charte appliquée" },
      { value: "Revue", label: "humaine systématique" },
      { value: "×3", label: "de pistes en atelier" },
    ],
  },
];

export const videos = [
  {
    id: 1,
    title: "Candela",
    kicker: "Magnific Originals",
    description: "Présenté aux Cannes Lions 2026, Candela est un drame romantique se déroulant sur deux époques. C'est le premier Magnific Original produit en interne.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop",
    videoUrl: "#",
  },
  {
    id: 2,
    title: "Puma X Magnific",
    kicker: "Collaboration Creative",
    description: "Publicité pour la nouvelle collection hybride combinant performance sportive et style urbain d'avant-garde.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "#",
  },
  {
    id: 3,
    title: "The Silent Sea",
    kicker: "Science Fiction",
    description: "Un voyage visuel explorant les profondeurs de l'espace et les mystères de la conscience humaine à travers l'IA.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop",
    videoUrl: "#",
  },
  {
    id: 4,
    title: "Urban Pulse",
    kicker: "Documentaire",
    description: "Capturer l'énergie brute des métropoles mondiales à travers le regard de créateurs numériques locaux.",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "#",
  },
];

export const services = [
  {
    slug: "communication",
    type: "communication",
    kicker: "Communication digitale",
    title: "Une marque claire, sur tous les écrans",
    text: "Streex conçoit l'image, les mots et les supports qui font reconnaître une entreprise avant même qu'elle se présente.",
    image:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1600&q=80",
    offers: [
      {
        id: "identite",
        title: "Identité de marque",
        text: "Plateforme de marque, naming, logo, système visuel et guide utilisable par vos équipes.",
      },
      {
        id: "da",
        title: "Direction artistique",
        text: "Campagnes, shootings, motion et déclinaisons. Une signature, pas une succession de fichiers.",
      },
      {
        id: "contenus",
        title: "Contenus & social",
        text: "Ligne éditoriale, calendrier et production. Des formats tenables, pas un flux épuisant.",
      },
      {
        id: "sites",
        title: "Sites & landing pages",
        text: "Sites vitrines, pages de campagne et parcours de prise de contact pensés pour convertir.",
      },
    ],
  },
  {
    slug: "marketing",
    type: "marketing",
    kicker: "Marketing",
    title: "De l'attention à la demande qualifiée",
    text: "Streex relie le message, les canaux et la mesure. Chaque euro média doit ramener une conversation utile.",
    image:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1600&q=80",
    offers: [
      {
        id: "acquisition",
        title: "Stratégie d'acquisition",
        text: "Offre, personas, tunnel et priorités. On choisit peu de leviers et on les tient.",
      },
      {
        id: "paid",
        title: "Campagnes paid",
        text: "Search, social et retargeting. Créas, enchères et pages d'arrivée dans le même brief.",
      },
      {
        id: "seo",
        title: "SEO & contenu",
        text: "Sujets qui correspondent à la demande réelle, pages qui rankent et qui vendent.",
      },
      {
        id: "crm",
        title: "CRM & automation",
        text: "Scénarios, scoring et relances. Le suivi ne dépend plus de la mémoire de l'équipe.",
      },
    ],
  },
  {
    slug: "intelligence-artificielle",
    type: "ia",
    kicker: "Intelligence artificielle",
    title: "Des systèmes qui travaillent avec vos équipes",
    text: "Streex conçoit des agents et des flux utiles, branchés à vos outils, relus par des humains quand il le faut.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80",
    offers: [
      {
        id: "agents",
        title: "Agents conversationnels",
        text: "Service client, qualification, aide interne. Le ton de la marque, une escalade claire vers une personne.",
      },
      {
        id: "workflows",
        title: "Workflows automatisés",
        text: "Tri des demandes, comptes rendus, passage entre vos outils. Moins de copier-coller, plus de décisions.",
      },
      {
        id: "production",
        title: "Production assistée",
        text: "Esquisses, variantes et déclinaisons accélérées, sous la direction artistique et la validation métier.",
      },
      {
        id: "pilotage",
        title: "Pilotage prédictif",
        text: "Tableaux qui réunissent vos sources et signalent les écarts avant la fin du mois.",
      },
    ],
  },
];

export const tools = [
  {
    title: "Plateforme de marque",
    text: "Le socle : promesses, preuves, ton et système visuel.",
    href: "/services/communication",
  },
  {
    title: "Studio de contenus",
    text: "Formats récurrents pour social, site, ads et vente.",
    href: "/services/communication#contenus",
  },
  {
    title: "Campagnes paid",
    text: "Message, média et page d'arrivée dans un seul plan.",
    href: "/services/marketing#paid",
  },
  {
    title: "SEO éditorial",
    text: "Sujets prioritaires, gabarits et circuit de validation.",
    href: "/services/marketing#seo",
  },
  {
    title: "Agent de marque",
    text: "Un interlocuteur qui répond avec vos procédures.",
    href: "/services/intelligence-artificielle#agents",
  },
  {
    title: "Flux commerciaux",
    text: "De l'e-mail au CRM, avec une validation humaine.",
    href: "/services/intelligence-artificielle#workflows",
  },
  {
    title: "Sites de campagne",
    text: "Une page, une offre, un prochain pas évident.",
    href: "/services/communication#sites",
  },
  {
    title: "Pilotage",
    text: "Les chiffres de la semaine, lisibles le lundi.",
    href: "/services/intelligence-artificielle#pilotage",
  },
];

export const steps = [
  {
    n: "01",
    title: "Cadrer",
    text: "Objectif, offre, contraintes et ce qui a déjà été essayé. Un brief court, partagé.",
  },
  {
    n: "02",
    title: "Diriger",
    text: "Parti pris créatif, plan média ou architecture du système. Vous validez avant la production.",
  },
  {
    n: "03",
    title: "Produire",
    text: "Supports, campagnes ou agents. Des points fixes, pas une boîte noire.",
  },
  {
    n: "04",
    title: "Tenir",
    text: "Mesure, ajustements, passage de relais à vos équipes. Le travail reste chez vous.",
  },
];

export const plans = [
  {
    name: "Lancement",
    price: "Sur devis",
    note: "Un sujet, un livrable, une date.",
    points: [
      "Audit de présence ou de tunnel",
      "Recommandation priorisée",
      "Un chantier : marque, campagne ou prototype IA",
      "Restitution avec vos équipes",
    ],
    cta: "Demander un cadrage",
    featured: false,
  },
  {
    name: "Croissance",
    price: "Accompagnement",
    note: "L'agence dans votre rythme mensuel.",
    points: [
      "Communication et marketing suivis",
      "Production et diffusion",
      "Point de pilotage toutes les deux semaines",
      "Accès à un interlocuteur dédié",
    ],
    cta: "Parler du rythme",
    featured: true,
  },
  {
    name: "Système",
    price: "Équipe dédiée",
    note: "Quand l'IA et la marque doivent tenir ensemble.",
    points: [
      "Squad communication, média et IA",
      "Agents et flux branchés à vos outils",
      "Gouvernance, validation, transfert",
      "Comité de direction mensuel",
    ],
    cta: "Organiser un échange",
    featured: false,
  },
];

export const quotes = [
  {
    text: "On avait des prestataires partout. Streex a remis la marque, les ads et le site dans la même phrase.",
    name: "Inès Morel",
    role: "Directrice générale, Atelier Nori",
  },
  {
    text: "L'agent ne remplace pas l'équipe. Il enlève les questions qui nous empêchaient de répondre aux autres.",
    name: "Marc Elbaz",
    role: "Directeur client, Volt Mobilité",
  },
  {
    text: "Le lundi, on sait quoi couper et quoi amplifier. Avant, on attendait le tableau de fin de mois.",
    name: "Clara Benoit",
    role: "Responsable marketing, Selva",
  },
];

export const faqs = [
  {
    q: "Streex est-elle une agence ou un outil ?",
    a: "Une agence. Communication digitale, marketing et intelligence artificielle sont menés par la même équipe, avec des systèmes que vos collaborateurs peuvent reprendre.",
  },
  {
    q: "Faut-il prendre les trois expertises ?",
    a: "Non. Beaucoup de missions commencent par un seul sujet : une identité, une campagne, un agent. Le reste s'ajoute quand le premier chantier tient.",
  },
  {
    q: "Qui possède les livrables et les contenus générés ?",
    a: "Vous. Les fichiers, les accès et les contenus produits pour votre marque vous sont transmis. Streex ne les réutilise pas pour un autre client.",
  },
  {
    q: "L'IA publie-t-elle sans relecture ?",
    a: "Non. Les agents et les flux ont une étape de validation quand le sujet est sensible, commercial ou visible publiquement. La direction artistique et le métier gardent le dernier mot.",
  },
  {
    q: "Travaillez-vous avec des entreprises déjà équipées ?",
    a: "Oui. On s'insère dans vos outils — site, CRM, régie publicitaire, base documentaire — plutôt que de vous imposer une stack parallèle.",
  },
  {
    q: "Comment démarre une collaboration ?",
    a: "Par un échange de cadrage. Vous repartez avec un périmètre, un calendrier et une estimation. Rien n'est lancé sans accord écrit.",
  },
];

export const team = [
  {
    name: "Léa Marchand",
    role: "Direction de la communication",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Adam Cherif",
    role: "Stratégie marketing",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Nina Costa",
    role: "Direction artistique",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Hugo Pellier",
    role: "Systèmes & IA",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
  },
];

export const clients = [
  "Nori",
  "Lumen",
  "Volt",
  "Casa Verde",
  "Helix",
  "Mira",
  "Kora",
  "Selva",
  "Brume",
  "Alto",
];

export function getWork(slug) {
  return works.find((item) => item.slug === slug);
}

export function getService(slug) {
  return services.find((item) => item.slug === slug);
}

export function searchWorks(query, type) {
  const q = (query || "").trim().toLowerCase();
  return works.filter((item) => {
    const typeOk =
      !type ||
      type === "tout" ||
      type === "realisations" ||
      item.type === type ||
      (type === "ia" && item.type === "ia");
    if (!typeOk) return false;
    if (!q) return true;
    const haystack = [item.title, item.client, item.category, item.excerpt, ...item.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

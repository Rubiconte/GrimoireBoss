import { Character, RelationKind } from '../types/lore';

export interface DofusSeed extends Omit<Character, 'relations'> {
  relationNames: Array<{ targetName: string; label: string; kind: RelationKind }>;
}

export const DOFUS_SEEDS: DofusSeed[] = [
  // =========================================================================
  // LES SIX DOFUS PRIMORDIAUX
  // =========================================================================
  {
    id: 'dofus-emeraude',
    category: 'dofus',
    arc: 'Primordiaux',
    levelNumber: 100,
    name: 'Dofus Émeraude',
    epithet: 'Œuf d’Aerafal, Dofus Primordial de l’Air',
    portrait: './img/db/item-23002.webp',
    faction: 'Les Six Dofus Primordiaux',
    origin: 'Pondu par le dragon Aerafal',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Âge Primitif, Dispersion de l’An 130',
    quote:
      '« Né du souffle d’Aerafal, l’Émeraude insuffle la vitalité des vents à celui qui saura traverser les flammes de la forêt. »',
    summary:
      "Pondu par le dragon élémentaire Aerafal dans les premiers âges du Monde des Douze, le Dofus Émeraude est l'un des Six Dofus Primordiaux dont la puissance façonne l'équilibre même du Krosmoz. Après la chute tragique de Bolgrot en l'An 130, l'œuf vert disparut dans la nature avant de ressurgir entre les mains de figures aussi redoutables que mystérieuses.\n\nAssocié au souffle vital et à la protection, l'Émeraude est traditionnellement le premier des Six Primordiaux dont les aventuriers suivent la trace. Sa légende est indissociable de la Forêt Maléfique d'Amakna et des tourments qui y couvent loin des regards.",
    storyEntries: [
      {
        id: 'dofus-emeraude-q1',
        chapter: 'Genèse • L’An 130 & la Dispersion',
        title: 'Du Souffle d’Aerafal au Ventre de Bolgrot',
        description:
          "Créé par Aerafal, le dragon des vents, le Dofus Émeraude fut convoité dès l'aube du monde. En l'An 130, le dragon rebelle Bolgrot réunit les Six Dofus avant de périr dans son duel déchirant contre le chevalier Iop Rykke Errel. Libéré des entrailles de la bête, l'Émeraude s'évanouit dans la nature, jusqu'à ce que son éclat n'attire un guerrier brisé par le deuil.",
        unlockLevel: 50,
      },
      {
        id: 'dofus-emeraude-q2',
        chapter: 'Enquête • Marécages & Plaines de Cania',
        title: 'Les Écailles Volées & les Bandits de Cania',
        description:
          "Au fond des Marécages Nauséabonds, la sorcière Mériana révèle que la trace de l'Émeraude passe par trois fragments de mémoire et par les bandits les plus recherchés de Cania : Edasse le Trouble-Fête, Eratz le Revendicateur et Nomekop le Crapoteur. En récupérant leurs écailles et en plongeant dans la légende des Dofus, l'aventurier découvre que la Forêt Maléfique n'est pas maudite par hasard.",
        unlockLevel: 80,
      },
      {
        id: 'dofus-emeraude-q3',
        chapter: 'Révélation • La Forêt Maléfique',
        title: 'La Tragédie de Goultard, Hell Mina & le Dark Vlad',
        description:
          "Au cœur de la Forêt Maléfique, le véritable gardien de l'Émeraude n'est pas un monstre ordinaire mais le Dark Vlad : la part d'ombre née de la folie de Goultard après le massacre de sa famille par le démon Katar. Manipulé dans l'ombre par la démone Hell Mina qui se nourrit de sa haine, le chevalier de flammes brûle quiconque l'approche. En brisant les illusions d'Hell Mina et en apaisant les souvenirs de Goultard grâce au mémoriamètre de Mériana, l'aventurier libère le Dofus Émeraude de sa prison de rage.",
        unlockLevel: 100,
      },
    ],
    relationNames: [
      { targetName: 'mériana', label: 'Guide de la quête', kind: 'ally' },
      { targetName: 'dark vlad', label: 'Gardien maudit', kind: 'enemy' },
      { targetName: 'goultard', label: 'Lié à sa part d’ombre', kind: 'mystery' },
      { targetName: 'hell mina', label: 'Manipulatrice de la forêt', kind: 'rival' },
    ],
    traits: ['Dofus Primordial', 'Dragon Aerafal', 'Élément Air'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-pourpre',
    category: 'dofus',
    arc: 'Primordiaux',
    levelNumber: 110,
    name: 'Dofus Pourpre',
    epithet: 'Œuf d’Ignemikhal, Dofus Primordial du Feu',
    portrait: './img/db/item-23001.webp',
    faction: 'Les Six Dofus Primordiaux',
    origin: 'Pondu par le dragon Ignemikhal',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Âge Primitif, Dispersion de l’An 130',
    quote:
      '« La flamme d’Ignemikhal brûle d’une ardeur indomptable : entre des mains indignes, elle réduit les royaumes en cendres. »',
    summary:
      "Façonné par le dragon de feu Ignemikhal, le Dofus Pourpre renferme une énergie ardente qui attise depuis des siècles la convoitise des conquérants, des pillards et des souverains. Dispersé lui aussi lors du drame de l'An 130, il a traversé les déserts, les labyrinthes et les chambres secrètes des rois oubliés.\n\nSymbole de puissance offensive et de passion dévorante, son histoire s'entremêle avec la légende de Totankama, les mystères de l'île du Minotoror et les ambitions souterraines de ceux qui souhaitent réunir les Six.",
    storyEntries: [
      {
        id: 'dofus-pourpre-q1',
        chapter: 'Origines • Le Feu d’Ignemikhal',
        title: 'L’Œuf Convoité par les Conquérants',
        description:
          "Pondu par Ignemikhal, le dragon du feu, le Dofus Pourpre porte une flamme intérieure qui décuple la fureur de son porteur. Des siècles après la mort de Bolgrot, son passage laisse derrière lui des royaumes calcinés et des chasseurs de trésors obsédés par la promesse d'une puissance sans limite.",
        unlockLevel: 80,
      },
      {
        id: 'dofus-pourpre-q2',
        chapter: 'Enquête • Les Chasses aux Trésors',
        title: 'La Tablette Brisée de Totankama',
        description:
          "Sur les indications de Mériana, l'aventurier se lance sur la piste du légendaire trésor de Totankama. Il lui faut reconstituer une tablette ancienne fragmentée en cinq morceaux cachés à travers le monde, chaque fragment révélant un pan de la malédiction du souverain et l'emplacement exact de sa salle secrète sous l'île du Minotoror.",
        unlockLevel: 110,
      },
      {
        id: 'dofus-pourpre-q3',
        chapter: 'Dénouement • L’Île du Minotoror',
        title: 'Le Verdict du Dédale & la Flamme Reconquise',
        description:
          "Au terme d'une plongée dans le Labyrinthe du Minotoror, domaine mouvant où le Minotoror et son redoutable fils le Minotot règnent en maîtres, l'aventurier déjoue les convoitises rivales qui cherchaient à s'emparer de l'œuf. Reconnu digne par la flamme d'Ignemikhal, il décroche le Dofus Pourpre.",
        unlockLevel: 110,
      },
    ],
    relationNames: [
      { targetName: 'mériana', label: 'Instigatrice de l’enquête', kind: 'ally' },
      { targetName: 'minotot', label: 'Seigneur du Labyrinthe', kind: 'enemy' },
      { targetName: 'kerubim crépin', label: 'A croisé sa légende', kind: 'mystery' },
    ],
    traits: ['Dofus Primordial', 'Dragon Ignemikhal', 'Élément Feu'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-turquoise',
    category: 'dofus',
    arc: 'Primordiaux',
    levelNumber: 160,
    name: 'Dofus Turquoise',
    epithet: 'Œuf d’Aguabrial, Dofus Primordial de l’Eau',
    portrait: './img/db/item-23003.webp',
    faction: 'Les Six Dofus Primordiaux',
    origin: 'Pondu par le dragon Aguabrial',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Âge Primitif, Tragédie de Bolgrot',
    quote:
      '« L’éclat turquoise d’Aguabrial reflète aussi bien la grâce de l’eau vive que la douleur des serments brisés. »',
    summary:
      "Créé par le dragon élémentaire de l'eau Aguabrial, le Dofus Turquoise est imprégné d'une magie fluide, imprévisible et profondément liée aux émotions. Son éclat azur a longtemps nourri les légendes de chance prodigieuse et de coups critiques foudroyants.\n\nMais derrière sa beauté cristalline se cache l'une des blessures les plus profondes de la mythologie du Krosmoz : la naissance illégitime de Bolgrot, le rejet d'Aguabrial et les passions déchirantes qui ont changé à jamais le destin d'Amakna.",
    storyEntries: [
      {
        id: 'dofus-turquoise-q1',
        chapter: 'Tragédie Fondatrice • Aguabrial & Bolgrot',
        title: 'Le Fils Renié du Dragon de l’Eau',
        description:
          "Piégé jadis par les manigances de Djaul, Aguabrial engendra malgré lui un dragon de feu : Bolgrot. Horrifié par cette naissance contre-nature, Aguabrial renia son fils, un abandon qui nourrit la solitude et la rage de Bolgrot jusqu'au drame sanglant de l'An 130 contre Rykke Errel et Helséphine.",
        unlockLevel: 120,
      },
      {
        id: 'dofus-turquoise-q2',
        chapter: 'Épreuves • Amakna & le Mage Ax',
        title: 'Plongeon dans les Souvenirs de Mériana',
        description:
          "Lorsque le Dofus Turquoise se manifeste à nouveau, Mériana avoue à demi-mot le lien intime qui l'unissait jadis à Bolgrot. Avec l'aide du Mage Ax, l'aventurier traverse une série d'épreuves éprouvantes face aux seigneurs d'Amakna, dont le Chêne Mou et le Dragon Cochon, pour forger la clé d'un voyage vers le plan astral.",
        unlockLevel: 150,
      },
      {
        id: 'dofus-turquoise-q3',
        chapter: 'Dénouement • Plan Astral',
        title: 'Extinction des Feux, Le Duel contre l’Esprit de Bolgrot',
        description:
          "Projeté dans les flammes astrales où brûle encore la rancœur millénaire de Bolgrot, l'aventurier affronte l'esprit du dragon dans un combat d'intelligence et de sang-froid. En éteignant ses feux sans céder à la haine, il offre enfin le repos à l'âme tourmentée du dragon et gagne la bénédiction du Dofus Turquoise.",
        unlockLevel: 160,
      },
    ],
    relationNames: [
      { targetName: 'mériana', label: 'Liée au drame de Bolgrot', kind: 'mystery' },
      { targetName: 'mage ax', label: 'Maître du rituel astral', kind: 'ally' },
      { targetName: 'chêne mou', label: 'Épreuve de la quête', kind: 'enemy' },
      { targetName: 'dragon cochon', label: 'Ancien gardien légendaire', kind: 'enemy' },
    ],
    traits: ['Dofus Primordial', 'Dragon Aguabrial', 'Élément Eau'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-ocre',
    category: 'dofus',
    arc: 'Primordiaux',
    levelNumber: 160,
    name: 'Dofus Ocre',
    epithet: 'Œuf de Terrakourial, Dofus Primordial de la Terre',
    portrait: './img/db/item-23012.webp',
    faction: 'Les Six Dofus Primordiaux',
    origin: 'Pondu par le dragon Terrakourial',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Âge Primitif, L’Éternelle Moisson',
    quote:
      '« La terre porte toutes les vies du Monde des Douze ; seul celui qui comprend chacune d’elles peut soutenir le poids de l’Ocre. »',
    summary:
      "Œuvre du dragon de la terre Terrakourial, le Dofus Ocre symbolise la constance, la patience et la force inébranlable du vivant. Contrairement aux autres œufs perdus dans les ruines ou gardés par des armées, sa destinée moderne est étroitement liée au plus brillant alchimiste d'Amakna : Otomaï.\n\nConnu dans tout le Monde des Douze pour le défi colossal qu'exige son obtention, le Dofus Ocre demeure un symbole absolu de persévérance pour tout aventurier aspirant à la maîtrise suprême.",
    storyEntries: [
      {
        id: 'dofus-ocre-q1',
        chapter: 'L’Ambition d’Otomaï • Arbre Hakam',
        title: 'La Quête de l’Alchimie Absolue',
        description:
          "Au sommet vertigineux de l'Arbre Hakam, Otomaï poursuit un rêve fou : comprendre l'essence même de toutes les espèces vivantes du Monde des Douze afin d'égaler la création divine. Pour achever son grand œuvre, il possède un atout inestimable, le Dofus Ocre de Terrakourial, qu'il n'accepte de céder qu'à celui qui l'aidera à cartographier l'âme du monde.",
        unlockLevel: 100,
      },
      {
        id: 'dofus-ocre-q2',
        chapter: 'L’Éternelle Moisson · Le Tour du Continent',
        title: 'Les Centaines d’Âmes & le Prix de la Patience',
        description:
          "L'Éternelle Moisson entraîne l'aventurier aux quatre coins du continent pour capturer des centaines de créatures, d'archimonstres rares et de gardiens de donjons dans des pierres d'âme. Plus qu'une chasse, c'est un pèlerinage complet à travers l'écosystème du Monde des Douze, qui mènera indirectement Otomaï vers ses expériences les plus dangereuses, jusqu'à la naissance future d'Ogrest.",
        unlockLevel: 140,
      },
      {
        id: 'dofus-ocre-q3',
        chapter: 'Antre du Kralamoure · Le Défi Final',
        title: 'L’Ombre du Kralamoure Géant & la Consécration',
        description:
          "Autrefois emporté par le vent jusque dans l'antre du Kralamoure Géant, le Dofus Ocre reste hanté par le souvenir de ce colosse des mers qui étouffa jadis Terrakourial sous ses tentacules. Affronter le monstre abyssal au terme de la Moisson scelle définitivement la dignité du porteur devant Otomaï.",
        unlockLevel: 180,
      },
    ],
    relationNames: [
      { targetName: 'otomaï', label: 'Gardien & commanditaire', kind: 'ally' },
      { targetName: 'terrakourial', label: 'Dragon créateur de l’Ocre', kind: 'family' },
      { targetName: 'kralamoure géant', label: 'Épreuve ultime des profondeurs', kind: 'enemy' },
      { targetName: 'mériana', label: 'Veille sur les Six', kind: 'ally' },
    ],
    traits: ['Dofus Primordial', 'Dragon Terrakourial', 'Élément Terre'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-ivoire',
    category: 'dofus',
    arc: 'Primordiaux',
    levelNumber: 180,
    name: 'Dofus Ivoire',
    epithet: 'Œuf de Dardondakal, Dofus Primordial de la Lumière',
    portrait: './img/db/item-23011.webp',
    faction: 'Les Six Dofus Primordiaux',
    origin: 'Pondu par le dragon blanc Dardondakal',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Guerres de Bonta & Brâkmar',
    quote:
      '« La lumière d’Ivoire ne brille pas sans ombre : elle exige de marcher au cœur du conflit séculaire entre les deux cités. »',
    summary:
      "Pondu par le majestueux dragon blanc Dardondakal, le Dofus Ivoire incarne la pureté, la lumière et la résilience face aux assauts du chaos. Son histoire est intimement mêlée à la rivalité sanglante entre Bonta et Brâkmar, ainsi qu'aux serments prêtés par les protecteurs de mois.\n\nObjet de toutes les convoitises depuis l'Aurore Pourpre, l'Ivoire ne se dévoile qu'aux vétérans ayant gravi les échelons de leur ordre et survécu aux plus rudes épreuves de la Cité Blanche comme des hauteurs de Frigost.",
    storyEntries: [
      {
        id: 'dofus-ivoire-q1',
        chapter: 'An 552 • L’Aurore Pourpre & les Cités Rivales',
        title: 'L’Héritage de Dardondakal au Cœur de la Guerre',
        description:
          "Depuis la bataille de l'Aurore Pourpre où Bonta et Brâkmar s'entre-déchirèrent sous les regards de Jiva et Djaul, l'ombre du Dofus Ivoire plane sur les intrigues militaires des deux cités. Qu'il serve Amayiro ou Oto Mustam, l'aventurier découvre au fil de cent missions clandestines que la guerre des alignements cache une lutte bien plus vaste pour l'héritage du dragon blanc.",
        unlockLevel: 160,
      },
      {
        id: 'dofus-ivoire-q2',
        chapter: 'An 132 & Siège de Bonta · Gardiens d’Ivoire',
        title: 'Du Crâne de Dardondakal à l’Égide de Jahash Jurgen',
        description:
          "Après la chute de Dardondakal face à Hyrkul en l'An 132, le Dofus Ivoire devint le rempart sacré de la cité blanche. Porté par le grand Huppermage Jahash Jurgen, qui maniait l'Égide forgée par son épouse Julith, l'œuf incarna l'espoir de Bonta jusqu'au sacrifice héroïque de son gardien.",
        unlockLevel: 180,
      },
      {
        id: 'dofus-ivoire-q3',
        chapter: 'Frigost • La Caserne du Jour sans Fin',
        title: 'La Faille des Brûlames & l’Épreuve d’Ilyzaelle',
        description:
          "Sur les hauteurs glacées autrefois occupées par le Comte Harebourg, une faille démoniaque menace de déverser les Brûlames sur le continent. Jiva y a posté son Éternelle Sentinelle, Ilyzaelle. Pour prouver qu'il peut supporter l'éclat pur de Dardondakal sans faiblir, l'aventurier doit survivre à la colère céleste d'Ilyzaelle avant de recevoir le Dofus Ivoire.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'dardondakal', label: 'Dragon blanc créateur', kind: 'family' },
      { targetName: 'jahash jurgen', label: 'Ancien gardien héroïque', kind: 'ally' },
      { targetName: 'jiva', label: 'Protectrice liée à l’Ivoire', kind: 'ally' },
      { targetName: 'ilyzaelle', label: 'Épreuve ultime du Belvédère', kind: 'enemy' },
      { targetName: 'amayiro', label: 'Chef de l’alignement Bonta', kind: 'ally' },
      { targetName: 'djaul', label: 'Ennemi juré de la lumière', kind: 'enemy' },
    ],
    traits: ['Dofus Primordial', 'Dragon Dardondakal', 'Lumière'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-ebene',
    category: 'dofus',
    arc: 'Primordiaux',
    levelNumber: 180,
    name: 'Dofus Ébène',
    epithet: 'Œuf de Grougalorasalar, Dofus Primordial des Ténèbres',
    portrait: './img/db/item-23007.webp',
    faction: 'Les Six Dofus Primordiaux',
    origin: 'Pondu par le dragon noir Grougalorasalar',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Drame de Bonta & Chroniques de Joris',
    quote:
      '« L’Ébène n’est pas le mal absolu : il est le revers nécessaire de la lumière, la colère silencieuse qui sommeille sous la cendre. »',
    summary:
      "Création du dragon noir Grougalorasalar, le Dofus Ébène est le pendant ténébreux du Dofus Ivoire. Son histoire est jalonnée de drames retentissants, dont le siège tragique de Bonta mené par la sorcière Julith qui bouleversa à jamais l'enfance de Joris et la vie de Kérubim Crépin.\n\nRedouté autant qu'envié, l'Ébène achève la grande quête des Six Dofus Primordiaux. Sa maîtrise impose de comprendre que lumière et ténèbres forment un équilibre fragile dont dépend l'avenir du Krosmoz.",
    storyEntries: [
      {
        id: 'dofus-ebene-q1',
        chapter: 'Tragédie de Bonta • Julith & Jahash',
        title: 'Le Sacrifice qui Lia Joris au Dragon Noir',
        description:
          "Lorsque la sorcière brâkmarienne Julith tenta d'utiliser le Dofus Ébène pour anéantir Bonta, le Huppermage Jahash se sacrifia pour contenir la colère de Grougalorasalar. De ce drame naquit le lien éternel unissant l'âme du dragon noir au petit Joris, recueilli et caché par Kérubim Crépin.",
        unlockLevel: 160,
      },
      {
        id: 'dofus-ebene-q2',
        chapter: 'Enquête · Les Traces du Dragon Noir',
        title: 'Les Mémoires Brisées de Brâkmar & de la Tour de la Fratrie',
        description:
          "Avant de pouvoir approcher l'œuf de Grougalorasalar, l'aventurier suit les fils d'ombre qui relient les souvenirs de Kérubim, les manigances de la Fratrie des Oubliés et la rancœur tenace de Brâkmar. Chaque étape révèle que le Dofus Ébène ne choisit jamais son porteur par hasard.",
        unlockLevel: 180,
      },
      {
        id: 'dofus-ebene-q3',
        chapter: 'Dénouement des Six • Réunification',
        title: 'La Réunification des Six Dofus & l’Aube de l’Éliocalypse',
        description:
          "Aux côtés de Mériana, Joris et Kérubim, l'aventurier remonte les dernières traces de Grougalorasalar et affronte les ténèbres de sa propre âme pour mériter le Dofus Ébène. Mais réunir enfin les Six Dofus Primordiaux déclenche un séisme cosmique dans l'Inglorium : les dieux s'inquiètent, les failles temporelles s'ouvrent, et l'Éliocalypse commence.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'grougalorasalar', label: 'Dragon noir créateur', kind: 'family' },
      { targetName: 'julith jurgen', label: 'L’a déchaîné sur Bonta', kind: 'rival' },
      { targetName: 'jahash jurgen', label: 'S’est sacrifié pour le contenir', kind: 'ally' },
      { targetName: 'joris', label: 'Âme liée à Grougalorasalar', kind: 'mystery' },
      { targetName: 'kerubim crépin', label: 'Témoin du drame de Bonta', kind: 'ally' },
      { targetName: 'mériana', label: 'Gardienne du secret des Six', kind: 'ally' },
    ],
    traits: ['Dofus Primordial', 'Grougalorasalar', 'Ténèbres'],
    chroniclerNote: '',
  },

  // =========================================================================
  // ARC ÉLIOCALYPSE & RÉUNIFICATION
  // =========================================================================
  {
    id: 'dofus-forgelave',
    category: 'dofus',
    arc: 'Éliocalypse',
    levelNumber: 180,
    name: 'Dofus Forgelave',
    epithet: 'Prémices de l’Éliocalypse, Œuf de Sidimote',
    portrait: './img/db/item-23024.webp',
    faction: 'Arc Éliocalypse / Sidimote',
    origin: 'Landes de Sidimote & Terres Volcaniques',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Arc Sidimote & Prémices de l’Éliocalypse',
    quote:
      '« Sous la croûte brûlante de Sidimote, la lave gronde : les premiers signes de la fin des temps s’éveillent déjà. »',
    summary:
      "Forgé dans les flammes volcaniques et les bouleversements telluriques des Landes de Sidimote, le Dofus Forgelave marque le basculement du Monde des Douze vers une nouvelle ère de dangers cosmiques. Sa chaleur protectrice repousse les entraves et brûle ceux qui tentent de retenir son porteur.\n\nBien au-delà de sa puissance en combat, sa quête révèle les premières fractures inquiétantes annonçant l'Éliocalypse et les manœuvres des forces occultes qui s'agitent dans l'ombre de Brâkmar.",
    storyEntries: [
      {
        id: 'dofus-forgelave-q1',
        chapter: 'Sidimote • Les Premières Fractures',
        title: 'L’Éveil des Terres Volcaniques & les Ombres de Gisgoul',
        description:
          "Dans les Landes désolées de Sidimote, les coulées de lave s'agitent d'une fureur anormale tandis que des créatures déformées surgissent autour de Gisgoul et des marais putrides. En enquêtant sur ces secousses, l'aventurier découvre que Brumaire et les forces de l'ombre observent avec convoitise l'émergence d'une puissance volcanique ancienne.",
        unlockLevel: 180,
      },
      {
        id: 'dofus-forgelave-q2',
        chapter: 'Gisgoul & Terres Noires · Les Ombres de Brumaire',
        title: 'Les Manœuvres de Brumaire & la Furie du Bworker',
        description:
          "Au milieu des ruines dévastées de Gisgoul, les tensions entre les Bworks menés par le gigantesque Bworker et les agents de Brumaire révèlent que quelqu'un cherche à canaliser l'énergie tellurique des Landes. Les flammes de Sidimote ne sont pas un simple caprice géologique : elles répondent à un réveil draconique ancien.",
        unlockLevel: 185,
      },
      {
        id: 'dofus-forgelave-q3',
        chapter: 'Éliocalypse, Prémices · La Forge',
        title: 'La Forge du Feu Primordial',
        description:
          "En traversant les épreuves de Sidimote et en survivant à la chaleur dévorante des profondeurs, l'aventurier s'empare du Dofus Forgelave, premier avertissement tangible que l'équilibre élémentaire du Krosmoz est en train de se briser avant l'arrivée des Quatre Cavaliers.",
        unlockLevel: 190,
      },
    ],
    relationNames: [
      { targetName: 'brumaire', label: 'Intrigues de Sidimote', kind: 'rival' },
      { targetName: 'bworker', label: 'Seigneur de Gisgoul', kind: 'enemy' },
      { targetName: 'djaul', label: 'Ombre sur les terres noires', kind: 'enemy' },
    ],
    traits: ['Arc Éliocalypse', 'Sidimote', 'Feu volcanique'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-cauchemar',
    category: 'dofus',
    arc: 'Éliocalypse',
    levelNumber: 200,
    name: 'Dofus du Cauchemar',
    epithet: 'Cœur de l’Éliocalypse, Les Quatre Cavaliers',
    portrait: './img/db/item-23034.webp',
    faction: 'Arc Éliocalypse, Résonance',
    origin: 'Songes Infinis & Faille de l’Éliocalypse',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Éliocalypse, Chapitre Résonance',
    quote:
      '« Quand les Quatre Cavaliers chevauchent de concert, les songes du Krosmoz virent au cauchemar éveillé. »',
    summary:
      "Né des secousses apocalyptiques déclenchées par l'Éliocalypse, le Dofus du Cauchemar condense la terreur, les anomalies temporelles et la puissance dévastatrice des Quatre Cavaliers : Servitude, Misère, Guerre et Corruption.\n\nCet œuf sombre ne ressemble à aucun Dofus des âges anciens. Il incarne la crise existentielle qui frappe le Monde des Douze lorsque les frontières entre passé, présent, songes et réalités commencent à se fissurer.",
    storyEntries: [
      {
        id: 'dofus-cauchemar-q1',
        chapter: 'Éliocalypse, Résonance • Les Anomalies',
        title: 'La Fissure du Temps & l’Arrivée des Quatre Cavaliers',
        description:
          "Alors que des anomalies temporelles déchirent le ciel d'Amakna et que les Songes Infinis débordent sur la réalité, quatre entités colossales font irruption pour soumettre le Monde des Douze : Servitude la glaciale, Misère l'affameuse, Guerre le sanguinaire et Corruption l'insidieuse. Leur venue menace d'effacer purement et simplement l'Âge des Dofus.",
        unlockLevel: 200,
      },
      {
        id: 'dofus-cauchemar-q2',
        chapter: 'Éliocalypse, Les Quatre Bastions • Niv. 200',
        title: 'Briser Servitude, Misère, Guerre et Corruption',
        description:
          "Chaque Cavalier règne sur son propre sanctuaire cauchemardesque où les règles ordinaires du combat volent en éclats. L'aventurier doit percer leurs défenses un par un, résister à la folie qui ronge les esprits et rassembler les échos de leurs défaites pour remonter jusqu'au cœur de la Résonance.",
        unlockLevel: 200,
      },
      {
        id: 'dofus-cauchemar-q3',
        chapter: 'Dénouement • Le Poids du Cauchemar',
        title: 'S’Emparer du Dofus du Cauchemar',
        description:
          "En terrassant l'emprise conjuguée des Quatre Cavaliers, le héros arrache le Dofus du Cauchemar aux brumes de l'Éliocalypse. Mais la victoire a un goût amer : l'œuf révèle que les Cavaliers n'étaient que les hérauts d'un déséquilibre cosmique bien plus profond impliquant les dieux eux-mêmes.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'servitude', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
      { targetName: 'misère', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
      { targetName: 'guerre', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
      { targetName: 'corruption', label: 'Cavalier de l’Éliocalypse', kind: 'enemy' },
    ],
    traits: ['Arc Éliocalypse', 'Résonance', 'Quatre Cavaliers'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-tachete',
    category: 'dofus',
    arc: 'Éliocalypse',
    levelNumber: 180,
    name: 'Dofus Tacheté',
    epithet: 'L’Harmonie d’Imagiro & d’Orukam',
    portrait: './img/db/item-23008.webp',
    faction: 'Pandala, Dragons Jumeaux',
    origin: 'Île de Pandala (Domakuro & Dorigami)',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Refonte de Pandala & Éliocalypse',
    quote:
      '« L’encre noire et le papier blanc ne s’opposent pas : ensemble, ils écrivent l’équilibre du monde. »',
    summary:
      "Joyau suprême de l'île de Pandala, le Dofus Tacheté symbolise l'union parfaite entre le Domakuro (l'encre, la force d'Orukam) et le Dorigami (le papier, la lumière d'Imagiro). Longtemps considéré comme un mythe insaisissable des brumes orientales, il incarne la philosophie même de l'archipel.\n\nSon éveil s'inscrit dans les grands bouleversements de l'Éliocalypse, lorsque les esprits de Pandala doivent dépasser leurs divisions séculaires pour préserver l'harmonie du Krosmoz.",
    storyEntries: [
      {
        id: 'dofus-tachete-q1',
        chapter: 'Pandala • La Dualité Éternelle',
        title: 'Les Royaumes d’Encre et de Papier',
        description:
          "Sur Pandala, la paix repose sur la tension délicate entre deux dragons jumeaux : Orukam, dragon d'encre sombre, et Imagiro, dragon de papier lumineux. Lorsque les secousses de l'Éliocalypse réveillent les rancœurs anciennes entre les esprits de l'île, Daimya Hikomi et le chaman Surivitna appellent l'aventurier à rétablir l'équilibre.",
        unlockLevel: 180,
      },
      {
        id: 'dofus-tachete-q2',
        chapter: 'Pandala · Les Quatre Éléments de l’Archipel',
        title: 'L’Épreuve d’Akwadala, Aerdala, Feudala & Terrdala',
        description:
          "De la Vallée de la Dame des Eaux jusqu'aux pics venteux d'Aerdala et aux forges de Feudala, il faut apaiser les esprits élémentaires et réunir la sagesse complémentaire du Domakuro et du Dorigami avant d'approcher les deux dragons jumeaux.",
        unlockLevel: 190,
      },
      {
        id: 'dofus-tachete-q3',
        chapter: 'Éveil · L’Harmonie Suprême',
        title: 'La Fusion du Domakuro et du Dorigami',
        description:
          "En surmontant les épreuves conjuguées d'Imagiro et d'Orukam au cœur des plans spirituels de Pandala, le porteur prouve que l'ombre et la lumière ne peuvent exister l'une sans l'autre, faisant naître l'harmonie absolue du Dofus Tacheté.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'imagiro', label: 'Dragon de Papier & Lumière', kind: 'ally' },
      { targetName: 'orukam', label: 'Dragon d’Encre & Ombre', kind: 'mystery' },
      { targetName: 'daimya hikomi', label: 'Gardienne de Pandala', kind: 'ally' },
      { targetName: 'surivitna', label: 'Chaman des esprits', kind: 'ally' },
    ],
    traits: ['Pandala', 'Imagiro & Orukam', 'Arc Éliocalypse'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-sylvestre',
    category: 'dofus',
    arc: 'Éliocalypse',
    levelNumber: 200,
    name: 'Dofus Sylvestre',
    epithet: 'L’Éveil de Plantala, Dénouement de l’Éliocalypse',
    portrait: './img/db/item-23036.webp',
    faction: 'Arc Éliocalypse, Plantala',
    origin: 'Forêts Primordiales & Équilibre du Krosmoz',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Éliocalypse, L’Éveil Sylvestre',
    quote:
      '« Même après l’incendie et le cauchemar, une graine oubliée finit toujours par fendre la pierre et ramener la vie. »',
    summary:
      "Incarnation de la renaissance végétale et de la résilience du vivant face aux catastrophes cosmiques, le Dofus Sylvestre couronne les épopées les plus avancées de l'arc Éliocalypse. Sa magie florissante nourrit, protège et restaure la vitalité de celui qui sait s'accorder au rythme de la nature.\n\nLié aux forces sylvestres les plus anciennes du Monde des Douze, il représente l'espoir d'un renouveau après le passage des Cavaliers et la tourmente qui secoue les dieux.",
    storyEntries: [
      {
        id: 'dofus-sylvestre-q1',
        chapter: 'Éliocalypse • L’Appel de Plantala',
        title: 'Les Racines Profondes face à la Fin des Temps',
        description:
          "Meurtri par les tempêtes temporelles et le passage des Cavaliers, le tissu vivant du Monde des Douze réveille une force primordiale endormie : Plantala. Aux côtés de Silvosse et de Mériana, l'aventurier explore les sanctuaires sylvestres corrompus par des menaces vénéneuses telles que la sorcière Belladone.",
        unlockLevel: 200,
      },
      {
        id: 'dofus-sylvestre-q2',
        chapter: 'Sanctuaires Végétaux · Le Pacte de Silvosse',
        title: 'La Promesse Ancienne & le Poison de Belladone',
        description:
          "Bien avant que les saisons ne rythment le calendrier des Douze, Silvosse scella une promesse avec les forces profondes de la forêt. Pour la tenir, il faut déjouer les venins de la sorcière Belladone et purifier les racines anciennes menacées de dépérir sous le poids des anomalies.",
        unlockLevel: 200,
      },
      {
        id: 'dofus-sylvestre-q3',
        chapter: 'Renaissance · Le Nouveau Cycle',
        title: 'La Bénédiction du Dofus Sylvestre',
        description:
          "En restaurant la sève originelle et en prouvant que la vie demeure plus tenace que le néant, le héros reçoit le Dofus Sylvestre, symbole d'un nouveau cycle pour le Monde des Douze après les heures les plus sombres de l'Éliocalypse.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'silvosse', label: 'Protecteur des forêts', kind: 'ally' },
      { targetName: 'mériana', label: 'Sagesse des terres sauvages', kind: 'ally' },
      { targetName: 'belladone', label: 'Menace végétale', kind: 'enemy' },
    ],
    traits: ['Arc Éliocalypse', 'Renouveau', 'Nature primordiale'],
    chroniclerNote: '',
  },

  // =========================================================================
  // LES GRANDS ARCS DU MONDE DES DOUZE
  // =========================================================================
  {
    id: 'dofus-glaces',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 180,
    name: 'Dofus des Glaces',
    epithet: 'Le Cœur Gelé de Frigost',
    portrait: './img/db/item-23005.webp',
    faction: 'Île de Frigost',
    origin: 'Pondu par Aguabrial, Confié à Harebourg en An 550',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'An 550, Glaciation de Frigost',
    quote:
      '« Un seul œuf devait offrir un été éternel à Frigost ; la colère d’un démon en fit le tombeau de glace de toute une île. »',
    summary:
      "Faux Dofus d'une puissance colossale né de la magie d'Aguabrial, le Dofus des Glaces est au centre de l'une des plus grandes tragédies de la chronologie d'Amakna. En l'An 550, la protectrice Jiva le confia au brillant Comte Harebourg afin d'alimenter sa Clepsydre et de raccourcir l'emprise hivernale de Djaul.\n\nMais le sabotage furieux du démon de Descendre retourna la puissance de l'œuf contre l'île entière, plongeant Frigost dans un siècle de gel éternel et scellant le destin tragique de son seigneur Xélor.",
    storyEntries: [
      {
        id: 'dofus-glaces-q1',
        chapter: 'An 550 • Le Pari de Jiva & Harebourg',
        title: 'La Clepsydre et l’Âge d’Or Brisé de Frigost',
        description:
          "Autrefois grenier agricole prospère du Monde des Douze, l'île de Frigost rêvait d'échapper aux hivers rigoureux. Pour affaiblir l'influence de Djaul, la protectrice Jiva confia secrètement le Dofus des Glaces au jeune génie Xélor Jacquemart Tocante de Harebourg. Grâce à l'œuf, le Comte bâtit une gigantesque machine temporelle, la Clepsydre, destinée à raccourcir le mois de Descendre.",
        unlockLevel: 120,
      },
      {
        id: 'dofus-glaces-q2',
        chapter: '31 Descendre 550 • La Malédiction',
        title: 'La Vengeance de Djaul & le Siècle de Givre',
        description:
          "Apprenant la supercherie, Djaul débarqua sur Frigost dans une rage apocalyptique. En sabotant la Clepsydre, le démon retourna l'énergie du Dofus des Glaces contre l'île entière : en une nuit, les champs dorés, le port et la Bourgade furent engloutis sous une tempête éternelle, piégeant les survivants dans une boucle glaciale dont nul ne put s'échapper pendant cent ans.",
        unlockLevel: 150,
      },
      {
        id: 'dofus-glaces-q3',
        chapter: 'Frigost III • La Cour Gelée',
        title: 'La Folie du Château & les Quatre Lieutenants',
        description:
          "Muré pendant un siècle au sommet de sa tour de givre, le Comte Harebourg sombra dans la paranoïa et l'obsession. Ses quatre lieutenants, l'alchimiste sans scrupules Nileza, la forgeronne dévouée Missiz Frizz, le bricoleur nécromancien Sylargh et le tanneur impitoyable Klime, transformèrent les ailes du château en forteresse mortelle pour protéger les expériences interdites de leur maître.",
        unlockLevel: 190,
      },
      {
        id: 'dofus-glaces-q4',
        chapter: 'Sommet de la Tour • Révélation Finale',
        title: 'Le Secret de Harebourg & la Fratrie des Oubliés',
        description:
          "Au terme du duel horloger au sommet de la Tour de la Clepsydre, la défaite de Harebourg dévoile une vérité glaçante : fils demi-dieu de Xélor et membre fondateur de la Fratrie des Oubliés, le Comte ne cherchait plus à sauver son peuple mais à renverser les Douze Dieux eux-mêmes. Arraché à ses rouages, le Dofus des Glaces conserve à jamais l'empreinte de cette guerre secrète.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'comte harebourg', label: 'Seigneur de la Clepsydre', kind: 'enemy' },
      { targetName: 'djaul', label: 'Instigateur de la glaciation', kind: 'enemy' },
      { targetName: 'jiva', label: 'A confié l’œuf en An 550', kind: 'mystery' },
      { targetName: 'nileza', label: 'Lieutenant de Frigost III', kind: 'enemy' },
    ],
    traits: ['Frigost', 'An 550', 'Clepsydre'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-vulbis',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 180,
    name: 'Dofus Vulbis',
    epithet: 'L’Œuf Rubis de Tylezia, Gardé par Crocabulia',
    portrait: './img/db/item-23004.webp',
    faction: 'Lignée de Tylezia & Dragœufs',
    origin: 'Pondu par Tylezia (la Mort Rouge) · Gardé par Crocabulia',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Village Primordial & Quête de la Mère des Dragœufs',
    quote:
      '« Agile comme le souffle des plaines, le Vulbis ne se laisse approcher que par ceux dont le pas ne faiblit jamais. »',
    summary:
      "Longtemps considéré comme le plus rare et le plus mythique de tous les œufs draconiques d'Amakna, le Dofus Vulbis doit sa véritable naissance à la redoutable dragonne Tylezia, fille du Dragon Primordial Terrakourial et surnommée « la Mort Rouge » sur l'archipel de Crocuzko.\n\nDans les âges anciens, alors que les mortels du Village Primordial tentaient d'élever des Dragœufs et convoitaient cet œuf couleur de rubis, leur avidité attira la fureur d'Osamodas, qui lâcha Grozilla et Grasmera sur eux. C'est lors de ce bouleversement que Crocabulia devint la gardienne légendaire du Vulbis au cœur du Sanctuaire des Dragœufs.\n\nSymbole absolu de vitesse, d'esquive et de maîtrise du mouvement, son histoire relie les guerres draconiques des premiers âges, le panthéon oublié de Crocuzko, les Songes Infinis de Draconiros et les secrets jalousement gardés par Terrakourial.",
    storyEntries: [
      {
        id: 'dofus-vulbis-q1',
        chapter: 'Âges Anciens • Tylezia & Crocabulia',
        title: 'Le Village Primordial, la Colère d’Osamodas & la Gardienne',
        description:
          "Bien avant les légendes des tavernes de Bonta, Tylezia pondit cet œuf rubis dont l'origine fut liée à la divinité chagouar Oyukipoca et à son descendant draconique Tyzerion. Lorsque les hommes du Village Primordial cherchèrent à s'emparer des couvées de Dragœufs, Osamodas déchaîna Grozilla et Grasmera. Crocabulia, liée par pacte au dieu pour veiller sur les Dragœufs après ses unions avec Grougalorasalar (père de Crocoburio) et Croulaklakoss, sortit du Sanctuaire et devint la gardienne farouche du Dofus Vulbis.",
        unlockLevel: 160,
      },
      {
        id: 'dofus-vulbis-q2',
        chapter: 'Amaknanomalie • La Mère des Dragœufs',
        title: 'L’Anomalie Temporelle & le Passé de la Mort Rouge',
        description:
          "Chargé par l'Envoyée de Xélor d'enquêter sur une anomalie temporelle en Amakna, l'aventurier rapporte des méandres du passé un œuf rubis à l'aura singulière. L'enquête au temple d'Osamodas lève le voile sur l'identité véritable de la Mère des Dragœufs : Tylezia, dont les massacres passés sur l'archipel de Crocuzko aux côtés d'Oyukipoca lui valurent le terrible surnom de « Mort Rouge ».",
        unlockLevel: 190,
      },
      {
        id: 'dofus-vulbis-q3',
        chapter: 'Cauchemar Infini • Les Songes de Draconiros',
        title: 'Plongée dans les Songes Infinis & la Chagouar Oyukipoca',
        description:
          "Les nuits de Tylezia sont hantées par des cauchemars persistants dominés par la silhouette d'une chagouar oubliée : Oyukipoca. Guidé par Draconiros, le Maître des Rêves, l'aventurier s'enfonce dans les étages des Songes Infinis pour affronter Paradoxes et Cauchemars, recueillir les fragments oniriques de cette mémoire brisée et libérer le rêve tourmenté de la dragonne.",
        unlockLevel: 200,
      },
      {
        id: 'dofus-vulbis-q4',
        chapter: 'La Nuit-qui-rugit • Les Raisons de la Colère',
        title: 'Le Panthéon de Crocuzko & le Dialogue avec les Dragons',
        description:
          "Sur les traces des cultes anciens de Crocuzko, il faut convaincre la déesse lunaire Ixchelonia de rendre à Oyukipoca la place qu'elle occupait jadis au sein du panthéon crocuzkien. Puis, par la magie des songes, l'aventurier s'entretient avec les dragons disparus et mesure le poids des rancœurs anciennes qui déchirent la lignée de Tylezia et de son fils Tyzerion.",
        unlockLevel: 200,
      },
      {
        id: 'dofus-vulbis-q5',
        chapter: 'Le Temps des Secrets • Épreuve Finale',
        title: 'Le Secret de Terrakourial & le Parangon de Puissance',
        description:
          "Au terme de la quête, il faut conquérir le mythique Parangon de Puissance face aux plus redoutables gardiens du Monde des Douze et percer le secret que dissimulait Terrakourial lui-même dans les replis du temps. Reconnu digne par les dragons, l'aventurier réveille enfin toute la puissance du Dofus Vulbis.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'tylezia', label: 'Mère des Dragœufs, créatrice du Vulbis', kind: 'family' },
      { targetName: 'crocabulia', label: 'Gardienne historique du Sanctuaire', kind: 'ally' },
      { targetName: 'terrakourial', label: 'Père de Tylezia, détient le secret', kind: 'family' },
      { targetName: 'draconiros', label: 'Guide dans les Songes Infinis', kind: 'ally' },
      { targetName: 'draegnerys', label: 'Gardienne de la Presqu’île', kind: 'enemy' },
      { targetName: 'mériana', label: 'Mémoire vivante des dragons', kind: 'ally' },
    ],
    traits: ['Tylezia', 'Crocabulia', 'Crocuzko', 'Mobilité suprême'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-abyssal',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 180,
    name: 'Dofus Abyssal',
    epithet: 'Le Joyau des Profondeurs de Sufokia',
    portrait: './img/db/item-23023.webp',
    faction: 'Abysses de Sufokia',
    origin: 'Fosses abyssales sous Sufokia',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Exploration des Abysses de Sufokia',
    quote:
      '« Là où la lumière du soleil ne descend plus, une lueur ancienne pulse encore sous les courants glacés de Sufokia. »',
    summary:
      "Enfoui dans les fosses vertigineuses qui s'étendent sous la cité maritime de Sufokia, le Dofus Abyssal appartient à un monde englouti peuplé de créatures bioluminescentes, de ruines oubliées et de machines steampunk.\n\nSa magie s'adapte au rythme du combat, offrant tantôt la vitesse pour frapper de loin, tantôt la vivacité pour dominer au corps à corps, à l'image des courants imprévisibles des grands fonds.",
    storyEntries: [
      {
        id: 'dofus-abyssal-q1',
        chapter: 'Sufokia • La Technologie Steamer',
        title: 'L’Expédition Engloutie & le Mystère de Merkator',
        description:
          "Depuis que les Steamers ont redécouvert les profondeurs sous Sufokia, d'étranges signaux remontent des fosses abyssales. Des explorateurs disparus, des cités noyées et l'ombre du savant scaphandrier Merkator révèlent qu'un écosystème entier prospère loin de la lumière du soleil.",
        unlockLevel: 180,
      },
      {
        id: 'dofus-abyssal-q2',
        chapter: 'Cités Englouties · Le Secret des Steamers',
        title: 'Véritable Œuf ou Création des Profondeurs ?',
        description:
          "Les autorités de Sufokia affirment volontiers que le Dofus Abyssal ne serait qu'une merveille technomagique façonnée par les ingénieurs Steamers. Pourtant, les murmures qui remontent de la Fosse de R'lyugluglu suggèrent qu'une présence bien plus ancienne palpite au cœur de sa coquille bioluminescente.",
        unlockLevel: 190,
      },
      {
        id: 'dofus-abyssal-q3',
        chapter: 'Grands Fonds · L’Épreuve des Tréfonds',
        title: 'Les Seigneurs des Abysses : Meno, Dantinéa & Koutoulou',
        description:
          "Dans la pression écrasante des grands fonds, l'aventurier affronte les maîtres des abysses : le capitaine pirate englouti Meno, la reine des tréfonds Dantinéa et la larve cosmique de Koutoulou, pour arracher le Dofus Abyssal aux ténèbres océaniques.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'merkator', label: 'Explorateur des grands fonds', kind: 'enemy' },
      { targetName: 'capitaine meno', label: 'Pirate des abysses', kind: 'enemy' },
      { targetName: 'dantinéa', label: 'Reine des tréfonds', kind: 'enemy' },
      { targetName: 'larve de koutoulou', label: 'Terreur cosmique', kind: 'enemy' },
    ],
    traits: ['Sufokia', 'Abysses', 'Grands fonds'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-veilleurs',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 100,
    name: 'Dofus des Veilleurs',
    epithet: 'L’Œuf des Voyageurs Dimensionnels',
    portrait: './img/db/item-23020.webp',
    faction: 'Voyageurs Dimensionnels',
    origin: 'Tour des Voyageurs, Dimensions Divines',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Ouverture des Dimensions Divines',
    quote:
      '« Entre les plans divins, ceux qui veillent sur les portails savent que la solidarité est la meilleure des armures. »',
    summary:
      "Lié à l'ordre secret des Voyageurs Dimensionnels qui surveillent les portails menant aux royaumes des dieux, le Dofus des Veilleurs accompagne les premiers pas des aventuriers hors du plan matériel du Monde des Douze.\n\nConçu pour protéger les compagnons qui combattent côte à côte dans des territoires hostiles, il ouvre la voie vers les mystères d'Enutrosor, de Srambad et de Xélorium.",
    storyEntries: [
      {
        id: 'dofus-veilleurs-q1',
        chapter: 'Tour des Voyageurs · Les Portails Divins',
        title: 'L’Ordre Secret qui Surveille les Dieux',
        description:
          "Lorsque des portails instables s'ouvrent soudainement vers les dimensions personnelles des Douze Dieux, les Voyageurs Dimensionnels recrutent les aventuriers les plus curieux pour cartographier Enutrosor, Srambad et Xélorium sans déclencher la colère divine.",
        unlockLevel: 100,
      },
      {
        id: 'dofus-veilleurs-q2',
        chapter: 'Dimensions Divines · Le Souvenir d’un Œuf',
        title: 'Un Faux Dofus Façonné de Mémoire Pure',
        description:
          "Né du souvenir nébuleux d'un authentique œuf de dragon, le Dofus des Veilleurs réveille chez celui qui le touche des réminiscences oubliées de ses premiers pas sur Incarnam. En traversant les premiers bastions d'Enutrosor, Srambad et Xélorium, l'aventurier prouve qu'il peut garder la tête froide hors du plan matériel.",
        unlockLevel: 120,
      },
      {
        id: 'dofus-veilleurs-q3',
        chapter: 'Sombres Intrigues · L’Explorancienne',
        title: 'Les Secrets de la Tour & la Menace de Gein',
        description:
          "Derrière la façade studieuse de la Tour des Voyageurs se cachent des rivalités féroces, des complots menés par l'assassin Gein le Silencieux et le mystère entourant la véritable identité de l'Explorancienne. Porter le Dofus des Veilleurs, c'est entrer de plain-pied dans cette guerre secrète entre les plans.",
        unlockLevel: 150,
      },
    ],
    relationNames: [
      { targetName: "l'explorancienne", label: 'Chef des Voyageurs Dimensionnels', kind: 'mystery' },
      { targetName: 'roi nidas', label: 'Souverain d’Enutrosor', kind: 'enemy' },
      { targetName: 'reine des voleurs', label: 'Souveraine de Srambad', kind: 'enemy' },
      { targetName: 'vortex', label: 'Anomalie de Xélorium', kind: 'enemy' },
    ],
    traits: ['Dimensions Divines', 'Voyageurs', 'Soutien'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-nebuleux',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 180,
    name: 'Dofus Nébuleux',
    epithet: 'L’Œuf des Paradoxes Dimensionnels',
    portrait: './img/db/item-23016.webp',
    faction: 'Dimensions Divines',
    origin: 'Xélorium, Srambad & Enutrosor',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Conquête des Dimensions Divines',
    quote:
      '« Dans les brumes d’au-delà du temps, la puissance oscille comme le balancier d’une horloge divine. »',
    summary:
      "Fruit des énergies instables qui baignent les Dimensions Divines, le Dofus Nébuleux incarne la maîtrise des cycles et du timing parfait. Sa puissance alterne sans cesse entre apogée fulgurante et reflux, récompensant les stratèges capables d'anticiper chaque tour.\n\nSon histoire est celle des plus grandes expéditions menées au cœur des royaumes divins, là où les lois ordinaires d'Amakna n'ont plus cours.",
    storyEntries: [
      {
        id: 'dofus-nebuleux-q1',
        chapter: 'Légende Ancienne · Khelebragon & Méthée',
        title: 'Un Œuf Né de Nostalgie & de Larmes',
        description:
          "Selon les chroniques les plus anciennes, le Dofus Nébuleux fut pondu par le dragon Khelebragon par amour pour la prêtresse Méthée. Concentré de nostalgie pure, il possède le don étrange de tirer des larmes à quiconque contemple trop longtemps ses volutes brumeuses.",
        unlockLevel: 160,
      },
      {
        id: 'dofus-nebuleux-q2',
        chapter: 'Dimensions Divines · Les Trois Royaumes',
        title: 'Enutrosor, Srambad & les Couloirs de Xélorium',
        description:
          "Pour stabiliser l'énergie oscillante du Nébuleux, il faut plonger au cœur des trois grandes dimensions divines : percer la cupidité du Roi Nidas en Enutrosor, survivre aux guets-apens empoisonnés de la Reine des Voleurs à Srambad, et défier les paradoxes temporels de Xélorium.",
        unlockLevel: 190,
      },
      {
        id: 'dofus-nebuleux-q3',
        chapter: 'Sommet du Temps · L’Épreuve de Vortex',
        title: 'Dompter le Balancier de Vortex',
        description:
          "Au sommet de Xélorium, l'entité temporelle Vortex incarne le chaos des âges brisés. Triompher de ses vagues infinies permet enfin de maîtriser l'alternance fulgurante du Dofus Nébuleux.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'vortex', label: 'Gardien de Xélorium', kind: 'enemy' },
      { targetName: 'roi nidas', label: 'Souverain d’Enutrosor', kind: 'enemy' },
      { targetName: 'reine des voleurs', label: 'Souveraine de Srambad', kind: 'enemy' },
    ],
    traits: ['Dimensions Divines', 'Cycles temporels', 'Haute stratégie'],
    chroniclerNote: '',
  },
  {
    id: 'domakuro',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 120,
    name: 'Domakuro',
    epithet: 'L’Œuf d’Encre de Pandala',
    portrait: './img/db/item-23032.webp',
    faction: 'Île de Pandala',
    origin: 'Royaume d’Encre, Pandala',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Chroniques de Pandala',
    quote:
      '« Une goutte d’encre noire peut tracer un chef-d’œuvre comme noyer tout un village dans l’oubli. »',
    summary:
      "Nourri par l'encre mystique qui coule dans les traditions spirituelles de Pandala, le Domakuro est le jumeau sombre du Dorigami. Il incarne la retenue, la patience et la force accumulée qui se libère au moment décisif.\n\nSa légende plonge les voyageurs au cœur des villages brumeux de l'archipel, à la rencontre des esprits anciens et des arts martiaux du Pandawushu.",
    storyEntries: [
      {
        id: 'domakuro-q1',
        chapter: 'Île de Pandala · L’Encre des Esprits',
        title: 'Le Réveil des Traditions d’Akwadala à Terrdala',
        description:
          "Guidé par la dirigeante Daimya Hikomi et les maîtres du Pandawushu, l'aventurier apaise la colère des esprits élémentaires qui troublent les villages de Pandala et découvre la part sombre de l'héritage du dragon Orukam : le Domakuro.",
        unlockLevel: 100,
      },
      {
        id: 'domakuro-q2',
        chapter: 'Calligraphie & Ombre · Le Royaume d’Encre',
        title: 'La Lumière Cachée dans l’Encre Noire',
        description:
          "Les sages de Pandala enseignent que la plus vive des lumières se dissimule souvent dans l'encre la plus sombre. En maîtrisant la patience et la retenue du Domakuro, le guerrier prépare son esprit à l'union future avec le Dorigami.",
        unlockLevel: 130,
      },
      {
        id: 'domakuro-q3',
        chapter: 'Grobe & Esprits · L’Épreuve des Brumes',
        title: 'Le Lien avec les Esprits d’Orukam',
        description:
          "Aux confins brumeux de l'archipel, les esprits liés à Orukam éprouvent la volonté de quiconque prétend porter le Domakuro, s'assurant que sa force silencieuse serve l'équilibre de l'île plutôt que ses divisions.",
        unlockLevel: 150,
      },
    ],
    relationNames: [
      { targetName: 'daimya hikomi', label: 'Dirigeante de Pandala', kind: 'ally' },
      { targetName: 'surivitna', label: 'Chaman de l’archipel', kind: 'ally' },
      { targetName: 'orukam', label: 'Dragon d’encre', kind: 'mystery' },
    ],
    traits: ['Pandala', 'Encre mystique', 'Esprits'],
    chroniclerNote: '',
  },
  {
    id: 'dorigami',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 150,
    name: 'Dorigami',
    epithet: 'L’Œuf de Papier de Pandala',
    portrait: './img/db/item-23033.webp',
    faction: 'Île de Pandala',
    origin: 'Royaume de Papier, Pandala',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Chroniques de Pandala',
    quote:
      '« Plié avec grâce et discipline, le papier le plus fragile devient un bouclier impénétrable. »',
    summary:
      "Pendant lumineux du Domakuro, le Dorigami est façonné par la magie délicate du papier et des vents de Pandala. Sa protection enveloppe son porteur à chaque victoire, récompensant la maîtrise et l'harmonie intérieure.\n\nAvec son jumeau d'encre, il forme la clé spirituelle qui mène aux plus hauts mystères de l'archipel et à la légende du Dofus Tacheté.",
    storyEntries: [
      {
        id: 'dorigami-q1',
        chapter: 'Île de Pandala · Le Souffle du Papier',
        title: 'Les Sanctuaires de Lumière d’Imagiro',
        description:
          "Sous la tutelle spirituelle du chaman Surivitna, l'aventurier explore les hauts plateaux de Pandala et apprend à lire les signes du dragon Imagiro, recevant le Dorigami comme gage d'équilibre avant l'épreuve du Dofus Tacheté.",
        unlockLevel: 130,
      },
      {
        id: 'dorigami-q2',
        chapter: 'Mille Plis · Vérités & Mensonges',
        title: 'Le Diamant de Papier d’Aerdala',
        description:
          "On raconte à Pandala que chacun des mille plis du Dorigami dissimule un mystère, tantôt reflet d'un mensonge, tantôt vérité d'une pureté aveuglante. Seul un esprit apaisé peut manier cette armure de papier sans se couper à ses propres illusions.",
        unlockLevel: 150,
      },
      {
        id: 'dorigami-q3',
        chapter: 'Vers le Dofus Tacheté · La Dualité',
        title: 'Le Duo Sacré avec le Domakuro',
        description:
          "Complément parfait du Domakuro d'encre noire, le Dorigami ouvre la seconde moitié du chemin spirituel menant à la rencontre conjuguée d'Imagiro et d'Orukam, et à la naissance du Dofus Tacheté.",
        unlockLevel: 170,
      },
    ],
    relationNames: [
      { targetName: 'surivitna', label: 'Guide spirituel', kind: 'ally' },
      { targetName: 'imagiro', label: 'Dragon de lumière', kind: 'ally' },
      { targetName: 'daimya hikomi', label: 'Gardienne des traditions', kind: 'ally' },
    ],
    traits: ['Pandala', 'Papier sacré', 'Protection'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-cawotte',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 60,
    name: 'Dofus Cawotte',
    epithet: 'Le Faux Dofus de l’Île Wabbit',
    portrait: './img/db/item-23006.webp',
    faction: 'Île des Wabbits',
    origin: 'Forgé autour du conflit Wabbits / Lénalds',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Conquête de l’Île des Wabbits',
    quote:
      '« Ce n’est pas un œuf de dragon, mais sa sagesse a guidé plus de jeunes héros que bien des grimoires royaux ! »',
    summary:
      "Célèbre faux Dofus aux teintes orangées, le Dofus Cawotte est le premier grand trophée que convoitent presque tous les jeunes aventuriers du Monde des Douze. S'il n'a pas été pondu par un dragon primordial, sa réputation n'en est pas moins légendaire.\n\nSon histoire est celle de la résistance courageuse des Lénalds face à l'occupation tyrannique de leur île par le Wa Wabbit et ses légions de rongeurs armés.",
    storyEntries: [
      {
        id: 'dofus-cawotte-q1',
        chapter: 'Île des Wabbits · L’Usurpation de Bouwfe',
        title: 'Le Massacre des Lénalds & l’Infiltration du Château',
        description:
          "Après avoir écarté l'héritier légitime Lulé, le tyrannique Wa Wabbit (Bouwfe) mena ses hordes à la conquête de l'île paisible des Lénalds. En ralliant la résistance clandestine menée par Lilou la Lenalde, l'aventurier découvre la face sombre de cette île d'apparence burlesque.",
        unlockLevel: 50,
      },
      {
        id: 'dofus-cawotte-q2',
        chapter: 'Le Piège du Wa · Une Cawotte Enchantée',
        title: 'L’Appât Doré des Souterrains Wabbits',
        description:
          "Véritable cawotte enchantée par le Wa Wabbit pour attirer les chasseurs de trésors imprudents et les dépouiller de leurs panoplies, ce faux Dofus n'en reste pas moins un artefact redoutablement sage. Traverser le labyrinthe piégé du château et défaire le Wa reste un rite de passage inoubliable.",
        unlockLevel: 60,
      },
      {
        id: 'dofus-cawotte-q3',
        chapter: 'Souterrains · Le Wa Wobot',
        title: 'L’Ombre Mécanique sous l’Île',
        description:
          "Bien après la prise du château, les galeries secrètes de l'île révèlent les expériences mécaniques et les répliques métalliques du tyran, dont le redoutable Wa Wobot, prouvant que la folie des Wabbits ne s'éteint jamais tout à fait.",
        unlockLevel: 80,
      },
    ],
    relationNames: [
      { targetName: 'wa wabbit', label: 'Tyran créateur du piège', kind: 'enemy' },
      { targetName: 'wa wobot', label: 'Réplique mécanique des souterrains', kind: 'enemy' },
      { targetName: 'lilou la lenalde', label: 'Résistance des Lénalds', kind: 'ally' },
    ],
    traits: ['Île Wabbit', 'Sagesse', 'Rite de passage'],
    chroniclerNote: '',
  },
  {
    id: 'dofus-argente',
    category: 'dofus',
    arc: 'Grands Arcs',
    levelNumber: 20,
    name: 'Dofus Argenté',
    epithet: 'L’Éclat des Premiers Pas d’Astrub',
    portrait: './img/db/item-23025.webp',
    faction: 'Cité d’Astrub',
    origin: 'Astrub, Héritage des jeunes âmes',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Quêtes d’Astrub',
    quote:
      '« Tout grand chasseur de Dofus commence par une première étincelle d’argent dans les rues d’Astrub. »',
    summary:
      "Premier véritable Dofus offert aux aventuriers qui font leurs preuves dans la cité neutre d'Astrub, le Dofus Argenté symbolise la survie, la ténacité et le passage de simple novice à héros reconnu d'Amakna.\n\nSa lumière douce se déclenche au bord du précipice pour redonner souffle au combattant blessé, un présent précieux avant de s'élancer sur la longue route des Six Dofus Primordiaux.",
    storyEntries: [
      {
        id: 'dofus-argente-q1',
        chapter: 'Incarnam · La Crypte de Kardorim',
        title: 'L’Éveil d’une Nouvelle Âme Céleste',
        description:
          "Tout commence dans les nuages d'Incarnam, où les âmes fraîchement incarnées affrontent leurs premiers périls jusqu'à la crypte du spectre Kardorim. Descendre ensuite vers Astrub marque l'entrée véritable dans l'histoire tourmentée du Monde des Douze.",
        unlockLevel: 15,
      },
      {
        id: 'dofus-argente-q2',
        chapter: 'Cité d’Astrub · Conseiller Fallanster & Kérubim',
        title: 'Les Complots des Mercenaires & la Confiance de la Cité',
        description:
          "Dans les rues animées de la cité neutre, l'aventurier gagne la confiance du conseiller Fallanster et du vieux brocanteur Kérubim Crépin. Entre enlèvements mystérieux, menaces souterraines et rivalités de guildes, Astrub révèle qu'elle est loin d'être un havre sans danger.",
        unlockLevel: 25,
      },
      {
        id: 'dofus-argente-q3',
        chapter: 'L’Énigme de Rathrosk · Plus Ancien que le Temps',
        title: 'L’Œuf du Dragon Gris & l’Avertissement des Nordes',
        description:
          "Créé par Rathrosk, le mystérieux dragon gris, le Dofus Argenté reste une énigme pour les érudits. Bien que sa force n'égale pas celle d'un Primordial, sa coquille semble plus ancienne que le temps lui-même, annonçant que la route vers les Six Dofus ne fait que commencer.",
        unlockLevel: 35,
      },
    ],
    relationNames: [
      { targetName: 'fallanster', label: 'Conseiller d’Astrub', kind: 'ally' },
      { targetName: 'kerubim crépin', label: 'Mentor d’Astrub', kind: 'ally' },
      { targetName: 'kardorim', label: 'Première épreuve d’Incarnam', kind: 'enemy' },
    ],
    traits: ['Astrub', 'Premiers pas', 'Survie'],
    chroniclerNote: '',
  },
];

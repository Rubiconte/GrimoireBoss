import { DofusSeed } from './dofusEggs';

export const MYTHIC_SEEDS: DofusSeed[] = [
  {
    id: 'myth-bolgrot',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 160,
    name: 'Bolgrot',
    epithet: 'Le Dragon de la Tragédie de l’An 130',
    portrait: './img/db/look-99197067fdac.webp',
    faction: 'Dragons du Krosmoz',
    origin: 'Fils renié d’Aguabrial, Amakna',
    status: 'decede',
    role: 'Légende',
    firstAppearance: 'An 130, La Légende de Rykke Errel',
    quote:
      '« Né d’une ruse de démon, renié par mon père, brisé par l’amour… mes flammes ne s’éteindront jamais vraiment. »',
    summary:
      "Dragon de feu gigantesque né des manigances de Djaul et renié dès sa naissance par son père Aguabrial, Bolgrot est la figure tragique qui a façonné tout l'Âge des Dofus. Rejeté par les siens, il erra sur Amakna en semant la terreur avant de rencontrer le seul mortel capable de voir au-delà de sa fureur : le jeune chevalier Iop Rykke Errel.\n\nLeur amitié impossible s'acheva dans le sang lorsque la jalousie poussa Bolgrot à tuer Helséphine, la bien-aimée du chevalier. Leur duel mortel en l'An 130 libéra les Six Dofus Primordiaux que le dragon gardait en lui, lançant la plus grande quête de l'histoire du Monde des Douze.",
    storyEntries: [
      {
        id: 'myth-bolgrot-1',
        chapter: 'An 130 · La Légende de Rykke Errel',
        title: 'Le Brave, la Belle et le Dragon',
        description:
          "Après avoir lié une amitié sincère avec Rykke Errel, Bolgrot sombra dans une jalousie destructrice envers Helséphine. Aveuglé par la colère, il la tua avant d'être abattu à son tour par son ancien ami. De son corps sans vie s'échappèrent les Six Dofus Primordiaux.",
        unlockLevel: 60,
      },
      {
        id: 'myth-bolgrot-2',
        chapter: 'Quête du Dofus Turquoise · Plan Astral',
        title: 'Le Lien Secret avec Mériana & l’Esprit de Feu',
        description:
          "Des siècles plus tard, la rage de Bolgrot brûle encore sur le plan astral. L'affrontement mené avec l'aide de Mériana et du Mage Ax révèle la passion douloureuse qui liait jadis la sorcière des marécages au dragon rouge.",
        unlockLevel: 160,
      },
      {
        id: 'myth-bolgrot-3',
        chapter: 'Héritage · L’Âge des Dofus',
        title: 'L’Étincelle qui Lança la Quête des Six',
        description:
          "Sans la chute tragique de Bolgrot en l'An 130, les Six Dofus Primordiaux n'auraient jamais été dispersés aux quatre coins d'Amakna. Par sa mort, le dragon maudit donna naissance à toute l'ère des chasseurs de Dofus et scella le destin d'Ogrest bien des siècles plus tard.",
        unlockLevel: 180,
      },
    ],
    relationNames: [
      { targetName: 'aguabrial', label: 'Père qui l’a renié', kind: 'family' },
      { targetName: 'mériana', label: 'Passion tragique du passé', kind: 'mystery' },
      { targetName: 'djaul', label: 'Instigateur de sa naissance', kind: 'enemy' },
      { targetName: 'dofus turquoise', label: 'Au cœur de sa quête', kind: 'mystery' },
    ],
    traits: ['Dragon de Feu', 'An 130', 'Légende fondatrice'],
    chroniclerNote:
      "Note en marge : les bardes d'Amakna chantent souvent Rykke Errel comme un tueur de monstre, mais quiconque a lu les confessions de Mériana sait que Bolgrot mourut surtout d'un cœur brisé.",
  },
  {
    id: 'myth-julith',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 180,
    name: 'Julith Jurgen',
    epithet: 'La Bouchère de Brâkmar',
    portrait: './img/db/look-6c8032c4579b.webp',
    faction: 'Brâkmar / Huppermages',
    origin: 'Brâkmar & Siège de Bonta',
    status: 'decede',
    role: 'Antagoniste',
    firstAppearance: 'Chroniques de Bonta, Livre I : Julith',
    quote:
      '« Pour ramener celui que j’aime, je réduirais Bonta en cendres dix fois de suite s’il le fallait. »',
    summary:
      "Huppermage d'une puissance terrifiante et redoutable guerrière de Brâkmar, Julith Jurgen (née Abigor) reste gravée dans les mémoires sous le surnom de « Bouchère de Brâkmar ». Son destin bascula lorsqu'elle affronta puis aima passionnément son ennemi juré, le protecteur bontarien Jahash Jurgen, pour qui elle forgea même la célèbre Égide avant de lui donner un fils : le jeune Joris.\n\nBrisée par la mort de Jahash lors du siège de Bonta autour du Dofus Ébène, et haïe sans merci par sa belle-sœur Bakara Jurgen qui la tint pour responsable de ce drame, sa douleur se mua en une obsession dévastatrice. Son histoire tragique explique à elle seule le lien indissoluble entre Joris, Kérubim Crépin et le dragon noir Grougalorasalar.",
    storyEntries: [
      {
        id: 'myth-julith-1',
        chapter: 'Drame de Bonta · Dofus Ébène',
        title: 'L’Amour Interdit avec Jahash & la Chute',
        description:
          "Alors que Bonta et Brâkmar s'affrontaient sans merci, Julith et Jahash Jurgen s'aimèrent en secret malgré les serments qui les opposaient. Mais lorsque la guerre rattrapa leur famille et que le Dofus Ébène déchaîna sa puissance, Jahash se sacrifia pour sauver la cité, laissant Julith seule face au désespoir.",
        unlockLevel: 120,
      },
      {
        id: 'myth-julith-2',
        chapter: 'Héritage · Le Destin de Joris',
        title: 'La Revanche de la Sorcière & la Haine de Bakara',
        description:
          "Des années plus tard, Julith revint à Bonta dans l'espoir fou d'utiliser la magie du Dofus Ébène pour ressusciter son époux au prix de la destruction de la cité blanche. Traquée par sa belle-sœur Bakara Jurgen, c'est finalement son propre fils Joris, élevé dans le secret par Kérubim Crépin, qui parvint à briser le cycle de vengeance.",
        unlockLevel: 180,
      },
    ],
    relationNames: [
      { targetName: 'jahash jurgen', label: 'Son époux, Huppermage de Bonta', kind: 'family' },
      { targetName: 'joris', label: 'Son fils biologique', kind: 'family' },
      { targetName: 'kerubim crépin', label: 'A caché et élevé son fils', kind: 'rival' },
      { targetName: 'dofus ébène', label: 'Source de sa tragédie', kind: 'mystery' },
      { targetName: 'grougalorasalar', label: 'Dragon du Dofus Ébène', kind: 'mystery' },
    ],
    traits: ['Huppermage', 'Épouse de Jahash', 'Mère de Joris', 'Brâkmar'],
    chroniclerNote:
      "Note en marge : on oublie trop souvent à Bonta que celle qu'on maudit comme la « Bouchère » fut aussi l'épouse aimante de Jahash Jurgen, et que sa folie naquit d'un deuil qu'elle ne sut jamais accepter.",
  },
  {
    id: 'myth-jahash',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 180,
    name: 'Jahash Jurgen',
    epithet: 'Le Gardien du Dofus Ivoire',
    portrait: './portraits/jahash-jurgen.png',
    faction: 'Bonta / Ordre des Huppermages',
    origin: 'Cité Blanche de Bonta',
    status: 'decede',
    role: 'Allié',
    firstAppearance: 'Chroniques de Bonta, Livre I : Julith',
    quote:
      '« Esprit de la Balance, éclaire-moi de ta lumière. Et si je croise le chemin de la Bouchère de Brâkmar... donne-moi la force de l’affronter, pour qu’en ce monde, l’espoir renaisse. »',
    summary:
      "Grand Huppermage de Bonta, gardien du Dofus Ivoire et frère aîné de la puissante Bakara Jurgen, Jahash Jurgen fut l'incarnation même de la noblesse et de l'équilibre bontariens. Envoyé défendre la cité blanche face aux armées de Brâkmar, il affronta en un duel légendaire la redoutable Julith, la « Bouchère de Brâkmar ».\n\nContre toute attente, la haine entre les deux champions céda place à un amour absolu. Mariés en secret, ils eurent un fils, Joris, et Julith forgea même pour son époux la célèbre Égide de Jahash, que seul le gardien du Dofus Ivoire était digne de brandir.\n\nMais lorsque la guerre reprit et que le Dofus Ébène menaça d'anéantir Bonta, Jahash choisit le sacrifice suprême pour contenir la fureur de Grougalorasalar, sauvant la cité et laissant derrière lui un héritage impérissable.",
    storyEntries: [
      {
        id: 'myth-jahash-1',
        chapter: 'Guerre des Cités · Le Duel Légendaire',
        title: 'L’Affrontement contre Julith & la Naissance d’un Amour',
        description:
          "À la tête des défenseurs de Bonta, Jahash pria la Balance Krosmique avant de marcher contre l'armée sombre. Son combat titanesque contre Julith, l'arme vivante de Brâkmar, bouleversa leurs deux âmes : au lieu de s'entre-tuer, les deux Huppermages tombèrent amoureux, scellant une union interdite qui défiait les deux cités.",
        unlockLevel: 120,
      },
      {
        id: 'myth-jahash-2',
        chapter: 'Bonta · L’Égide & la Famille Jurgen',
        title: 'L’Égide de Jahash, Bakara & le Petit Joris',
        description:
          "De leur union naquit Joris Jurgen, tandis que Bakara, la sœur de Jahash, veillait sur l'honneur de l'ordre des Huppermages. Julith conçut pour son mari une Égide unique, symbole de leur pacte et du rôle de Jahash comme gardien du Dofus Ivoire.",
        unlockLevel: 150,
      },
      {
        id: 'myth-jahash-3',
        chapter: 'Le Siège de Bonta · Sacrifice Suprême',
        title: 'Contenir le Dofus Ébène au Prix de sa Vie',
        description:
          "Lorsque la tragédie frappa Bonta et que la colère du Dofus Ébène se déchaîna, Jahash donna sa vie pour briser la menace et sauver des milliers d'innocents. Sa mort plongea Julith dans la démence vengeresse, attisa la haine de Bakara et poussa Kérubim Crépin à recueillir le petit Joris.",
        unlockLevel: 180,
      },
    ],
    relationNames: [
      { targetName: 'julith jurgen', label: 'Son épouse, la Bouchère de Brâkmar', kind: 'family' },
      { targetName: 'joris', label: 'Son fils', kind: 'family' },
      { targetName: 'kerubim crépin', label: 'A recueilli son fils Joris', kind: 'ally' },
      { targetName: 'dofus ivoire', label: 'En fut le gardien légendaire', kind: 'ally' },
      { targetName: 'dofus ébène', label: 'Se sacrifia pour le contenir', kind: 'enemy' },
    ],
    traits: ['Huppermage', 'Gardien de l’Ivoire', 'Père de Joris', 'Bonta'],
    chroniclerNote:
      "Note en marge : les archives de Bonta conservent encore sa prière gravée sur sa cape légendaire, rappelant qu'il chercha la paix jusque devant l'abîme.",
  },
  {
    id: 'myth-aerafal',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 100,
    name: 'Aerafal',
    epithet: 'Dragon Primordial de l’Air',
    portrait: './img/db/look-8655bf1bfec8.webp',
    faction: 'Les Six Dragons Primordiaux',
    origin: 'Âge Primitif du Monde des Douze',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Cosmogonie & Quête du Dofus Émeraude',
    quote:
      '« Les vents portent la mémoire du monde ; nul ne peut enchaîner le souffle de la liberté. »',
    summary:
      "Créature majestueuse née des origines du Krosmoz, Aerafal est le Dragon Primordial de l'Air et le créateur du Dofus Émeraude. Insaisissable comme les courants célestes, il incarne la vitalité, le mouvement et l'esprit libre qui anime les cieux du Monde des Douze.\n\nSon œuf vert, dispersé lors de la chute de Bolgrot en l'An 130, fut le premier à guider les mortels sur le long chemin de la Réunification des Six.",
    storyEntries: [
      {
        id: 'myth-aerafal-1',
        chapter: 'Cosmogonie · Les Six Dragons',
        title: 'La Ponte du Dofus Émeraude & la Poupée de Sadida',
        description:
          "Comme ses frères et sœurs élémentaires, Aerafal succomba jadis au charme d'une poupée façonnée par le dieu Sadida. De cet amour naquit le Dofus Émeraude, un œuf d'un vert éclatant dans lequel le dragon des vents enferma l'essence même du souffle vital et de la liberté céleste.",
        unlockLevel: 60,
      },
      {
        id: 'myth-aerafal-2',
        chapter: 'An 130 · La Dispersion des Six',
        title: 'Le Vol de Bolgrot & la Disparition dans Amakna',
        description:
          "Lorsque le jeune dragon de feu Bolgrot réunit les Six Dofus Primordiaux avant de succomber face à Rykke Errel, l'œuf d'Aerafal s'évanouit dans les terres d'Amakna. Des siècles durant, il passa de main en main jusqu'à tomber dans la Forêt Maléfique, sous l'emprise fiévreuse du Dark Vlad.",
        unlockLevel: 100,
      },
      {
        id: 'myth-aerafal-3',
        chapter: 'Âge des Dofus · L’Éveil du Souffle',
        title: 'La Réconciliation & la Promesse des Vents',
        description:
          "Bien qu'il demeure invisible aux yeux des mortels ordinaires, Aerafal continue de veiller depuis les hautes couches célestes sur l'équilibre élémentaire du Krosmoz. Ceux qui libèrent le Dofus Émeraude de la rage du Dark Vlad entendent parfois, dans le vent des plaines, l'approbation silencieuse du dragon.",
        unlockLevel: 140,
      },
    ],
    relationNames: [
      { targetName: 'dofus émeraude', label: 'Son Dofus Primordial', kind: 'family' },
      { targetName: 'dark vlad', label: 'A longtemps retenu son œuf', kind: 'rival' },
      { targetName: 'ignemikhal', label: 'Dragon Primordial du Feu', kind: 'ally' },
      { targetName: 'aguabrial', label: 'Dragon Primordial de l’Eau', kind: 'ally' },
    ],
    traits: ['Dragon Primordial', 'Élément Air', 'Dofus Émeraude'],
    chroniclerNote:
      "Note en marge : les érudits d'Amakna prétendent qu'un courant d'air chaud en plein hiver annonce parfois le passage d'Aerafal au-dessus des nuages.",
  },
  {
    id: 'myth-ignemikhal',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 110,
    name: 'Ignemikhal',
    epithet: 'Dragon Primordial du Feu',
    portrait: './img/db/look-d93be5bfa804.webp',
    faction: 'Les Six Dragons Primordiaux',
    origin: 'Âge Primitif du Monde des Douze',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Cosmogonie & Quête du Dofus Pourpre',
    quote:
      '« Le feu dévore les faibles et forge les héros ; telle est la loi de ma flamme. »',
    summary:
      "Incarnation brûlante de l'élément Feu, Ignemikhal est le Dragon Primordial qui donna naissance au Dofus Pourpre par amour pour la poupée Ladysally, créée par le dieu Sadida. Fier, ardent et indomptable, son souffle a façonné les terres volcaniques des premiers âges du Monde des Douze.\n\nSon œuf cramoisi a traversé les siècles entre les mains de rois oubliés, de pillards et de conquérants, toujours attiré par ceux dont la volonté brûle le plus fort, jusqu'aux couloirs mouvants du Labyrinthe du Minotoror.",
    storyEntries: [
      {
        id: 'myth-ignemikhal-1',
        chapter: 'Cosmogonie · La Flamme Originelle',
        title: 'L’Amour de Ladysally & la Ponte du Dofus Pourpre',
        description:
          "Séduit par la grâce de Ladysally, l'une des poupées enchantées du dieu Sadida, Ignemikhal pondit le Dofus Pourpre dans une gerbe de braises éternelles. Il y enferma une part de sa fureur créatrice, faisant de cet œuf le symbole ultime de la puissance offensive.",
        unlockLevel: 80,
      },
      {
        id: 'myth-ignemikhal-2',
        chapter: 'Sables & Ruines · Le Trésor de Totankama',
        title: 'L’Œuf Convoité par les Souverains Oubliés',
        description:
          "Après la dispersion de l'An 130, la flamme d'Ignemikhal attisa la convoitise du légendaire Totankama et de générations de guerriers. Caché derrière une tablette brisée en cinq fragments, l'œuf finit par reposer sous la garde du Minotoror et du redoutable Minotot.",
        unlockLevel: 110,
      },
      {
        id: 'myth-ignemikhal-3',
        chapter: 'Âge des Dofus · L’Épreuve du Feu',
        title: 'Le Jugement des Cendres',
        description:
          "Pour Ignemikhal, la force sans maîtrise n'est qu'un incendie stérile. Seuls les aventuriers capables de traverser le dédale sans céder à l'avidité de ses gardiens peuvent soutenir le regard incandescent du dragon du Feu.",
        unlockLevel: 140,
      },
    ],
    relationNames: [
      { targetName: 'dofus pourpre', label: 'Son Dofus Primordial', kind: 'family' },
      { targetName: 'minotot', label: 'Gardien du Labyrinthe', kind: 'rival' },
      { targetName: 'aerafal', label: 'Dragon Primordial de l’Air', kind: 'ally' },
      { targetName: 'terrakourial', label: 'Dragon Primordial de la Terre', kind: 'ally' },
    ],
    traits: ['Dragon Primordial', 'Élément Feu', 'Dofus Pourpre'],
    chroniclerNote:
      "Note en marge : les forgerons de Brâkmar jurent que les meilleures lames du monde ont été trempées dans des cendres jadis effleurées par le souffle d'Ignemikhal.",
  },
  {
    id: 'myth-aguabrial',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 160,
    name: 'Aguabrial',
    epithet: 'Dragon Primordial de l’Eau',
    portrait: './img/db/look-207cb8ca3bec.webp',
    faction: 'Les Six Dragons Primordiaux',
    origin: 'Âge Primitif du Monde des Douze',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Cosmogonie, Dofus Turquoise & Dofus des Glaces',
    quote:
      '« L’eau garde en mémoire chaque larme versée, même celles que l’on tente de geler pour l’éternité. »',
    summary:
      "Dragon Primordial de l'Eau, Aguabrial est le créateur du Dofus Turquoise, né de son amour pour la poupée Dathura, mais aussi du célèbre Dofus des Glaces qui causa la perte de Frigost. Plus qu'aucun autre dragon, son histoire est marquée par les passions déchirantes et les drames humains.\n\nTrompé jadis par les manigances de Djaul, il engendra contre son gré le dragon de feu Bolgrot qu'il renia dans l'effroi, déclenchant une chaîne de tragédies qui secoua tout l'Âge des Dofus.",
    storyEntries: [
      {
        id: 'myth-aguabrial-1',
        chapter: 'Tragédie · Le Piège de Djaul',
        title: 'La Naissance de Bolgrot & le Remords d’un Père',
        description:
          "Manipulé par le démon Djaul qui lui présenta une fausse amante, Aguabrial engendra Bolgrot, un dragon de feu contraire à sa propre nature aquatique. Son rejet brutal brisa l'âme de son fils et pesa des siècles sur sa conscience, jusqu'à ce que l'esprit de Bolgrot soit enfin apaisé lors de la quête du Dofus Turquoise.",
        unlockLevel: 140,
      },
      {
        id: 'myth-aguabrial-2',
        chapter: 'An 550 · Frigost',
        title: 'Le Dofus des Glaces confié à Jiva & Harebourg',
        description:
          "Son second œuf légendaire, le Dofus des Glaces, fut remis par la protectrice Jiva au Comte Harebourg pour alimenter la Clepsydre de Frigost. Lorsque Djaul sabota la machine par vengeance, la puissance gelée d'Aguabrial engloutit toute l'île sous un siècle d'hiver éternel.",
        unlockLevel: 180,
      },
      {
        id: 'myth-aguabrial-3',
        chapter: 'Amour & Mémoire · Dathura',
        title: 'L’Éclat du Dofus Turquoise',
        description:
          "Malgré ses douleurs, l'amour sincère d'Aguabrial pour Dathura demeure gravé dans la coquille azurée du Dofus Turquoise. C'est cette émotion pure, mêlée de grâce et d'imprévisibilité, qui confère à l'œuf sa réputation de porte-bonheur prodigieux.",
        unlockLevel: 160,
      },
    ],
    relationNames: [
      { targetName: 'dofus turquoise', label: 'Son Dofus Primordial', kind: 'family' },
      { targetName: 'dofus des glaces', label: 'Son second œuf légendaire', kind: 'family' },
      { targetName: 'bolgrot', label: 'Son fils renié', kind: 'family' },
      { targetName: 'djaul', label: 'L’a piégé par ruse', kind: 'enemy' },
      { targetName: 'comte harebourg', label: 'A détourné son Dofus des Glaces', kind: 'rival' },
    ],
    traits: ['Dragon Primordial', 'Élément Eau', 'Père de Bolgrot'],
    chroniclerNote:
      "Note en marge : aucun autre dragon n'aura autant payé le prix de ses propres sentiments. De Bolgrot à Frigost, chaque larme d'Aguabrial a laissé une cicatrice sur la carte du monde.",
  },
  {
    id: 'myth-terrakourial',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 160,
    name: 'Terrakourial',
    epithet: 'Dragon Primordial de la Terre',
    portrait: './img/db/look-ef12d615d4ac.webp',
    faction: 'Les Six Dragons Primordiaux',
    origin: 'Âge Primitif du Monde des Douze',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Cosmogonie, Dofus Ocre & Dofus Vulbis',
    quote:
      '« Les montagnes s’élèvent et s’effritent, mais la terre patiente toujours jusqu’à l’heure de sa moisson. »',
    summary:
      "Colosse paisible et inébranlable, Terrakourial est le Dragon Primordial de la Terre, le créateur du Dofus Ocre et le père de la redoutable dragonne Tylezia, génitrice du Dofus Vulbis. Gardien silencieux de la fertilité et de la mémoire minérale du continent, il observe le tumulte des mortels avec la lenteur souveraine des siècles.\n\nSon destin recèle pourtant des épisodes tragiques, depuis la perte de son œuf dans l'antre du Kralamoure Géant jusqu'aux lourds secrets familiaux qui entourent sa fille Tylezia et la quête du Vulbis.",
    storyEntries: [
      {
        id: 'myth-terrakourial-1',
        chapter: 'Cosmogonie · Force de la Terre',
        title: 'L’Héritage du Dofus Ocre & le Kralamoure Géant',
        description:
          "En façonnant le Dofus Ocre, Terrakourial lia sa puissance à l'ensemble des créatures vivantes du Monde des Douze. La légende raconte qu'un vent violent emporta jadis son œuf jusqu'à l'antre du Kralamoure Géant, où le dragon dut lutter contre les tentacules du colosse marin avant que l'Ocre ne passe plus tard entre les mains d'Otomaï.",
        unlockLevel: 140,
      },
      {
        id: 'myth-terrakourial-2',
        chapter: 'Lignée Draconique · Le Temps des Secrets',
        title: 'Père de Tylezia & Gardien d’un Secret Ancien',
        description:
          "Terrakourial est également le père de Tylezia, la « Mort Rouge » qui pondit le Dofus Vulbis. Lors de la quête du Temps des Secrets, les aventuriers doivent remonter les méandres du temps pour percer la vérité que le dragon de la Terre avait dissimulée pendant des siècles au sujet de sa descendance.",
        unlockLevel: 200,
      },
      {
        id: 'myth-terrakourial-3',
        chapter: 'L’Éternelle Moisson · Otomaï',
        title: 'Le Pacte du Vivant',
        description:
          "En confiant indirectement le destin du Dofus Ocre à l'alchimiste Otomaï, l'esprit de Terrakourial impose aux chasseurs de Dofus une épreuve de patience sans équivalent : connaître et capturer l'essence de chaque espèce qui foule le sol du Monde des Douze.",
        unlockLevel: 160,
      },
    ],
    relationNames: [
      { targetName: 'dofus ocre', label: 'Son Dofus Primordial', kind: 'family' },
      { targetName: 'tylezia', label: 'Sa fille, Mère des Dragœufs', kind: 'family' },
      { targetName: 'dofus vulbis', label: 'Œuf de sa fille Tylezia', kind: 'mystery' },
      { targetName: 'otomaï', label: 'Gardien du Dofus Ocre', kind: 'ally' },
      { targetName: 'kralamoure géant', label: 'Ancien adversaire marin', kind: 'enemy' },
    ],
    traits: ['Dragon Primordial', 'Élément Terre', 'Père de Tylezia'],
    chroniclerNote:
      "Note en marge : on croit souvent Terrakourial lent et pacifique comme une colline d'Amakna, jusqu'au jour où l'on découvre combien de secrets il a enfouis sous ses racines.",
  },
  {
    id: 'myth-dardondakal',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 180,
    name: 'Dardondakal',
    epithet: 'Dragon Primordial Blanc de la Lumière',
    portrait: './img/db/look-ca66e70bfab3.webp',
    faction: 'Les Six Dragons Primordiaux',
    origin: 'Âge Primitif du Monde des Douze',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Cosmogonie, An 132 & Quête du Dofus Ivoire',
    quote:
      '« Là où la lumière d’ivoire se pose, les ténèbres reculent mais ne disparaissent jamais tout à fait. »',
    summary:
      "Majestueux dragon blanc incarnation de la Lumière pure, Dardondakal est le créateur du Dofus Ivoire, engendré par amour pour la poupée Ibago, et le pendant lumineux du dragon noir Grougalorasalar. Sa présence inspire depuis les temps anciens les idéaux de justice et de protection de la Cité Blanche de Bonta.\n\nSon destin est marqué par l'un des actes les plus terribles de l'histoire brâkmarienne : en l'An 132, le champion déchu Hyrkul parvint à l'abattre et exposa son crâne géant au cœur même de Brâkmar.",
    storyEntries: [
      {
        id: 'myth-dardondakal-1',
        chapter: 'Dualité Originelle · Lumière & Ténèbres',
        title: 'La Ponte du Dofus Ivoire & l’Équilibre face à Grougalorasalar',
        description:
          "Avec son jumeau d'ombre Grougalorasalar, Dardondakal maintenait la balance cosmique entre lumière et ténèbres. Engendré par amour pour la poupée Ibago du dieu Sadida, son Dofus Ivoire devint le symbole suprême de Bonta, porté jadis par le grand Huppermage Jahash Jurgen.",
        unlockLevel: 140,
      },
      {
        id: 'myth-dardondakal-2',
        chapter: 'An 132 · Le Trophée de Brâkmar',
        title: 'La Chute face à Hyrkul & le Crâne Exposé',
        description:
          "Armé de la puissance corrompue de Rushu et de Djaul, le guerrier Hyrkul affronta Dardondakal en l'An 132 et parvint à terrasser le dragon blanc. Son crâne monumental fut érigé en trophée macabre à Brâkmar, rappelant aux deux cités que même les immortels peuvent tomber.",
        unlockLevel: 180,
      },
      {
        id: 'myth-dardondakal-3',
        chapter: 'Caserne du Jour sans Fin · L’Héritage',
        title: 'L’Épreuve de Lumière gardée par Ilyzaelle',
        description:
          "Bien après sa chute, l'essence de Dardondakal continue de rayonner à travers le Dofus Ivoire. Seuls les vétérans capables de survivre à l'éclat impitoyable de l'Éternelle Sentinelle Ilyzaelle prouvent qu'ils sont dignes de reprendre le flambeau du dragon blanc.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'dofus ivoire', label: 'Son Dofus Primordial', kind: 'family' },
      { targetName: 'hyrkul', label: 'Son meurtrier en l’An 132', kind: 'enemy' },
      { targetName: 'jahash jurgen', label: 'Gardien héroïque de son œuf', kind: 'ally' },
      { targetName: 'grougalorasalar', label: 'Son pendant ténébreux', kind: 'rival' },
      { targetName: 'jiva', label: 'Protectrice de la lumière', kind: 'ally' },
    ],
    traits: ['Dragon Primordial', 'Dragon Blanc', 'Dofus Ivoire'],
    chroniclerNote:
      "Note en marge : quiconque a un jour levé les yeux vers le crâne colossal de Dardondakal à Brâkmar comprend aussitôt pourquoi les deux cités ne connaîtront jamais une paix facile.",
  },
  {
    id: 'myth-grougalorasalar',
    category: 'quete',
    alsoInQuests: true,
    arc: 'Dragons & Légendes',
    levelNumber: 180,
    name: 'Grougalorasalar',
    epithet: 'Dragon Primordial Noir des Ténèbres',
    portrait: './img/db/look-aea2f8063e88.webp',
    faction: 'Les Six Dragons Primordiaux',
    origin: 'Âge Primitif du Monde des Douze',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Cosmogonie, Drame de Bonta & Dofus Ébène',
    quote:
      '« On me nomme ténèbres par peur de ce que l’on ne comprend pas, mais sans la nuit, aucune étoile ne brille. »',
    summary:
      "Dragon noir légendaire et créateur du Dofus Ébène, Grougalorasalar incarne les ténèbres primordiales, la profondeur et la puissance cachée. Père de Crocoburio né de son union passée avec la dragonne Crocabulia, il est redouté par les habitants de Bonta depuis le siège tragique mené par la sorcière Julith Jurgen.\n\nPourtant, loin d'être un simple démon destructeur, il forme avec Dardondakal l'un des deux piliers de l'équilibre du Krosmoz, et une étincelle de son âme demeure mystérieusement liée au destin de Joris Jurgen à travers les siècles.",
    storyEntries: [
      {
        id: 'myth-grougalorasalar-1',
        chapter: 'Lignée Draconique · Crocabulia & Crocoburio',
        title: 'Le Père de Crocoburio & l’Épée Maudite',
        description:
          "Bien avant les guerres de Bonta, Grougalorasalar séduisit la dragonne Crocabulia. De cette union naquit Crocoburio, le souverain crocodaille dont l'âme fut plus tard forgée dans l'épée légendaire Crocobur, semant la terreur sur Amakna.",
        unlockLevel: 140,
      },
      {
        id: 'myth-grougalorasalar-2',
        chapter: 'Drame de Bonta · L’Âme Partagée',
        title: 'Le Sacrifice de Jahash & le Lien Éternel avec Joris',
        description:
          "Lors du combat titanesque entre Julith et Jahash Jurgen autour du Dofus Ébène, la fureur de Grougalorasalar menaça d'anéantir Bonta. Pour contenir le dragon noir, Jahash donna sa vie et une étincelle de l'âme draconique fut scellée dans le corps du jeune Joris, conférant à l'enfant protégé par Kérubim Crépin une destinée hors du commun.",
        unlockLevel: 180,
      },
      {
        id: 'myth-grougalorasalar-3',
        chapter: 'Réunification des Six · Dofus Ébène',
        title: 'L’Ultime Épreuve des Ténèbres',
        description:
          "Dernier des Six Dofus Primordiaux à se laisser conquérir, l'œuf de Grougalorasalar oblige l'aventurier à affronter sa propre part d'ombre. Sa maîtrise achève la réunification des Six et ouvre l'ère tumultueuse de l'Éliocalypse.",
        unlockLevel: 200,
      },
    ],
    relationNames: [
      { targetName: 'dofus ébène', label: 'Son Dofus Primordial', kind: 'family' },
      { targetName: 'joris', label: 'Partage une étincelle de son âme', kind: 'mystery' },
      { targetName: 'julith jurgen', label: 'A déchaîné son Dofus sur Bonta', kind: 'rival' },
      { targetName: 'jahash jurgen', label: 'S’est sacrifié pour le contenir', kind: 'enemy' },
      { targetName: 'crocabulia', label: 'Mère de son fils Crocoburio', kind: 'family' },
      { targetName: 'dardondakal', label: 'Son pendant lumineux', kind: 'rival' },
    ],
    traits: ['Dragon Primordial', 'Dragon Noir', 'Dofus Ébène'],
    chroniclerNote:
      "Note en marge : les mères bontariennes font peur aux enfants avec le nom de Grougalorasalar, mais Joris lui-même sait que la nuit protège autant qu'elle effraie.",
  },
];

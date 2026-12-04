import { DofusSeed } from './dofusEggs';

/**
 * Main-story figures that other sheets cite but that had no sheet of their
 * own. Facts follow the wiki: Chronologie and each figure's page.
 */
export const MAIN_QUEST_SEEDS: DofusSeed[] = [
  {
    id: 'myth-rykke-errel',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 60,
    name: 'Rykke Errel',
    epithet: 'Le Chevalier qui Terrassa Bolgrot',
    portrait: './img/db/cut-rykke-errel.webp',
    faction: 'Disciples de Iop',
    origin: 'Amakna',
    status: 'decede',
    role: 'Légende',
    firstAppearance: 'La Légende de Rykke Errel, par Fécaline la Sage',
    quote:
      '« Je suis venu pour te combattre, dragon. Je repars avec un ami… et c’est bien la plus étrange de mes victoires. »',
    summary:
      "Jeune disciple de Iop, Rykke Errel se dressa seul contre Bolgrot, le dragon rouge qui semait la terreur sur Amakna. Mais au lieu de la grande bataille annoncée, la créature s'agenouilla devant la bravoure du guerrier, et une amitié improbable naquit entre eux. Rykke rendait souvent visite au dragon, qui finit par être respecté plus que craint.\n\nTout bascula le jour où Rykke présenta à Bolgrot sa fiancée, Helséphine, magicienne Iop à la voix envoûtante. Le dragon s'éprit d'elle à son tour et, fou de jalousie, la tua avant de prendre la fuite. Rykke le poursuivit jusqu'au duel fratricide de l'an 130 : ses armes et sa magie terrassèrent le dragon, mais le jeune héros succomba peu après à ses blessures. C'est en cherchant à comprendre la folie de Bolgrot que les sages d'Amakna découvrirent les six Dofus Primordiaux cachés dans ses entrailles.",
    storyEntries: [
      {
        id: 'myth-rykke-1',
        chapter: 'Avant l’Âge des Dofus · Amakna',
        title: 'Le Dragon qui S’agenouilla',
        description:
          "Venu affronter Bolgrot, Rykke Errel ne trouva pas un monstre mais une créature rejetée de tous. Touché par le courage du Iop, le dragon refusa le combat. Les visites du chevalier transformèrent peu à peu la terreur d'Amakna en voisin redouté mais respecté.",
        unlockLevel: 40,
      },
      {
        id: 'myth-rykke-2',
        chapter: 'An 130 · La Légende de Rykke Errel',
        title: 'Le Duel des Anciens Amis',
        description:
          "Après la mort d'Helséphine, Rykke traqua celui qu'il appelait son ami. Les deux s'entretuèrent : le dragon tomba sous les coups du Iop, qui ne survécut guère à ses blessures. La légende retient son courage ; elle oublie souvent son chagrin.",
        unlockLevel: 60,
      },
      {
        id: 'myth-rykke-3',
        chapter: 'Héritage · La Découverte des Six',
        title: 'Ce que les Sages Trouvèrent',
        description:
          "Cherchant l'origine de la violence soudaine de Bolgrot, les sages d'Amakna ouvrirent le corps du dragon et y trouvèrent six Dofus. Le sacrifice de Rykke Errel ouvrit ainsi, sans qu'il le sache, l'Âge des Dofus. Son récit fut consigné par Fécaline la Sage.",
        unlockLevel: 80,
      },
    ],
    relationNames: [
      { targetName: 'bolgrot', label: 'Ami devenu ennemi mortel', kind: 'rival' },
      { targetName: 'helséphine', label: 'Sa fiancée bien-aimée', kind: 'family' },
      { targetName: 'fécaline la sage', label: 'Chroniqueuse de sa légende', kind: 'ally' },
      { targetName: 'dofus turquoise', label: 'L’un des six œufs trouvés dans le dragon', kind: 'mystery' },
    ],
    traits: ['Iop', 'Chevalier', 'Héros fondateur'],
    chroniclerNote:
      "Les Iops d'Astrub se disent tous descendants de Rykke Errel. Il est mort jeune et sans enfant, mais je n'ai jamais eu le courage de leur dire.",
  },
  {
    id: 'myth-helsephine',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 60,
    name: 'Helséphine',
    epithet: 'La Magicienne à la Voix Envoûtante',
    portrait: './img/db/cut-helsephine.webp',
    faction: 'Disciples de Iop',
    origin: 'Amakna',
    status: 'decede',
    role: 'Légende',
    firstAppearance: 'La Légende de Rykke Errel, par Fécaline la Sage',
    quote:
      '« Mon cœur est promis, grand dragon. Ni l’or ni la peur n’y changeront rien. »',
    summary:
      "Magicienne Iop à la voix envoûtante, Helséphine était la fiancée du chevalier Rykke Errel. Fier de son amour comme de son étrange amitié, le jeune héros tint à la présenter au dragon Bolgrot, sans se douter que cette rencontre allait tout faire basculer.\n\nBolgrot tomba à son tour sous le charme de la magicienne. Helséphine se refusa à lui et, dans un accès de fureur jalouse, le dragon la tua avant de s'enfuir. Sa mort déclencha le duel meurtrier entre Rykke Errel et Bolgrot, et avec lui la découverte des six Dofus Primordiaux. Peu de noms pèsent aussi lourd dans l'histoire du monde pour une vie aussi brève.",
    storyEntries: [
      {
        id: 'myth-helsephine-1',
        chapter: 'An 130 · La Légende de Rykke Errel',
        title: 'La Présentation au Dragon',
        description:
          "Rykke Errel voulut partager avec Bolgrot le bonheur de ses fiançailles. Le dragon, qui n'avait jamais connu que le rejet, découvrit en Helséphine un sentiment qu'il ne savait pas maîtriser.",
        unlockLevel: 40,
      },
      {
        id: 'myth-helsephine-2',
        chapter: 'An 130 · La Légende de Rykke Errel',
        title: 'Le Refus',
        description:
          "Helséphine resta fidèle à Rykke. Son refus déchaîna la fureur de Bolgrot, qui la tua avant de prendre la fuite. Les sages découvriront plus tard que les six Dofus enfouis dans le dragon avaient nourri sa folie.",
        unlockLevel: 60,
      },
    ],
    relationNames: [
      { targetName: 'rykke errel', label: 'Son fiancé', kind: 'family' },
      { targetName: 'bolgrot', label: 'Dragon jaloux qui la tua', kind: 'enemy' },
    ],
    traits: ['Iop', 'Magicienne', 'Tragédie'],
    chroniclerNote:
      "Les bardes chantent la colère du dragon et le courage du chevalier. Personne n'a jamais retenu une seule chanson d'Helséphine, alors que c'était elle, la voix.",
  },
  {
    id: 'myth-joris',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 120,
    name: 'Joris Jurgen',
    epithet: 'Fils de Julith, Gardien des Dofus Ivoire et Ébène',
    portrait: './img/db/look-20dc5666241b.webp',
    faction: 'Bonta · Huppermages',
    origin: 'Né à Bonta, élevé à Astrub',
    status: 'vivant',
    role: 'Mentor',
    firstAppearance: 'Dofus, Livre I : Julith',
    quote:
      '« Papycha m’a appris qu’on ne choisit pas sa famille… mais qu’on peut choisir pour qui on se bat. »',
    summary:
      "Né en l'an 390 à Bonta de l'union des Huppermages Julith Abigor et Jahash Jurgen, Joris devint dès le berceau le réceptacle de l'âme du dragon Grougalorasalar, lorsque l'emballement du Dofus Ébène manqua de raser la cité. Recueilli par le brocanteur Kerubim Crépin, il grandit à Astrub en écoutant les récits de jeunesse de son père adoptif, avec pour inséparable compagne la bontique Pupuce.\n\nEn l'an 400, il croise la route de sa mère, la redoutée Bouchère de Brâkmar. Lancé sur la piste du Dofus Ivoire avec sa tante Bakara, il découvre que Julith n'est pas le monstre de la légende, puis refuse de payer la résurrection de son père de milliers d'âmes. Avec l'aide de Grougalorasalar, il inverse le rituel et devient le gardien des Dofus Ivoire et Ébène. Le lien avec le dragon décuple sa force et sa longévité : des générations d'aventuriers le connaîtront plus tard sous le nom de Maître Joris.",
    storyEntries: [
      {
        id: 'myth-joris-1',
        chapter: 'An 390 · Siège de Bonta',
        title: 'L’Enfant au Dragon',
        description:
          "Nouveau-né, Joris recueillit l'âme de Grougalorasalar lorsque le Dofus Ébène s'emballa au cœur de Bonta. Kerubim Crépin l'emmena loin de la cité blanche et l'éleva comme son fils dans sa brocante d'Astrub.",
        unlockLevel: 100,
      },
      {
        id: 'myth-joris-2',
        chapter: 'An 400 · Dofus, Livre I : Julith',
        title: 'La Mère, le Dofus Ivoire et le Choix',
        description:
          "Après que Julith a frappé Kerubim et enlevé son amie Lilotte, Joris récupère le Dofus Ivoire dans la dimension d'Écaflipus avec Khan Karkass et Bakara. Tenté par la promesse de retrouver une famille, il comprend que le retour de Jahash coûterait des milliers d'âmes, et il renverse le rituel en jurant à Grougalorasalar de veiller sur le Dofus Ébène.",
        unlockLevel: 120,
      },
      {
        id: 'myth-joris-3',
        chapter: 'Après le Film · Incarnam et Bonta',
        title: 'Maître Joris',
        description:
          "Séparé de Grougalorasalar, leurs visions du monde ayant divergé, Joris revient sur Incarnam former les jeunes âmes, Pupuce toujours sur les talons. Il entre ensuite au service de Bonta comme diplomate et cherche à reprendre l'Œil de Grougalorasalar, relique volée à la cité blanche.",
        unlockLevel: 140,
        isSpoiler: true,
      },
    ],
    relationNames: [
      { targetName: 'julith jurgen', label: 'Sa mère biologique', kind: 'family' },
      { targetName: 'jahash jurgen', label: 'Son père, mort au siège de Bonta', kind: 'family' },
      { targetName: 'kerubim crépin', label: 'Son père adoptif, « Papycha »', kind: 'family' },
      { targetName: 'bakara jurgen', label: 'Sa tante, alliée de sa quête', kind: 'family' },
      { targetName: 'grougalorasalar', label: 'Dragon dont il porta l’âme', kind: 'mystery' },
      { targetName: 'dofus ébène', label: 'Œuf qu’il jura de protéger', kind: 'ally' },
    ],
    traits: ['Huppermage', 'Gardien de Dofus', 'Astrub'],
    chroniclerNote:
      "Maître Joris m'a corrigé trois fautes dans ce chapitre. Il m'a aussi fait remarquer, très poliment, que Pupuce venait de manger ma plume.",
  },
  {
    id: 'myth-bakara',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 120,
    name: 'Bakara Jurgen',
    epithet: 'Huppermage de Bonta dans l’Ombre de son Frère',
    portrait: './img/db/cut-bakara.webp',
    faction: 'Bonta · Huppermages',
    origin: 'Famille Jurgen',
    status: 'incertain',
    role: 'Allié',
    firstAppearance: 'Dofus, Livre I : Julith',
    quote:
      '« Mon frère avait la gloire. Moi, j’ai gardé la rancune. Elle, au moins, ne m’a jamais quittée. »',
    summary:
      "Huppermage de Bonta, Bakara Jurgen est la sœur de Jahash et la tante de Joris. Derrière son assurance et sa maturité affichées se cache une femme fragile, rongée par la vengeance, qui a vécu toute sa vie dans l'ombre de son frère et en souffre terriblement. C'est pour cette raison que le dragon Dardondakal refusa de lui confier la garde de son Dofus.\n\nElle tient Julith pour responsable de la mort de Jahash et lui voue une haine sans merci. Lorsque la Bouchère de Brâkmar revient à Bonta en l'an 400, Bakara accompagne pourtant son neveu dans la dimension d'Écaflipus à la recherche du Dofus Ivoire. On dit aussi qu'elle forma plusieurs Huppermages, dont Agatha Raknesse, avant que son peuple ne soit persécuté.",
    storyEntries: [
      {
        id: 'myth-bakara-1',
        chapter: 'Avant le Film · Bonta',
        title: 'Le Dofus Refusé',
        description:
          "Dardondakal perçut sous la façade de Bakara une blessure trop vive pour qu'on lui confie un Dofus. Ce refus nourrit encore l'amertume de l'Huppermage envers le destin de son frère.",
        unlockLevel: 100,
      },
      {
        id: 'myth-bakara-2',
        chapter: 'An 400 · Dofus, Livre I : Julith',
        title: 'La Tante et le Neveu',
        description:
          "Aux côtés de Joris et de Khan Karkass, Bakara part chercher le Dofus Ivoire dans la dimension d'Écaflipus. Sa haine de Julith y croise l'espoir d'un enfant qui voulait encore croire en sa mère.",
        unlockLevel: 120,
      },
    ],
    relationNames: [
      { targetName: 'jahash jurgen', label: 'Son frère, à l’ombre duquel elle a vécu', kind: 'family' },
      { targetName: 'joris jurgen', label: 'Son neveu', kind: 'family' },
      { targetName: 'julith jurgen', label: 'Belle-sœur qu’elle tient pour coupable', kind: 'enemy' },
      { targetName: 'dardondakal', label: 'Dragon qui lui refusa son Dofus', kind: 'mystery' },
    ],
    traits: ['Huppermage', 'Bonta', 'Vengeance'],
    chroniclerNote:
      "J'ai demandé à Bakara si elle avait pardonné. Elle m'a répondu que pardonner, c'était bon pour les Eniripsas. Je n'ai pas insisté.",
  },
  {
    id: 'myth-oropo',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 190,
    name: 'Oropo',
    epithet: 'Fondateur de la Fratrie des Oubliés',
    portrait:
      './img/db/look-619929d0b0c6.webp',
    faction: 'Fratrie des Oubliés',
    origin: 'Éliotrope né d’une faille du temps',
    status: 'vivant',
    role: 'Antagoniste',
    firstAppearance: 'L’Éliocalypse',
    quote:
      '« Les Dieux ne répondent jamais. Alors nous prendrons leur place, et nous répondrons enfin à ceux qu’on a oubliés. »',
    summary:
      "Mystérieux fondateur de la Fratrie des Oubliés, Oropo est un éliotrope : l'un de ces êtres nés par accident lorsqu'un Éliatrope usa des six Dofus éliatropes contre Ogrest, puis projetés à l'aube des temps par un couloir temporel. Déboussolés, porteurs de souvenirs et de sentiments qui ne sont pas les leurs, les éliotropes cherchèrent des réponses auprès des Dieux, en vain. De ce silence naquit l'ambition d'Oropo : renverser le Panthéon.\n\nIl réunit d'abord une fratrie d'éliotropes, puis, après une tentative désastreuse pour s'emparer de l'Éliacube, fonde la Fratrie des Oubliés : des enfants divins délaissés par leurs parents, résolus à remplacer les Douze. Oropo préfère agir dans l'ombre et laisse sa bien-aimée Echo, fille d'Eniripsa, représenter l'organisation. Boîte à douze faces, Éliacube, Dofus Primordiaux et jusqu'au Chaos d'Ogrest : siècle après siècle, il essaie toutes les pistes pour faire tomber les Dieux.",
    storyEntries: [
      {
        id: 'myth-oropo-1',
        chapter: 'Âge des Dofus · Île d’Oma',
        title: 'L’Éliacube et la Mort d’un Frère',
        description:
          "Pour s'emparer de l'Éliacube gardé par Chibi et Grougaloragran, la fratrie d'éliotropes attaque l'île d'Oma. Bouillon y tombe sous les coups du dragon ; Oropo, fou de rage, provoque une explosion de Wakfu qui le tue et emprisonne son esprit dans le cube, d'où il finira par s'échapper.",
        unlockLevel: 160,
      },
      {
        id: 'myth-oropo-2',
        chapter: 'Âge des Dofus · La Fratrie des Oubliés',
        title: 'Les Enfants que les Dieux Oublièrent',
        description:
          "De retour sur le Monde des Douze, Oropo rassemble les demi-dieux délaissés, d'Ush Galesh au Comte Harebourg. Sous l'identité de l'Explorancienne, Echo fonde l'ordre des Voyageurs Dimensionnels, qui ouvrira aux Douziens les dimensions divines. La Fratrie poussera plus tard Ogrest à réunir les six Dofus Primordiaux.",
        unlockLevel: 180,
      },
      {
        id: 'myth-oropo-3',
        chapter: 'Ère du Wakfu · L’Hyperzaap',
        title: 'L’Éliabombe',
        description:
          "Devenu le dernier des éliotropes, Oropo comprend que lui et les siens sont l'œuvre involontaire de Yugo. Il bâtit la Tour des Rêves et l'Hyperzaap pour frapper l'Inglorium. Au dernier moment, par amour pour Echo et pour sauver la Fratrie, il retient l'Éliabombe dans sa propre dimension et disparaît avec elle.",
        unlockLevel: 199,
        isSpoiler: true,
      },
    ],
    relationNames: [
      { targetName: "l'explorancienne", label: 'Echo, sa bien-aimée sous un autre nom', kind: 'family' },
      { targetName: 'ush galesh', label: 'Demi-dieu enrôlé dans la Fratrie', kind: 'ally' },
      { targetName: 'comte harebourg', label: 'Membre de la Fratrie, hôte du tournoi', kind: 'ally' },
      { targetName: 'ogrest', label: 'Instrument du Chaos qu’il orchestre', kind: 'mystery' },
      { targetName: 'jiva', label: 'Divinité qu’il veut renverser', kind: 'enemy' },
    ],
    traits: ['Éliotrope', 'Éliocalypse', 'Fratrie des Oubliés'],
    chroniclerNote:
      "Toutes mes sources sur Oropo se contredisent, sauf sur un point : il n'est jamais là où on croit. J'ai donc rédigé ce chapitre en regardant régulièrement derrière moi.",
  },
  {
    id: 'myth-rushu',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 180,
    name: 'Rushu',
    epithet: 'Roi des Shushus, Seigneur de la Shukrute',
    portrait: './img/db/art-rushu.webp',
    faction: 'Shushus',
    origin: 'La Shukrute',
    status: 'vivant',
    role: 'Antagoniste',
    firstAppearance: 'Aux origines du Krosmoz',
    quote:
      '« Un dieu ? Je n’en veux pas pour maître. J’en veux un siège, et je l’aurai, âme après âme. »',
    summary:
      "Maître de la Shukrute et l'un des dix démons primordiaux, Rushu incarne tous les vices de son peuple : cruauté, malveillance et besoin perpétuel de détruire. Lorsque les Dieux s'approprièrent l'Inglorium et laissèrent le plan inférieur aux démons, il commença sa carrière en assassinant ses frères et sœurs ; seul Médoroziam lui échappa un temps. Régnant sur un royaume vide, il vola alors les âmes qui s'incarnaient sur Incarnam pour les corrompre : ainsi naquirent les Shushus de Rushu.\n\nQuand Xélor bâtit son Horloge Divine de onze mois, Rushu la griffa pour y insérer Descendre et en confia la garde à Djaul le Patojeur. En l'an 24, son invasion des Shushus sur Amakna fut arrêtée par Goultard, mais la même année naquit Brâkmar, bâtie en son honneur. Enfermé depuis dans la Shukrute, il agit par ses fidèles, de Djaul à Brumaire et Hyrkul, et n'a qu'un but : devenir l'égal des Dieux.",
    storyEntries: [
      {
        id: 'myth-rushu-1',
        chapter: 'Aube du Krosmoz · La Shukrute',
        title: 'Le Fratricide',
        description:
          "Refusant de partager la Shukrute, Rushu massacra ses frères et sœurs démons. Médoroziam, l'unique survivant, fut rattrapé après avoir tenté d'enterrer un os dans l'univers, déchirant la trame du monde.",
        unlockLevel: 140,
      },
      {
        id: 'myth-rushu-2',
        chapter: 'An 10 · Le Mois de Descendre',
        title: 'La Griffe sur l’Horloge',
        description:
          "Rushu imposa Djaul comme gardien du mois qu'il avait ajouté à l'Horloge de Xélor. Le Patojeur échoua à lui rapporter un Dofus face à Aguabrial, et l'entrée de Sacrieur au Panthéon fit rugir le démon, qui estimait qu'on lui volait sa place.",
        unlockLevel: 160,
      },
      {
        id: 'myth-rushu-3',
        chapter: 'An 24 · Invasion d’Amakna',
        title: 'Les Shushus sur le Monde',
        description:
          "Douze ans après l'intrusion des jumeaux Karibd et Silar dans la Shukrute, Rushu lança ses Shushus sur Amakna. Goultard brisa l'invasion en s'emparant du Dofus Émeraude, éveillant pour la première fois le Dark Vlad. Le 12 Descendre de la même année, Brâkmar sortit de terre.",
        unlockLevel: 180,
      },
    ],
    relationNames: [
      { targetName: 'djaul', label: 'Fidèle serviteur, gardien de Descendre', kind: 'ally' },
      { targetName: 'brumaire', label: 'Comploteur à son service', kind: 'ally' },
      { targetName: 'hyrkul', label: 'Champion à qui il offrit l’immortalité', kind: 'ally' },
      { targetName: 'goultard', label: 'Brisa son invasion d’Amakna', kind: 'enemy' },
      { targetName: 'katar', label: 'Hôte de Médoroziam, son frère rescapé', kind: 'mystery' },
    ],
    traits: ['Démon primordial', 'Shukrute', 'Shushus'],
    chroniclerNote:
      "Chaque année, à Descendre, mes doigts gèlent sur la plume. Je sais à qui je le dois, et je ne lui écrirai pas de lettre de réclamation.",
  },
  {
    id: 'myth-katar',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 150,
    name: 'Katar',
    epithet: 'Le Sacrieur qui Brisa la Famille de Goultard',
    portrait: './img/db/art-katar.webp',
    faction: 'Serviteurs de Brâkmar',
    origin: 'Ancien soldat de Bonta',
    status: 'incertain',
    role: 'Antagoniste',
    firstAppearance: 'La légende de Goultard',
    quote:
      '« La mort m’a déçu, Goultard. Alors je suis revenu finir ce que nous avions commencé. »',
    summary:
      "Sacrieur au service de Djaul, Katar est l'homme qui massacra la famille de Goultard. Son passé reste incertain et ses récits se contredisent, mais on dit qu'il fut d'abord un valeureux soldat bontarien de l'Ordre du Cœur Vaillant, vainqueur à Gisgoul contre les troupes d'Hyrkul. Lorsque l'Ordre fut décimé lors de la bataille de l'Aurore Pourpre, sa soif de vengeance attira Djaul, qui permit au démon Médoroziam de prendre possession de lui.\n\nSa mission : transférer le démon dans le corps du demi-dieu Goultard pour en faire un serviteur de Brâkmar. Médoroziam se nourrissant de colère, Katar enleva et tua de sang-froid la famille de Goultard. Le transfert réussit, mais le Sacrieur fut décapité par le Iop devenu fou. Ressuscité en zombie par Brumaire, il revint plusieurs fois défier son ennemi, jusqu'à finir sa tête accrochée à la ceinture de Goultard.",
    storyEntries: [
      {
        id: 'myth-katar-1',
        chapter: 'Avant Brâkmar · L’Aurore Pourpre',
        title: 'Du Cœur Vaillant à la Possession',
        description:
          "Survivant du massacre de l'Ordre du Cœur Vaillant, Katar ne vivait plus que pour la vengeance. Djaul y vit l'hôte idéal et lui fit porter Médoroziam, le démon à tête de chien, frère rescapé de Rushu.",
        unlockLevel: 120,
      },
      {
        id: 'myth-katar-2',
        chapter: 'Gisgoul · La Tragédie de Goultard',
        title: 'La Rage de Médoroziam',
        description:
          "Pour que le démon change d'hôte, Goultard devait être fou de rage. Katar tua sa famille ; au cœur du combat, le Iop découvrit leurs corps. Vaincu, Katar vit le démon passer en Goultard, puis fut décapité par celui qu'il venait de briser.",
        unlockLevel: 150,
      },
      {
        id: 'myth-katar-3',
        chapter: 'Après la Mort · Le Retour du Zombie',
        title: 'Une Tête Bien Têtue',
        description:
          "Rappelé d'Externam par Brumaire, Katar reprit le démon et défia de nouveau Goultard. Médoroziam finit dévoré par la gelée Bilby ; démembré par la shushu Ombrage, Katar survécut à l'état de tête, que Goultard porta en trophée avant qu'une avalanche ne la livre au dieu Cornu Mollu.",
        unlockLevel: 170,
        isSpoiler: true,
      },
    ],
    relationNames: [
      { targetName: 'goultard', label: 'Ennemi juré dont il tua la famille', kind: 'enemy' },
      { targetName: 'dark vlad', label: 'Fureur née de son crime', kind: 'mystery' },
      { targetName: 'djaul', label: 'Démon qui fit de lui un hôte', kind: 'ally' },
      { targetName: 'brumaire', label: 'Le ramena d’Externam en zombie', kind: 'ally' },
      { targetName: 'hyrkul', label: 'Ennemi qu’il combattit à Gisgoul', kind: 'enemy' },
    ],
    traits: ['Sacrieur', 'Possédé', 'Mort-vivant'],
    chroniclerNote:
      "On m'assure que la tête de Katar parle encore. J'ai décliné l'interview : je doute qu'elle ait quelque chose d'aimable à dire sur les Iops.",
  },
  {
    id: 'myth-ogrest',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 199,
    name: 'Ogrest',
    epithet: 'L’Ogre dont les Larmes Noyèrent le Monde',
    portrait: './img/db/item-18332.webp',
    faction: 'Île d’Otomaï',
    origin: 'Né de l’Ogrine',
    status: 'vivant',
    role: 'Légende',
    firstAppearance: 'An 626, île d’Otomaï',
    quote:
      '« Je voulais seulement réparer son cœur. Pourquoi le monde entier s’est-il mis en travers de mon chemin ? »',
    summary:
      "Né en l'an 626 d'une préparation à base d'Ogrine dans laquelle les assistants d'Otomaï, Stone et Rochette, firent malencontreusement tomber des ingrédients, Ogrest est une petite créature verte aux longues oreilles que l'alchimiste éleva comme son propre fils. Il possède un estomac dimensionnel, des larmes capables de provoquer des inondations, et se métamorphose en monstre toujours plus grand et plus violent chaque fois qu'il avale un Dofus.\n\nTombé amoureux du corps inanimé de la poupée Dathura, il la ramena à la vie grâce à une larme, qui changea son cœur de saphir en Ogrine. Lorsque Dathura disparut, Ogrest entra au service de la Fratrie des Oubliés, qui lui fit croire que les Dofus Primordiaux la sauveraient. En 789, il défit les Dieux venus l'arrêter ; mais Dathura tomba dans l'abîme et, de chagrin, Ogrest pleura au sommet du Mont Zinit. Ses larmes noyèrent le monde : ce fut le Chaos d'Ogrest, et la fin de l'Âge des Dofus.",
    storyEntries: [
      {
        id: 'myth-ogrest-1',
        chapter: 'An 626 · Île d’Otomaï',
        title: 'L’Enfant de l’Ogrine',
        description:
          "Une maladresse de Stone et Rochette au-dessus du chaudron d'Otomaï donna naissance à Ogrest. L'alchimiste prit à cœur son rôle de père adoptif, et un lien indéfectible se tissa entre eux.",
        unlockLevel: 160,
      },
      {
        id: 'myth-ogrest-2',
        chapter: 'An 666 · Le Tournoi de la Fratrie',
        title: 'Prisonnier des Glaces',
        description:
          "Parti chercher Dathura, Ogrest combat en gladiateur au tournoi de la Fratrie des Oubliés, au château d'Harebourg, et le remporte. En tentant de saisir le Dofus des Glaces, il reste emprisonné dans la glace cent vingt-trois ans, tandis que le dragon Sipho sème la terreur sous son apparence.",
        unlockLevel: 180,
      },
      {
        id: 'myth-ogrest-3',
        chapter: 'An 789 · Le Chaos d’Ogrest',
        title: 'Les Larmes du Mont Zinit',
        description:
          "Chargé par la Fratrie de réunir les six Dofus Primordiaux, Ogrest bat les Dieux eux-mêmes. Mais Dathura tombe dans l'abîme. Le dernier Dofus en sa possession, il pleure au sommet du Mont Zinit et ses larmes inondent le Monde des Douze, ouvrant l'ère du Wakfu.",
        unlockLevel: 199,
        isSpoiler: true,
      },
    ],
    relationNames: [
      { targetName: 'otomaï', label: 'Son créateur et père adoptif', kind: 'family' },
      { targetName: 'dathura', label: 'La poupée qu’il aimait', kind: 'family' },
      { targetName: 'oropo', label: 'La Fratrie le manipula', kind: 'enemy' },
      { targetName: 'dofus des glaces', label: 'Le piégea dans la glace', kind: 'mystery' },
      { targetName: 'comte harebourg', label: 'Hôte du tournoi de la Fratrie', kind: 'mystery' },
    ],
    traits: ['Ogre', 'Ogrine', 'Chaos d’Ogrest'],
    chroniclerNote:
      "J'ai gardé ce chapitre pour la fin, comme on garde la dernière bougie. Chaque fois qu'il pleut sur Amakna, je me demande si quelqu'un, quelque part, a encore du chagrin.",
  },
  {
    id: 'myth-dathura',
    category: 'quete',
    arc: 'Dragons & Légendes',
    levelNumber: 190,
    name: 'Dathura',
    epithet: 'Dixième Poupée Divine de Sadida',
    portrait:
      './img/db/look-446fa4e39c12.webp',
    faction: 'Poupées de Sadida',
    origin: 'Création du dieu Sadida',
    status: 'disparu',
    role: 'Légende',
    firstAppearance: 'Aux origines du Dofus Turquoise',
    quote:
      '« Je ne me souviens pas de qui j’étais. Mais je sais à qui je dois d’être encore là. »',
    summary:
      "Dixième et dernière poupée divine du dieu Sadida, et la plus réussie de toutes, Dathura charma le dragon des Eaux Aguabrial, avec qui elle fit naître le premier Dofus Turquoise, avant de le quitter pour chercher le moyen de devenir humaine. Sa création rendit jalouse sa sœur Lacrima, neuvième poupée, qui perdit à sa naissance son statut de favorite et finit par la jeter du haut d'un précipice, transperçant son cœur.\n\nDes milliers d'années plus tard, l'alchimiste Otomaï retrouva son corps sans vie et tenta en vain de réparer son cœur ; l'une de ses tentatives donna naissance à Ogrest. L'ogre s'éprit d'elle et la ramena à la vie par ses larmes. Privée de ses souvenirs, Dathura vécut des jours heureux sur l'île d'Otomaï, jusqu'à disparaître, envoûtée par Lacrima. La suite tient de la légende : elle aurait poussé Ogrest à chercher les Dofus, puis l'aurait trahi. Une chose est sûre : sa chute dans l'abîme déclencha le Chaos d'Ogrest.",
    storyEntries: [
      {
        id: 'myth-dathura-1',
        chapter: 'Aube des Âges · Le Dofus Turquoise',
        title: 'La Poupée et le Dragon des Eaux',
        description:
          "Dathura séduisit Aguabrial et donna naissance au premier Dofus Turquoise, puis quitta le dragon pour devenir humaine. Jalouse, sa sœur Lacrima la précipita dans le vide ; Sadida, lui, ne cessa de l'appeler de sa flûte.",
        unlockLevel: 150,
      },
      {
        id: 'myth-dathura-2',
        chapter: 'An 626 et après · Île d’Otomaï',
        title: 'Un Cœur d’Ogrine',
        description:
          "Ogrest remplaça son cœur brisé par un saphir ; une seule de ses larmes le changea en Ogrine et réveilla la poupée. Sans mémoire mais pleine d'affection pour l'ogre, Dathura vécut avec lui et Otomaï.",
        unlockLevel: 170,
      },
      {
        id: 'myth-dathura-3',
        chapter: 'An 666 · An 789',
        title: 'La Flûte et l’Abîme',
        description:
          "Envoûtée par Lacrima grâce à la flûte de Sadida, Dathura disparaît en 666. On la revoit lors du combat d'Ogrest contre les Dieux, en 789, où elle tombe dans l'abîme. Le chagrin de l'ogre noie alors le monde.",
        unlockLevel: 199,
        isSpoiler: true,
      },
    ],
    relationNames: [
      { targetName: 'ogrest', label: 'L’ogre qui la ramena à la vie', kind: 'family' },
      { targetName: 'otomaï', label: 'Alchimiste qui retrouva son corps', kind: 'ally' },
      { targetName: 'aguabrial', label: 'Dragon des Eaux qu’elle charma', kind: 'mystery' },
      { targetName: 'dofus turquoise', label: 'Premier Turquoise, né d’elle et d’Aguabrial', kind: 'mystery' },
    ],
    traits: ['Poupée divine', 'Sadida', 'Ogrine'],
    chroniclerNote:
      "Les Sadidas taisent le nom de Dathura en présence de leurs enfants. Les enfants, eux, le connaissent tous : ils ont entendu la flûte.",
  },
];

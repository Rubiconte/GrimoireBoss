import { DofusSeed } from './dofusEggs';
import { RelationKind, StoryRole, CharacterStatus } from '../types/lore';

/**
 * Le Panthéon et les grandes factions du Monde des Douze.
 * D'après le wiki : pages Panthéon, Monde des Douze, chaque dieu, Fratrie
 * des Oubliés, Protecteurs, Bonta, Brâkmar, Shushus, etc.
 */

type Rel = [target: string, label: string, kind: RelationKind];
type Entry = [chapter: string, title: string, description: string, unlockLevel?: number];

interface SheetInput {
  id: string;
  arc: 'Les Dieux' | 'Les Factions' | 'Les Protecteurs';
  name: string;
  epithet: string;
  portrait: string;
  faction: string;
  origin: string;
  status?: CharacterStatus;
  role?: StoryRole;
  firstAppearance: string;
  quote: string;
  summary: string;
  entries: Entry[];
  rels: Rel[];
  traits: string[];
  note: string;
}

function sheet(s: SheetInput): DofusSeed {
  return {
    id: s.id,
    category: 'pantheon',
    arc: s.arc,
    levelNumber: 1,
    name: s.name,
    epithet: s.epithet,
    portrait: s.portrait,
    faction: s.faction,
    origin: s.origin,
    status: s.status ?? (s.arc === 'Les Dieux' ? 'legendaire' : 'vivant'),
    role: s.role ?? (s.arc === 'Les Dieux' ? 'Légende' : 'Neutre'),
    firstAppearance: s.firstAppearance,
    quote: s.quote,
    summary: s.summary,
    storyEntries: s.entries.map(([chapter, title, description, unlockLevel], i) => ({
      id: `${s.id}-${i + 1}`,
      chapter,
      title,
      description,
      unlockLevel: unlockLevel ?? 1,
    })),
    relationNames: s.rels.map(([targetName, label, kind]) => ({ targetName, label, kind })),
    traits: s.traits,
    chroniclerNote: s.note,
  };
}

const god = (slug: string) => `./img/db/art-god-${slug}.webp`;

// ═══════════════════════════════════ LES DIEUX ═══════════════════════════════════

const GODS: DofusSeed[] = [
  sheet({
    id: 'god-iop',
    arc: 'Les Dieux',
    name: 'Iop',
    epithet: 'Le Grand Batailleur, Seigneur des Braves',
    portrait: god('iop'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium',
    firstAppearance: 'L’un des Dix fondateurs du Monde',
    quote: '« Tu viendras, tu verras, tu vaincras. » — Premier commandement',
    summary:
      "Le Roi des Épées méprise les faibles et ne s'en cache pas. Quand on parle du « cœur d'Iop », ses disciples ne pensent pas à l'amour mais aux viscères qu'ils arrachent de la poitrine de leurs ennemis. Insolent jusque dans l'Inglorium, il s'attire régulièrement les foudres des autres dieux.\n\nC'est cette insolence qui causa sa faute la plus grave. Enivré par une chope magique que lui avait offerte Sadida, Iop abusa de Lacrima, l'une des poupées divines, et brisa ainsi l'interdit le plus strict du Panthéon. L'enfant qui en naquit, le Cornu Mollu, faillit un jour détruire le monde.",
    entries: [
      ['Aube des âges · Les jardins de Sadida', 'La chope empoisonnée', "Agacé par le Grand Batailleur, Sadida lui tend un piège pour le faire destituer : une chope magique, puis ses jardins. Iop y commet l'irréparable avec Lacrima. Le jour de l'accouchement, Sadida démembre le rejeton divin et scelle son âme dans neuf masques."],
      ['Âge des Dofus · Le Cornu Mollu', 'Vaincu par son propre fils', "Des siècles plus tard, l'enfant est libéré et sème le chaos. Iop vient lui-même réparer sa faute — et perd : le Cornu Mollu triomphe de son père et aspire ses pouvoirs, avant d'être vaincu par son demi-frère Goultard et scellé de nouveau."],
      ['An 647 · La croisade des Dieux', 'La tour abattue', "Quand la Fratrie des Oubliés lève une armée de trépamorts autour de trois tours, les Dieux partent en croisade. Dans sa colère, Iop abat la tour aérienne, mais ne peut empêcher l'érection des tours de Solar et de Bethel."],
    ],
    rels: [
      ['goultard', 'Fils et héritier', 'family'],
      ['god-sadida', 'Lui a tendu le piège de Lacrima', 'rival'],
      ['rykke errel', 'Disciple légendaire', 'ally'],
      ['fac-fratrie', 'Combat leurs trépamorts en 647', 'enemy'],
    ],
    traits: ['Épée', 'Croix de chevalier', 'Symbole : le Cœur'],
    note: "Pénitence de ses fidèles : douze semaines sans dégainer. Je n'ai jamais vu un Iop tenir plus de trois jours.",
  }),

  sheet({
    id: 'god-cra',
    arc: 'Les Dieux',
    name: 'Crâ',
    epithet: 'La Grande Chasseresse, Beauté Sylvestre',
    portrait: god('cra'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium',
    firstAppearance: 'L’une des Dix fondatrices du Monde',
    quote: '« Tu mesureras toujours la portée de tes actes. » — Septième commandement',
    summary:
      "Sa beauté est aussi redoutable que ses flèches : on dit que seuls ses disciples peuvent la regarder sans succomber à ses charmes, et encore faut-il que leur foi soit sans faille. La Dame de Carreau n'aime pas qu'on remette en cause le jugement des dieux, et ceux qui s'y risquent l'apprennent à leurs dépens.\n\nÀ l'Âge primitif, elle traqua la Reine Cornue avec Rathrosk, la Main Grise, jusque dans la forêt maléfique. La démone faillit lui dévorer le cœur ; seule l'intervention du dragon Terrakourial y mit fin.",
    entries: [
      ['Âge primitif · La forêt maléfique', 'La traque de la Reine Cornue', "Crâ et le bourreau des Dieux poursuivent la démone responsable de massacres sur le continent. Dans la forêt maléfique, la Reine Cornue prend le dessus et s'apprête à dévorer le cœur de la déesse, quand Terrakourial s'interpose."],
      ['Temple Crâ · Le pari de Kalisthe', 'La fille aveuglée', "Sa fille Kalisthe se vante d'être meilleure archère que sa mère. Le concours qui suit tourne mal : Kalisthe perd, et Crâ la maudit en la rendant aveugle. Elle laisse pourtant aux aventuriers une chance de lui rendre la vue, en vainquant l'œil sombre qui l'aveugle."],
    ],
    rels: [
      ['terrakourial', 'L’a sauvée de la Reine Cornue', 'ally'],
      ['dofus ocre', 'Œuf de son sauveur', 'mystery'],
    ],
    traits: ['Arc et flèche', 'Pomme rouge', 'Symbole : l’Étendue'],
    note: "Surnom à ne murmurer que dans son dos : « la Reine des Pommes ». J'ai encore une flèche plantée dans le chambranle de mon bureau.",
  }),

  sheet({
    id: 'god-eniripsa',
    arc: 'Les Dieux',
    name: 'Eniripsa',
    epithet: 'La Divine Praticienne, Fée des Miracles',
    portrait: god('eniripsa'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium',
    firstAppearance: 'L’une des Dix fondatrices du Monde',
    quote: '« Tu seras patient avec tes patients. » — Huitième commandement',
    summary:
      "Déesse à l'intelligence vive, curieuse de tout — trop, disent ceux qui la trouvent fouineuse. Sa bonté et sa sensibilité en font la divinité la plus appréciée du Panthéon, mais sensibilité ne veut pas dire sensiblerie : un Eniripsa recoud une panse éventrée sans sourciller.\n\nOn la fête le 2 Septange, à la Fiole Alliée, en souvenir du jour où elle versa sa fiole guérisseuse sur un monde frappé par la peste. C'est aussi son pouvoir qui changea le Dom de Pin en Dofus Sylvestre, seul remède à la corruption de Silvosse.",
    entries: [
      ['2 Septange · La Fiole Alliée', 'La peste vaincue', "Une épidémie foudroyante ravage le Monde des Douze. Eniripsa vide sa fiole sur le monde ; la fête de la Fiole Alliée commémore encore ce jour."],
      ['Âge des Dofus · Le Dom de Pin', 'Naissance du Dofus Sylvestre', "Pour guérir Silvosse de la corruption, la déesse infuse son pouvoir de soin dans le Dom de Pin, qui devient le Dofus Sylvestre."],
      ['Fratrie des Oubliés · Dame Echo', 'La fille qui se retourna contre les Dieux', "Echo, sa fille, mène la Fratrie des Oubliés : des demi-dieux délaissés qui veulent renverser leurs parents divins. Les chroniques ne disent pas si Eniripsa a jamais tenté de la retenir.", 60],
    ],
    rels: [
      ['dofus sylvestre', 'Né de son pouvoir de soin', 'family'],
      ['silvosse', 'L’a guéri de la corruption', 'ally'],
      ['fac-fratrie', 'Sa fille Echo en est la meneuse', 'mystery'],
    ],
    traits: ['Potions de soin', 'Petits cœurs roses', 'Symbole : les Mains'],
    note: "Pénitence : un bâillon et des moufles. Pour une déesse bavarde et des disciples qui soignent avec les mains, c'est bien vu.",
  }),

  sheet({
    id: 'god-ecaflip',
    arc: 'Les Dieux',
    name: 'Ecaflip',
    epithet: 'Le Maître du Jeu, Roi de la Fortune',
    portrait: god('ecaflip'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium · Ecaflipus',
    firstAppearance: 'L’un des Dix fondateurs du Monde',
    quote: '« Tu ne prendras aucune décision sans jouer d’abord à pile ou face. » — Premier commandement',
    summary:
      "Seuls les joueurs invétérés trouvent grâce à ses yeux. Les autres, il les expédie dans l'au-delà s'ils lui déplaisent — en leur laissant tout de même une chance de s'en tirer, car le Grand Taquin aime trop le jeu pour tricher tout à fait.\n\nIl aurait gagné sa place au Panthéon en affrontant l'Hydre aux neuf têtes : d'un poil de chacune de ses queues, il forgea l'arme des Neuf Queues, capable de les trancher toutes d'un coup. Son faible pour son fils Kerubim Crépin est devenu légendaire, et a empoisonné la vie d'Atcham, le frère jaloux.",
    entries: [
      ['Aube des âges · L’Hydre', 'Les Neuf Queues', "Pour prétendre au rang de dieu, il faut un exploit. Ecaflip affronte l'Hydre infernale dont les têtes repoussent sans cesse, et la vainc avec une arme tissée de ses propres poils."],
      ['Temple Ecaflip · L’œuf de Truche', 'Le chouchou', "Il charge le jeune Kerubim de lui rapporter un œuf de Truche en deux jours. Kerubim casse l'œuf et tente de le tromper avec une copie. Amusé par l'audace, Ecaflip en fait son préféré et finit par le laisser partir, avec une chance hors du commun."],
      ['Ecaflipus · Une autre vie', 'La dette de Kerubim', "Dans une vie ultérieure, Ecaflip arrache l'âme de Kerubim à Cire Momore. En échange, le chat doit nettoyer Ecaflipus après chacune des fêtes divines."],
    ],
    rels: [
      ['kerubim crépin', 'Fils préféré', 'family'],
      ['ush galesh', 'Fils, membre de la Fratrie', 'family'],
      ['god-ouginak', 'L’autre face de la pièce', 'rival'],
    ],
    traits: ['Cartes', 'Dé à six faces', 'Symbole : la Pièce'],
    note: "Ses fidèles décident tout à pile ou face. J'ai vu un Ecaflip choisir son épouse ainsi. Elle a dit oui à la deuxième pièce.",
  }),

  sheet({
    id: 'god-enutrof',
    arc: 'Les Dieux',
    name: 'Enutrof',
    epithet: 'Le Dragon d’Or Flamboyant, Seigneur des Abîmes',
    portrait: god('enutrof'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium · Enutrosor',
    firstAppearance: 'L’un des Dix fondateurs du Monde',
    quote: '« Tu ne refuseras jamais une expérience enrichissante, ni un repas gratuit. » — Dixième commandement',
    summary:
      "Grand Dragon divin au corps de magma et d'or fondu, Enutrof change en or tout ce qu'il désire. Chercheur insatiable, il parcourt les mondes à la recherche de matières rares, et il connaît bien l'âme des Dragons pour leur être apparenté. On lui doit le havresac, dont il fit cadeau aux Douziens.\n\nIl fut aussi celui qui prit Rathrosk sous son aile quand le fils de la Mort frappa aux portes de l'Inglorium, et fit de lui le bourreau des Dix : la Main Grise.",
    entries: [
      ['Âge primitif · La Main Grise', 'Le bourreau des Dix', "Rathrosk, fils de Thanatena, vient réclamer une place au Panthéon. Enutrof le recrute pour servir les intérêts des Dieux : il éliminera quiconque ose défier leur autorité, coupables comme innocents."],
      ['An 644 · Enutrosor', 'Le coffre-fort percé', "Les premiers portails des Voyageurs Dimensionnels débouchent dans le coffre-fort du dieu, en Enutrosor. Les disparitions de Flovor et Martalo 644 en sont la conséquence.", 40],
    ],
    rels: [
      ['fac-voyageurs', 'Ont percé son coffre en 644', 'enemy'],
      ['reine thanatena', 'Mère de son bourreau Rathrosk', 'mystery'],
    ],
    traits: ['Or', 'Sac et pioche', 'Symbole : les Doigts'],
    note: "Pénitence : un don conséquent aux bonnes œuvres. C'est la seule menace qui fasse pâlir un Enutrof.",
  }),

  sheet({
    id: 'god-feca',
    arc: 'Les Dieux',
    name: 'Féca',
    epithet: 'La Protectrice, Dame au Bouclier',
    portrait: god('feca'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium',
    firstAppearance: 'L’une des Dix fondatrices du Monde',
    quote: '« Tu te méfieras des individus qui dégagent une forte odeur de soufre. » — Huitième commandement',
    summary:
      "Coquette — ses disciples la surprennent à s'admirer dans son bouclier —, susceptible et prompte à s'enflammer, l'Altière Bergère est surtout la plus méfiante des Douze envers Rushu, qu'elle soupçonne toujours de préparer un mauvais coup.\n\nC'est elle qui apparut au jeune Allister et lui souffla le plan qui libéra Amakna du démon Uk'Not'Allag. La Gardienne-Party, chaque 4 Juinssidor, commémore cette apparition.",
    entries: [
      ['An 513 · Amakna', 'Le conseil au berger', "Féca apparaît à Allister et lui suggère un plan pour capturer le chef des démons. Le berger sacrifie son troupeau de Bouftous en un festin empoisonné ; Uk'Not'Allag, trop repu pour bouger, est entravé. Allister devient le premier roi d'Amakna."],
      ['Incarnam · Le peintre', 'Le Bouftou dans la caisse', "Un artiste à qui elle demande de peindre un Bouftou finit, excédé, par dessiner une caisse : « Le Bouftou que tu veux est dedans. » La déesse le rosse si fort qu'elle en oublie son bâton et son bouclier — à moins qu'elle ne les ait laissés en avertissement."],
    ],
    rels: [
      ['roi allister', 'Lui a inspiré la libération d’Amakna', 'ally'],
      ['rushu', 'Le démon dont elle se méfie', 'enemy'],
      ['fac-allister', 'Guilde née de son conseil', 'ally'],
    ],
    traits: ['Bouclier', 'Bâton de berger', 'Glyphes'],
    note: "Pénitence : un mois à garder les Bouftous sur la montagne. Pour une bergère divine, c'est moins une punition qu'un retour aux sources.",
  }),

  sheet({
    id: 'god-osamodas',
    arc: 'Les Dieux',
    name: 'Osamodas',
    epithet: 'Le Maître des Bêtes, Dompteur Céleste',
    portrait: god('osamodas'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium · Osavora',
    firstAppearance: 'Découvreur du Monde des Dix, an -8000',
    quote: '« Tu souffleras le chaud et le froid selon l’humeur des dragons divins. » — Huitième commandement',
    summary:
      "C'est lui qui découvrit, en l'an -8000, la planète morte où s'étaient éteints les Eliatropes, et lui qui envoya ses trois dragons — Spiritia, Helioboros et Ouronigride — y insuffler la vie. Le Monde des Douze lui doit son existence ; six descendants de ses dragons pondirent les Dofus Primordiaux.\n\nTaciturne, il préfère les créatures aux gens. Mais ce conquérant repenti, jadis rongé par le Feu Noir, garde des secrets. Il vola l'Ocre de Terrakourial pour créer les Dragoeufs, laissa le dragon mourir dans les tentacules du Kralamoure, et fit tuer le jeune Tyzerion pour que personne ne l'apprenne. Les Steamers le vénèrent sous sa forme marine, Oktapodas.",
    entries: [
      ['An -8000 · Le Monde des Dix', 'Les trois dragons', "Osamodas trouve à la planète abandonnée « un charme fou ». Spiritia, Helioboros et Ouronigride y rallument la vie ; les autres Dieux le rejoignent pour répartir le Feu Blanc et le Feu Noir."],
      ['Âge des Dofus · Les Dragoeufs', 'Le vol de l’Ocre', "Avec l'Ocre volé à Terrakourial et le Vulbis de Tylezia, il donne vie aux premiers Dragoeufs, puis confie l'Ocre au Kralamoure Géant. Terrakourial meurt en voulant le reprendre. Osamodas adopte sa fille Tylezia — et fait éliminer son petit-fils Tyzerion par Crocabulia, qui garde depuis le Vulbis contre son silence.", 60],
      ['Amakna · La révolte', 'Le village puni', "Les habitants du premier village d'Amakna s'emparent du Vulbis pour produire des Dofus. Le dieu retourne les Dragoeufs contre eux ; la presqu'île du sud leur appartient depuis."],
    ],
    rels: [
      ['terrakourial', 'Lui a volé son Dofus', 'enemy'],
      ['tylezia', 'Fille adoptive', 'family'],
      ['crocabulia', 'Complice et gardienne du Vulbis', 'mystery'],
      ['dofus vulbis', 'Source des Dragoeufs', 'mystery'],
      ['draegnerys', 'Fidèle gardienne des Dragoeufs', 'ally'],
      ['coqueline', 'Fille, membre de la Fratrie', 'family'],
    ],
    traits: ['Cornes et queue fourchue', 'Trinité Draconique', 'Symbole : le Fouet'],
    note: "On dit qu'il a taillé son long manteau dans la peau de ses ennemis. Après avoir lu l'affaire Terrakourial, je ne trouve plus la légende si exagérée.",
  }),

  sheet({
    id: 'god-sacrieur',
    arc: 'Les Dieux',
    name: 'Sacrieur',
    epithet: 'La Mère des Douleurs, Dame Écarlate',
    portrait: god('sacrieur'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium',
    firstAppearance: 'Accession au Panthéon : 1er Flovor de l’an 11',
    quote: '« Tu endureras mille douleurs pour faire souffrir mille maux en retour. » — Troisième commandement',
    summary:
      "Belle, rebelle et un brin opportuniste, Sacrieur endure sereinement les souffrances qu'on lui inflige mais ne supporte pas celles des autres : sa miséricorde envers les faibles se mue vite en colère vengeresse contre les oppresseurs. Elle apparaît parfois sur les champs de bataille désertés, pour verser une larme sur la terre gorgée de sang.\n\nElle n'était qu'une déesse mineure quand Djaul assassina Solar et plongea le monde dans le Long Descendre. Les Dix ne répondirent pas ; les mourants se tournèrent vers celle qui changeait la douleur en force. Ses fidèles devinrent légion et le Monde des Dix devint, malgré la fureur de Rushu, le Monde des Onze.",
    entries: [
      ['Ans 10 et 11 · Le Long Descendre', 'Celle qui répondit', "Famine et épidémies ravagent un monde gelé, sans que les Dieux n'interviennent. Sacrieur, elle, fait de la souffrance une arme. Le 1er Flovor de l'an 11, elle prend place au Panthéon."],
      ['Chaque 1er Flovor · La Pleurnichouille', 'La fête des larmes', "Son accession est commémorée chaque année à la Pleurnichouille, sous l'égide de Tolgnas."],
    ],
    rels: [
      ['djaul', 'Son hiver lui a ouvert le Panthéon', 'mystery'],
      ['solar', 'Sa mort a précédé son ascension', 'mystery'],
      ['rushu', 'Voit en elle une usurpatrice', 'enemy'],
    ],
    traits: ['Sang versé', 'Calice', 'Symbole : le Sang'],
    note: "Pénitence de ses fidèles : « éviter les coups durs ». Je n'ai jamais vu un Sacrieur y parvenir, ni d'ailleurs essayer.",
  }),

  sheet({
    id: 'god-sadida',
    arc: 'Les Dieux',
    name: 'Sadida',
    epithet: 'Le Maître des Poupées, Dieu Feuillu',
    portrait: god('sadida'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium · Jardin secret',
    firstAppearance: 'Créateur des Dix Poupées, an -211',
    quote: '« Ni le soleil, ni Sadida ne peuvent se regarder en face. » — Dicton',
    summary:
      "Dieu végétal par excellence, Sadida porte un masque pour que dieux et mortels puissent lui parler sans être aveuglés. C'est lui qui, en l'an -211, eut l'idée des Dix Poupées divines animées de cœurs d'Ogrine : six séduisirent un Dragon Primordial, et les six Dofus Primordiaux ouvrirent l'Âge des Dofus. Il confia son œil gauche à Dathura, sa favorite, pour veiller sur elles.\n\nMais il est aussi l'auteur du piège qui poussa Iop à la faute avec Lacrima, et celui qui enferma l'enfant né de ce crime, le Cornu Mollu, dans neuf masques. Depuis, il guide le culte des Zobals, gardiens de ces masques. La perte de Dathura le rongea au point qu'il dut abandonner son corps corrompu pour éclore à nouveau — juste à temps pour le mont Zinit.",
    entries: [
      ['An -211 · L’Inglorium', 'Les Dix Poupées', "Pour obtenir des Dofus, Sadida façonne dix poupées chargées de charmer les dix Dragons Primordiaux. Six réussissent. Les œufs battent à l'unisson et répandent l'Harmonie."],
      ['Aube des âges · Le culte des Zobals', 'Les neuf masques', "Le Cornu Mollu, réveillé par Razad, le premier Zobal, terrasse Iop et manque d'anéantir le monde. Sadida le scelle de nouveau et confie aux Zobals la garde des masques primordiaux, au péril de leur vie."],
      ['An 789 · Le mont Zinit', 'La renaissance et la chute', "Libéré de sa part d'ombre, Sadida renaît et monte au sommet du Zinit pour réparer Dathura. Quand il veut l'emporter, Ogrest le frappe avec une telle force que la montagne s'enfonce dans l'océan, avec la poupée.", 100],
    ],
    rels: [
      ['dathura', 'Sa poupée favorite', 'family'],
      ['ogrest', 'L’a frappé au mont Zinit', 'enemy'],
      ['god-iop', 'Victime de son piège', 'rival'],
      ['dofus turquoise', 'Né du charme de Dathura', 'mystery'],
    ],
    traits: ['Masque chamanique', 'Poupées', 'Dieu des Zobals'],
    note: "On l'aperçoit, paraît-il, les nuits de pleine lune de printemps, dansant sur les crêtes suivi d'une ribambelle de bourgeons. Je l'ai guetté trois printemps. Rien que des Bouftous.",
  }),

  sheet({
    id: 'god-sram',
    arc: 'Les Dieux',
    name: 'Sram',
    epithet: 'Le Grand Sournois, Seigneur des Ténèbres',
    portrait: god('sram'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium · Srambad',
    firstAppearance: 'L’un des Dix fondateurs du Monde',
    quote: '« Tu ne seras pas pris à tes propres pièges. » — Neuvième commandement',
    summary:
      "Imperturbable, Sram parle toujours d'un ton égal. Il peut passer pour une andouille tout juste sortie de sa cambrousse cosmique si cela sert ses intérêts ; en vérité, il est calculateur, manipulateur et sans pitié. Sa dimension, Srambad, abrite ses rejetons : Gein le Silencieux et la Reine des Voleurs.\n\nSon coup le plus célèbre fut le vol d'un culte entier. Jaloux du succès de Raval auprès des Roublards, il se présenta à eux sous le nom de Dralbour, leur unique dieu, et fit passer le fondateur du clan pour un simple émissaire. Raval fut écarté de sa propre création, et s'en alla nourrir sa rancune auprès de la Fratrie des Oubliés.",
    entries: [
      ['Après l’an 134 · Dralbour', 'Le dieu volé', "Sram évince Raval du Clan des Roublards en s'en proclamant le seul dieu. Le plan fonctionne à la perfection."],
      ['Joullier · Hécate', 'La rivale écartée', "Sentant en la divinité mineure Hécate une concurrente pour la maîtrise de l'ombre, il la propose comme protectrice de Joullier : une occupation qui l'empêchera de rassembler assez de fidèles pour prétendre au Panthéon."],
      ['An 644 · Srambad', 'L’assassin muet', "Gein, son fils, tente d'assassiner l'Explorancienne et se réfugie à Srambad. Les Voyageurs Dimensionnels ouvrent un portail pour l'y poursuivre.", 40],
    ],
    rels: [
      ['gein le silencieux', 'Fils, assassin muet', 'family'],
      ['reine des voleurs', 'Fille, souveraine de Srambad', 'family'],
      ['fac-roublards', 'Leur dieu sous le nom de Dralbour', 'mystery'],
      ['fac-fratrie', 'Sa fille Toxine en fut membre', 'mystery'],
    ],
    traits: ['Dague sacrificielle', 'Crâne souriant', 'Symbole : l’Ombre'],
    note: "Pénitence : agir en pleine lumière et ne pas effrayer d'enfants plusieurs jours durant. D'après mes sources, c'est la plus redoutée de tout le Panthéon.",
  }),

  sheet({
    id: 'god-xelor',
    arc: 'Les Dieux',
    name: 'Xélor',
    epithet: 'Le Maître du Temps, Gardien de l’Horloge Divine',
    portrait: god('xelor'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium · Xélorium',
    firstAppearance: 'Proclamation de l’an 0',
    quote: '« Tu n’arriveras jamais en retard sans avoir une bonne raison d’avance. » — Huitième commandement',
    summary:
      "Fasciné par les pulsations des six Dofus Primordiaux, Xélor construisit l'Horloge Divine, dont des papillons actionnent le mécanisme au rythme des œufs, et proclama l'an 0. Son visage reste caché sous une coiffe cornue ; son marteau porte le sceau de l'infini, et ses bandelettes tombent en poussière temporelle à chaque mouvement.\n\nC'est lui qui organisa le temps : les Mérydes pour les jours — une occupation qui écarte ces dieux mineurs du Panthéon —, les Démons des Heures pour les heures, et les Protecteurs pour les mois. Il fonda aussi Bonta et l'Ordre du Cœur Vaillant pour contenir l'influence de Rushu.",
    entries: [
      ['An 0 · L’Horloge Divine', 'Les onze mois', "Le cadran compte d'abord onze mois. Rushu le lacère pour en ajouter un douzième, Descendre, ralenti par des larves noires, et y place Djaul. Chaque mois reçoit alors un Protecteur."],
      ['Hormonde · Les Démons des Heures', 'Les vingt-quatre traîtres', "Xélor recrute vingt-quatre Shushus transfuges pour garder les heures du jour. Ils abusent de leur pouvoir ; il les enferme dans l'Hormonde."],
      ['An 25 · Bonta', 'Le contrepoids', "Face à Brâkmar, bâtie en une nuit, Xélor mandate Jiva, Pouchecot et Ménalt pour fonder la cité blanche, et confie à Ménalt l'Ordre du Cœur Vaillant."],
    ],
    rels: [
      ['comte harebourg', 'Fils, membre de la Fratrie', 'family'],
      ['fac-protecteurs', 'A nommé les Protecteurs des Mois', 'ally'],
      ['fac-demons-heures', 'Ses gardiens des heures, emprisonnés', 'rival'],
      ['fac-bonta', 'Fondateur de la cité', 'ally'],
      ['rushu', 'A lacéré son Horloge', 'enemy'],
    ],
    traits: ['Horloge Divine', 'Marteau de l’infini', 'Symbole : le Sablier'],
    note: "Lors de la marche de Vil Smisse sur Bonta en 350, Xélor remonta le temps pour tout effacer. Les morts ressuscitèrent. Je me demande combien de fois il l'a fait sans que personne ne le sache.",
  }),

  sheet({
    id: 'god-pandawa',
    arc: 'Les Dieux',
    name: 'Pandawa',
    epithet: 'La Soif Éternelle, Dame aux Bambous',
    portrait: god('pandawa'),
    faction: 'Panthéon des Douze',
    origin: 'Inglorium · Pandala',
    firstAppearance: 'Accession au Panthéon : 17 Martalo de l’an 12',
    quote: '« Hey, t’es qui, là ? » — Question rituelle, neuvième commandement',
    summary:
      "Pandawa était là au commencement, parmi les innombrables petits dieux. Un jour, elle trouva des Corbacs ivres autour d'une dépouille de Blop fermentée et eut LA révélation : son pouvoir grandirait avec l'art de la fermentation. Elle parlait à ceux qui buvaient ses breuvages pendant qu'ils étaient dans un état second, et tous les ivrognes du coin la trouvèrent formidable.\n\nAprès l'ascension de Sacrieur, le Panthéon comptait onze dieux, or l'équilibre des Feux Draconiques exige un nombre pair. Pandawa enivra les Onze de ses arguments et obtint la douzième place, à condition de les approvisionner en lait de bambou. Elle devint plus tard protectrice de Pandala, à la place du dragon Imagirorukam.",
    entries: [
      ['17 Martalo 12 · L’Inglorium', 'La douzième place', "Rushu réclame le siège vacant ; refusé, faute de fidèles. Pandawa, elle, convainc les Onze — qui « burent littéralement ses paroles ». Le Monde des Onze devient le Monde des Douze."],
      ['Pandala · Les dragons jumeaux', 'La Main de la Déesse', "Quand l'âme d'Imagirorukam se scinde en Imagiro et Orukam, Pandawa prend sa place de protectrice. En faisant tourner le Wukin et le Wukang dans sa paume, elle pourrait réunir les deux dragons."],
    ],
    rels: [
      ['imagiro', 'A pris sa place de protecteur', 'mystery'],
      ['orukam', 'A pris sa place de protecteur', 'mystery'],
      ['fac-pandassemblee', 'Guide spirituel de Pandala', 'ally'],
      ['god-sacrieur', 'Son arrivée a rendu le Panthéon pair', 'mystery'],
    ],
    traits: ['Éventail', 'Chopine à paille', 'Symbole : la Chope'],
    note: "Pénitence : boire cinq litres d'eau pure. Les Pandawas en parlent comme d'une torture ; je ne leur ai pas dit que je bois de l'eau tous les jours.",
  }),

  sheet({
    id: 'god-ouginak',
    arc: 'Les Dieux',
    name: 'Ouginak',
    epithet: 'Le Molosse Noir, l’Impitoyable',
    portrait: god('ouginak'),
    faction: 'Divinité hors du Panthéon',
    origin: 'Grand temple d’Ouginak',
    firstAppearance: 'Redécouverte de son temple',
    quote: '« Tu n’éplucheras jamais d’oignons, car un barbare ne verse aucune larme. » — Sixième commandement',
    summary:
      "Divinité cruelle et extrêmement exigeante, Ouginak est autant craint que vénéré : bourreau sadique pour les uns, incarnation de la ténacité et de la férocité primordiales pour les autres. Il ne choie pas ses fidèles ; il leur impose les pires épreuves pour tester leur détermination.\n\nCe que l'on tait plus volontiers, c'est qu'il serait le pendant d'Ecaflip, les deux dieux étant les faces d'une même pièce. Hérésie pour les uns, abomination pour les autres : Ouginaks et Ecaflips s'entendent comme chien et chat. La redécouverte de son temple a ramené son nom, et il se réjouit d'une nouvelle ère de barbarie.",
    entries: [
      ['Grand temple · Le retour', 'L’oublié', "Longtemps effacé des mémoires, le culte resurgit avec la redécouverte de son temple. Son dixième commandement est sans ambiguïté : « Tu aboieras des injures quand tu croiseras des Ecaflips. »"],
      ['Brâkmar · Les croquettes', 'Le troupeau servile', "La cité sombre capture des Ouginaks pour les réduire en esclavage, à l'aide d'une spécialité locale : des croquettes apaisantes."],
    ],
    rels: [
      ['god-ecaflip', 'L’autre face de la même pièce', 'rival'],
      ['fac-brakmar', 'Réduit ses fidèles en esclavage', 'enemy'],
      ['fac-fratrie', 'Sa fille Imaguni en est membre', 'mystery'],
    ],
    traits: ['Os à moelle', 'Collier à clous', 'Rage'],
    note: "Ses fidèles ne mentent jamais — « francs du collier », dit le texte. C'est la seule qualité qu'un Ecaflip lui ait jamais reconnue devant moi.",
  }),

  sheet({
    id: 'god-roi-dieu',
    arc: 'Les Dieux',
    name: 'Le Roi-Dieu',
    epithet: 'Le Monarque Mystérieux, dieu des Eliotropes',
    portrait: god('roi-dieu'),
    faction: 'Divinité hors du Panthéon',
    origin: 'Temple Englouti',
    status: 'incertain',
    firstAppearance: 'Apparition des Eliotropes',
    quote: '« Loué soit le Roi-Dieu, le protecteur des Eliotropes ! »',
    summary:
      "Nul ne connaît son nom. Le dieu des Eliotropes ne ferait pas partie des Douze, même si certains le prétendent. On le dit sage, fort et compatissant ; il inspire ses fidèles et intrigue tous les autres. Mortel ayant franchi les portes de l'Inglorium, dieu mineur devenu puissant, entité surgie d'une époque oubliée ? Les théologiens hésitent.\n\nLes rares récits qui affirment que les Eliotropes sont « les fragments d'un héros devenu dieu » sont peut-être les plus proches de la vérité : ces êtres sont nés, par accident, du pouvoir des six Dofus Eliatropes, et furent projetés à travers les âges. Le dernier d'entre eux, Oropo, fonda la Fratrie des Oubliés.",
    entries: [
      ['Aube des temps · Les reflets', 'Un peuple sans souvenirs', "Les Eliotropes seraient là depuis avant le premier rouage de l'Horloge de Xélor, et pourtant personne ne se souvient d'eux. Incapables de se reproduire, ils vivent plus longtemps chaque fois que l'un d'eux s'éteint."],
      ['Fin des Eliotropes', 'Le dernier fragment', "Oropo, dernier Eliotrope, porte en lui les âmes de ses frères. Quand il meurt dans l'explosion de l'Eliabombe, leur peuple cesse d'exister.", 120],
    ],
    rels: [
      ['oropo', 'Dernier de ses reflets', 'family'],
      ['fac-fratrie', 'Fondée par un Eliotrope', 'mystery'],
      ['fac-conseil-six', 'Le pouvoir dont naquirent ses fidèles', 'mystery'],
    ],
    traits: ['Chapeau royal', 'Bouclier et épée de Wakfu', 'Symbole : le Portail'],
    note: "Ses vertus : courage, loyauté, altruisme, sens du devoir. On croirait le portrait d'un jeune héros plutôt que celui d'un dieu. C'est peut-être tout le secret.",
  }),
];

// ═══════════════════════════════════ LES FACTIONS ═══════════════════════════════════

const FACTIONS: DofusSeed[] = [
  sheet({
    id: 'fac-fratrie',
    arc: 'Les Factions',
    name: 'Fratrie des Oubliés',
    epithet: 'Les enfants délaissés des Dieux',
    portrait: './img/db/fac-oropo.webp',
    faction: 'Organisation secrète',
    origin: 'Tour de Zabel · Tour des rêves',
    status: 'disparu',
    role: 'Antagoniste',
    firstAppearance: 'Quêtes « La Fratrie des Oubliés »',
    quote: '« Nos parents nous ont oubliés. Le monde, lui, se souviendra de nous. »',
    summary:
      "Une organisation secrète de demi-dieux et d'enfants de dragons qui veulent se venger de leurs parents divins et prendre leur place au Panthéon. Dame Echo, fille d'Eniripsa, la mène en apparence ; dans l'ombre, c'est Oropo, le dernier Eliotrope, qui tire les ficelles.\n\nTout commence par un accident cosmique : les Eliotropes, nés du pouvoir des Dofus Eliatropes, sont projetés à l'aube des temps. Aucun dieu ne les écoute. Oropo décide alors de renverser le Panthéon et rassemble les enfants que les Dieux ont abandonnés : Harebourg fils de Xélor, Ush Galesh fils d'Ecaflip, Toxine fille de Sram, Coqueline fille d'Osamodas, le dragon Volkaragnar, Raval… Leur vengeance traverse les siècles, de l'explosion du Dofus Ébène à Bonta jusqu'au Chaos d'Ogrest.",
    entries: [
      ['Aube des temps · Les Eliotropes', 'La première fratrie', "Oropo fonde une fratrie d'Eliotropes — Bouillon, Atone, Sidaire, Desperia, Ripulse — puis séduit Echo par la noblesse de sa cause. En voulant arracher l'Eliacube à Grougaloragran sur l'île d'Oma, il perd Bouillon, puis son propre corps, prisonnier du cube. Il mettra longtemps à revenir."],
      ['Fin du IVe siècle · Bonta', 'Le Dofus Ébène', "La Fratrie sabote le Dofus Ébène confié à Julith et le fait exploser au cœur de la cité blanche. Jahash et une grande partie de la population périssent.", 40],
      ['An 647 · Les trépamorts', 'La croisade contre les Dieux', "Raval commandite la destruction des statues des Douze le 30 Octolliard, puis lève une armée de morts-vivants autour de trois tours. Les Dieux répondent par une croisade. Toxine détourne les trépamorts contre les temples de classe ; trahie par Volkaragnar, elle est jugée par ses propres camarades.", 40],
      ['Ans 666 à 789 · Le champion', 'Le tournoi et le déluge', "La Fratrie organise un tournoi pour désigner celui qui rassemblera les Dofus Primordiaux : Ogrest l'emporte. En 788, Echo le libère de la glace et lui fait croire que Dathura veut les Dofus. En 789, la Fratrie frappe partout à la fois ; au mont Zinit, la colère d'Ogrest noie le monde.", 100],
      ['Ère du Wakfu · La tour des rêves', 'L’Eliabombe', "Oropo dévoile son vrai plan : un Hyperzaap vers l'Inglorium et une bombe pour l'anéantir. Ses camarades se retournent contre lui. Echo les envoie à travers le portail pour le forcer à choisir ; Oropo renonce, retient l'explosion dans sa dimension et meurt avec elle. La Fratrie disparaît avec eux.", 120],
    ],
    rels: [
      ['oropo', 'Fondateur et véritable chef', 'ally'],
      ['comte harebourg', 'Membre, fils de Xélor', 'ally'],
      ['ush galesh', 'Membre, fils d’Ecaflip', 'ally'],
      ['coqueline', 'Membre, fille d’Osamodas', 'ally'],
      ['volkaragnar', 'Dragon, membre puis traître à Toxine', 'ally'],
      ['ogrest', 'Leur champion', 'mystery'],
      ['dathura', 'Poupée de Sadida, alliée tardive', 'mystery'],
      ['goultard', 'Fils de Iop, sous les traits du Dark Vlad', 'mystery'],
      ['dofus ébène', 'Saboté pour exploser à Bonta', 'enemy'],
      ['fac-voyageurs', 'Leur couverture', 'ally'],
      ['god-iop', 'A abattu leur tour aérienne', 'enemy'],
    ],
    traits: ['Demi-dieux', 'Enfants de dragons', 'Vengeance'],
    note: "Ce qui me frappe, c'est qu'ils n'étaient pas méchants au départ. Juste des enfants à qui personne n'avait répondu. Les Dieux devraient y réfléchir.",
  }),

  sheet({
    id: 'fac-voyageurs',
    arc: 'Les Factions',
    name: 'Ordre des Voyageurs Dimensionnels',
    epithet: 'Les ouvreurs de portails',
    portrait: './img/db/fac-explorancienne.webp',
    faction: 'Ordre d’explorateurs',
    origin: 'Tour des Plaines de Cania',
    role: 'Neutre',
    firstAppearance: 'Disparitions de Flovor et Martalo 644',
    quote: '« Derrière chaque portail, un jardin secret des Dieux. Et derrière chaque jardin, de l’Orichor. »',
    summary:
      "Mené par l'Explorancienne, l'Ordre a mis au point une machine technomagique capable d'ouvrir des passages entre le Monde des Douze et les dimensions divines. Il faut pour cela un matériau très puissant, l'Orichor, qu'ils récoltent en grande quantité de l'autre côté.\n\nCe que les Voyageurs ignoraient, c'est que leur fondatrice n'était autre que Dame Echo, de la Fratrie des Oubliés. L'Orichor devait alimenter la boîte de Méthée, une relique à douze faces capable de rivaliser avec le pouvoir des Dieux. C'est Gein, fils de Sram, qui révéla son identité après avoir tenté de l'assassiner.",
    entries: [
      ['Flovor et Martalo 644 · Enutrosor', 'Les disparitions', "Des gens disparaissent aux quatre coins du monde. Le sergent Bolocon découvre des portails menant au coffre-fort d'Enutrof. Les Voyageurs se dévoilent, avec leur tour des Plaines de Cania."],
      ['644 · Srambad', 'La traque de Gein', "Accusés d'une vague de vols, les Voyageurs ouvrent un portail vers Srambad pour poursuivre Gein, l'assassin muet qui a voulu tuer l'Explorancienne."],
      ['Xélorium · Le Mal Dimensionnel', 'Les Égarés', "Rongés par l'usage des portails, les plus atteints se volatilisent et rejoignent le Xélorium, où ils sombrent dans la folie."],
      ['Révélation', 'Le vrai visage de l’Explorancienne', "L'Explorancienne n'était qu'un masque d'Echo. L'Ordre servait à réunir l'Orichor nécessaire à la boîte de Méthée, pour le compte de la Fratrie.", 60],
    ],
    rels: [
      ["l'explorancienne", 'Fondatrice et meneuse', 'ally'],
      ['gein le silencieux', 'A tenté d’assassiner leur cheffe', 'enemy'],
      ['fac-fratrie', 'Les commanditaires cachés', 'mystery'],
      ['god-enutrof', 'Premier coffre percé', 'enemy'],
    ],
    traits: ['Portails', 'Orichor', 'Technomagie'],
    note: "On s'engage chez eux pour l'aventure. On en revient avec le Mal Dimensionnel — quand on en revient.",
  }),

  sheet({
    id: 'fac-protecteurs',
    arc: 'Les Factions',
    name: 'Protecteurs des Mois',
    epithet: 'Les gardiens des saisons',
    portrait: './img/db/fac-protecteurs.webp',
    faction: 'Désignés par Xélor',
    origin: 'Horloge Divine',
    firstAppearance: 'Création de l’Horloge Divine, an 0',
    quote: '« Chaque mois a son gardien. Descendre, lui, a son démon. »',
    summary:
      "Quand Rushu lacéra l'Horloge Divine pour y ajouter Descendre, chacun des douze mois reçut un Protecteur chargé d'imposer sa volonté au climat. Jiva garde Javian, Silvosse Flovor, Ulgrude Martalo, Silouate Aperirel, Rosal Maisial, Sumens Juinssidor, Hécate Joullier, Pouchecot Fraouctor, Raval Septange, Maïmane Octolliard, Brumaire Novamaire — et Djaul, le démon placé par Rushu, Descendre.\n\nLeurs querelles font l'histoire du monde : l'assassinat de Solar et le Long Descendre, la bataille de l'Aurore Pourpre, et la malédiction qui fige Frigost hors du temps depuis 552.",
    entries: [
      ['31 Descendre de l’an 10 · Le Long Descendre', 'Le meurtre de Solar', "Djaul assassine Solar, protecteur de Javian, pour prolonger son mois. L'hiver ne s'achève qu'avec la victoire de Silvosse. L'année suivante, Jiva succède à Solar ; depuis, elle affronte Djaul chaque fin d'année."],
      ['12 Septange 26 · L’Aurore Pourpre', 'Les protecteurs en guerre', "Jiva, Pouchecot et Ménalt défendent Bonta contre les armées de Brâkmar, guidées dans l'ombre par Djaul, Brumaire et Raval. Ménalt tombe sous les coups d'Hyrkul ; Ulgrude le venge et hérite de Martalo."],
      ['31 Descendre 552 · Frigost', 'Le temps arrêté', "Djaul défait Jiva et maudit Frigost en représailles aux actions de Jiva et du Comte Harebourg. Depuis, l'Horloge Divine ne s'écoule plus pour l'île."],
    ],
    rels: [
      ['jiva', 'Protectrice de Javian', 'ally'],
      ['silvosse', 'Protecteur de Flovor', 'ally'],
      ['prot-ulgrude', 'Protecteur de Martalo', 'ally'],
      ['prot-silouate', 'Protecteur d’Aperirel', 'ally'],
      ['prot-rosal', 'Protecteur de Maisial', 'ally'],
      ['prot-sumens', 'Protecteur de Juinssidor', 'ally'],
      ['prot-hecate', 'Protectrice de Joullier', 'ally'],
      ['prot-pouchecot', 'Protecteur de Fraouctor', 'ally'],
      ['prot-raval', 'Protecteur de Septange', 'rival'],
      ['prot-maimane', 'Protecteur d’Octolliard', 'ally'],
      ['brumaire', 'Protecteur de Novamaire', 'rival'],
      ['djaul', 'Protecteur de Descendre, démon de Rushu', 'enemy'],
      ['prot-menalt', 'Ancien protecteur de Martalo', 'ally'],
      ['solar', 'Ancien protecteur de Javian, assassiné', 'ally'],
      ['god-xelor', 'Celui qui les a nommés', 'ally'],
    ],
    traits: ['Saisons', 'Calendrier', 'Mérydes'],
    note: "Ulgrude aime Jiva, qui l'a éconduit ; Hécate aime Ulgrude, qui n'en sait rien. Je n'invente rien : c'est écrit dans « Les Protecteurs des mois ».",
  }),

  sheet({
    id: 'fac-gardiennes',
    arc: 'Les Factions',
    name: 'Gardiennes d’Amakna',
    epithet: 'Les quatre sorcières des points cardinaux',
    portrait: './img/db/fac-gardiennes.webp',
    faction: 'Cercle de sorcières',
    origin: 'Amakna',
    status: 'disparu',
    firstAppearance: 'Légende de Bethel',
    quote: '« Quatre vents, quatre gardiennes. Il a suffi d’un cœur pour que la rose se fende. »',
    summary:
      "Quatre sorcières veillaient sur Amakna : Mériana au sud, Furye à l'ouest, Badmorva à l'est et Mama Ayuto au nord. Furye était la plus puissante d'entre elles.\n\nC'est elle que le sorcier Bethel séduisit. Quand il pactisa avec les serviteurs de l'Indicible pour ressusciter Bolgrot, les quatre gardiennes s'unirent contre lui. La tempête de leur affrontement ravagea la côte de Sufokia et tua l'Osamodas. Mais Furye, qui l'avait aimé, trahit son serment pour reprendre son œuvre.",
    entries: [
      ['Côte de Sufokia · La tempête', 'La chute de Bethel', "Les gardiennes affrontent Bethel, qui veut rendre vie au dragon Bolgrot. Leur combat déchaîne une tempête qui ravage Sufokia et emporte le sorcier."],
      ['Après Bethel · L’ouest', 'La gardienne parjure', "Furye renie son serment et tente de reprendre l'œuvre de l'homme qu'elle aimait."],
    ],
    rels: [
      ['mériana', 'Gardienne du Sud', 'ally'],
      ['bethel akarna', 'Le sorcier qu’elles ont abattu', 'enemy'],
      ['bolgrot', 'Le dragon qu’il voulait ressusciter', 'enemy'],
    ],
    traits: ['Sorcières', 'Points cardinaux', 'Serment brisé'],
    note: "Une gardienne pour chaque point cardinal, comme dans ces vieux contes. Celui-ci finit moins bien.",
  }),

  sheet({
    id: 'fac-bonta',
    arc: 'Les Factions',
    name: 'Bonta, la Cité Lumineuse',
    epithet: 'Cité blanche et sa milice',
    portrait: './img/db/art-fac-bonta.webp',
    faction: 'Monarchie constitutionnelle',
    origin: 'Nord-ouest des Plaines de Cania',
    firstAppearance: 'Fondation, an 25',
    quote: '« Pas de torture après 22 h, ni le dimanche. » — Charte de la milice bontarienne',
    summary:
      "Fondée en l'an 25 par les Protecteurs Jiva, Pouchecot et Ménalt sur ordre de Xélor, pour contrer l'influence de Rushu et de sa Brâkmar, Bonta s'est imposée comme la ville du bien et de la justice — même si elle abrite aussi des fanatiques aveuglés par leur foi ou leur soif de pouvoir.\n\nElle est gouvernée par cinq pouvoirs : le roi Beldarion, l'exécutif de Danathor, la milice d'Amayiro, le Grand Conseil et le juge Satirev Onivin. Sa milice compte trois Ordres : l'Œil Attentif (espions de Silvosse), le Cœur Vaillant (chevaliers de Ménalt) et l'Esprit Salvateur (mages-guérisseurs de Jiva).",
    entries: [
      ['Ans 25 et 26 · L’Aurore Pourpre', 'La cité naissante', "À peine bâtie, Bonta repousse les armées d'Hyrkul le 12 Septange 26. La guerre reprend jusqu'en 135, quand Maïmane scelle les émotions des deux cités dans des totems : c'est le Gel des Cités."],
      ['An 290 · L’incendie', 'Le roi assassiné', "Le Dark Vlad tue le roi Balbosus Sheran Sharm et met la ville à feu. Les Huppermages maîtrisent l'incendie et remplacent l'Ordre des fines lames à la garde des rois."],
      ['Fin du IVe siècle · Le Dofus Ébène', 'L’explosion', "La Fratrie des Oubliés fait exploser le Dofus Ébène au cœur de la cité ; Jahash et une grande partie de la population périssent.", 40],
      ['Ans 553 à 567 · Le roi grimaçant', 'Victoire et folie', "Ilyzaelle repousse l'offensive de Djaul et Domen en 553. Mais le roi Léorictus sombre dans la folie sous la couronne maudite d'Erazal ; Jiva et Pouchecot quittent la cité en 564, et le roi se jette des remparts en 567."],
    ],
    rels: [
      ['roi beldarion', 'Souverain', 'ally'],
      ['danathor', 'Détient l’exécutif', 'ally'],
      ['amayiro', 'Chef de la milice', 'ally'],
      ['jiva', 'Protectrice fondatrice', 'ally'],
      ['ilyzaelle', 'A repoussé Brâkmar en 553', 'ally'],
      ['fac-brakmar', 'Éternelle rivale', 'enemy'],
      ['fac-coeur-vaillant', 'Ordre de sa milice', 'ally'],
      ['fac-huppermages', 'Gardiens des rois', 'ally'],
      ['dark vlad', 'A incendié la cité en 290', 'enemy'],
    ],
    traits: ['Cité blanche', 'Trois Ordres', 'Huit tavernes'],
    note: "La milice offre cinq semaines de congés payés et un dojo en accès libre. Brâkmar recrute plutôt par enlèvement.",
  }),

  sheet({
    id: 'fac-brakmar',
    arc: 'Les Factions',
    name: 'Brâkmar, la Cité Sombre',
    epithet: 'Cité de Rushu et sa milice',
    portrait: './img/db/art-fac-brakmar.webp',
    faction: 'Dictature militaire',
    origin: 'Sud-ouest des landes de Sidimote',
    firstAppearance: 'Bâtie en une nuit, 12 Descendre 24',
    quote: '« Frappons vite et fort ; si ça bouge encore, frappons plus fort. » — Devise du Cœur Saignant',
    summary:
      "Bâtie en une seule nuit, le 12 Descendre 24 — par Rushu en personne, au mépris du Pacte, ou par Hyrkul le Tendancieux, selon les sources —, Brâkmar sent le soufre. Ville de métal posée sur la roche en fusion, reliée par des téléphériques, elle célèbre le culte du démon. Rares sont ceux dont la tête n'y est pas mise à prix.\n\nAprès le Triumvirat paralysé de Domen, Ralgen et Kalfen, Oto Mustam a pris le pouvoir par un coup d'État d'abord tenu secret. Sa milice compte trois Ordres : l'Œil Putride (espions de Brumaire), le Cœur Saignant (guerriers de Djaul) et l'Esprit Malsain (mages d'Hécate), chacun voué à haïr son pendant bontarien.",
    entries: [
      ['12 Descendre 24 · Les landes de Sidimote', 'La nuit du soufre', "La cité sort de terre en une nuit. Les Dieux réagissent : leurs temples s'élèvent en Amakna, et Bonta naît au nord."],
      ['12 Septange 26 · L’Aurore Pourpre', 'La déroute', "Les armées d'Hyrkul sont battues sous les murs de Bonta. Le guerrier sombre revient en 135, avant le Gel des Cités."],
      ['An 350 · Vil Smisse', 'La marche avortée', "Djaul confie ses armées au Roublard Vil Smisse, qui rase Gisgoul et marche sur Bonta pour son propre compte, laissant Brâkmar sans défense. Xélor finit par remonter le temps et tout effacer."],
      ['VIIe siècle · Oto Mustam', 'Le coup d’État', "Le chef de la milice emprisonne les triumvirs et fait croire qu'ils se réunissent encore. En 643, il signe l'Édit de Vhel avec ses homologues bontariens."],
    ],
    rels: [
      ['rushu', 'Démon tutélaire', 'ally'],
      ['oto mustam', 'Dictateur', 'ally'],
      ['domen', 'Ancien triumvir', 'ally'],
      ['hyrkul', 'Chef de ses premières armées', 'ally'],
      ['kaffra kyper', 'Dirige le Cœur Saignant', 'ally'],
      ['divad dleifrepok', 'Dirige l’Esprit Malsain', 'ally'],
      ['djaul', 'Patron du Cœur Saignant', 'ally'],
      ['fac-bonta', 'Éternelle rivale', 'enemy'],
    ],
    traits: ['Cité de métal', 'Contrebande', 'Trois Ordres'],
    note: "On dit qu'à Brâkmar tout le monde ne veut pas votre peau : certains veulent seulement votre argent, votre monture ou vos vêtements. C'est censé rassurer.",
  }),

  sheet({
    id: 'fac-coeur-vaillant',
    arc: 'Les Factions',
    name: 'Ordre du Cœur Vaillant',
    epithet: 'Les chevaliers de Ménalt',
    portrait: './img/db/fac-gholein.webp',
    faction: 'Milice de Bonta',
    origin: 'Tour des Ordres de Bonta',
    firstAppearance: 'Après l’érection des temples, an 24',
    quote: '« Seul un acte de bravoure ouvre nos rangs. »',
    summary:
      "Pour contrer Djaul et Rushu, Xélor plaça le centaure Ménalt à la tête d'un nouvel ordre chevaleresque, placé sous la protection du dragon Helioboros le Blanc, qui le baptisa et le chargea de garder les temples, les routes et les chemins. On n'y entre que par un acte de bravoure.\n\nAujourd'hui dirigés par Jerhyn Gholein, ses chevaliers honorent le sacrifice de leurs prédécesseurs à l'Aurore Pourpre. Ils vouent une haine réciproque à l'Ordre du Cœur Saignant de Brâkmar.",
    entries: [
      ['12 Septange 26 · L’Aurore Pourpre', 'La charge des Centorors', "Ménalt mène l'assaut contre Hyrkul. Le guerrier sombre le décapite et extermine ses centaures d'une explosion de Feu Noir."],
      ['Le même jour · Les spectres', 'La revanche des morts', "Raval relève les Centorors en spectres. Ils abattent Gghrugh, le champion de l'Aurore Pourpre, et forcent Hyrkul à la retraite : Brâkmar est mise en déroute. La tête de Ménalt orne depuis le sceptre de Raval."],
    ],
    rels: [
      ['hyrkul', 'Le meurtrier de Ménalt', 'enemy'],
      ['fac-bonta', 'Ordre de la milice', 'ally'],
      ['god-xelor', 'Fondateur de l’Ordre', 'ally'],
      ['kaffra kyper', 'Dirige l’Ordre rival', 'rival'],
    ],
    traits: ['Chevalerie', 'Centaures', 'Bravoure'],
    note: "Ménalt hante paraît-il le Champ du Repos, à la recherche de sa tête. Les Percepteurs centaures cherchent encore à la lui rendre.",
  }),

  sheet({
    id: 'fac-shushus',
    arc: 'Les Factions',
    name: 'Les Mille Shushus de Rushu',
    epithet: 'Démons de la Shukrute',
    portrait: './img/db/fac-shushu.webp',
    faction: 'Armée de la Shukrute',
    origin: 'Shukrute',
    role: 'Antagoniste',
    firstAppearance: 'Première invasion de Rushu, an 24',
    quote: '« Un Shushu enfermé n’est jamais qu’un Shushu qui attend. »',
    summary:
      "Démons de la Shukrute animés par la Stasis, l'énergie contraire au Wakfu, les Shushus n'ont qu'un but : semer le chaos. Rushu en commandait mille. En l'an 24, il les lança à l'assaut des Dofus Primordiaux ; l'invasion échoua, et chaque démon fut enfermé dans un objet — les armes shushutées — puis dispersé à travers le monde.\n\nOn distingue les Shushus mineurs, enfermés dans de simples objets en vente libre, et les majeurs — Djaul, Ombrage, Anathar, Rubilax, Uk'Not'Allag, Debruk'Sayl, Bulak'Shub'Tan… —, dont les armes sont confiées à l'Ordre des Gardiens de Shushus, sous peine de voir le démon posséder son porteur.",
    entries: [
      ['Aube des âges · Les dix démons', 'Le fratricide', "Les dix premiers démons s'incarnèrent en même temps que les dix premiers dieux. Rushu, lassé de partager, tua huit de ses frères et sœurs. Seule Médoroziam s'enfuit. Un Pacte l'engagea ensuite à ne pas intervenir sur le plan matériel."],
      ['An 24 · Première invasion', 'Les armes shushutées', "Les mille Shushus déferlent sur le monde. Vaincus, ils sont scellés un à un dans des armes et des objets."],
      ['Ère du Wakfu · Les Griffes Pourpres', 'Seconde invasion', "Rushu et ses démons affrontent la flotte de Sufokia avant d'être repoussés dans la Shukrute, notamment grâce à Goultard.", 100],
    ],
    rels: [
      ['rushu', 'Leur roi', 'ally'],
      ['djaul', 'Shushu majeur', 'ally'],
      ['anerice la shushess', 'Démone de la Shukrute', 'mystery'],
      ['goultard', 'Les a repoussés aux Griffes Pourpres', 'enemy'],
      ['fac-demons-heures', 'Shushus transfuges', 'rival'],
    ],
    traits: ['Stasis', 'Possession', 'Armes shushutées'],
    note: "Le passe-temps favori des Shushus s'appelle le Rush : survivre le plus longtemps possible face à des Pyrashus dans une arène. Ce sont des démons, mais ils ont le sens du spectacle.",
  }),

  sheet({
    id: 'fac-demons-heures',
    arc: 'Les Factions',
    name: 'Démons des Heures',
    epithet: 'Les vingt-quatre gardiens déchus du jour',
    portrait: './img/db/art-fac-demons-heures.webp',
    faction: 'Hormonde',
    origin: 'Hormonde',
    role: 'Antagoniste',
    firstAppearance: 'Après la création de l’Horloge Divine',
    quote: '« Minuit finit toujours par sonner. »',
    summary:
      "Des Shushus qui trahirent Rushu pour échapper à la tyrannie de la Shukrute, et pactisèrent avec Xélor. Le Grand Chronomaître leur confia chacun une heure du jour et des noms « aux douces consonances poétiques » : III, IV, VI, XIII, XIX… Ils profitèrent de leur pouvoir pour plonger le monde dans le chaos, et Xélor les enferma dans l'Hormonde.\n\nLa frontière n'est pas tout à fait close : des aventuriers y sont parfois aspirés et jetés dans l'arène. Minuit, démone de la vingt-quatrième heure, règne sur ses pairs et rêve de réunir les Dofus Primordiaux pour se venger des Dieux.",
    entries: [
      ['Hormonde · L’arène', 'Les prisonniers du temps', "Les aventuriers qui franchissent les failles doivent s'entre-tuer dans l'arène : c'est leur seul espoir de rentrer chez eux."],
      ['Minuit · Pym Eoliath', 'Le fils et les Dofus', "Minuit engendre Pym Eoliath pour qu'il lui rapporte les Dofus. Xélor découvre le plan et la place sous la tutelle des autres démons. C'est pourtant elle qui l'avertit de l'anomalie qui faisait recommencer l'Aurore Pourpre, et sauva Bonta.", 40],
    ],
    rels: [
      ['god-xelor', 'Maître qui les a emprisonnés', 'rival'],
      ['fac-shushus', 'Leurs anciens frères', 'enemy'],
      ['rushu', 'Le roi qu’ils ont trahi', 'enemy'],
    ],
    traits: ['Heures', 'Hormonde', 'Arène'],
    note: "Il y a un XXV dans la liste officielle des Démons des Heures. Personne n'a su me dire à quoi correspond la vingt-cinquième heure.",
  }),

  sheet({
    id: 'fac-roublards',
    arc: 'Les Factions',
    name: 'Clan des Roublards',
    epithet: 'Poseurs de bombes et famille Smisse',
    portrait: './img/db/fac-vil-smisse.webp',
    faction: 'Clan criminel',
    origin: 'Temple Roublard, cimetière d’Amakna',
    role: 'Antagoniste',
    firstAppearance: 'Fondation par Raval, an 134',
    quote: '« Personne n’est ton ennemi : tout le monde est ta source de profit. » — Code roublard',
    summary:
      "Fins stratèges et poseurs de bombes, les Roublards furent fondés en 134 par Raval, protecteur de Septange, pour contrer l'influence de Djaul. Longtemps tapis dans l'ombre par peur du démon, ils perdirent leur fondateur quand Sram se présenta à eux sous le nom de Dralbour, leur unique dieu.\n\nLa famille Smisse en est la plus célèbre lignée, et Vil Smisse son chef le plus fameux. Secte peu nombreuse mais très dangereuse à l'origine, le clan s'est beaucoup ouvert depuis Descendre 640 : on dit qu'il suffit d'en passer la porte pour y entrer.",
    entries: [
      ['An 134 · Raval', 'Le clan volé', "Raval crée le clan ; Sram le lui prend sous l'identité de Dralbour. Raval s'en va, amer, vers la Fratrie des Oubliés."],
      ['An 350 · La marche sur Bonta', 'Le général roublard', "À la tête des armées de Brâkmar, Vil Smisse rase Gisgoul et marche sur Bonta pour son propre compte. Xélor efface tout en remontant le temps."],
      ['An 636 · Uk’Not’Allag', 'L’évasion', "Les Roublards de Vil aident Léthaline Sigisbul à libérer le démon Uk'Not'Allag. Plus tard, ils font assassiner le prince Wabbit pour annuler son mariage avec la nièce du roi Allister."],
    ],
    rels: [
      ['hanniboul smisse', 'Membre de la famille Smisse', 'family'],
      ['god-sram', 'Leur dieu sous le nom de Dralbour', 'mystery'],
      ['reine des voleurs', 'Rivale de Vil Smisse', 'rival'],
      ['roi allister', 'Cible de leurs complots', 'enemy'],
    ],
    traits: ['Bombes', 'Famille Smisse', 'Foulard'],
    note: "Le foulard de Vil Smisse aurait été porté par bien des chefs au fil des générations. Tous seraient devenus fous. Le clan continue pourtant de se le disputer.",
  }),

  sheet({
    id: 'fac-pandassemblee',
    arc: 'Les Factions',
    name: 'Pandassemblée',
    epithet: 'Le conseil du Palais de bambou',
    portrait: './img/db/fac-grandapan.webp',
    faction: 'Gouvernement de Pandala',
    origin: 'Palais de bambou, Pandala',
    firstAppearance: 'Ouverture de Pandala, an 636',
    quote: '« Aussi paisibles que soient nos paysages, nos querelles ne le sont pas. »',
    summary:
      "La Pandassemblée réunit le Grandapan, guide spirituel des Pandawas, la Daimya Hikomi, souveraine de l'île, et les chefs de clans, sages, prêtres et dignitaires : le chaman Surivitna, Danaba Retzu des spiritueurs, Migi Ude de la garde, la commandante Wulan, le Prêtre de Pandawa, le Maître du Pandawushu… Elle arbitre les conflits internes comme externes.\n\nLe Grandapan, qui communique avec Pandawa et les esprits par le Plan Astral, a ouvert l'île au monde et fait construire le pont vers le continent. Cette décision lui vaut l'hostilité armée des Pandikazes.",
    entries: [
      ['An 636 · Le pont', 'L’ouverture', "Le Grandapan ouvre Pandala aux étrangers et au commerce. Les indépendantistes crient à la trahison."],
      ['An 650 · Le réveil de Pandala', 'L’assassinat manqué', "Les Pandikazes pénètrent dans le Palais de bambou pour tuer la Daimya. Elle leur échappe en se cachant parmi ses suivantes. Le Grandapan se retranche dans la taverne interdite et conseille la souveraine depuis l'ombre."],
    ],
    rels: [
      ['daimya hikomi', 'Souveraine', 'ally'],
      ['surivitna', 'Chaman', 'ally'],
      ['maître du pandawushu', 'Membre', 'ally'],
      ['god-pandawa', 'Déesse protectrice', 'ally'],
      ['fac-pandikazes', 'Rebelles armés', 'enemy'],
    ],
    traits: ['Pandala', 'Palais de bambou', 'Plan Astral'],
    note: "L'assemblée la plus sage du monde se réunit dans un palais où l'on sert du lait de bambou fermenté. Je n'ose pas imaginer les fins de séance.",
  }),

  sheet({
    id: 'fac-pandikazes',
    arc: 'Les Factions',
    name: 'Pandikazes',
    epithet: 'Guérilleros indépendantistes de Pandala',
    portrait: './img/db/fac-pandore.webp',
    faction: 'Pandissidans',
    origin: 'Repaire d’Aerdala',
    role: 'Antagoniste',
    firstAppearance: 'Opposition au pont de Pandala, an 636',
    quote: '« Pandala aux Pandawas. Les Dofus, et les aventuriers qui les suivent, dehors. »',
    summary:
      "Branche armée des Pandissidans, les Pandikazes suivent les ordres du Maître Pandore depuis leur repaire d'Aerdala. Ils refusent le pont qui relie l'île au continent, l'ouverture décidée par le Grandapan et la présence de Dofus sur Pandala, qui attirent les aventuriers cupides.\n\nIls accusent le guide spirituel de laxisme, surtout depuis la ratification de l'Édit de Vhel, et n'hésitent pas à s'en prendre aux visiteurs qui foulent la terre de leurs ancêtres.",
    entries: [
      ['An 636 · Le pont', 'La révolte', "Les Pandikazes prennent les armes contre la construction du pont et l'ouverture de l'île."],
      ['An 650 · Le Palais de bambou', 'La nuit des lames', "Lors du réveil de Pandala, ils attaquent le palais pour tuer la Daimya Hikomi et croient avoir réussi, jusqu'à découvrir qu'elle s'est cachée parmi ses suivantes."],
    ],
    rels: [
      ['daimya hikomi', 'Leur cible', 'enemy'],
      ['fac-pandassemblee', 'Le pouvoir qu’ils combattent', 'enemy'],
      ['domakuro', 'Arraché à l’emprise de Pandore', 'mystery'],
    ],
    traits: ['Guérilla', 'Maître Pandore', 'Indépendance'],
    note: "Ils détestent les aventuriers qui viennent pour les Dofus. Je suis venu pour les livres, mais je n'ai pas tenté de le leur expliquer.",
  }),

  sheet({
    id: 'fac-huppermages',
    arc: 'Les Factions',
    name: 'Huppermages',
    epithet: 'Les gardiens de la Balance Krosmique',
    portrait: './img/db/art-fac-huppermages.webp',
    faction: 'Ordre de mages',
    origin: 'Temple Huppermage · Bonta',
    firstAppearance: 'Peu après la naissance de Bolgrot',
    quote: '« Ni Feu Blanc, ni Feu Noir : l’équilibre. »',
    summary:
      "Magiciens élémentaires maîtrisant la Brise Quadramentale par les runes, les Huppermages ne servent aucun dieu. Ils croient en une puissance invisible, la Balance Krosmique, qui tend à équilibrer le Wakfu et la Stasis — le Feu Blanc et le Feu Noir. Ils apparurent peu après la naissance de Bolgrot, qui avait rompu l'Harmonie des Dofus.\n\nGardiens des rois de Bonta depuis l'incendie de 290, ils payèrent cher leur fidélité au roi fou Léorictus : persécutés après sa mort, ils s'exilèrent sur l'île de Rok, avant de revenir avec le roi Beldarion.",
    entries: [
      ['An 290 · Bonta en flammes', 'La garde royale', "Quand le Dark Vlad incendie la cité, les Huppermages éteignent le feu et rétablissent l'ordre. Ils remplacent l'Ordre des fines lames auprès du roi."],
      ['An 567 · L’île de Rok', 'L’exil', "Après le suicide de Léorictus, leurs fidèles sont persécutés et contraints à l'exil."],
      ['Ans 645 et 646 · Le retour', 'L’école rouverte', "Le couronnement de Beldarion les ramène à Bonta. Leur école rouvre en 646, pour enseigner à tous une magie qui ne vient pas des Dieux."],
    ],
    rels: [
      ['roi beldarion', 'Le roi qui les a rappelés', 'ally'],
      ['bolgrot', 'Sa naissance a vu la leur', 'mystery'],
      ['fac-bonta', 'Gardiens de la couronne', 'ally'],
      ['dark vlad', 'A provoqué l’incendie de 290', 'enemy'],
    ],
    traits: ['Runes', 'Quatre éléments', 'Balance Krosmique'],
    note: "On raconte que l'humeur des plus puissants Huppermages commande les éléments. J'ai évité de contrarier celui de la bibliothèque un jour d'orage.",
  }),

  sheet({
    id: 'fac-forgelances',
    arc: 'Les Factions',
    name: 'Forgelances',
    epithet: 'Les porteurs des Lances du Serment',
    portrait: './img/db/fac-chevalier-arthodan.webp',
    faction: 'Culte de la Lance Originelle',
    origin: 'Archipel de Valonia',
    firstAppearance: '« Sept lances pour une destinée »',
    quote: '« Les Dieux ne nous sauveront pas. Forgeons-nous un nom que la mort elle-même n’effacera pas. »',
    summary:
      "Les Forgelances ne croient qu'en eux-mêmes. Vers -1500, le roi Arthodan de Valonia voulut affranchir son peuple des Dieux, qui festoyaient pendant que ses récoltes pourrissaient. Rathrosk, la Main Grise, réduisit le roi en cendres et maudit son île. Des siècles plus tard, sept émissaires gravirent le mont d'Albuera, eurent la vision de la défaite des Dieux lors de l'Éliocalypse, et trouvèrent Heimër, la lance d'Arthodan, plantée dans la roche.\n\nIls jurèrent de transmettre la prophétie de génération en génération et forgèrent sept lances : Noa, Sigel, Jormun, Elding, Ydra, Muspel et Mani. Au VIIe siècle, Ilyzaelle porte Noa, et Nascherite, l'une des premières Forgelances, est la seule gardienne du serment encore en vie.",
    entries: [
      ['Vers -1500 · Valonia', 'Le roi qui renia les Dieux', "Arthodan rejette le culte des Dix. Rathrosk l'anéantit avec sa garde et maudit l'île : toute âme qui y meurt erre à jamais."],
      ['Mont d’Albuera · Les sept émissaires', 'Le serment', "Face à la vision de l'Éliocalypse, certains font demi-tour. Sept atteignent le sommet, découvrent Heimër et forgent à l'aube les sept Lances du Serment, qui donnent des visions d'un futur incertain."],
      ['VIIe siècle · Les porteurs', 'Les sept lances', "Noa à Ilyzaelle, Muspel à la Jarl Gidrud, Sigel à Godefon de Bouilloire, Ydra à Ashoura, Elding à Edgard Cœur de Dragon, Mani à Nascherite. Jormun, celle de Namuna, a disparu."],
    ],
    rels: [
      ['ilyzaelle', 'Porteuse de Noa', 'ally'],
      ['fac-astrub', 'Forment l’Ordre des chevaliers d’Astrub', 'ally'],
      ['fac-dernier-espoir', 'Leur prophétie : l’Éliocalypse', 'mystery'],
    ],
    traits: ['Lance Originelle', 'Prophétie', 'Gloire'],
    note: "Là où les Huppermages prônent l'équilibre entre les dieux, les Forgelances s'en passent. Je me demande lesquels auront raison quand viendra l'Éliocalypse.",
  }),

  sheet({
    id: 'fac-astrub',
    arc: 'Les Factions',
    name: 'Conseil d’Astrub',
    epithet: 'La cité mercenaire et ses chevaliers',
    portrait: './img/db/fac-fallanster.webp',
    faction: 'Cité indépendante',
    origin: 'Tour du Conseil, Astrub',
    firstAppearance: 'Quête « Conseil de classe »',
    quote: '« La meilleure défense, c’est l’attaque. » — Ordre des chevaliers d’Astrub',
    summary:
      "Anciennement Conseil des Douze, le Conseil d'Astrub dirige la cité des mercenaires. Il siège dans la Tour du Conseil, garantit la sécurité de la ville et défend les intérêts de ses mercenaires. Fallanster le préside et représente Astrub auprès des autres nations, assisté d'un représentant de chacune des classes.\n\nLa cité est protégée par l'Ordre des chevaliers d'Astrub, fondé en 614 par Godefon de Bouilloire, frère d'armes de Fallanster : des Forgelances sans peur, sans reproche et sans complexes, qui ont juré de défendre l'indépendance d'Astrub au prix de leur vie. Au temps de l'Âge primitif, Rathrosk et le Chevalier d'automne la gardaient déjà.",
    entries: [
      ['Âge primitif · Le dragon et le chevalier', 'Les premiers protecteurs', "Venu carboniser un chevalier qui défiait les Dieux, Rathrosk le voit planter son épée en terre et refuser le combat. Les deux deviennent amis et protègent Astrub pendant deux cents ans."],
      ['An 614 · Godefon de Bouilloire', 'Les chevaliers d’Astrub', "Un ordre de Forgelances est fondé pour défendre la cité ; les recrues font leurs armes auprès d'André Galaad."],
      ['An 648 · Le temple des Douze', 'Les statues relevées', "Après la destruction des statues des Dieux par la Fratrie, en 647, Astrub bâtit le temple des Douze en Martalo 648. Il abrite un Hyperzaap qui mène les âmes d'Incarnam sur le plan matériel."],
    ],
    rels: [
      ['fallanster', 'Chef du Conseil', 'ally'],
      ['fac-forgelances', 'Chevaliers de la cité', 'ally'],
      ['fac-fratrie', 'Ont détruit les statues des Dieux', 'enemy'],
    ],
    traits: ['Mercenaires', 'Conseil de classe', 'Indépendance'],
    note: "Un représentant par classe, dix-neuf en tout autour d'une table. Les débats s'éternisent, et rien n'avance tant que le représentant Iop n'a pas été servi.",
  }),

  sheet({
    id: 'fac-allister',
    arc: 'Les Factions',
    name: 'Guilde d’Allister',
    epithet: 'La première guilde du Monde des Douze',
    portrait: './img/db/look-b3f45e7bfd23.webp',
    faction: 'Guilde',
    origin: 'Amakna',
    status: 'disparu',
    role: 'Allié',
    firstAppearance: 'Les Chroniques d’Ecaron',
    quote: '« Un troupeau de Bouftous contre un démon. Le marché le plus rentable de l’histoire. »',
    summary:
      "Fondée en 512 par le jeune Féca Allister et Ecaron, fils d'Ecaflip, sur le conseil de leurs divinités, c'est officiellement la première guilde du monde. Elle réunissait au moins deux Crâs, deux Iops — dont Garns, l'ami d'Ecaron —, un Ecaflip et un Enutrof.\n\nEn 513, elle libéra Amakna du démon Uk'Not'Allag, qui y régnait en tyran depuis 505. Allister sacrifia son troupeau en un festin empoisonné, et le démon, trop repu pour digérer, fut entravé. Les habitants firent du berger le premier roi d'Amakna.",
    entries: [
      ['An 512 · Le conseil des Dieux', 'Deux fondateurs', "Ecaflip pousse son fils Ecaron vers Allister ; Féca a déjà soufflé un plan au berger. Ils recrutent ensemble les premiers membres."],
      ['An 513 · Le festin', 'La chute d’Uk’Not’Allag', "Les démons dévorent le troupeau empoisonné. Allister scelle des entraves magiques aux poignets de leur chef, qui ne peut plus bouger. Amakna retrouve la paix."],
    ],
    rels: [
      ['roi allister', 'Fondateur, premier roi d’Amakna', 'ally'],
      ['god-feca', 'A inspiré le plan', 'ally'],
      ['god-ecaflip', 'A envoyé son fils', 'ally'],
      ['fac-roublards', 'Libéreront Uk’Not’Allag en 636', 'enemy'],
    ],
    traits: ['Première guilde', 'Bouftous', 'Amakna'],
    note: "Toutes les guildes d'aujourd'hui descendent de cette poignée d'amis et d'un troupeau sacrifié. Les Bouftous, eux, n'ont jamais eu droit à une statue.",
  }),

  sheet({
    id: 'fac-chasseurs',
    arc: 'Les Factions',
    name: 'Guilde des Chasseurs',
    epithet: 'L’héritage de Karn le chasseur-mangeur',
    portrait: './img/db/fac-chasseur.webp',
    faction: 'Guilde',
    origin: 'Bastion de la Guilde',
    role: 'Allié',
    firstAppearance: 'Webtoon « Le Dédale sur Alskreen »',
    quote: '« Prospérité de la nature, respect des bêtes, vie en communauté. » — Code de la Guilde',
    summary:
      "Fondée par Karn, le Iop chasseur-mangeur à la longévité extraordinaire, la Guilde s'étend sur presque tout le Monde des Douze. Elle chasse et commerce, mais son code repose sur trois principes immuables : la prospérité de la nature, le respect des animaux et la vie en communauté. Elle régule les espèces invasives, traque les braconniers et sauve des espèces menacées avec Coqueline.\n\nSon pire souvenir est la présidence du Comte Razof, de 630 à 643 : un braconnier qui chassait les Douziens et détourna la Guilde pour assouvir sa cruauté, avant d'être banni pour haute trahison. Seryph, élu à l'unanimité en 645, l'a remise dans le droit chemin avec son lieutenant Kelerog.",
    entries: [
      ['Âge des Dofus · Karn', 'Le fondateur solitaire', "Rendu presque immortel par le lac d'immortalité, Karn trompe l'ennui par la chasse et fonde la Guilde. Il préfère laisser la présidence à ses lieutenants."],
      ['Ans 630 à 643 · Razof', 'La trahison', "Seryph et Kelerog découvrent que leur président manipule la Guilde pour ses chasses cruelles. Razof est banni."],
      ['An 645 · L’élection', 'Seryph', "Blessé, Seryph veut partir ; Kelerog organise un vote qui l'élit à l'unanimité. Il nomme Kelerog lieutenant, en lui promettant de ne jamais lui confier la paperasse."],
    ],
    rels: [
      ['comte razof', 'Président banni pour trahison', 'enemy'],
      ['coqueline', 'Partenaire de sauvetage des espèces', 'ally'],
      ['god-iop', 'Dieu dont Karn s’est affranchi', 'mystery'],
    ],
    traits: ['Chasse', 'Protection du vivant', 'Code en trois principes'],
    note: "Karn aurait battu Ogrest au concours du plus gros mangeur d'Otomaï, puis tenté de dévorer le nouveau dieu Iop. La Guilde évite d'en parler dans ses brochures.",
  }),

  sheet({
    id: 'fac-conseil-six',
    arc: 'Les Factions',
    name: 'Conseil des Six',
    epithet: 'Les premiers-nés éliatropes et leurs dragons',
    portrait: './img/db/art-fac-conseil-six.webp',
    faction: 'Peuple éliatrope',
    origin: 'Zinit · Colonie Vili',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: 'Série Wakfu, saison 2',
    quote: '« Six œufs, six couples, un seul peuple. »',
    summary:
      "Après avoir créé le Krosmoz en dansant avec le Grand Dragon, la Grande Déesse Eliatrope pondit six Dofus, d'où naquirent les premiers-nés : un Eliatrope et son jumeau dragon. Les six couples gouvernèrent leur peuple et se réincarnent grâce à leurs Dofus : Chibi et Grougaloragran (la science), Mina et Phaéris (la sagesse), Yugo et Adamaï (le courage), Glip et Baltazar (l'enseignement), Qilby et Shinonomé (la mémoire), Nora et Efrim (la joie de vivre).\n\nChassés par les Méchasmes après la trahison de Qilby, les Eliatropes s'établirent sur la colonie Vili — le futur Monde des Douze — et cachèrent leur vaisseau dans le futur mont Zinit. Quand Qilby les trahit une seconde fois, la Déesse anéantit toute vie sur la planète. Les Dix la jugèrent et la bannirent dans le Nécromonde.",
    entries: [
      ['Avant le Monde des Dix · L’exode', 'Le Zinit', "Qilby arrache le cœur du Méchasme Orgonax pour forger l'Eliacube ; c'est la guerre. Les Eliatropes fuient trente ans à travers le Krosmoz avant de trouver une planète bleue."],
      ['Colonie Vili · La déflagration', 'L’appel de Nora', "Qilby réactive l'Eliacube et rappelle les Méchasmes. Les enfants sont mis à l'abri dans la dimension d'Emrub. Nora gravit le Zinit pour implorer la Déesse, qui répond d'une explosion de Wakfu dévastant le monde entier."],
      ['An -8000 · Le procès', 'La Déesse bannie', "Quand les Dix redécouvrent la planète morte, ils jugent la Déesse Eliatrope pour son acte et la bannissent dans le Nécromonde, où Toross Mordal se nourrit de son Wakfu."],
    ],
    rels: [
      ['god-osamodas', 'A rallumé la vie sur leur planète', 'mystery'],
      ['god-roi-dieu', 'Leurs Dofus ont fait naître ses fidèles', 'mystery'],
      ['fac-fratrie', 'Oropo est né du pouvoir de leurs Dofus', 'mystery'],
    ],
    traits: ['Dofus Eliatropes', 'Portails de Wakfu', 'Réincarnation'],
    note: "Le Monde des Douze a eu des habitants avant les Douze. Je n'ai trouvé cette phrase dans aucun manuel d'Astrub.",
  }),

  sheet({
    id: 'fac-dernier-espoir',
    arc: 'Les Factions',
    name: 'Conseil du Dernier Espoir',
    epithet: 'Les huit héros contre l’Éliocalypse',
    portrait: './img/db/fac-pandora.webp',
    faction: 'Futur alternatif',
    origin: 'Monde post-éliocalyptique',
    status: 'decede',
    role: 'Allié',
    firstAppearance: 'Quêtes de l’Éliocalypse',
    quote: '« Si nous échouons ici, il ne restera plus personne pour essayer. »',
    summary:
      "Dans un futur alternatif, huit héros se sont dressés contre les Cavaliers de l'Éliocalypse : le Dragon, le Duc d'Amakna, la Veilleuse Pandora, Allisterine, descendante de Fallanster, Frida Mofette pour Sufokia, et les généraux Denn Kratz, Krysaor et Krâ Kleure.\n\nAu prix de nombreux sacrifices, ils découvrirent que les Fléaux tirent leur pouvoir d'un pacte et asservissent la conscience du monde par une pierre tourmentée, source du Cauchemar. Avec l'aide de Joullier et d'Otomaï, ils remontèrent le temps jusqu'à la conclusion du pacte. Ils échouèrent : tous périrent, sauf Draconiros, capturé par Servitude.",
    entries: [
      ['Futur alternatif · Le pacte', 'La source des Fléaux', "Seule Pandora parvient jusqu'au cœur de l'Éliocalypse, avant d'être rattrapée par les Cavaliers."],
      ['Le portail chronomagique', 'La dernière tentative', "Le Conseil traverse un tunnel temporel pour empêcher l'alliance des Fléaux. Il arrive trop tard. Draconiros est fait prisonnier par Servitude.", 100],
    ],
    rels: [
      ['draconiros', 'Le Dragon, seul survivant', 'ally'],
      ['servitude', 'A capturé Draconiros', 'enemy'],
      ['guerre', 'Cavalier de l’Éliocalypse', 'enemy'],
      ['misère', 'Cavalier de l’Éliocalypse', 'enemy'],
      ['corruption', 'Cavalier de l’Éliocalypse', 'enemy'],
      ['otomaï', 'A construit leur portail', 'ally'],
    ],
    traits: ['Éliocalypse', 'Voyage temporel', 'Sacrifice'],
    note: "Ce chapitre raconte un avenir qui n'a peut-être pas encore eu lieu. Je l'ai rangé avec les factions, faute de mieux. Prions pour qu'il reste une fable.",
  }),
];

/**
 * Les Protecteurs des mois absents du codex (livre « Les Protecteurs des
 * mois »).
 * Jiva, Silvosse, Brumaire et Djaul ont déjà leur fiche : initialLore les
 * range dans le même chapitre.
 */
const PROTECTORS: DofusSeed[] = [
  sheet({
    id: 'prot-ulgrude',
    arc: 'Les Protecteurs',
    name: 'Ulgrude',
    epithet: 'Du Tonnerre, Protecteur de Martalo',
    portrait: './img/db/prot-ulgrude.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois de Martalo',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Pluies, grêles, averses : le ciel de Martalo pleure et gronde comme lui. »',
    summary:
      "Ulgrude annonce le printemps. Pluies abondantes, grêles intempestives : son mois lui ressemble, capricieux mais généreux, car il préside à la résurrection du monde végétal.\n\nC'est une entité versatile, qui passe de la colère aux larmes en un instant ; le tonnerre et les averses suivent ses émotions. Foncièrement bon mais inconscient de sa force, il a l'esprit pur d'un enfant, et pourrait se laisser manipuler par des êtres malintentionnés. Il aime Jiva, qui l'a éconduit.",
    entries: [
      ['Martalo', 'L’annonciateur du printemps', "Ses colères font la grêle, ses chagrins les averses. Le dieu Iop, très attaché à lui, demande souvent à Eniripsa de veiller à ce que ses débordements ne blessent personne."],
      ['12 Septange 26 · L’Aurore Pourpre', 'L’héritier de Martalo', "Ménalt, ancien protecteur de Martalo, tombe pendant la bataille. Ulgrude hérite de son mois."],
    ],
    rels: [
      ['jiva', 'Celle qu’il aime, et qui l’a éconduit', 'mystery'],
      ['prot-hecate', 'L’aime en secret', 'mystery'],
      ['prot-menalt', 'Son prédécesseur à Martalo', 'ally'],
      ['god-iop', 'Dieu très attaché à lui', 'ally'],
      ['god-eniripsa', 'Veille sur ses débordements', 'ally'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Tonnerre', 'Versatile', 'Cœur d’enfant'],
    note: "Si vous essuyez une averse en Martalo, ne le prenez pas personnellement : Ulgrude a sans doute repensé à Jiva.",
  }),

  sheet({
    id: 'prot-silouate',
    arc: 'Les Protecteurs',
    name: 'Silouate',
    epithet: 'Le Minotoror, Protecteur d’Aperirel',
    portrait: './img/db/prot-silouate.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois d’Aperirel',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« C’est la Reverdie ! » — disent les paysans, jusqu’à ce qu’ils l’aperçoivent.',
    summary:
      "Sous Aperirel, les frimas faiblissent et des pluies fines tombent : c'est la Reverdie. Silouate le Minotoror arpente alors le monde et veille à ce que le froid se retire peu à peu des contrées. Il ne fait rien de bien méchant, mais un Minotoror mâchouillant de l'herbe au clair de lune n'a rien de rassurant pour un paysan qui rentre de la taverne.\n\nIl ne faut pas se fier à son air bovin : au moindre geste hostile envers lui, tout un troupeau taurin accourt pour le défendre.",
    entries: [
      ['Aperirel', 'La Reverdie', "Silouate chasse les derniers froids de l'hiver et rend le monde au vert."],
      ['Temps anciens', 'Un sage d’Amakna', "Il fait partie des sages d'Amakna qui décidèrent jadis de mettre les Dofus à l'abri de la convoitise des aventuriers."],
    ],
    rels: [
      ['prot-sumens', 'Son ami', 'ally'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Minotoror', 'Printemps', 'Sage d’Amakna'],
    note: "Le conseil le plus utile de ce grimoire : ne provoquez pas le Minotoror qui broute au clair de lune. Il n'est jamais seul.",
  }),

  sheet({
    id: 'prot-rosal',
    arc: 'Les Protecteurs',
    name: 'Rosal',
    epithet: 'Le Maître des Fleurs, Protecteur de Maisial',
    portrait: './img/db/prot-rosal.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois de Maisial',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Ni bien ni mal : seulement ce qui grandit. »',
    summary:
      "Rosal perçoit le monde comme personne. Télépathe, il lit dans les pensées ; la vision élémentale lui révèle la sensibilité de chaque créature aux éléments ; l'empathie lui fait ressentir exactement les émotions des vivants. Aucune créature ne peut lui cacher ses desseins.\n\nIl accompagne l'épanouissement des végétaux et des créatures de tout ordre. Pour lui, ni le bien ni le mal n'existent : seul compte que les êtres grandissent, quels que soient leurs choix.",
    entries: [
      ['Maisial', 'L’épanouissement', "Rosal veille à la croissance des plantes et des êtres. Sa sensibilité à fleur de peau peut être source de bien comme de mal."],
    ],
    rels: [
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Télépathe', 'Empathie', 'Fleurs'],
    note: "Je me suis demandé ce que Rosal lirait dans mes pensées en ouvrant ce grimoire. J'ai préféré ne pas le savoir.",
  }),

  sheet({
    id: 'prot-sumens',
    arc: 'Les Protecteurs',
    name: 'Sumens',
    epithet: 'Fervent du dieu Enutrof, Protecteur de Juinssidor',
    portrait: './img/db/prot-sumens.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois de Juinssidor',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Panse d’abondance », disent les plus aimables des aventuriers.',
    summary:
      "Fervent serviteur d'Enutrof, Sumens a reçu de son dieu un don très spécial : tout ce qu'il mange se change en pierres précieuses. Le don ravirait n'importe quel Enutrof si la création des pierres n'était pas aussi douloureuse : aux premiers jours de Juinssidor, on entend ses grognements plaintifs derrière les bosquets.\n\nCe que peu savent, c'est que Sumens est une sorte d'athanor vivant, capable de transformer une chose vile en objet noble et précieux, arme de prestige ou objet d'exception.",
    entries: [
      ['Juinssidor', 'Le don d’Enutrof', "Ses digestions douloureuses lui valent les sobriquets d'aventuriers facétieux : colon fainéant, intestin malin ou panse d'abondance."],
    ],
    rels: [
      ['god-enutrof', 'Son dieu', 'ally'],
      ['prot-silouate', 'Son ami', 'ally'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Enutrof', 'Pierres précieuses', 'Athanor vivant'],
    note: "Il paraît que les plus belles gemmes d'Amakna sont passées par Sumens. Je n'ai jamais osé demander dans quel sens.",
  }),

  sheet({
    id: 'prot-hecate',
    arc: 'Les Protecteurs',
    name: 'Hécate',
    epithet: 'La Mystificatrice, Protectrice de Joullier',
    portrait: './img/db/prot-hecate.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois de Joullier',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Bzzzz… » — le dernier bruit de bien des moskitos.',
    summary:
      "Hécate était jadis une divinité mineure qu'on priait pour éloigner les moskitos des chaudes nuits de Joullier. Être de la nuit, elle dépeçait un moskito au moindre bourdonnement suspect, mais se désespérait de voir l'engouement retomber à la fin de l'été.\n\nQuand les gardiens furent nommés pour seconder Xélor, Sram la proposa en vantant ses mérites : un geste intéressé, car ses talents nocturnes auraient pu faire de l'ombre au dieu des ténèbres. De jour, elle prend l'apparence qu'elle veut, épie son prochain et noue des alliances au gré de ses humeurs. Elle est secrètement éprise d'Ulgrude.",
    entries: [
      ['Avant les Protecteurs', 'La petite déesse des nuits d’été', "On l'invoque contre les moskitos ; on l'oublie dès l'automne."],
      ['Nomination des gardiens', 'Le cadeau empoisonné de Sram', "Sram la fait nommer gardienne de Joullier pour écarter une rivale en devenir."],
    ],
    rels: [
      ['god-sram', 'L’a fait nommer pour l’écarter', 'rival'],
      ['prot-ulgrude', 'Celui qu’elle aime en secret', 'mystery'],
      ['god-xelor', 'Le dieu qu’elle seconde', 'ally'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Métamorphe', 'Nocturne', 'Mystificatrice'],
    note: "Cornes, ailes de chauve-souris, sourire en coin : c'est l'apparence qu'elle montre en Joullier. Le reste de l'année, rien ne garantit que ce soit la même.",
  }),

  sheet({
    id: 'prot-pouchecot',
    arc: 'Les Protecteurs',
    name: 'Pouchecot',
    epithet: 'Le Grand Fruité, Protecteur de Fraouctor',
    portrait: './img/db/fac-pouchecot.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois de Fraouctor',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Le seul être capable de tordre le Chêne Mou. De rire, bien entendu. »',
    summary:
      "Pouchecot est une très vieille âme, qui en sait long sur l'Univers et sur les mondes qu'il recèle, et qui a un sens de l'humour hors du commun. Lors d'une soirée mémorable, les rires du Chêne Mou montèrent jusqu'aux cieux, et Sadida en personne voulut entendre ses blagues ; le dieu eut du mal à se remettre de son fou rire.\n\nSadida lui proposa de devenir l'un de ses fidèles. Pouchecot déclina poliment, et reçut malgré tout une grande maîtrise du règne végétal. Devenu gardien de Fraouctor, il préside à la maturation des fruits.",
    entries: [
      ['Avant les Protecteurs', 'Le fou rire de Sadida', "Ses plaisanteries font rire le Chêne Mou puis le dieu Sadida, qui lui offre sa maîtrise des plantes."],
      ['An 25 · Bonta', 'Fondateur de la Cité Blanche', "Avec Jiva et Ménalt, il fonde Bonta sur ordre de Xélor."],
      ['12 Septange 26 · L’Aurore Pourpre', 'Défenseur de Bonta', "Il défend la ville aux côtés de Jiva et de Ménalt contre les armées de Brâkmar."],
    ],
    rels: [
      ['god-sadida', 'Rit de ses blagues, lui offre la maîtrise des plantes', 'ally'],
      ['chêne mou', 'Le seul qu’il sait faire plier de rire', 'ally'],
      ['jiva', 'Cofondatrice de Bonta', 'ally'],
      ['fac-bonta', 'Cité qu’il a fondée', 'ally'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Humour', 'Vieille âme', 'Fruits'],
    note: "Le seul Protecteur qu'on aimerait inviter à dîner. Prévoyez des serviettes : on finit toujours par pleurer de rire.",
  }),

  sheet({
    id: 'prot-raval',
    arc: 'Les Protecteurs',
    name: 'Raval',
    epithet: 'Le Terrible, Protecteur de Septange',
    portrait: './img/db/prot-raval.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois de Septange',
    role: 'Rival',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Sur son sceptre, le crâne d’un centaure. »',
    summary:
      "Le Protecteur de Septange sait verser dans les extrêmes, et se montre implacable quand il défend sa cause. On le compare, injustement, aux vampires du cimetière des Torturés, voire à la Faucheuse. Sa tâche paraît sinistre mais elle est nécessaire : il parcourt le monde, chasse la luxuriance de Fraouctor et soutire le fluide vital des créatures végétales et animales.\n\nSur son sceptre est enchâssé le crâne de Ménalt le centaure, ancien protecteur de Martalo. Grâce à lui, Raval commande aux spectres.",
    entries: [
      ['12 Septange 26 · L’Aurore Pourpre', 'L’Ordre du Tonnerre', "Pour préserver Septange, Raval ressuscite les Chevaliers de l'Ordre du Tonnerre."],
      ['An 134', 'Le fondateur des Roublards', "Il fonde le Clan des Roublards pour contrer l'influence de Djaul. Il le perdra quand Sram s'y présentera sous le nom de Dralbour."],
    ],
    rels: [
      ['prot-menalt', 'Porte son crâne sur son sceptre', 'enemy'],
      ['fac-roublards', 'Le clan qu’il a fondé', 'ally'],
      ['djaul', 'Allié à l’Aurore Pourpre', 'rival'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Spectres', 'Implacable', 'Automne'],
    note: "Raval a fondé un clan pour contrer Djaul, puis a combattu à ses côtés. Chez les Protecteurs, la loyauté change avec les saisons.",
  }),

  sheet({
    id: 'prot-maimane',
    arc: 'Les Protecteurs',
    name: 'Maïmane',
    epithet: 'Le Stabilisateur, Protecteur d’Octolliard',
    portrait: './img/db/prot-maimane.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois d’Octolliard',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Le dernier appel à la clémence avant Brumaire et Djaul. »',
    summary:
      "Maïmane est un être solitaire qui aime la tranquillité. Témoin de la bataille de l'Aurore Pourpre, il en garda la conviction que le monde subit la loi du plus fort et la proie des émotions les plus violentes.\n\nIl décida donc d'ensevelir les émotions des êtres vivants et de les sceller sous des dalles marquées d'un losange noir et blanc : seuls ceux dont le cœur est assez pur, et assez courageux, pourront les trouver. Les guerriers de Bonta et de Brâkmar en furent apaisés pour un temps, et Féca le surnomma « le Stabilisateur ».",
    entries: [
      ['Après l’Aurore Pourpre', 'Les dalles au losange', "Maïmane scelle les émotions des vivants sous des dalles noires et blanches."],
      ['Octolliard', 'Le mois de la mesure', "Chaque jour d'Octolliard modère les excès de Septange et de Novamaire."],
    ],
    rels: [
      ['god-feca', 'Lui a donné son surnom', 'ally'],
      ['brumaire', 'Le mois qui le suit', 'rival'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Solitaire', 'Équilibre', 'Émotions scellées'],
    note: "Si vous trouvez une dalle au losange noir et blanc, réfléchissez avant de la soulever : ce sont peut-être vos propres colères que Maïmane y a rangées.",
  }),

  sheet({
    id: 'prot-menalt',
    arc: 'Les Protecteurs',
    name: 'Ménalt',
    epithet: 'Le Centaure, ancien Protecteur de Martalo',
    portrait: './img/db/prot-menalt.webp',
    faction: 'Protecteurs des Mois',
    origin: 'Mois de Martalo',
    status: 'decede',
    role: 'Allié',
    firstAppearance: '« Les Protecteurs des mois »',
    quote: '« Son crâne orne le sceptre de Raval ; son esprit, lui, n’a pas quitté le monde. »',
    summary:
      "Ménalt le centaure fut le premier protecteur de Martalo. Sur ordre de Xélor, il fonda Bonta en l'an 25 avec Jiva et Pouchecot, puis prit la tête de l'Ordre du Cœur Vaillant, chargé de garder les temples, les routes et les chemins.\n\nIl tomba à la bataille de l'Aurore Pourpre. Ulgrude hérita de son mois ; Raval, lui, enchâssa son crâne sur son sceptre, et commande depuis aux spectres. Son esprit hante encore le monde.",
    entries: [
      ['An 25 · Bonta', 'Le fondateur', "Avec Jiva et Pouchecot, Ménalt bâtit la Cité Blanche face à Brâkmar."],
      ['12 Septange 26 · L’Aurore Pourpre', 'La chute du centaure', "Ménalt tombe en défendant Bonta. Ulgrude lui succède à Martalo."],
      ['Après sa mort', 'Le crâne du sceptre', "Raval s'empare de son crâne et en fait l'ornement de son sceptre."],
    ],
    rels: [
      ['fac-coeur-vaillant', 'L’ordre qu’il dirigea', 'ally'],
      ['fac-bonta', 'Cité qu’il a fondée', 'ally'],
      ['prot-ulgrude', 'Son successeur à Martalo', 'ally'],
      ['prot-raval', 'Porte son crâne', 'enemy'],
      ['hyrkul', 'Son adversaire à l’Aurore Pourpre', 'enemy'],
      ['fac-protecteurs', 'Protecteurs des Mois', 'ally'],
    ],
    traits: ['Centaure', 'Fondateur de Bonta', 'Cœur Vaillant'],
    note: "Le seul Protecteur à avoir perdu son mois. Bonta lui doit ses murs, et Raval son plus bel ornement.",
  }),
];

const EXTRA_FACTIONS: DofusSeed[] = [
  sheet({
    id: 'fac-cavaliers',
    arc: 'Les Factions',
    name: 'Cavaliers de l’Éliocalypse',
    epithet: 'Guerre, Misère, Corruption, Servitude',
    portrait: './img/db/fac-cavaliers.webp',
    faction: 'Les Quatre Fléaux',
    origin: 'Les Quatre Bastions',
    role: 'Antagoniste',
    firstAppearance: 'Éliocalypse',
    quote: '« La prophétie change selon les actes du présent. »',
    summary:
      "Quatre Fléaux menacent le Kontinuum tout entier. Guerre siège sur le Trône de Sang ; Misère règne sur un désert où l'eau est réservée à une poignée de privilégiés ; Corruption a changé le Royaume Sadida en terre empoisonnée ; Servitude sillonne une dimension sombre à bord d'une galère vivante.\n\nChacun soumet ses fidèles à sa façon : les Sanguinaires, les Collecteurs d'impôts de Misère, les Asservis. Les Cavaliers tirent leur pouvoir d'un pacte et d'une pierre tourmentée, source du Cauchemar.",
    entries: [
      ['Octolliard 649 · Les cendres des Horlomars', 'La vision de Draconiros', "En étudiant les cendres des Horlomars, Draconiros entrevoit la venue de Servitude, Misère, Guerre et Corruption. La catastrophe peut encore être déviée."],
      ['L’Arbre de Mort', 'Le venin de Corruption', "Corruption empoisonne Ougah, l'arbre de Moon, le Chêne Mou et l'Arbre de Vie. Seul Rathrosk lui résiste, ce qui fait échouer le projet des Cavaliers de recruter Thanatena."],
      ['Futur alternatif', 'Le Conseil du Dernier Espoir', "Dans un avenir possible, huit héros se dressent contre eux. Tous périssent, sauf Draconiros, capturé par Servitude.", 100],
    ],
    rels: [
      ['guerre', 'Cavalière du Trône de Sang', 'enemy'],
      ['misère', 'Cavalière du Désert', 'enemy'],
      ['corruption', 'Cavalier de l’Arbre de Mort', 'enemy'],
      ['servitude', 'Cavalier de la Galère', 'enemy'],
      ['draconiros', 'A vu leur venue', 'rival'],
      ['fac-dernier-espoir', 'Ceux qui les ont combattus', 'enemy'],
    ],
    traits: ['Éliocalypse', 'Fléaux', 'Cauchemar'],
    note: "Quatre noms qu'on n'écrit qu'à l'encre noire. J'ai rangé leur page loin de celle des Dieux, au cas où.",
  }),

  sheet({
    id: 'fac-cul-botte',
    arc: 'Les Factions',
    name: 'Ordre du Cul Botté',
    epithet: 'La discipline martiale des cordonniers',
    portrait: './img/db/fac-cul-botte.webp',
    faction: 'Confrérie de cordonniers',
    origin: 'Amakna',
    firstAppearance: 'Salons privés de Klime',
    quote: '« Notre plus noble discipline martiale ! » — Bowisse',
    summary:
      "Fondé par le Grand Maître Hogmeiser, l'Ordre du Cul Botté est une confrérie secrète de cordonniers combattants. Sa spécialité martiale, aussi redoutable qu'insolite, consiste à retourner l'adversaire pour lui botter les fesses, à coups de crocs-en-jambe et de talonnades.\n\nL'Ordre comptait quatre maîtres. Klime, jaloux de ses pairs, vendit des bottes surpuissantes interdites ; les autres le firent passer pour mort et l'enfermèrent dans la cave de l'atelier. Il s'évada, livra Hogmeiser aux Bouftous et s'enfuit à Frigost sous le nom d'Emilk. Bowisse se proclame aujourd'hui grand maître.",
    entries: [
      ['Il y a une dizaine d’années', 'La fondation', "Hogmeiser recrute les meilleurs cordonniers d'Amakna, dont Bowisse et Klime."],
      ['La trahison du Cul Botté', 'Les bottes interdites', "Klime vend une paire de bottes surpuissantes. Ses pairs échangent les bottes contre des copies, simulent sa mort et l'emprisonnent."],
      ['Frigost', 'Emilk', "Évadé, Klime livre Hogmeiser aux Bouftous et refait sa vie à Frigost, jusqu'à ce qu'un envoyé, sans doute de Bowisse, le retrouve."],
    ],
    rels: [
      ['bowisse', 'Grand maître autoproclamé', 'ally'],
      ['klime', 'Le maître renégat', 'enemy'],
    ],
    traits: ['Cordonnerie', 'Art martial', 'Bottes'],
    note: "J'ai osé critiquer la semelle d'une de leurs bottes. J'ai vite découvert que le nom de l'Ordre n'avait rien d'une métaphore.",
  }),
  sheet({
    id: 'fac-nordes',
    arc: 'Les Factions',
    name: 'Les Nordes',
    epithet: 'Les trois sœurs du destin',
    portrait: './img/db/fac-nordes.webp',
    faction: 'Tisseuses du destin',
    origin: 'Nordalie',
    status: 'legendaire',
    role: 'Légende',
    firstAppearance: '« Souvenirs d’entre les mondes »',
    quote: '« Les trois sœurs étaient restées inflexibles. »',
    summary:
      "Les Nordes sont trois sœurs qui tiennent les fils du destin, tissés pour elles par les araignées du temps. Seules elles et le dieu Xélor savent de quoi l'avenir sera fait. C'est à leur demande que Thanatena bâtit Externam, le royaume des morts, obtenant en retour le droit de rester auprès de son frère Prysmaradoth.\n\nOn ne les fait presque jamais changer d'avis. Le dragon Rathrosk les supplia d'infléchir le destin pour retrouver celle qu'il aimait : elles s'amusèrent de son désespoir, et l'implacable Atroskulda ne se départit pas d'un sourire cruel. En 647 pourtant, avec l'appui de Thanatena, elles acceptèrent de réécrire le destin de Dardondakal.",
    entries: [
      ['Aube des âges · Externam', 'Le royaume des morts', "À leur demande, Thanatena bâtit Externam et en fixe les lois."],
      ['Souvenirs d’entre les mondes', 'Le refus', "Rathrosk les implore. Atroskulda sourit, et les sœurs ne cèdent pas."],
      ['An 647 · Nordalie', 'Le destin réécrit', "Convaincues avec l'appui de Thanatena, elles changent le destin de Dardondakal ; la défaite d'Hyrkul lui rend la vie."],
    ],
    rels: [
      ['reine thanatena', 'A bâti Externam à leur demande', 'ally'],
      ['rathrosk', 'L’ont éconduit', 'rival'],
      ['dardondakal', 'Destin réécrit en 647', 'mystery'],
      ['god-xelor', 'Le seul dieu qui connaît l’avenir comme elles', 'mystery'],
    ],
    traits: ['Destin', 'Trois sœurs', 'Atroskulda'],
    note: "Atroskulda est la seule dont on connaisse le nom, et le portrait. Les deux autres sœurs se taisent dans tous les livres que j'ai lus.",
  }),
  sheet({
    id: 'fac-dopeuls',
    arc: 'Les Factions',
    name: 'Les Dopeuls',
    epithet: 'Les âmes coupées en deux',
    portrait: './img/db/fac-dopeuls.webp',
    faction: 'Renégats de Rushu',
    origin: 'Temples des classes',
    status: 'vivant',
    role: 'Antagoniste',
    firstAppearance: '« Les signes du Doziak », tome III',
    quote: '« La preuve vivante de leur trahison. »',
    summary:
      "Quand un fidèle renie son dieu pour suivre Rushu, son âme se coupe en deux : une moitié reste fidèle à l'ancienne divinité, l'autre appartient au seigneur des démons. Ainsi naissent les Dopeuls. Ils gardent l'apparence de leur classe, avec des attributs démoniaques.\n\nRushu voulut en faire une armée pour conquérir le Monde des Douze, mais les Dopeuls étaient trop indisciplinés et leur offensive se brisa face aux habitants d'Amakna. Les dieux ne les exécutèrent pas : ils les enfermèrent dans leurs temples, dans l'espoir de les ramener un jour à leur foi. Le Doziak leur consacre même une constellation, celle de deux Dopeuls écrasés par un joyau de Sumens et placés par lui dans le ciel.",
    entries: [
      ['La trahison', 'L’âme coupée', "Le fidèle qui renie son dieu pour Rushu se dédouble. Un Dopeul naît."],
      ['L’offensive de Rushu', 'L’armée brisée', "Désorganisés, les Dopeuls échouent face à Amakna et sont enfermés dans les temples des classes."],
      ['20 Maisial · 21 Juinssidor', 'Le signe des Dopeuls', "Sumens, Protecteur de Juinssidor, écrase par accident deux Dopeuls sous un joyau et les place dans le ciel du Doziak."],
    ],
    rels: [
      ['rushu', 'Leur nouveau maître', 'enemy'],
      ['prot-sumens', 'Leur a donné un signe du Doziak', 'mystery'],
    ],
    traits: ['Âme scindée', 'Temples', 'Doziak'],
    note: "Quand on affronte son Dopeul au temple, on affronte une moitié d'âme. Reste à savoir laquelle des deux moitiés regrette le plus.",
  }),
  sheet({
    id: 'fac-nimbos',
    arc: 'Les Factions',
    name: 'Les Nimbos',
    epithet: 'Mille bières, un roi',
    portrait: './img/db/fac-nimbos.webp',
    faction: 'Les sept clans',
    origin: 'Sous les montagnes',
    status: 'vivant',
    role: 'Neutre',
    firstAppearance: '« Forgés par nos pères »',
    quote: '« Depuis plus de sept mille ans, nous régnons sous les montagnes. »',
    summary:
      "Les Nimbos règnent sous les montagnes depuis plus de sept mille ans. Enfants du Forgeur, le premier d'entre eux, ils creusent la roche, fondent le fer et polissent les gemmes, et ne craignent rien : les Troolls, les Bworks, les Crocodailles et même les dragons tremblent devant leurs marteaux. Leurs sept clans, dont les Dure-Tête, les Martegel et les Vert-de-gris, ont réglé leurs querelles à coups de haches ou de bocks, et consignent leurs rancunes dans des bibles.\n\nSkori Blanchebière fut le premier roi des rois, et le dernier. Tous les 777 ans, le Nimbosium réunit les meilleurs forgerons ; le neuvième, en l'an -7, se termina par la disqualification de Durandaille pour une barbe trop courte, et une brouille durable entre clans. À la bataille d'Astrub, la reine Tressa Vert-de-gris mena les Nimbos au secours de la cité.",
    entries: [
      ['Sept millénaires', 'Sous les montagnes', "Les sept clans creusent, forgent, et chassent de leurs mines Gobelins, Enutrofs et Crâs."],
      ['Règne de Skori', 'Le roi des rois', "Skori Blanchebière unit les clans sous une seule bannière et purge les bibles des rancunes."],
      ['An -7', 'Le neuvième Nimbosium', "Durandaille est disqualifié pour une barbe trop courte ; les sœurs Martegel l'emportent et le prince Dazak reçoit sa monture."],
      ['Le Crépuscule de jade', 'La Bataille d’Astrub', "Tressa Vert-de-gris et ses guerriers aux barbes rousses brisent l'assaut des Crocodailles."],
    ],
    rels: [
      ['dazak martegel', 'Roi du clan Martegel', 'ally'],
      ['tressa vert-de-gris', 'Reine du clan Vert-de-gris', 'ally'],
      ['fac-astrub', 'Alliés à la Bataille d’Astrub', 'ally'],
    ],
    traits: ['Forgerons', 'Sept clans', 'Rancunes'],
    note: "Leurs bibles des rancunes sont plus épaisses que leurs livres d'histoire. On y trouve même un vol de marteau entre deux sœurs.",
  }),
  sheet({
    id: 'fac-bellaphones',
    arc: 'Les Factions',
    name: 'Les Bellaphones',
    epithet: 'Enfants de la Source et des Six Dragons',
    portrait: './img/db/fac-bellaphones.png',
    faction: 'Les Six Lignées de la Source',
    origin: 'La Source',
    status: 'vivant',
    role: 'Allié',
    firstAppearance: 'Dévotion aux dragons primordiaux (3.8)',
    quote: '« La Source est restée inhabitée pendant très longtemps... Aujourd’hui, des Bellaphones naissent à nouveau. »',
    summary:
      "Peuple très ancien apparu à l'aube du monde, les Bellaphones ne connaissent ni l'enfance ni le vieillissement ordinaire : vivant d'abord sous la forme de petites créatures aquatiques, ils naissent par métamorphose lorsqu'ils approchent les éclats de coquilles des six Dofus Primordiaux qui reposent au fond de La Source.\n\nDivisés en six lignées liées aux Dragons Primordiaux — Pourpre (Ignemikhal), Émeraude (Aerafal), Ocre (Terrakourial), Ébène (Grougalorasalar), Ivoire (Dardondakal) et Turquoise (Aguabrial) — ils furent guidés à l'origine par les Six Sœurs Primordiales : Guira la Protectrice, Elil la Vagabonde, Ninma l'Historienne, Eresh la Psychopompe, Utu la Juge et leur aînée Tiama la Doyenne. Après des millénaires de silence, de nouveaux Bellaphones s'éveillent sous la conduite de la Dame du Lac.",
    entries: [
      ['L’Aube du Monde', 'Nés des coquilles primordiales', "Au fond de La Source, des créatures aquatiques se métamorphosent au contact des éclats des six Dofus Primordiaux, donnant naissance aux six lignées Bellaphones."],
      ['Les Six Sœurs Primordiales', 'La fracture de La Source', "Traumatisée par la mort d'Aguabrial et consumée par sa haine des Dixiens, Tiama s'oppose à ses cinq sœurs — Guira, Elil, Ninma, Eresh et Utu — qui dressent cinq barrages élémentaires pour contenir Zuhul le Gardien."],
      ['MàJ 3.8', 'Le réveil de La Source', "De nouveaux Bellaphones naissent à nouveau. Guidés par la Dame du Lac et rejoints par le héraut Ninartu (descendant de Ninma), les aventuriers brisent les barrages, déjouent la trahison de Tiama et désignent un nouveau gardien."],
    ],
    rels: [
      ['Tiama', 'Doyenne de la lignée Turquoise', 'enemy'],
      ['Dame du Lac', 'Guide des jeunes Bellaphones', 'ally'],
      ['Ninartu', 'Héraut des dragons, descendant de Ninma', 'ally'],
      ['Aguabrial', 'Dragon Primordial de la lignée Turquoise', 'ally'],
      ['Dardondakal', 'Dragon Primordial de la lignée Ivoire', 'ally'],
    ],
    traits: ['Six lignées', 'Dragons Primordiaux', 'La Source'],
    note: "La Dame du Lac rappelle que leur histoire ancienne s'est longtemps perdue entre les générations — seuls les écrits de La Source et les esprits des Sœurs en gardent la mémoire.",
  }),
];

export const PANTHEON_SEEDS: DofusSeed[] = [...GODS, ...FACTIONS, ...EXTRA_FACTIONS, ...PROTECTORS];

/**
 * Faction text found on other sheets → sheet id, so the identity card can
 * link "Fratrie des Oubliés" (and friends) to its own page.
 */
export const FACTION_LINKS: Array<[RegExp, string]> = [
  [/fratrie des oubliés|tours de la fratrie/i, 'fac-fratrie'],
  [/voyageurs dimensionnels/i, 'fac-voyageurs'],
  [/protecteurs des mois/i, 'fac-protecteurs'],
  [/gardienne du sud|gardiennes? d.amakna/i, 'fac-gardiennes'],
  [/^(milice|couronne|grand conseil|tour des ordres) de bonta|^bonta|chevaliers du ciel/i, 'fac-bonta'],
  [/^(milice|serviteurs|champion) de brâkmar|ordre de l.esprit malsain|ordre de l.œil putride|ordre du cœur saignant|^brâkmar/i, 'fac-brakmar'],
  [/shushus/i, 'fac-shushus'],
  [/cavaliers? de l.[ée]liocalypse/i, 'fac-cavaliers'],
  [/cul botté/i, 'fac-cul-botte'],
  [/\bnordes\b/i, 'fac-nordes'],
  [/pandikazes/i, 'fac-pandikazes'],
  [/dopeul/i, 'fac-dopeuls'],
  [/nimbos|martegel|vert-de-gris/i, 'fac-nimbos'],
  [/bellaphone|la source|sœurs primordiales/i, 'fac-bellaphones'],
  [/roublard/i, 'fac-roublards'],
  [/pandassemblée|conseil spirituel de pandala/i, 'fac-pandassemblee'],
  [/huppermage/i, 'fac-huppermages'],
  [/conseil d.astrub|mercenaires d.astrub|cité d.astrub/i, 'fac-astrub'],
  [/disciples de iop|temple iop/i, 'god-iop'],
  [/temple osamodas|dragœufs/i, 'god-osamodas'],
  [/temple ouginak/i, 'god-ouginak'],
  [/poupées de sadida/i, 'god-sadida'],
  [/srambad/i, 'god-sram'],
  [/déesse eniripsa/i, 'god-eniripsa'],
  [/enutrosor/i, 'god-enutrof'],
  [/xélorium/i, 'god-xelor'],
];
